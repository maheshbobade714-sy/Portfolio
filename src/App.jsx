import { useEffect } from 'react';
import { initializePortfolio } from './legacy.js';

export default function App() {
  const page = window.location.pathname.replace(/\/+$/, '') || '/';
  const pageDetails = {
    '/': {
      title: 'Mahesh Bobade | Full-Stack Software Developer',
      description: 'Explore the portfolio and featured projects of Mahesh Bobade, a full-stack software developer.'
    },
    '/services': {
      title: 'Services | Mahesh Bobade',
      description: 'Explore web development, API engineering, and launch services by Mahesh Bobade.'
    },
    '/projects': {
      title: 'Projects | Mahesh Bobade',
      description: 'Browse web applications and creative portfolio projects built by Mahesh Bobade.'
    },
    '/about': {
      title: 'About | Mahesh Bobade',
      description: 'Learn about Mahesh Bobade, his development approach, and technology stack.'
    },
    '/contact': {
      title: 'Contact | Mahesh Bobade',
      description: 'Get in touch with Mahesh Bobade about your next web development project.'
    }
  };

  useEffect(() => {
    const cleanup = initializePortfolio();
    const details = pageDetails[page] || pageDetails['/'];
    document.title = details.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', details.description);
    const hashTarget = window.location.hash.slice(1);
    if (hashTarget) {
      window.requestAnimationFrame(() => {
        document.getElementById(hashTarget)?.scrollIntoView();
      });
    }
    return cleanup;
  }, []);

  return (
    <div>
      {/* Ambient Dot Grid & Glow Balls */}
      <div className="bg-dot-grid" aria-hidden="true" />
      <div className="ambient-glow glow-cyan" aria-hidden="true" />
      <div className="ambient-glow glow-purple" aria-hidden="true" />
      <div className="ambient-glow glow-blue" aria-hidden="true" />
      {/* Header / Navigation Bar */}
      <header className="site-header" id="siteHeader">
        <div className="container nav-wrapper">
          <a href="/" className="brand-logo" aria-label="Mahesh Bobade Home">
            <span className="dot" />
            <span>Mahesh Bobade</span>
          </a>
          <nav aria-label="Main Navigation">
            <ul className="nav-links">
              <li><a href="/" className={page === '/' ? 'active' : undefined}>Home</a></li>
              <li><a href="/services" className={page === '/services' ? 'active' : undefined}>Services</a></li>
              <li><a href="/projects" className={page === '/projects' ? 'active' : undefined}>Projects</a></li>
              <li><a href="/about" className={page === '/about' ? 'active' : undefined}>About</a></li>
              <li><a href="/contact" className={page === '/contact' ? 'active' : undefined}>Contact</a></li>
            </ul>
          </nav>
          <div className="nav-actions">
            {/* Palette Switcher Widget */}
            <div className="palette-picker-wrap">
              <button className="palette-btn" id="paletteBtn" aria-label="Change Color Theme" title="Choose Accent Color">
                <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                </svg>
              </button>
              <div className="palette-dropdown" id="paletteDropdown">
                <div className="palette-title">Choose Accent Theme</div>
                <div className="palette-swatches-grid">
                  <button className="swatch-btn swatch-emerald active" data-palette="emerald" title="Midnight Blue (Dark) / Emerald (Light) - Default" />
                  <button className="swatch-btn swatch-sunset" data-palette="sunset" title="Sunset Gold & Amber" />
                  <button className="swatch-btn swatch-violet" data-palette="violet" title="Electric Violet & Fuchsia" />
                  <button className="swatch-btn swatch-sapphire" data-palette="sapphire" title="Royal Sapphire & Ice Blue" />
                  <button className="swatch-btn swatch-crimson" data-palette="crimson" title="Cyber Crimson Red" />
                </div>
              </div>
            </div>
            {/* Theme Toggle Button */}
            <button className="theme-toggle-btn" id="themeToggleBtn" aria-label="Toggle Light and Dark Mode" title="Toggle Theme">
              {/* Moon Icon (for Dark) */}
              <svg id="moonIcon" xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              {/* Sun Icon (for Light) */}
              <svg id="sunIcon" style={{ display: 'none' }} xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={4} />
                <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
              </svg>
            </button>
            <a href="/contact" className="btn btn-primary btn-pill btn-sm">Start a Project</a>
            <button className="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open Mobile Menu">
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1={4} x2={20} y1={12} y2={12} /><line x1={4} x2={20} y1={6} y2={6} /><line x1={4} x2={20} y1={18} y2={18} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {/* Mobile Navigation Drawer */}
      <div className="drawer-backdrop" id="drawerBackdrop" />
      <aside className="mobile-nav-drawer" id="mobileDrawer" aria-label="Mobile Navigation">
        <div className="mobile-drawer-header">
          <div className="brand-logo">
            <span className="dot" />
            <span>Mahesh Bobade</span>
          </div>
          <button className="drawer-close-btn" id="drawerCloseBtn" aria-label="Close Mobile Menu">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <ul className="mobile-nav-links">
          <li><a href="/" className={`mobile-link${page === '/' ? ' active' : ''}`}>Home</a></li>
          <li><a href="/services" className={`mobile-link${page === '/services' ? ' active' : ''}`}>Services</a></li>
          <li><a href="/projects" className={`mobile-link${page === '/projects' ? ' active' : ''}`}>Projects</a></li>
          <li><a href="/about" className={`mobile-link${page === '/about' ? ' active' : ''}`}>About</a></li>
          <li><a href="/contact" className={`mobile-link${page === '/contact' ? ' active' : ''}`}>Contact</a></li>
          <li><a href="/services#process" className="mobile-link">Process</a></li>
          <li><a href="/services#faq" className="mobile-link">FAQ</a></li>
        </ul>
        <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-secondary)', marginBottom: 10 }}>Select Color Theme</div>
          <div className="palette-swatches-grid" style={{ display: 'flex', gap: 10 }}>
            <button className="swatch-btn swatch-emerald active" data-palette="emerald" title="Midnight Blue (Dark) / Emerald (Light)" />
            <button className="swatch-btn swatch-sunset" data-palette="sunset" title="Sunset Gold & Amber" />
            <button className="swatch-btn swatch-violet" data-palette="violet" title="Electric Violet & Fuchsia" />
            <button className="swatch-btn swatch-sapphire" data-palette="sapphire" title="Royal Sapphire & Ice Blue" />
            <button className="swatch-btn swatch-crimson" data-palette="crimson" title="Cyber Crimson Red" />
          </div>
        </div>
        <div style={{ marginTop: 'auto', paddingTop: 24 }}>
          <a href="/contact" className="btn btn-primary w-full mobile-link" style={{ width: '100%' }}>Get in Touch</a>
        </div>
      </aside>
      <main className={page === '/' ? undefined : 'inner-page'}>
        {/* Hero Section */}
        <section className="hero-section" id="home" hidden={page !== '/'}>
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-badge-wrap">
                <div className="status-badge">
                  <span className="status-indicator">
                    <span className="status-ping" />
                    <span className="status-dot" />
                  </span>
                  <span className="status-text">SOFTWARE DEVELOPER • AVAILABLE FOR PROJECTS</span>
                </div>
              </div>
              <h1 className="hero-title">
                I build <br />
                <span className="gradient-text">digital experiences</span> <br />
                that make an impact.
              </h1>
              <p className="hero-subtitle">
                Hi, I'm Mahesh Bobade — a Full-Stack Developer specializing in crafting high-performance web applications, modern booking platforms, and luxury Villas real estate systems.
              </p>
              <div className="hero-cta-group">
                <a href="/projects" className="btn btn-primary group">
                  <span>Explore My Work</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                    <path d="m21.854 2.147-10.94 10.939" />
                  </svg>
                </a>
                <a href="/contact" className="btn btn-secondary">
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-cyan)' }}>
                    <rect width={20} height={16} x={2} y={4} rx={2} /><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  </svg>
                  <span>Let's Connect</span>
                </a>
              </div>
              <div className="hero-socials">
                <div className="hero-socials-divider" />
                {/* GitHub */}
                <a href="https://github.com/maheshbobade714-sy" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Mahesh Bobade GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width={4} height={12} x={2} y={9} /><circle cx={4} cy={4} r={2} />
                  </svg>
                </a>
                {/* WhatsApp */}
                <a href="https://wa.me/917972540923?text=Hi%20Mahesh%2C%20I%20checked%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="WhatsApp Chat">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                  </svg>
                </a>
                {/* Email */}
                <a href="mailto:maheshbobade714@gmail.com" className="social-icon-btn" aria-label="Email Mahesh Bobade">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect width={20} height={16} x={2} y={4} rx={2} /><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  </svg>
                </a>
              </div>
            </div>
            {/* Hero 3D Graphic / Interactive Visual */}
            <div className="hero-visual-wrap">
              <div className="hero-visual-glow" />
              <div className="orbit-ring-outer" />
              <div className="orbit-ring-inner" />
              <div className="hero-image-card">
                <img id="heroImg" src="/assets/hero-emerald.jpg" alt="Developer Ecosystem Hologram - Mahesh Bobade Full Stack Architecture" width={520} height={390} loading="eager" />
              </div>
              <div className="floating-tech-badge">
                <div className="badge-icon-box">⚡</div>
                <div className="badge-info">
                  <span className="badge-title">Full-Stack Architect</span>
                  <span className="badge-sub">Villas &amp; Web Platforms</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Infinite Marquee Ticker */}
        <section className="ticker-section" id="ticker" aria-label="Key Highlights Marquee" hidden={page !== '/'}>
          <div className="marquee-container">
            <div className="marquee-track">
              {/* Item 1 */}
              <div className="marquee-item">
                <div className="marquee-icon icon-blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                </div>
                <span className="marquee-name">Villas Booking Platform</span>
                <span className="marquee-tag">PropTech &amp; Real Estate</span>
              </div>
              {/* Item 3 */}
              <div className="marquee-item">
                <div className="marquee-icon icon-emerald">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></svg>
                </div>
                <span className="marquee-name">Full-Stack Web Apps</span>
                <span className="marquee-tag">Node.js &amp; Express</span>
              </div>
              {/* Item 4 */}
              <div className="marquee-item">
                <div className="marquee-icon icon-purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={20} height={8} x={2} y={2} rx={2} /><rect width={20} height={8} x={2} y={14} rx={2} /><line x1={6} x2="6.01" y1={6} y2={6} /><line x1={6} x2="6.01" y1={18} y2={18} /></svg>
                </div>
                <span className="marquee-name">RESTful APIs Architecture</span>
                <span className="marquee-tag">Backend Services</span>
              </div>
              {/* Item 5 */}
              <div className="marquee-item">
                <div className="marquee-icon icon-amber">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={18} height={7} x={3} y={3} rx={1} /><rect width={9} height={7} x={3} y={14} rx={1} /><rect width={5} height={7} x={16} y={14} rx={1} /></svg>
                </div>
                <span className="marquee-name">Pixel-Perfect UI/UX</span>
                <span className="marquee-tag">Modern CSS3</span>
              </div>
              {/* Duplicate Set for Seamless Loop */}
              <div className="marquee-item">
                <div className="marquee-icon icon-blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                </div>
                <span className="marquee-name">Villas Booking Platform</span>
                <span className="marquee-tag">PropTech &amp; Real Estate</span>
              </div>
              <div className="marquee-item">
                <div className="marquee-icon icon-emerald">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></svg>
                </div>
                <span className="marquee-name">Full-Stack Web Apps</span>
                <span className="marquee-tag">Node.js &amp; Express</span>
              </div>
              <div className="marquee-item">
                <div className="marquee-icon icon-purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={20} height={8} x={2} y={2} rx={2} /><rect width={20} height={8} x={2} y={14} rx={2} /><line x1={6} x2="6.01" y1={6} y2={6} /><line x1={6} x2="6.01" y1={18} y2={18} /></svg>
                </div>
                <span className="marquee-name">RESTful APIs Architecture</span>
                <span className="marquee-tag">Backend Services</span>
              </div>
            </div>
          </div>
        </section>
        {/* Services / What I Do Section */}
        <section className="section-padding" id="services" hidden={page !== '/services'}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                Specialized Capabilities
              </span>
              <h2 className="section-title">Services &amp; Expertise</h2>
              <p className="section-desc">Delivering complete end-to-end web engineering, from responsive user interfaces to resilient backend APIs.</p>
            </div>
            <div className="services-grid">
              {/* Service 1 */}
              <div className="service-card">
                <div className="service-icon-box icon-blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                </div>
                <h3 className="service-title">Real Estate &amp; Booking Platforms</h3>
                <p className="service-desc">Tailored multi-property listing, villa booking engines, interactive filters, date availability checkers, and customer lead capture workflows.</p>
                <div className="service-tags">
                  <span className="service-tag-item">Villa Systems</span>
                  <span className="service-tag-item">Property Filters</span>
                  <span className="service-tag-item">Booking Logic</span>
                </div>
              </div>
              {/* Service 2 */}
              <div className="service-card">
                <div className="service-icon-box icon-pink">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><circle cx={12} cy={10} r={3} /><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /></svg>
                </div>
                <h3 className="service-title">Personal Brand &amp; Portfolios</h3>
                <p className="service-desc">High-converting creative showcase websites, packed with fluid animations, dark/light aesthetics, case studies, and modern layouts.</p>
                <div className="service-tags">
                  <span className="service-tag-item">Creative Portfolios</span>
                  <span className="service-tag-item">Micro-Interactions</span>
                  <span className="service-tag-item">Dark Mode</span>
                </div>
              </div>
              {/* Service 3 */}
              <div className="service-card">
                <div className="service-icon-box icon-emerald">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" /><path d="M10 19v-3.96 3.15" /><path d="M7 19h5" /><rect width={6} height={10} x={16} y={12} rx={2} /></svg>
                </div>
                <h3 className="service-title">Full-Stack Web Applications</h3>
                <p className="service-desc">Complete full-stack architecture using Node.js, Express, modern JavaScript, and relational or document database solutions.</p>
                <div className="service-tags">
                  <span className="service-tag-item">Node.js</span>
                  <span className="service-tag-item">Express</span>
                  <span className="service-tag-item">Full-Stack</span>
                </div>
              </div>
              {/* Service 4 */}
              <div className="service-card">
                <div className="service-icon-box icon-amber">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={18} height={7} x={3} y={3} rx={1} /><rect width={9} height={7} x={3} y={14} rx={1} /><rect width={5} height={7} x={16} y={14} rx={1} /></svg>
                </div>
                <h3 className="service-title">UI/UX Implementation</h3>
                <p className="service-desc">Translating wireframes and Figma designs into pixel-perfect, responsive code with smooth animations, accessible semantics, and rich aesthetics.</p>
                <div className="service-tags">
                  <span className="service-tag-item">Responsive Design</span>
                  <span className="service-tag-item">Glassmorphism</span>
                  <span className="service-tag-item">Transitions</span>
                </div>
              </div>
              {/* Service 5 */}
              <div className="service-card">
                <div className="service-icon-box icon-purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                </div>
                <h3 className="service-title">RESTful API Engineering</h3>
                <p className="service-desc">Building secure, well-structured API endpoints, JSON data pipelines, JWT authorization, database queries, and third-party integrations.</p>
                <div className="service-tags">
                  <span className="service-tag-item">REST APIs</span>
                  <span className="service-tag-item">JSON Schemas</span>
                  <span className="service-tag-item">Auth &amp; Security</span>
                </div>
              </div>
              {/* Service 6 */}
              <div className="service-card">
                <div className="service-icon-box icon-cyan">
                  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" /></svg>
                </div>
                <h3 className="service-title">Performance &amp; Launch</h3>
                <p className="service-desc">Optimizing Core Web Vitals, fast asset loading, cross-browser compatibility, and deploying scalable sites to cloud platforms.</p>
                <div className="service-tags">
                  <span className="service-tag-item">Speed Optimization</span>
                  <span className="service-tag-item">SEO Best Practice</span>
                  <span className="service-tag-item">Cloud Hosting</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Projects Section */}
        <section className="section-padding" id="projects" hidden={page !== '/' && page !== '/projects'} style={{ background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={18} height={18} x={3} y={3} rx={2} /><path d="m9 9 6 6" /><path d="m15 9-6 6" /></svg>
                Selected Works
              </span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-desc">Web applications and creative experiences built with responsive layouts and clean, maintainable code.</p>
            </div>
            {/* Filter Buttons */}
            <div className="projects-filter-bar">
              <button className="filter-btn active" data-filter="all">All Projects</button>
              <button className="filter-btn" data-filter="web-app">Web Applications</button>
            </div>
            {/* Projects Grid */}
            <div className="projects-grid">
              {/* Project 1: Villas */}
              <article className="project-card" data-category="web-app">
                <div className="project-thumb-box">
                  <img src="/assets/villas-project.jpg" alt="Villas Luxury Real Estate Platform Preview" loading="lazy" />
                  <div className="project-thumb-overlay" />
                  <div className="project-badge-live">
                    <span className="pulse-dot" />
                    <span>Live Site</span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-category">Real Estate &amp; Hospitality</span>
                    <span className="project-status">Live Demo</span>
                  </div>
                  <h3 className="project-title">Aura Luxury Villas &amp; Estates</h3>
                  <p className="project-desc">
                    A premium web portal for discovering and booking luxury beachfront villas and architectural residences. Includes multi-criteria destination filtering, guest selector, interactive photo galleries, and inquiry management.
                  </p>
                  <div className="project-tech-tags">
                    <span className="tech-tag">Node.js</span>
                    <span className="tech-tag">Express.js</span>
                    <span className="tech-tag">EJS</span>
                    <span className="tech-tag">MySQL</span>
                    <span className="tech-tag">Express Session</span>
                  </div>
                  <div className="project-card-footer">
                    <div className="project-footer-btns">
                      <a className="project-demo-btn" href="https://github.com/maheshbobade714-sy/villas" target="_blank" rel="noopener noreferrer">
                        <span>GitHub Repository</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </a>
                      <a className="project-live-btn" href="https://villas-murex.vercel.app" target="_blank" rel="noopener noreferrer">
                        <span>Live Demo</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </a>
                    </div>
                    <a href="/contact" className="project-cta-link open-modal-btn" data-project="villas">
                      <span>Project Details</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </a>
                  </div>
                </div>
              </article>
              {/* Project 2: The Brown Mug Cafe */}
              <article className="project-card" data-category="web-app">
                <div className="project-thumb-box">
                  <img src="/assets/brown-mug-cafe-project.jpg" alt="The Brown Mug Cafe Web Application Preview" loading="lazy" />
                  <div className="project-thumb-overlay" />
                  <div className="project-badge-live">
                    <span className="pulse-dot" />
                    <span>Live Site</span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-category">Cafe &amp; Hospitality</span>
                    <span className="project-status">Live Demo</span>
                  </div>
                  <h3 className="project-title">The Brown Mug Cafe</h3>
                  <p className="project-desc">
                    A full-stack coffeehouse web application featuring menu browsing, cart and checkout, table reservations, staff order fulfillment, and an owner analytics dashboard.
                  </p>
                  <div className="project-tech-tags">
                    <span className="tech-tag">React</span>
                    <span className="tech-tag">Vite</span>
                    <span className="tech-tag">Node.js</span>
                    <span className="tech-tag">Express.js</span>
                    <span className="tech-tag">MongoDB</span>
                  </div>
                  <div className="project-card-footer">
                    <div className="project-footer-btns">
                      <a className="project-demo-btn" href="https://github.com/maheshbobade714-sy/The-Brown-mug-cafe" target="_blank" rel="noopener noreferrer">
                        <span>GitHub Repository</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </a>
                      <a className="project-live-btn" href="https://thebrownmugcafe.vercel.app" target="_blank" rel="noopener noreferrer">
                        <span>Live Demo</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </a>
                    </div>
                    <a href="/contact" className="project-cta-link open-modal-btn" data-project="brown-mug-cafe">
                      <span>Project Details</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </a>
                  </div>
                </div>
              </article>
              {/* Project 3: EventSphere - Event Management Project */}
              <article className="project-card" data-category="web-app">
                <div className="project-thumb-box">
                  <img src="/assets/eventsphere-project.jpg" alt="EventSphere Event Management and Booking System Preview" loading="lazy" />
                  <div className="project-thumb-overlay" />
                  <div className="project-badge-live">
                    <span className="pulse-dot" />
                    <span>Live Site</span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-category">Event Management &amp; Booking</span>
                    <span className="project-status">Live Demo</span>
                  </div>
                  <h3 className="project-title">EventSphere — Event Management System</h3>
                  <p className="project-desc">
                    A full-stack event management and ticket reservation platform featuring live event search, instant seat booking with capacity validation, WhatsApp confirmation drafts, and an admin analytics dashboard with CSV export.
                  </p>
                  <div className="project-tech-tags">
                    <span className="tech-tag">React</span>
                    <span className="tech-tag">Vite</span>
                    <span className="tech-tag">Tailwind CSS</span>
                    <span className="tech-tag">Java 21</span>
                    <span className="tech-tag">Spring Boot</span>
                    <span className="tech-tag">MongoDB</span>
                    <span className="tech-tag">Spring Security</span>
                  </div>
                  <div className="project-card-footer">
                    <div className="project-footer-btns">
                      <a className="project-demo-btn" href="https://github.com/abhijitmungase608-bit/event-management-project" target="_blank" rel="noopener noreferrer">
                        <span>GitHub Repository</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </a>
                      <a className="project-live-btn" href="https://event-management-project-eta.vercel.app" target="_blank" rel="noopener noreferrer">
                        <span>Live Demo</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </a>
                    </div>
                    <a href="/contact" className="project-cta-link open-modal-btn" data-project="eventsphere">
                      <span>Project Details</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            {/* Conversion CTA Banner */}
            <div className="project-cta-banner">
              <h3 className="banner-title">Want results like this for your project?</h3>
              <p className="banner-desc">Let's discuss how we can build your next big idea, from custom booking platforms to sleek designer portfolios.</p>
              <div className="banner-btn-row">
                <a href="/contact" className="btn btn-white">Start a Project</a>
                <a href="https://github.com/maheshbobade714-sy" target="_blank" rel="noopener noreferrer" className="btn btn-glass-banner">
                  <span>View GitHub Repos</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* Development Process ("How We Build") Section */}
        <section className="section-padding" id="process" hidden={page !== '/services'}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
                Methodology
              </span>
              <h2 className="section-title">Development Process</h2>
              <p className="section-desc">A structured, transparent lifecycle that turns concepts into resilient, production-ready software.</p>
            </div>
            <div className="process-grid">
              {/* Step 1 */}
              <div className="process-card">
                <span className="process-step-num">01</span>
                <div className="process-icon-wrap icon-cyan">
                  <svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={11} cy={11} r={8} /><line x1={21} x2="16.65" y1={21} y2="16.65" /></svg>
                </div>
                <h3 className="process-card-title">Discovery</h3>
                <p className="process-card-text">Analyzing your exact business objectives, audience needs, competitor benchmarks, and technical boundaries.</p>
              </div>
              {/* Step 2 */}
              <div className="process-card">
                <span className="process-step-num">02</span>
                <div className="process-icon-wrap icon-purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1={16} x2={8} y1={13} y2={13} /><line x1={16} x2={8} y1={17} y2={17} /><polyline points="10 9 9 9 8 9" /></svg>
                </div>
                <h3 className="process-card-title">Architecture &amp; Scope</h3>
                <p className="process-card-text">Defining the tech stack, API specifications, database schemas, and milestone deliverables for fast execution.</p>
              </div>
              {/* Step 3 */}
              <div className="process-card">
                <span className="process-step-num">03</span>
                <div className="process-icon-wrap icon-amber">
                  <svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg>
                </div>
                <h3 className="process-card-title">Design &amp; UX</h3>
                <p className="process-card-text">Crafting wireframes and design prototypes focusing on conversion, ease of navigation, and modern typography.</p>
              </div>
              {/* Step 4 */}
              <div className="process-card">
                <span className="process-step-num">04</span>
                <div className="process-icon-wrap icon-emerald">
                  <svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                </div>
                <h3 className="process-card-title">Development</h3>
                <p className="process-card-text">Writing clean, modular, and maintainable code with frequent staging updates and continuous version control.</p>
              </div>
              {/* Step 5 */}
              <div className="process-card">
                <span className="process-step-num">05</span>
                <div className="process-icon-wrap icon-blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4" /><circle cx={12} cy={12} r={10} /></svg>
                </div>
                <h3 className="process-card-title">Testing &amp; QA</h3>
                <p className="process-card-text">Cross-browser validation, mobile touch responsiveness, performance stress tests, and API edge case handling.</p>
              </div>
              {/* Step 6 */}
              <div className="process-card">
                <span className="process-step-num">06</span>
                <div className="process-icon-wrap icon-pink">
                  <svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" /></svg>
                </div>
                <h3 className="process-card-title">Launch &amp; Support</h3>
                <p className="process-card-text">Production deployment, SEO optimization, analytics integration, and dependable post-launch warranty support.</p>
              </div>
            </div>
          </div>
        </section>
        {/* Why Work With Me / About Section */}
        <section className="section-padding" id="about" hidden={page !== '/about'} style={{ background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx={9} cy={7} r={4} /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                The Developer Advantage
              </span>
              <h2 className="section-title">Why Work With Me</h2>
              <p className="section-desc">The principles that define my work ethic, clean code standards, and long-term client relationships.</p>
            </div>
            {/* Stat Counter Row */}
            <div className="stats-banner-grid">
              <div className="stat-item-box">
                <div className="stat-big-num">10+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item-box">
                <div className="stat-big-num">100%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
              <div className="stat-item-box">
                <div className="stat-big-num">99.9%</div>
                <div className="stat-label">Uptime &amp; Clean Code</div>
              </div>
              <div className="stat-item-box">
                <div className="stat-big-num">&lt;24h</div>
                <div className="stat-label">Rapid Response Time</div>
              </div>
            </div>
            {/* About Columns Grid */}
            <div className="about-columns-grid">
              <div className="about-portrait-card">
                <img src="/assets/mahesh-portrait.jpg" alt="Mahesh Bobade Software Developer" loading="lazy" />
                <div className="about-portrait-overlay">
                  <h3 className="portrait-name">Mahesh Bobade</h3>
                  <p className="portrait-role">Full-Stack Software Developer</p>
                </div>
              </div>
              <div className="advantages-list">
                <div className="advantage-card">
                  <div className="adv-icon-box icon-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                  </div>
                  <h4 className="adv-title">Modern Tech Stack</h4>
                  <p className="adv-desc">Building with Node.js, Express, ES6+, and modular CSS ensures your website remains blazing fast and future-proof.</p>
                </div>
                <div className="advantage-card">
                  <div className="adv-icon-box icon-pink">
                    <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <h4 className="adv-title">Fast Execution</h4>
                  <p className="adv-desc">Lean development processes mean rapid turnarounds and prompt delivery without ever sacrificing quality or design.</p>
                </div>
                <div className="advantage-card">
                  <div className="adv-icon-box icon-emerald">
                    <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  </div>
                  <h4 className="adv-title">Transparent Process</h4>
                  <p className="adv-desc">Regular progress demonstrations, accessible live staging links, and transparent communication across every milestone.</p>
                </div>
                <div className="advantage-card">
                  <div className="adv-icon-box icon-amber">
                    <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></svg>
                  </div>
                  <h4 className="adv-title">Long-Term Partnership</h4>
                  <p className="adv-desc">I don't just ship code and vanish. I provide post-launch support, feature enhancements, and server maintenance.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Technology Stack Section */}
        <section className="section-padding" id="stack" hidden={page !== '/about'}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={20} height={14} x={2} y={3} rx={2} /><line x1={8} x2={16} y1={21} y2={21} /><line x1={12} x2={12} y1={17} y2={21} /></svg>
                Tools of the Trade
              </span>
              <h2 className="section-title">Technology Stack</h2>
              <p className="section-desc">The modern programming languages, frameworks, databases, and development tooling I utilize.</p>
            </div>
            <div className="tech-stack-grid">
              {/* Column 1: Frontend */}
              <div className="tech-column-card">
                <h3 className="tech-column-title">Frontend</h3>
                <ul className="tech-items-list">
                  <li className="tech-list-item"><span className="tech-bullet-dot" />JavaScript (ES6+)</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" />HTML5 &amp; Semantic Web</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" />CSS3 &amp; Glassmorphism</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" />Responsive Web Layouts</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" />React.js / Next.js</li>
                </ul>
              </div>
              {/* Column 2: Backend */}
              <div className="tech-column-card">
                <h3 className="tech-column-title">Backend</h3>
                <ul className="tech-items-list">
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-cyan)' }} />Node.js Runtime</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-cyan)' }} />Express.js Framework</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-cyan)' }} />RESTful API Design</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-cyan)' }} />JSON &amp; JWT Authentication</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-cyan)' }} />Server-Side Routing</li>
                </ul>
              </div>
              {/* Column 3: Databases */}
              <div className="tech-column-card">
                <h3 className="tech-column-title">Databases</h3>
                <ul className="tech-items-list">
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-emerald)' }} />MongoDB (NoSQL)</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-emerald)' }} />PostgreSQL (SQL)</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-emerald)' }} />MySQL / Relational DBs</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-emerald)' }} />Mongoose &amp; ORMs</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-emerald)' }} />Data Modeling &amp; Queries</li>
                </ul>
              </div>
              {/* Column 4: Tools & Cloud */}
              <div className="tech-column-card">
                <h3 className="tech-column-title">Tools &amp; Cloud</h3>
                <ul className="tech-items-list">
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-amber)' }} />Git &amp; GitHub Versioning</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-amber)' }} />Vercel &amp; Render Cloud</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-amber)' }} />Postman API Testing</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-amber)' }} />VS Code Studio</li>
                  <li className="tech-list-item"><span className="tech-bullet-dot" style={{ background: 'var(--accent-amber)' }} />Chrome DevTools / Lighthouse</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* Frequently Asked Questions (Accordion) */}
        <section className="section-padding" id="faq" hidden={page !== '/services'}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">
                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1={12} x2="12.01" y1={17} y2={17} /></svg>
                Got Questions?
              </span>
              <h2 className="section-title">Frequently Asked</h2>
              <p className="section-desc">Answers to common queries about engagement, timelines, code ownership, and communication.</p>
            </div>
            <div className="faq-accordion-wrap">
              {/* FAQ 1 */}
              <div className="faq-item active">
                <div className="faq-header">
                  <span>What is your typical project delivery timeline?</span>
                  <svg className="faq-icon-chevron" xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div className="faq-body">
                  For a portfolio or customized showcase site, turnaround is typically 1 to 2 weeks. For full-scale booking platforms like Villas or database-driven SaaS applications, it generally takes 3 to 6 weeks including thorough QA testing.
                </div>
              </div>
              {/* FAQ 2 */}
              <div className="faq-item">
                <div className="faq-header">
                  <span>Who owns the source code and intellectual property?</span>
                  <svg className="faq-icon-chevron" xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div className="faq-body">
                  You own 100% of the code and assets upon project completion. The complete Git repository, production builds, and documentation are handed over directly to you.
                </div>
              </div>
              {/* FAQ 3 */}
              <div className="faq-item">
                <div className="faq-header">
                  <span>Can you build both frontend and backend systems?</span>
                  <svg className="faq-icon-chevron" xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div className="faq-body">
                  Yes, absolutely! I specialize in full-stack architecture — creating pixel-perfect frontend user interfaces with JavaScript and CSS, along with secure Node.js and Express backend REST APIs and database integrations.
                </div>
              </div>
              {/* FAQ 4 */}
              <div className="faq-item">
                <div className="faq-header">
                  <span>Do you provide post-launch maintenance &amp; bug fixes?</span>
                  <svg className="faq-icon-chevron" xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div className="faq-body">
                  Yes! Every project includes a 30-day post-launch warranty where any unexpected bugs or minor adjustments are addressed promptly. Long-term monthly retainer agreements are also available for ongoing feature development.
                </div>
              </div>
              {/* FAQ 5 */}
              <div className="faq-item">
                <div className="faq-header">
                  <span>How do we communicate throughout the development lifecycle?</span>
                  <svg className="faq-icon-chevron" xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div className="faq-body">
                  We can communicate via WhatsApp direct chat for quick updates, Google Meet / Zoom for milestone walkthroughs, and GitHub for code commits and review. You always have full visibility into staging URLs.
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Contact Section ("Let's Build Something Great Together") */}
        <section className="section-padding" id="contact" hidden={page !== '/contact'} style={{ background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div className="contact-grid">
              {/* Left Column */}
              <div className="contact-info-card">
                <div>
                  <span className="section-tag" style={{ marginBottom: 20 }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    Get in Touch
                  </span>
                  <h2 className="contact-highlight-title">Let's build something <span className="gradient-text">great together.</span></h2>
                  <p className="contact-highlight-desc">
                    Have a project in mind like Villas or a custom web application? Fill out the inquiry form or message me directly on WhatsApp. I typically respond within minutes!
                  </p>
                </div>
                <div className="contact-channels-list">
                  {/* WhatsApp */}
                  <div className="channel-item">
                    <div className="channel-icon-box channel-icon-wa">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /></svg>
                    </div>
                    <div>
                      <div className="channel-label">WhatsApp Instant Chat</div>
                      <div className="channel-val">
                        <a href="https://wa.me/917972540923?text=Hi%20Mahesh%2C%20I%20checked%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!" target="_blank" rel="noopener noreferrer" style={{ color: '#25d366' }}>+91 79725 40923 (Click to Chat)</a>
                      </div>
                    </div>
                  </div>
                  {/* Email */}
                  <div className="channel-item">
                    <div className="channel-icon-box channel-icon-mail">
                      <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={20} height={16} x={2} y={4} rx={2} /><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /></svg>
                    </div>
                    <div>
                      <div className="channel-label">Direct Email</div>
                      <div className="channel-val">
                        <a href="mailto:maheshbobade714@gmail.com">maheshbobade714@gmail.com</a>
                      </div>
                    </div>
                  </div>
                  {/* Location */}
                  <div className="channel-item">
                    <div className="channel-icon-box channel-icon-map">
                      <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx={12} cy={10} r={3} /></svg>
                    </div>
                    <div>
                      <div className="channel-label">Location</div>
                      <div className="channel-val">Pune &amp; Chhatrapati Sambhajinagar, Maharashtra, India</div>
                    </div>
                  </div>
                  {/* Availability */}
                  <div className="channel-item">
                    <div className="channel-icon-box channel-icon-status">
                      <svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><polyline points="12 6 12 12 16 14" /></svg>
                    </div>
                    <div>
                      <div className="channel-label">Availability Status</div>
                      <div className="channel-val" style={{ color: '#34d399' }}>Available for freelance &amp; full-time contracts</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Column: Interactive Contact Form */}
              <div className="contact-form-box">
                <form id="contactForm" noValidate>
                  <div className="form-status-msg" id="formStatusMsg" />
                  <div className="form-group-grid">
                    <div className="form-field">
                      <label htmlFor="userName" className="field-label">Your Name *</label>
                      <input type="text" id="userName" name="name" className="field-input" placeholder="e.g. John Doe" required />
                    </div>
                    <div className="form-field">
                      <label htmlFor="userEmail" className="field-label">Email Address *</label>
                      <input type="email" id="userEmail" name="email" className="field-input" placeholder="e.g. john@example.com" required />
                    </div>
                  </div>
                  <div className="form-group-grid">
                    <div className="form-field">
                      <label htmlFor="projectType" className="field-label">Project Type</label>
                      <select id="projectType" name="projectType" className="field-select">
                        <option value="villas">Villas / Real Estate Platform</option>
                        <option value="fullstack">Full-Stack Web Application</option>
                        <option value="api">Backend &amp; RESTful APIs</option>
                        <option value="other">Other Inquiry / Consulting</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label htmlFor="budgetRange" className="field-label">Estimated Budget</label>
                      <select id="budgetRange" name="budgetRange" className="field-select">
                        <option value="standard">Standard Website ($300 - $800)</option>
                        <option value="advanced">Advanced Web App ($800 - $2,500)</option>
                        <option value="enterprise">Full SaaS / Enterprise ($2,500+)</option>
                        <option value="undecided">Flexible / Discuss Later</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="userMessage" className="field-label">Project Details / Message *</label>
                    <textarea id="userMessage" name="message" className="field-textarea" placeholder="Describe your vision, timeline, or features you'd like to build..." required defaultValue={""} />
                  </div>
                  <button type="submit" className="btn btn-primary" id="submitFormBtn" style={{ width: '100%' }}>
                    <span id="btnText">Send Inquiry on WhatsApp</span>
                    <svg id="btnIcon" xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                      <path d="m21.854 2.147-10.94 10.939" />
                    </svg>
                  </button>
                  <button type="button" className="btn btn-secondary" id="emailInquiryBtn" style={{ width: '100%', marginTop: 12 }}>
                    Send Inquiry by Email
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Site Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top-grid">
            <div>
              <div className="brand-logo" style={{ marginBottom: 12 }}>
                <span className="dot" />
                <span>Mahesh Bobade</span>
              </div>
              <p className="footer-brand-desc">
                Full-Stack Software Developer dedicated to building scalable web applications, modern booking platforms, and creative portfolio experiences.
              </p>
              <div className="hero-socials">
                <a href="https://github.com/maheshbobade714-sy" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width={4} height={12} x={2} y={9} /><circle cx={4} cy={4} r={2} /></svg>
                </a>
                <a href="mailto:maheshbobade714@gmail.com" className="social-icon-btn" aria-label="Email">
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect width={20} height={16} x={2} y={4} rx={2} /><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="footer-nav-title">Navigation</h4>
              <ul className="footer-nav-list">
                <li><a href="/">Home</a></li>
                <li><a href="/services">Services</a></li>
                <li><a href="/projects">Featured Projects</a></li>
                <li><a href="/services#process">How We Build</a></li>
                <li><a href="/about">About Mahesh</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-nav-title">Projects</h4>
              <ul className="footer-nav-list">
                <li><a href="/projects" className="open-modal-btn" data-project="villas">Villas Real Estate</a></li>
                <li><a href="/projects" className="open-modal-btn" data-project="brown-mug-cafe">The Brown Mug Cafe</a></li>
                <li><a href="/projects" className="open-modal-btn" data-project="eventsphere">EventSphere</a></li>
                <li><a href="https://github.com/maheshbobade714-sy" target="_blank" rel="noopener noreferrer">GitHub Projects</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-nav-title">Direct Connect</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
                Need a reliable software engineer for your next web platform?
              </p>
              <a href="https://wa.me/917972540923" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#25d366' }} />
                <span>WhatsApp: +91 79725 40923</span>
              </a>
            </div>
          </div>
          <div className="footer-bottom-bar">
            <div>© 2026 Mahesh Bobade. Crafted with passion &amp; modern engineering.</div>
            <div>Software Developer • Node.js • React • Web Architecture</div>
          </div>
        </div>
      </footer>
      {/* Back to Top Floating Button */}
      <button className="back-to-top-btn" id="backToTopBtn" aria-label="Back to Top">
        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
      {/* Interactive Project Preview Modal */}
      <div className="project-modal" id="projectModal" role="dialog" aria-modal="true" aria-hidden="true">
        <div className="modal-backdrop" id="modalBackdrop" />
        <div className="modal-dialog">
          <button className="modal-close-btn" id="modalCloseBtn" aria-label="Close Project Modal">
            <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
          <div className="modal-image-banner">
            <img id="modalImg" src="/assets/villas-project.jpg" alt="Project Visual Preview" />
          </div>
          <div className="modal-content-area">
            <div className="modal-badge-row">
              <span className="project-category" id="modalCategory">Real Estate &amp; Hospitality</span>
              <span className="project-badge-live" id="modalStatusBadge">
                <span className="pulse-dot" />
                <span id="modalStatusText">Live Site</span>
              </span>
            </div>
            <h2 className="modal-title" id="modalTitle">Villas - Luxury Booking Platform</h2>
            <p className="modal-long-desc" id="modalDesc">Detailed description goes here...</p>
            <div className="modal-highlight-box">
              <h4 className="highlight-box-title">Key Architectural Features</h4>
              <ul className="modal-features-list" id="modalFeatures">
                {/* Dynamic features injected by JS */}
              </ul>
            </div>
            <div className="modal-actions-row">
              <a href="https://github.com/maheshbobade714-sy" className="btn btn-secondary" id="modalRepoBtn" target="_blank" rel="noopener noreferrer">
                <span>View GitHub Repository</span>
                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
              </a>
              <a href="#" className="btn btn-secondary" id="modalDemoBtn" target="_blank" rel="noopener noreferrer" hidden>
                <span>Open Live Demo</span>
                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
              </a>
              <a href="/contact" className="btn btn-primary" id="modalContactBtn">
                <span>Inquire About Similar Project</span>
                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </a>
              <button className="btn btn-secondary" id="modalShareBtn">
                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={18} cy={5} r={3} /><circle cx={6} cy={12} r={3} /><circle cx={18} cy={19} r={3} /><line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /><line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /></svg>
                <span>Share Project</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Toast Notification */}
      <div className="toast-notice" id="toastNotice">
        <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-cyan)' }}><polyline points="20 6 9 17 4 12" /></svg>
        <span id="toastText">Message sent successfully!</span>
      </div>
      {/* Main JavaScript File */}
    </div>

  );
}
