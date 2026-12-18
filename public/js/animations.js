/* ==========================================================================
   INFINITE CODESWORKS — ANIMATIONS MODULE
   Vanilla JS + Intersection Observer API + Ambient Infinity Canvas
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Scroll Progress Bar */
  function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;

    let ticking = false;
    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* 2. Intersection Observer Reveals */
  function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* 3. Process Timeline Progressive Reveal */
  function initTimelineProgress() {
    const timeline = document.getElementById('processTimeline');
    if (!timeline) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      timeline.classList.add('is-inview');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timeline.classList.add('is-inview');
            observer.unobserve(timeline);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(timeline);
  }

  /* 4. Animated Counters */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    function animateCounter(el) {
      const target = Number(el.getAttribute('data-target')) || 0;
      if (prefersReducedMotion) {
        el.textContent = String(target);
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* 5. Subtle Parallax Motion on Hero Accents */
  function initParallax() {
    if (prefersReducedMotion) return;
    const nodes = document.querySelectorAll('[data-parallax]');
    if (!nodes.length) return;

    let ticking = false;
    function applyParallax() {
      const y = window.scrollY;
      if (y <= window.innerHeight * 1.4) {
        nodes.forEach((node) => {
          const factor = parseFloat(node.getAttribute('data-parallax')) || 0.08;
          node.style.transform = `translate3d(0, ${(y * factor).toFixed(2)}px, 0)`;
        });
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(applyParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* 6. Interactive Spotlight Cursor on Service Cards */
  function initCardSpotlights() {
    if (prefersReducedMotion) return;
    const cards = document.querySelectorAll('[data-spotlight]');
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
        card.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
      });
    });
  }

  /* 7. Ambient Infinity Ribbon Canvas (Hero Background) */
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let phase = 0;
    let isVisible = true;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawLemniscate(cx, cy, scaleX, scaleY, rotation, strokeStyle, lineWidth, offsetPhase) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.beginPath();

      const steps = 160;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2 + offsetPhase;
        const denom = 1 + Math.sin(t) * Math.sin(t);
        const x = (scaleX * Math.cos(t)) / denom;
        const y = (scaleY * Math.sin(t) * Math.cos(t)) / denom;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    }

    function render() {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);
      phase += 0.0022;

      const cx = width * 0.62;
      const cy = height * 0.48;
      const base = Math.min(width, height) * 0.44;

      drawLemniscate(
        cx,
        cy,
        base * 1.15,
        base * 0.92,
        Math.sin(phase) * 0.05 - 0.14,
        'rgba(56, 107, 255, 0.075)',
        1.25,
        0
      );

      drawLemniscate(
        cx,
        cy,
        base * 0.96,
        base * 0.72,
        Math.cos(phase * 0.9) * 0.04 + 0.08,
        'rgba(0, 0, 0, 0.045)',
        1,
        0.4
      );

      drawLemniscate(
        cx,
        cy,
        base * 1.32,
        base * 1.05,
        Math.sin(phase * 0.65) * 0.03 - 0.05,
        'rgba(130, 87, 255, 0.06)',
        1,
        0.9
      );

      rafId = requestAnimationFrame(render);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              cancelAnimationFrame(rafId);
              rafId = requestAnimationFrame(render);
            } else {
              cancelAnimationFrame(rafId);
            }
          });
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(canvas);
    }

    rafId = requestAnimationFrame(render);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initScrollReveals();
    initTimelineProgress();
    initCounters();
    initParallax();
    initCardSpotlights();
    initHeroCanvas();
  });
})();
