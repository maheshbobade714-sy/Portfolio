# Mahesh Bobade — Software Developer Portfolio

A developer portfolio for **Mahesh Bobade**, inspired by [abhimungase.vercel.app](https://abhimungase.vercel.app/), showcasing the public GitHub projects **Villas** and **Portfolio**.

Built with React and Vite, with a Node.js SMTP contact endpoint.

## 🚀 Features

- **White Light & Dark Mode**: Starts with a clean white background and readable dark text, with theme switching saved locally.
- **3D Interactive Hero**: Holographic ecosystem graphic with orbiting rings and interactive parallax tilt.
- **Infinite Marquee Ticker**: Highlights core skills and project domains.
- **Featured Projects**:
  - **Villas**: Luxury villa reservation and content-management application.
  - **Portfolio**: This responsive developer portfolio website.
- **Interactive Modals**: Detailed case studies and architecture previews.
- **Live Filtering**: Filter projects by web applications, portfolios, and all projects.
- **Services & Process**: 6 specialized service cards and 6-step development process.
- **Project Inquiries by WhatsApp or Email**: Opens a prefilled WhatsApp inquiry, or sends the inquiry directly by email through the configured SMTP server.
- **Direct Connect**: Instant WhatsApp chat link (`+91 79725 40923`) and email integration.

## 🛠️ Quick Start

### 1. Run with Node.js
```bash
npm run dev
```
Then visit **http://localhost:5173** in your browser. The React dev server proxies contact form requests to the Node.js API running on port 3000.

Build the React app for production with `npm run build`, then start the Node.js server with `npm start`. The server serves the production build from `dist/`.

To enable direct email inquiries, copy `.env.example` to `.env`, then fill in your SMTP provider's settings. The server loads these settings at startup; `.env` is excluded from Git:

| Variable | Description |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP server port (usually `465` for SSL or `587` for STARTTLS) |
| `SMTP_SECURE` | `true` for port `465`; otherwise `false` |
| `SMTP_USER` | SMTP account username and sender address |
| `SMTP_PASS` | SMTP account password or app password |
| `SMTP_TO` | Inbox that should receive project inquiries |

The email button requires the Node.js server and SMTP configuration. For static HTML hosting, use the WhatsApp inquiry option.

The portfolio now requires the React build and Node.js server. Email inquiries require SMTP configuration; the WhatsApp option remains available independently.