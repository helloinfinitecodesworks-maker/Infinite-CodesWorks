/* ==========================================================================
   INFINITE CODESWORKS — MAIN INTERACTION SCRIPT
   Preloader, Header, Mobile Drawer, Slider, Contact Validation & Back-to-Top
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Branded Preloader */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const skipBtn = document.getElementById('preloaderSkip');

    function revealSite() {
      document.body.classList.add('is-ready');
      if (preloader) {
        preloader.classList.add('is-hidden');
        setTimeout(() => {
          preloader.setAttribute('aria-hidden', 'true');
        }, 620);
      }
    }

    if (!preloader || prefersReducedMotion) {
      revealSite();
      return;
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', revealSite);
    }

    const timer = window.setTimeout(revealSite, 1380);
    window.addEventListener('load', () => {
      window.clearTimeout(timer);
      window.setTimeout(revealSite, 900);
    });
  }

  /* 2. Sticky Header & Scroll-Spy Active Nav Link */
  function initHeaderAndScrollSpy() {
    const header = document.getElementById('siteHeader');
    const navLinks = document.querySelectorAll('.primary-nav .nav-link');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }

      const probe = y + 140;
      let currentId = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= probe) {
          currentId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 3. Mobile Drawer */
  function initMobileDrawer() {
    const toggle = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    const closeBtn = document.getElementById('mobileClose');
    const backdrop = document.getElementById('mobileBackdrop');
    const links = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-footer a');

    if (!toggle || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
    }

    toggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    links.forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  /* 4. Service Links Pre-fill Project Type */
  function initServiceLinks() {
    const select = document.getElementById('projectType');
    if (!select) return;
    document.querySelectorAll('[data-service]').forEach((link) => {
      link.addEventListener('click', () => {
        const service = link.getAttribute('data-service');
        if (service) select.value = service;
      });
    });
  }

  /* 5. Testimonials Slider */
  function initTestimonialSlider() {
    const viewport = document.getElementById('testimonialViewport');
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');

    if (!track || !viewport || !dotsContainer) return;

    const cards = Array.from(track.querySelectorAll('.testimonial-card'));
    let currentIndex = 0;
    let pointerStartX = 0;

    function cardsPerView() {
      return window.innerWidth <= 960 ? 1 : 2;
    }

    function maxIndex() {
      return Math.max(0, cards.length - cardsPerView());
    }

    function buildDots() {
      const count = maxIndex() + 1;
      dotsContainer.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `slider-dot${i === currentIndex ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateSlider();
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateSlider() {
      const max = maxIndex();
      if (currentIndex > max) currentIndex = 0;
      if (currentIndex < 0) currentIndex = max;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = window.innerWidth <= 960 ? 0 : 24;
      const offset = currentIndex * (cardWidth + gap);
      track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      const dots = dotsContainer.querySelectorAll('.slider-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentIndex);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex -= 1;
        updateSlider();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex += 1;
        updateSlider();
      });
    }

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        currentIndex += 1;
        updateSlider();
      } else if (e.key === 'ArrowLeft') {
        currentIndex -= 1;
        updateSlider();
      }
    });

    viewport.addEventListener('pointerdown', (e) => {
      pointerStartX = e.clientX;
    });

    viewport.addEventListener('pointerup', (e) => {
      const diff = e.clientX - pointerStartX;
      if (Math.abs(diff) > 48) {
        currentIndex += diff < 0 ? 1 : -1;
        updateSlider();
      }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildDots();
        updateSlider();
      }, 120);
    });

    buildDots();
    updateSlider();
  }

  /* 6. Contact Form Validation & Clear Submission Feedback */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    if (!form || !feedback) return;

    const fields = {
      fullName: {
        el: document.getElementById('fullName'),
        err: document.getElementById('fullNameError'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.'),
      },
      emailAddress: {
        el: document.getElementById('emailAddress'),
        err: document.getElementById('emailAddressError'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
            ? ''
            : 'Please enter a valid email address.',
      },
      projectType: {
        el: document.getElementById('projectType'),
        err: document.getElementById('projectTypeError'),
        validate: (v) => (v ? '' : 'Please select a project type.'),
      },
      budget: {
        el: document.getElementById('budget'),
        err: document.getElementById('budgetError'),
        validate: (v) => (v ? '' : 'Please select an estimated budget.'),
      },
      projectDetails: {
        el: document.getElementById('projectDetails'),
        err: document.getElementById('projectDetailsError'),
        validate: (v) =>
          v.trim().length >= 12 ? '' : 'Please share at least a brief sentence about your project.',
      },
    };

    function validateField(key) {
      const f = fields[key];
      if (!f || !f.el || !f.err) return true;
      const msg = f.validate(f.el.value);
      f.err.textContent = msg;
      f.el.closest('.form-group')?.classList.toggle('is-invalid', Boolean(msg));
      return !msg;
    }

    Object.keys(fields).forEach((key) => {
      const f = fields[key];
      if (!f.el) return;
      f.el.addEventListener('blur', () => validateField(key));
      f.el.addEventListener('input', () => {
        if (f.el.closest('.form-group')?.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      let firstInvalid = null;

      Object.keys(fields).forEach((key) => {
        const ok = validateField(key);
        if (!ok) {
          isValid = false;
          if (!firstInvalid) firstInvalid = fields[key].el;
        }
      });

      if (!isValid) {
        feedback.hidden = false;
        feedback.className = 'form-feedback is-error';
        feedback.textContent = 'Please review the highlighted fields before sending your message.';
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = fields.fullName.el.value.trim();
      const email = fields.emailAddress.el.value.trim();
      const type = fields.projectType.el.value;
      const budget = fields.budget.el.value;
      const details = fields.projectDetails.el.value.trim();

      const subject = encodeURIComponent(`Project Inquiry: ${type} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nProject Type: ${type}\nBudget: ${budget}\n\nProject Details:\n${details}`
      );
      const mailtoHref = `mailto:hello.infinitecodesworks@gmail.com?subject=${subject}&body=${body}`;

      feedback.hidden = false;
      feedback.className = 'form-feedback is-success';
      feedback.innerHTML =
        `Thank you, ${name.replace(/</g, '&lt;').replace(/>/g, '&gt;')}. Your inquiry is validated and ready to send. ` +
        `<a href="${mailtoHref}">Open in your email app</a> to deliver it directly to hello.infinitecodesworks@gmail.com, or call +91 63528 65904.`;

      form.reset();
    });
  }

  /* 7. Back-to-Top Buttons & Year */
  function initBackToTopAndYear() {
    const floatBtn = document.getElementById('floatingTopBtn');
    const footerBtn = document.getElementById('footerBackToTop');
    const yearEl = document.getElementById('currentYear');

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    function scrollTop() {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }

    if (floatBtn) {
      floatBtn.addEventListener('click', scrollTop);
      window.addEventListener(
        'scroll',
        () => {
          floatBtn.classList.toggle('is-visible', window.scrollY > 520);
        },
        { passive: true }
      );
    }

    if (footerBtn) {
      footerBtn.addEventListener('click', scrollTop);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initHeaderAndScrollSpy();
    initMobileDrawer();
    initServiceLinks();
    initTestimonialSlider();
    initContactForm();
    initBackToTopAndYear();
  });
})();
