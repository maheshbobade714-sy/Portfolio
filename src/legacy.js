/**
 * MAHESH BOBADE - PORTFOLIO INTERACTIVE LOGIC
 * Features: Dark/Light Mode, Scrollspy, Mobile Drawer,
 * Project Filtering, Interactive Modals, FAQ Accordion,
 * Contact Form API with Fallback, Tilt Effect, and Toast Notifications.
 */

export function initializePortfolio() {
  if (window.__mbPortfolioAbort) {
    window.__mbPortfolioAbort.abort();
  }
  const controller = new AbortController();
  const { signal } = controller;
  window.__mbPortfolioAbort = controller;

  // ---------- 1. THEME SWITCHER (Dark / Light) ----------
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const moonIcon = document.getElementById('moonIcon');
  const sunIcon = document.getElementById('sunIcon');
  const htmlRoot = document.documentElement;

  // Retrieve saved preference or default to the Dark Burgundy + Rose Gold theme
  const savedTheme = localStorage.getItem('mb_theme_v3') || 'dark';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
    }, { signal });
  }

  function applyTheme(theme) {
    htmlRoot.setAttribute('data-theme', theme);
    localStorage.setItem('mb_theme_v3', theme);
    if (moonIcon && sunIcon) {
      if (theme === 'dark') {
        moonIcon.style.display = 'block';
        sunIcon.style.display = 'none';
      } else {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
      }
    }
  }

  // ---------- COLOR PALETTE ACCENT SWITCHER ----------
  const paletteBtn = document.getElementById('paletteBtn');
  const paletteDropdown = document.getElementById('paletteDropdown');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const heroImg = document.getElementById('heroImg');

  const paletteNames = {
    burgundy: 'Burgundy & Rose Gold - Default',
    sunset: 'Champagne Gold & Amber',
    violet: 'Plum Violet & Rose',
    sapphire: 'Royal Sapphire & Ice Blue',
    emerald: 'Midnight Emerald'
  };

  const savedPalette = localStorage.getItem('mb_palette_v3') || 'burgundy';
  applyPalette(savedPalette, false);

  if (paletteBtn && paletteDropdown) {
    paletteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      paletteDropdown.classList.toggle('show');
    }, { signal });

    document.addEventListener('click', (e) => {
      if (!paletteDropdown.contains(e.target) && !paletteBtn.contains(e.target)) {
        paletteDropdown.classList.remove('show');
      }
    }, { signal });
  }

  swatchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-palette') || 'burgundy';
      applyPalette(chosen, true);
      if (paletteDropdown) paletteDropdown.classList.remove('show');
    }, { signal });
  });

  function applyPalette(palette, notify = true) {
    htmlRoot.setAttribute('data-palette', palette);
    localStorage.setItem('mb_palette_v3', palette);

    swatchBtns.forEach(btn => {
      if (btn.getAttribute('data-palette') === palette) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (heroImg) {
      if (palette === 'emerald') {
        heroImg.src = '/assets/hero-emerald.jpg';
      } else {
        heroImg.src = '/assets/hero-3d.jpg';
      }
    }

    if (notify) {
      showToast(`Color Theme: ${paletteNames[palette] || palette}`);
    }
  }

  // ---------- 2. STICKY HEADER & SCROLLSPY ----------
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id], footer[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Header background change
    if (siteHeader) {
      if (scrollY > 50) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    // Back-to-top button visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Scrollspy active link detection (only override when hash-based nav links match)
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    if (currentId) {
      const hasHashMatch = Array.from(navLinks).some(link => link.getAttribute('href') === `#${currentId}`);
      if (hasHashMatch) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
      }
    }
  }, { passive: true, signal });

  // Back to top click handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, { signal });
  }

  // ---------- 3. MOBILE MENU DRAWER ----------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (drawerBackdrop) drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (drawerBackdrop) drawerBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu, { signal });
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileMenu, { signal });
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileMenu, { signal });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu, { signal });
  });

  // ---------- 4. PROJECT CATEGORY FILTERING ----------
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterVal = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterVal === 'all' || category === filterVal) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 200);
      }
    });
  }, { signal });

  // ---------- 5. PROJECT DETAILS DATA & INTERACTIVE MODAL ----------
  const projectsData = {
    villas: {
      title: "Aura Luxury Villas & Estates",
      category: "Luxury Villa Reservations",
      status: "Live Demo",
      image: "/assets/villas-project.jpg",
      description: "A luxury villa reservation and content-management application built with Node.js, Express, EJS, and MySQL, with a resilient mock database option.",
      repo: "https://github.com/maheshbobade714-sy/villas",
      demo: "https://villas-murex.vercel.app",
      features: [
        "Villa discovery and reservation experience",
        "Server-rendered pages using EJS and Express",
        "MySQL integration with resilient mock database support",
        "Session-based application features and file uploads",
        "Public demo and source code available"
      ]
    },
    "brown-mug-cafe": {
      title: "The Brown Mug Cafe",
      category: "Cafe & Hospitality",
      status: "Live Demo",
      image: "/assets/brown-mug-cafe-project.jpg",
      description: "A full-stack coffeehouse web application built with React, Vite, Node.js, Express, and MongoDB featuring menu browsing, cart and checkout, table reservations, staff order management, and an owner dashboard.",
      repo: "https://github.com/maheshbobade714-sy/The-Brown-mug-cafe",
      demo: "https://thebrownmugcafe.vercel.app",
      features: [
        "Interactive cafe menu with category filtering, cart drawer, and checkout",
        "Table reservation and contact inquiry workflows",
        "Role-based access for customers, staff order fulfillment, and owner analytics",
        "React Router SPA deployed on Vercel with Render Express API backend",
        "Public demo and source code available"
      ]
    },
    eventsphere: {
      title: "EventSphere — Event Management System",
      category: "Event Management & Booking",
      status: "Live Demo",
      image: "/assets/eventsphere-project.jpg",
      description: "A full-stack event management and ticket reservation platform built with React, Vite, Tailwind CSS, Spring Boot 3 (Java 21), Spring Security JWT authentication, and MongoDB.",
      repo: "https://github.com/abhijitmungase608-bit/event-management-project",
      demo: "https://event-management-project-eta.vercel.app",
      features: [
        "Event search, category filtering, sorting, and live seat availability progress",
        "Instant ticket reservation with server-side capacity validation and booking references",
        "WhatsApp click-to-chat confirmation drafts and inquiry generator",
        "Administrator dashboard with Recharts analytics, event CRUD, and CSV report export",
        "JWT stateless authentication with Spring Security 6 and OpenAPI/Swagger UI"
      ]
    }
  };

  function openProjectModal(projectKey) {
    const data = projectsData[projectKey];
    const modal = document.getElementById('projectModal');
    if (!data || !modal) return;

    const imgEl = document.getElementById('modalImg');
    const categoryEl = document.getElementById('modalCategory');
    const statusTextEl = document.getElementById('modalStatusText');
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDesc');
    const featuresEl = document.getElementById('modalFeatures');
    const repoBtnEl = document.getElementById('modalRepoBtn');
    const demoBtnEl = document.getElementById('modalDemoBtn');

    if (imgEl && imgEl.parentElement) {
      imgEl.parentElement.hidden = !data.image;
    }
    if (imgEl && data.image) {
      imgEl.src = data.image;
      imgEl.alt = data.title;
    }
    if (categoryEl) categoryEl.textContent = data.category;
    if (statusTextEl) statusTextEl.textContent = data.status;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.description;
    if (repoBtnEl) repoBtnEl.href = data.repo;
    if (demoBtnEl) {
      demoBtnEl.hidden = !data.demo;
      if (data.demo) demoBtnEl.href = data.demo;
    }

    // Populate features list
    if (featuresEl) {
      featuresEl.innerHTML = '';
      data.features.forEach(feat => {
        const li = document.createElement('li');
        li.className = 'modal-feature-item';
        li.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span>${feat}</span>
        `;
        featuresEl.appendChild(li);
      });
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.open-modal-btn');
    if (openBtn) {
      e.preventDefault();
      const projectKey = openBtn.getAttribute('data-project') || 'villas';
      openProjectModal(projectKey);
      return;
    }

    if (e.target.closest('#modalCloseBtn') || e.target.closest('#modalBackdrop') || e.target.closest('#modalContactBtn')) {
      closeProjectModal();
      return;
    }

    if (e.target.closest('#modalShareBtn')) {
      const shareUrl = window.location.href;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showToast('Project link copied to clipboard!');
        });
      } else {
        showToast('Link: ' + shareUrl);
      }
    }
  }, { signal });

  // Escape key listener for modal and drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  }, { signal });

  // ---------- 6. FAQ ACCORDION ----------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (!header) return;
    header.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(other => other.classList.remove('active'));

      // Toggle current item
      if (!wasActive) {
        item.classList.add('active');
      }
    }, { signal });
  });

  // ---------- 7. CONTACT FORM SUBMISSION ----------
  const contactForm = document.getElementById('contactForm');
  const formStatusMsg = document.getElementById('formStatusMsg');

  if (contactForm) {
    function getInquiryDetails() {
      const name = document.getElementById('userName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const projectType = document.getElementById('projectType').selectedOptions[0].textContent.trim();
      const budget = document.getElementById('budgetRange').selectedOptions[0].textContent.trim();
      const message = document.getElementById('userMessage').value.trim();

      // Basic validation
      if (!name || !email || !message) {
        showFormMessage('Please fill in all required fields (Name, Email, Message).', 'error');
        return null;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return null;
      }

      return {
        name,
        email,
        projectType,
        budget,
        details: message,
        subject: `Project inquiry from ${name}`,
        message: [
          'Hi Mahesh, I would like to discuss a project.',
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Project type: ${projectType}`,
          `Estimated budget: ${budget}`,
          '',
          'Project details:',
          message
        ].join('\n')
      };
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const details = getInquiryDetails();
      if (!details) return;

      const whatsappUrl = `https://wa.me/917972540923?text=${encodeURIComponent(details.message)}`;
      const whatsappWindow = window.open(whatsappUrl, '_blank');

      if (whatsappWindow) {
        whatsappWindow.opener = null;
        showFormMessage('Your inquiry is ready in WhatsApp. Review it there and tap Send.', 'success');
        showToast('Inquiry opened in WhatsApp.');
      } else {
        showFormMessage('Your browser blocked the WhatsApp window. Please allow pop-ups and try again.', 'error');
      }
    }, { signal });

    const emailInquiryBtn = document.getElementById('emailInquiryBtn');
    if (emailInquiryBtn) {
      emailInquiryBtn.addEventListener('click', async () => {
        const details = getInquiryDetails();
        if (!details) return;

        emailInquiryBtn.disabled = true;
        emailInquiryBtn.textContent = 'Sending Inquiry...';
        try {
          const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(details)
          });
          const contentType = response.headers.get('content-type') || '';
          const result = contentType.includes('application/json') ? await response.json() : {};

          if (!response.ok) {
            throw new Error(result.message || 'Email service is unavailable right now. Please use WhatsApp or direct email.');
          }

          showFormMessage('Your inquiry was sent by email. Mahesh will get back to you soon.', 'success');
          showToast('Inquiry sent by email.');
          contactForm.reset();
        } catch (err) {
          showFormMessage(err.message || 'Unable to send your inquiry. Please try again or use WhatsApp.', 'error');
        } finally {
          emailInquiryBtn.disabled = false;
          emailInquiryBtn.textContent = 'Send Inquiry by Email';
        }
      }, { signal });
    }
  }

  function showFormMessage(text, type) {
    if (!formStatusMsg) return;
    formStatusMsg.textContent = text;
    formStatusMsg.className = `form-status-msg ${type}`;
    formStatusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ---------- 8. TOAST NOTIFICATION UTILITY ----------
  const toastNotice = document.getElementById('toastNotice');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  function showToast(message) {
    if (!toastNotice || !toastText) return;
    toastText.textContent = message;
    toastNotice.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 3500);
  }

  // ---------- 9. 3D CARD INTERACTIVE TILT EFFECT ----------
  const heroCard = document.querySelector('.hero-image-card');
  if (heroCard && window.innerWidth > 992) {
    heroCard.addEventListener('mousemove', (e) => {
      const rect = heroCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      heroCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }, { signal });

    heroCard.addEventListener('mouseleave', () => {
      heroCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }, { signal });
  }

  console.log('🌟 Mahesh Bobade Portfolio initialized smoothly.');
  return () => controller.abort();
}
