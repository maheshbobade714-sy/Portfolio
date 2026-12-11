require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const PORT = Number(process.env.PORT) || 3000;
const MAX_CONTACT_BODY_SIZE = 10 * 1024;
const BUILD_DIR = path.join(__dirname, 'dist');
const PAGE_ROUTES = new Set(['/services', '/projects', '/about', '/contact']);

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  // Normalize URL
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = parsedUrl.pathname;

  // Send contact inquiries through the configured SMTP account.
  if (req.method === 'POST' && pathname === '/api/contact') {
    let body = '';
    let bodyTooLarge = false;
    req.on('data', chunk => {
      if (bodyTooLarge) return;
      body += chunk.toString();
      if (Buffer.byteLength(body) > MAX_CONTACT_BODY_SIZE) {
        bodyTooLarge = true;
        body = '';
      }
    });
    req.on('end', async () => {
      if (bodyTooLarge) {
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Inquiry is too large.' }));
        return;
      }

      try {
        const data = JSON.parse(body);
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid JSON request payload.' }));
          return;
        }
        const { name, email, projectType, budget, message } = data;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
          typeof name !== 'string' || !name.trim() || name.length > 120 || /[\r\n]/.test(name) ||
          typeof email !== 'string' || email.length > 254 || !emailPattern.test(email) ||
          typeof projectType !== 'string' || !projectType.trim() || projectType.length > 120 ||
          typeof budget !== 'string' || !budget.trim() || budget.length > 120 ||
          typeof message !== 'string' || !message.trim() || message.length > 8000
        ) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Please provide valid inquiry details.' }));
          return;
        }

        const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_TO } = process.env;
        if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_TO) {
          res.writeHead(503, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Email delivery is not configured yet.' }));
          return;
        }

        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: Number(SMTP_PORT),
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user: SMTP_USER, pass: SMTP_PASS }
        });

        await transporter.sendMail({
          from: SMTP_USER,
          to: SMTP_TO,
          replyTo: { name: name.trim(), address: email.trim() },
          subject: `Project inquiry from ${name.trim()}`,
          text: [
            `Name: ${name.trim()}`,
            `Email: ${email.trim()}`,
            `Project type: ${projectType.trim()}`,
            `Estimated budget: ${budget.trim()}`,
            '',
            'Project details:',
            message.trim()
          ].join('\n')
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Your inquiry was sent successfully.' }));
      } catch (err) {
        console.error('Failed to send contact inquiry:', err.message);
        const status = err instanceof SyntaxError ? 400 : 502;
        const message = status === 400
          ? 'Invalid JSON request payload.'
          : 'Unable to send your inquiry right now. Please try WhatsApp or try again later.';
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message }));
      }
    });
    return;
  }

  if (pathname === '/') {
    pathname = '/index.html';
  } else if (PAGE_ROUTES.has(pathname.replace(/\/+$/, ''))) {
    pathname = '/index.html';
  }

  const staticRoot = fs.existsSync(BUILD_DIR) ? BUILD_DIR : __dirname;
  const filePath = path.resolve(staticRoot, `.${pathname}`);

  if (filePath !== staticRoot && !filePath.startsWith(`${staticRoot}${path.sep}`)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Return 404
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(`<!DOCTYPE html>
<html>
<head><title>404 - Page Not Found</title><style>body{font-family:sans-serif;background:#040819;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;}a{color:#00f2fe;}</style></head>
<body><div style="text-align:center;"><h1>404</h1><p>Page Not Found</p><a href="/">Return to Mahesh Bobade Portfolio</a></div></body>
</html>`);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 Mahesh Bobade - Portfolio Live Server running at:`);
  console.log(`👉 http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});
