/* ==========================================================================
   BEYOND THE CODE — SARANYA
   Interactive behavior: navigation, skill dossier, project case notes modal,
   scroll reveals, parallax, custom cursor, clipboard copy & contact form.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     Skill Dossier Data
     ------------------------------------------------------------------------ */
  const SKILLS_DATA = {
    html: {
      index: 'SKILL 01 / 06',
      category: 'Frontend',
      title: 'HTML',
      desc: 'Building accessible, well-structured document foundations using semantic HTML5 landmarks, clean heading hierarchies, and screen-reader-friendly controls.',
      chips: ['Semantic Elements', 'ARIA & Accessibility', 'Structured Forms', 'Clean Markup'],
      projects: 'Smart Placement Preparation Portal, Smart Campus Navigation & WeatherWise'
    },
    css: {
      index: 'SKILL 02 / 06',
      category: 'Frontend',
      title: 'CSS',
      desc: 'Crafting editorial typography systems, responsive CSS Grid and Flexbox layouts, fluid sizing from 360px to desktop, and expressive motion that respects reduced-motion settings.',
      chips: ['CSS Grid & Flexbox', 'Fluid Typography', 'Custom Properties', 'Responsive Design'],
      projects: 'Portfolio System, Smart Placement Preparation Portal & WeatherWise'
    },
    javascript: {
      index: 'SKILL 03 / 06',
      category: 'Frontend',
      title: 'JavaScript',
      desc: 'Bringing interfaces to life with vanilla ES6+ state management, DOM interactions, accessible modals, form validation, and asynchronous API integration concepts.',
      chips: ['DOM Manipulation', 'ES6+ Modules', 'Form Validation', 'Interactive State'],
      projects: 'Smart Campus Navigation, WeatherWise & Smart Placement Preparation Portal'
    },
    java: {
      index: 'SKILL 04 / 06',
      category: 'Language',
      title: 'Java',
      desc: 'Applying strong object-oriented programming principles, data structures, and clean modular logic to solve algorithmic challenges and structure backend-ready workflows.',
      chips: ['OOP Principles', 'Data Structures', 'Problem Solving', 'Structured Logic'],
      projects: 'Smart Placement Preparation Portal & Academic Software Engineering Labs'
    },
    python: {
      index: 'SKILL 05 / 06',
      category: 'Language',
      title: 'Python',
      desc: 'Writing readable, adaptable scripts for rapid prototyping, data processing, algorithmic exploration, and foundational AI and computer-vision experiments.',
      chips: ['Clean Scripting', 'AI / ML Concepts', 'Computer Vision', 'Rapid Prototyping'],
      projects: 'AI Sign Language Translator & Analytical Problem-Solving Tasks'
    },
    cloud: {
      index: 'SKILL 06 / 06',
      category: 'Cloud',
      title: 'Cloud Computing',
      desc: 'Exploring how modern applications deploy, scale, and remain reliable in the cloud—covering virtualization, storage fundamentals, compute models, and service architectures.',
      chips: ['Cloud Fundamentals', 'Deployment Models', 'Scalability Basics', 'Service Architecture'],
      projects: 'WeatherWise Cloud API Concepts & Ongoing Cloud Engineering Study'
    }
  };

  /* ------------------------------------------------------------------------
     Project Case Notes Data (zero invented external URLs)
     ------------------------------------------------------------------------ */
  const PROJECTS_ORDER = ['sign-language', 'placement', 'campus', 'weatherwise'];

  const PROJECTS_DATA = {
    'sign-language': {
      num: '01',
      category: 'AI · Accessibility',
      title: 'AI Sign Language Translator',
      image: 'assets/project-sign-language.jpg',
      width: 1344,
      height: 756,
      alt: 'Sculptural warm cream geometric hand reaching upward surrounded by glowing acid lime motion-tracking arcs',
      summary: 'An assistive technology project aimed at interpreting hand gestures and sign language cues into clear, readable text in real time—helping bridge everyday communication barriers.',
      highlights: [
        'Focuses on landmark tracking and gesture classification concepts powered by Python.',
        'Prioritizes low-friction readability and high-contrast output for accessible everyday use.',
        'Explores how real-time vision pipelines can translate continuous gestures reliably.'
      ],
      tags: ['Python', 'Computer Vision', 'AI / ML', 'Accessibility']
    },
    placement: {
      num: '02',
      category: 'Web Platform · Education',
      title: 'Smart Placement Preparation Portal',
      image: 'assets/project-placement.jpg',
      width: 864,
      height: 1152,
      alt: 'Ascending minimalist warm cream architectural staircase framed in dark charcoal leading to a luminous acid lime cube',
      summary: 'A structured campus-readiness portal that organizes aptitude practice, coding milestones, and interview preparation into one calm, navigable workspace for students.',
      highlights: [
        'Brings fragmented study checklists into clear topic-by-topic preparation tracks.',
        'Combines semantic web layout with object-oriented logic planning in Java.',
        'Designed around mobile-first reading so students can revise smoothly on any screen.'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Java']
    },
    campus: {
      num: '03',
      category: 'Campus Tech · Wayfinding',
      title: 'Smart Campus Navigation',
      image: 'assets/project-campus.jpg',
      width: 1344,
      height: 756,
      alt: 'Isometric architectural campus model in cream and charcoal on deep forest green with an acid lime navigation path',
      summary: 'An interactive campus wayfinding interface built to help newcomers, students, and visitors locate academic blocks, labs, auditoriums, and essentials without confusion.',
      highlights: [
        'Structured around clear visual hierarchy and landmark-first directional cues.',
        'Interactive JavaScript state handles route previews and building selection cleanly.',
        'Responsive design keeps navigation usable while walking between classes on mobile.'
      ],
      tags: ['JavaScript', 'Wayfinding UX', 'HTML / CSS', 'Interactive Maps']
    },
    weatherwise: {
      num: '04',
      category: 'Utility App · Climate UI',
      title: 'WeatherWise',
      image: 'assets/project-weatherwise.jpg',
      width: 1024,
      height: 1024,
      alt: 'Frosted glass sphere containing clouds suspended over calm dark charcoal water with an acid lime horizon beam',
      summary: 'A minimalist forecasting interface emphasizing atmospheric clarity—surfacing live conditions, temperature trends, and quick daily advisories without dashboard clutter.',
      highlights: [
        'Editorial typographic hierarchy highlights the most actionable weather metrics first.',
        'Architected for clean cloud API integration patterns and graceful fallback states.',
        'Balanced dark-mode aesthetic built for legibility in bright or low-light environments.'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Cloud APIs']
    }
  };

  /* ------------------------------------------------------------------------
     Utility: Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Scroll Progress & Animated Nav Indicator
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const navList = document.getElementById('desktop-nav-list');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navIndicator = document.querySelector('.nav-indicator');
  const sections = ['about', 'skills', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function moveNavIndicator(activeLink) {
    if (!navIndicator || !navList) return;
    if (!activeLink) {
      navIndicator.style.opacity = '0';
      return;
    }
    const listRect = navList.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const leftOffset = linkRect.left - listRect.left - navList.clientLeft;
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${Math.max(0, leftOffset)}px)`;
    navIndicator.style.opacity = '1';
  }

  function updateActiveNav() {
    const scrollY = window.scrollY;
    const viewportMid = scrollY + window.innerHeight * 0.34;
    let activeId = '';

    for (const sec of sections) {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (viewportMid >= top && viewportMid < bottom) {
        activeId = sec.id;
        break;
      }
    }

    // Handle reaching very bottom of document
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
      activeId = 'contact';
    }

    let activeLink = null;
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === activeId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
        activeLink = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });

    moveNavIndicator(activeLink);
  }

  function handleScroll() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
    updateActiveNav();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => {
    const currentActive = navLinks.find((l) => l.classList.contains('is-active'));
    moveNavIndicator(currentActive);
  });
  handleScroll();

  /* ------------------------------------------------------------------------
     Responsive Mobile Menu Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const menuToggleText = menuToggle ? menuToggle.querySelector('.menu-toggle-text') : null;

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (menuToggleText) menuToggleText.textContent = isOpen ? 'Close' : 'Menu';

    if (isOpen) {
      mobileMenu.hidden = false;
      mobileMenu.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      if (mobileNavLinks[0]) mobileNavLinks[0].focus();
    } else {
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      window.setTimeout(() => {
        if (!mobileMenu.classList.contains('is-open')) {
          mobileMenu.hidden = true;
        }
      }, prefersReducedMotion ? 0 : 320);
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!expanded);
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal-up'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Interactive Hero Subtle Parallax (Fine Pointer Only)
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    const heroSection = document.getElementById('hero');
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    if (heroSection && parallaxEls.length) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || '0.02');
          el.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Custom Subtle Cursor (Desktop Fine Pointer + Motion Allowed)
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const label = ring ? ring.querySelector('.cursor-label') : null;

    if (dot && ring) {
      document.body.classList.add('has-custom-cursor');
      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      });

      function animateRing() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        requestAnimationFrame(animateRing);
      }
      requestAnimationFrame(animateRing);

      const interactiveSelector = 'a, button, input, select, textarea, [data-cursor]';

      document.addEventListener('mouseover', (e) => {
        const target = e.target.closest(interactiveSelector);
        if (!target) return;
        const cursorText = target.dataset.cursor;
        if (cursorText && label) {
          label.textContent = cursorText;
          ring.classList.add('is-labeled');
          ring.classList.remove('is-hover');
        } else {
          ring.classList.add('is-hover');
          ring.classList.remove('is-labeled');
        }
      });

      document.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactiveSelector)) {
          ring.classList.remove('is-hover', 'is-labeled');
          if (label) label.textContent = '';
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Skills Matrix & Live Dossier
     ------------------------------------------------------------------------ */
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const dossier = document.getElementById('skill-dossier');
  const dossierIndex = document.getElementById('dossier-index');
  const dossierCategory = document.getElementById('dossier-category');
  const dossierTitle = document.getElementById('dossier-title');
  const dossierDesc = document.getElementById('dossier-desc');
  const dossierChips = document.getElementById('dossier-chips');
  const dossierProjects = document.getElementById('dossier-projects');

  function selectSkill(key) {
    const info = SKILLS_DATA[key];
    if (!info || !dossier) return;

    skillCards.forEach((card) => {
      const isSelected = card.dataset.skill === key;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });

    dossier.classList.add('is-swapping');
    window.setTimeout(() => {
      if (dossierIndex) dossierIndex.textContent = info.index;
      if (dossierCategory) dossierCategory.textContent = info.category;
      if (dossierTitle) dossierTitle.textContent = info.title;
      if (dossierDesc) dossierDesc.textContent = info.desc;
      if (dossierProjects) dossierProjects.textContent = info.projects;
      if (dossierChips) {
        dossierChips.innerHTML = '';
        info.chips.forEach((chip) => {
          const li = document.createElement('li');
          li.textContent = chip;
          dossierChips.appendChild(li);
        });
      }
      dossier.classList.remove('is-swapping');
    }, prefersReducedMotion ? 0 : 120);
  }

  skillCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectSkill(card.dataset.skill);
    });
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      filterChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      let firstVisibleSkill = null;
      skillCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-filtered-out', !matches);
        if (matches && !firstVisibleSkill) firstVisibleSkill = card.dataset.skill;
      });

      if (firstVisibleSkill) {
        selectSkill(firstVisibleSkill);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Project Case Notes Modal (Focus-Safe & Keyboard Accessible)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
  const modalClose = document.getElementById('modal-close');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalNum = document.getElementById('modal-num');
  const modalCategory = document.getElementById('modal-category');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');

  let activeProjectKey = null;
  let lastFocusedTrigger = null;

  function renderModal(key) {
    const data = PROJECTS_DATA[key];
    if (!data) return;
    activeProjectKey = key;

    if (modalNum) modalNum.textContent = data.num;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalImage) {
      modalImage.src = data.image;
      modalImage.width = data.width;
      modalImage.height = data.height;
      modalImage.alt = data.alt;
    }
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSummary) modalSummary.textContent = data.summary;

    if (modalHighlights) {
      modalHighlights.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
      });
    }

    if (modalTags) {
      modalTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        modalTags.appendChild(li);
      });
    }
  }

  function openModal(key, triggerEl) {
    if (!modal || !PROJECTS_DATA[key]) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderModal(key);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger.dataset.openModal, trigger);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (modalPrev) {
    modalPrev.addEventListener('click', () => {
      const idx = PROJECTS_ORDER.indexOf(activeProjectKey);
      const prevIdx = (idx - 1 + PROJECTS_ORDER.length) % PROJECTS_ORDER.length;
      renderModal(PROJECTS_ORDER[prevIdx]);
      if (modalPanel) modalPanel.scrollTop = 0;
    });
  }

  if (modalNext) {
    modalNext.addEventListener('click', () => {
      const idx = PROJECTS_ORDER.indexOf(activeProjectKey);
      const nextIdx = (idx + 1) % PROJECTS_ORDER.length;
      renderModal(PROJECTS_ORDER[nextIdx]);
      if (modalPanel) modalPanel.scrollTop = 0;
    });
  }

  // Global keyboard handler (Esc closes menu/modal; trap Tab inside modal)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeModal();
      } else if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
      return;
    }

    if (e.key === 'Tab' && modal && !modal.hidden) {
      const focusable = Array.from(
        modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Contact Placeholders & Form Validation
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailPlaceholder = document.getElementById('email-placeholder');

  if (copyEmailBtn && emailPlaceholder) {
    copyEmailBtn.addEventListener('click', async () => {
      const text = emailPlaceholder.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast('Email address copied to clipboard');
      } catch {
        showToast('Email: ' + text);
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('sender-name');
      const emailInput = document.getElementById('sender-email');
      const messageInput = document.getElementById('sender-message');
      const errName = document.getElementById('error-name');
      const errEmail = document.getElementById('error-email');
      const errMsg = document.getElementById('error-message');

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();

      errName.textContent = '';
      errEmail.textContent = '';
      errMsg.textContent = '';
      formFeedback.textContent = '';

      let isValid = true;
      let firstInvalid = null;

      if (nameVal.length < 2) {
        errName.textContent = 'Please enter your name.';
        isValid = false;
        firstInvalid = firstInvalid || nameInput;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        errEmail.textContent = 'Please enter a valid email address.';
        isValid = false;
        firstInvalid = firstInvalid || emailInput;
      }

      if (msgVal.length < 10) {
        errMsg.textContent = 'Please share a brief message (at least 10 characters).';
        isValid = false;
        firstInvalid = firstInvalid || messageInput;
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const topicVal = document.getElementById('sender-topic').value;
      formFeedback.textContent = `Thanks, ${nameVal}! Your "${topicVal}" note has been validated locally. Connect this form to your preferred email service when deploying.`;
      contactForm.reset();
      showToast('Message validated — demo mode ready to connect');
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
