/* ==========================================================================
   INFINITE CODESWORKS — PORTFOLIO MODULE
   Easy-to-edit project catalog, JS filtering, and preview/details modal.
   Replace entries in `PORTFOLIO_PROJECTS` with real client case studies anytime.
   ========================================================================== */

(function () {
  'use strict';

  const PORTFOLIO_PROJECTS = [
    {
      id: 'solis-architecture',
      title: 'Atelier Solis — Architectural Studio',
      category: 'websites',
      categoryLabel: 'Websites',
      year: 'Sample Project',
      shortDesc:
        'A minimalist editorial website concept designed for an architecture practice, emphasizing spatial photography rhythm, fluid scroll transitions, and clear inquiry flows.',
      fullSummary:
        'Illustrative website concept demonstrating how Infinite CodesWorks combines Swiss typographic structure, generous negative space, and fast semantic markup to showcase high-value creative services.',
      deliverables: [
        'Responsive multi-section brand website',
        'Editorial typography & grid system',
        'Scroll-triggered image & text reveals',
        'SEO metadata & inquiry form UX',
      ],
      stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Intersection Observer'],
      theme: 'alabaster',
      mockupType: 'editorial',
      previewNote: 'Demo concept preview — replace with live project URL when published.',
    },
    {
      id: 'pulseboard-analytics',
      title: 'MetricLoop — Operations Web App',
      category: 'applications',
      categoryLabel: 'Applications',
      year: 'Sample Project',
      shortDesc:
        'A focused dark-mode web application interface for tracking projects, sprint velocity, and team deliverables with clear visual hierarchy.',
      fullSummary:
        'Illustrative application concept showing clean information density, tabular KPI formatting, accessible dark contrast, and modular dashboard components designed for everyday operational speed.',
      deliverables: [
        'Dark-mode dashboard architecture',
        'Tabular numeric alignment & charts',
        'Role-ready navigation structure',
        'Responsive tablet & mobile views',
      ],
      stack: ['Custom Web App', 'REST API Ready', 'CSS Grid', 'Modular JS'],
      theme: 'obsidian',
      mockupType: 'dashboard',
      previewNote: 'Demo concept preview — replace with live app URL when published.',
    },
    {
      id: 'kora-storefront',
      title: 'Kora Goods — E-commerce Experience',
      category: 'websites',
      categoryLabel: 'Websites',
      year: 'Sample Project',
      shortDesc:
        'A calm, high-clarity online storefront concept structured around product discovery, quick filtering, and distraction-free checkout flows.',
      fullSummary:
        'Illustrative commerce concept showcasing how clean card proportions, subtle hover motion, and crisp price hierarchy elevate conversion across desktop and mobile shoppers.',
      deliverables: [
        'Catalog layout & category filtering',
        'Product detail presentation template',
        'Mobile-first cart & checkout UX',
        'Performance-tuned media framing',
      ],
      stack: ['Semantic HTML', 'Modern CSS', 'E-commerce UX', 'Accessible Forms'],
      theme: 'slate',
      mockupType: 'commerce',
      previewNote: 'Demo concept preview — replace with live store URL when published.',
    },
    {
      id: 'infinity-design-system',
      title: 'NovaUI — Component Design System',
      category: 'uiux',
      categoryLabel: 'UI/UX Design',
      year: 'Sample Project',
      shortDesc:
        'A cohesive UI/UX token system covering typography scales, color roles, button states, inputs, and accessible contrast rules for scaling teams.',
      fullSummary:
        'Illustrative UI/UX design system concept designed to unify visual identity across marketing websites and software applications while accelerating frontend handoffs.',
      deliverables: [
        'Color, spacing & type token library',
        'Interactive state specifications',
        'Component accessibility audit rules',
        'Developer-ready CSS custom properties',
      ],
      stack: ['Design Systems', 'WCAG AA Contrast', 'UI Prototyping', 'CSS Variables'],
      theme: 'violet',
      mockupType: 'designsystem',
      previewNote: 'Demo concept preview — replace with Figma or live docs URL when ready.',
    },
    {
      id: 'taskflow-portal',
      title: 'ClientDesk — Client Collaboration Portal',
      category: 'applications',
      categoryLabel: 'Applications',
      year: 'Sample Project',
      shortDesc:
        'A streamlined custom software concept for managing project milestones, approvals, invoices, and direct client communication in one place.',
      fullSummary:
        'Illustrative custom software portal built to replace fragmented email threads with transparent milestone tracking, clean file previews, and structured review feedback.',
      deliverables: [
        'Milestone timeline & approval view',
        'Client onboarding checklist workflow',
        'Document & asset feedback states',
        'Responsive desktop-to-phone UX',
      ],
      stack: ['Custom Software', 'SPA-ready UX', 'API Integration', 'Clean UI'],
      theme: 'cobalt',
      mockupType: 'portal',
      previewNote: 'Demo concept preview — replace with live portal URL when published.',
    },
    {
      id: 'verve-product-ux',
      title: 'Verve — Mobile-First Product Interface',
      category: 'uiux',
      categoryLabel: 'UI/UX Design',
      year: 'Sample Project',
      shortDesc:
        'A refined mobile and web onboarding experience focused on progressive disclosure, clear microcopy, and effortless thumb-friendly navigation.',
      fullSummary:
        'Illustrative UI/UX case concept demonstrating clean interaction pacing, clear empty/success states, and visual harmony between brand personality and functional simplicity.',
      deliverables: [
        'User journey & onboarding flow maps',
        'High-fidelity mobile & desktop screens',
        'Interactive prototype transitions',
        'Micro-interaction timing specs',
      ],
      stack: ['UI/UX Design', 'Wireframing', 'Motion Specs', 'Mobile-First'],
      theme: 'graphite',
      mockupType: 'mobileux',
      previewNote: 'Demo concept preview — replace with interactive prototype URL when ready.',
    },
  ];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMockup(project) {
    if (project.mockupType === 'dashboard') {
      return `
        <div class="mockup-stage mockup-stage--${escapeHtml(project.theme)}">
          <div class="mockup-browser mockup-browser--dark">
            <div class="mockup-chrome">
              <span class="chrome-dot"></span><span class="chrome-dot"></span><span class="chrome-dot"></span>
              <span class="chrome-bar"></span>
            </div>
            <div class="mockup-screen">
              <div class="mk-nav">
                <span>MetricLoop</span>
                <div class="mk-links"><span>Overview</span><span>Projects</span><span>Reports</span></div>
              </div>
              <div class="mk-kpi-row">
                <div class="mk-kpi"><div class="mk-kpi-val">24</div><div class="mk-kpi-lbl">Active tasks</div></div>
                <div class="mk-kpi"><div class="mk-kpi-val">98%</div><div class="mk-kpi-lbl">On schedule</div></div>
                <div class="mk-kpi"><div class="mk-kpi-val">12</div><div class="mk-kpi-lbl">Milestones</div></div>
              </div>
              <div class="mk-chart" aria-hidden="true">
                <div class="mk-bar" style="height: 44%"></div>
                <div class="mk-bar" style="height: 68%"></div>
                <div class="mk-bar" style="height: 55%"></div>
                <div class="mk-bar" style="height: 82%"></div>
                <div class="mk-bar" style="height: 70%"></div>
                <div class="mk-bar" style="height: 92%"></div>
                <div class="mk-bar" style="height: 78%"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.mockupType === 'commerce') {
      return `
        <div class="mockup-stage mockup-stage--${escapeHtml(project.theme)}">
          <div class="mockup-browser">
            <div class="mockup-chrome">
              <span class="chrome-dot"></span><span class="chrome-dot"></span><span class="chrome-dot"></span>
              <span class="chrome-bar"></span>
            </div>
            <div class="mockup-screen">
              <div class="mk-nav">
                <span>KORA GOODS</span>
                <div class="mk-links"><span>Shop</span><span>Collections</span><span>Cart (2)</span></div>
              </div>
              <div class="mk-store-grid">
                <div class="mk-product">
                  <div class="mk-product-img"></div>
                  <div><div class="mk-product-name">Minimal Desk Lamp</div><div class="mk-product-price">$145</div></div>
                </div>
                <div class="mk-product">
                  <div class="mk-product-img" style="background: linear-gradient(135deg, #c7d4f7, #e4e9fa);"></div>
                  <div><div class="mk-product-name">Canvas Tote</div><div class="mk-product-price">$68</div></div>
                </div>
                <div class="mk-product">
                  <div class="mk-product-img" style="background: linear-gradient(135deg, #d7d0f5, #eeeaf9);"></div>
                  <div><div class="mk-product-name">Ceramic Vessel</div><div class="mk-product-price">$92</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.mockupType === 'designsystem') {
      return `
        <div class="mockup-stage mockup-stage--${escapeHtml(project.theme)}">
          <div class="mockup-browser mockup-browser--dark">
            <div class="mockup-chrome">
              <span class="chrome-dot"></span><span class="chrome-dot"></span><span class="chrome-dot"></span>
              <span class="chrome-bar"></span>
            </div>
            <div class="mockup-screen">
              <div class="mk-nav">
                <span>NovaUI Foundations</span>
                <div class="mk-links"><span>Tokens</span><span>Components</span><span>Type</span></div>
              </div>
              <div class="mk-tokens">
                <div class="mk-swatch" style="background: #000000; border: 1px solid rgba(255,255,255,0.2);"></div>
                <div class="mk-swatch" style="background: #ffffff;"></div>
                <div class="mk-swatch" style="background: #386bff;"></div>
                <div class="mk-swatch" style="background: #8257ff;"></div>
              </div>
              <div class="mk-hero-block" style="align-items: end;">
                <div>
                  <div class="mk-headline" style="font-size: 14px;">Typography &amp; Grid</div>
                  <div class="mk-sub">Aa Bb Cc · 4px rhythm · AA contrast</div>
                </div>
                <div style="display:flex; gap:6px; justify-content:flex-end;">
                  <span class="mk-cta-bar">Primary</span>
                  <span class="mk-cta-bar" style="background:transparent; border:1px solid rgba(255,255,255,0.3);">Outline</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.mockupType === 'portal') {
      return `
        <div class="mockup-stage mockup-stage--${escapeHtml(project.theme)}">
          <div class="mockup-browser">
            <div class="mockup-chrome">
              <span class="chrome-dot"></span><span class="chrome-dot"></span><span class="chrome-dot"></span>
              <span class="chrome-bar"></span>
            </div>
            <div class="mockup-screen">
              <div class="mk-nav">
                <span>ClientDesk</span>
                <div class="mk-links"><span>Roadmap</span><span>Files</span><span>Billing</span></div>
              </div>
              <div class="mk-hero-block">
                <div>
                  <div class="mk-headline">Project Roadmap</div>
                  <div class="mk-sub">Track approved wireframes, build sprints, and launch readiness in one clear workspace.</div>
                  <span class="mk-cta-bar">Review Phase 03</span>
                </div>
                <div class="mk-card-panel">
                  <div style="font-size:9px; font-weight:600;">Active Milestones</div>
                  <div style="display:flex; flex-direction:column; gap:5px;">
                    <div style="height:6px; border-radius:3px; background:#386bff; width:100%;"></div>
                    <div style="height:6px; border-radius:3px; background:#8257ff; width:76%;"></div>
                    <div style="height:6px; border-radius:3px; background:rgba(0,0,0,0.12); width:45%;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.mockupType === 'mobileux') {
      return `
        <div class="mockup-stage mockup-stage--${escapeHtml(project.theme)}" style="align-items:center; padding-bottom:20px;">
          <div style="display:flex; gap:14px; align-items:flex-end;">
            <div style="width:118px; height:172px; background:#fff; border-radius:16px; padding:12px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 18px 36px rgba(0,0,0,0.34);">
              <div style="height:6px; width:36px; border-radius:3px; background:#ddd; margin:0 auto;"></div>
              <div>
                <div style="font-family:var(--font-display); font-size:11px; font-weight:700; color:#000; line-height:1.15; margin-bottom:5px;">Design with clarity.</div>
                <div style="font-size:7.5px; color:#666; line-height:1.4;">Focused mobile onboarding flow.</div>
              </div>
              <div style="background:#000; color:#fff; font-size:7.5px; text-align:center; padding:6px; border-radius:4px; font-weight:600;">Continue</div>
            </div>
            <div style="width:128px; height:196px; background:#14171f; border:1px solid rgba(255,255,255,0.14); border-radius:18px; padding:13px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 22px 44px rgba(0,0,0,0.42);">
              <div style="display:flex; justify-content:space-between; align-items:center; color:#fff; font-size:8px; font-weight:600;">
                <span>Verve</span><span style="color:#82a0ff;">Step 2/3</span>
              </div>
              <div style="display:flex; flex-direction:column; gap:7px;">
                <div style="height:26px; border-radius:6px; background:rgba(56,107,255,0.22); border:1px solid rgba(56,107,255,0.45);"></div>
                <div style="height:26px; border-radius:6px; background:rgba(255,255,255,0.06);"></div>
                <div style="height:26px; border-radius:6px; background:rgba(255,255,255,0.06);"></div>
              </div>
              <div style="background:linear-gradient(120deg,#386bff,#8257ff); color:#fff; font-size:7.5px; text-align:center; padding:7px; border-radius:4px; font-weight:600;">Finish Setup</div>
            </div>
          </div>
        </div>
      `;
    }

    // Default: editorial studio website
    return `
      <div class="mockup-stage mockup-stage--${escapeHtml(project.theme)}">
        <div class="mockup-browser">
          <div class="mockup-chrome">
            <span class="chrome-dot"></span><span class="chrome-dot"></span><span class="chrome-dot"></span>
            <span class="chrome-bar"></span>
          </div>
          <div class="mockup-screen">
            <div class="mk-nav">
              <span>ATELIER SOLIS</span>
              <div class="mk-links"><span>Spaces</span><span>Studio</span><span>Contact</span></div>
            </div>
            <div class="mk-hero-block">
              <div>
                <div class="mk-headline">Quiet forms built for light.</div>
                <div class="mk-sub">Contemporary architectural studio crafting calm residential and cultural spaces.</div>
                <span class="mk-cta-bar mk-cta-bar--dark">View Archive</span>
              </div>
              <div class="mk-card-panel" style="background: linear-gradient(160deg, #161616, #3a3d45); border-color: rgba(0,0,0,0.08); color:#fff;">
                <span style="font-size:8px; opacity:0.65;">Featured Monograph</span>
                <span style="font-size:12px; font-weight:600;">Pavilion 04</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');

    if (!grid) return;

    let lastFocusedTrigger = null;

    function renderProjects(filter) {
      const list =
        filter === 'all'
          ? PORTFOLIO_PROJECTS
          : PORTFOLIO_PROJECTS.filter((project) => project.category === filter);

      grid.innerHTML = list
        .map(
          (project, index) => `
          <article class="project-card is-entering" style="animation-delay: ${index * 55}ms" data-category="${escapeHtml(project.category)}">
            <div class="project-media">
              <div class="project-mockup-wrap">
                ${renderMockup(project)}
              </div>
              <div class="project-overlay">
                <span class="overlay-caption">${escapeHtml(project.categoryLabel)}</span>
                <button type="button" class="btn-project btn-project--solid" data-open-modal="${escapeHtml(project.id)}" data-mode="preview">
                  Open Preview
                </button>
              </div>
            </div>
            <div class="project-content">
              <div class="project-meta">
                <span>${escapeHtml(project.categoryLabel)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(project.year)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-desc">${escapeHtml(project.shortDesc)}</p>
              <div class="project-actions">
                <button type="button" class="btn-project btn-project--solid" data-open-modal="${escapeHtml(project.id)}" data-mode="preview">
                  Live Preview
                </button>
                <button type="button" class="btn-project btn-project--ghost" data-open-modal="${escapeHtml(project.id)}" data-mode="details">
                  Project Details
                </button>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }

    function openModal(projectId, mode, triggerEl) {
      const project = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
      if (!project || !modal || !modalBody) return;

      lastFocusedTrigger = triggerEl || document.activeElement;

      modalBody.innerHTML = `
        <div class="modal-preview-banner">
          ${renderMockup(project)}
        </div>
        <div class="modal-content">
          <div class="modal-meta">
            <span>${escapeHtml(project.categoryLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(project.year)}</span>
            <span aria-hidden="true">·</span>
            <span>${mode === 'preview' ? 'Interactive Concept Preview' : 'Project Overview'}</span>
          </div>
          <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
          <p class="modal-summary">${escapeHtml(project.fullSummary)}</p>
          <div class="modal-grid">
            <div>
              <h3 class="modal-subhead">Key Deliverables</h3>
              <ul class="modal-list">
                ${project.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <h3 class="modal-subhead">Approach &amp; Stack</h3>
              <ul class="modal-list">
                ${project.stack.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="modal-actions">
            <p class="modal-note">${escapeHtml(project.previewNote)}</p>
            <a href="#contact" class="btn btn-primary btn-sm" id="modalStartProject">Build something similar</a>
          </div>
        </div>
      `;

      const startProjectBtn = document.getElementById('modalStartProject');
      if (startProjectBtn) {
        startProjectBtn.addEventListener('click', () => {
          closeModal();
          const select = document.getElementById('projectType');
          if (select) {
            if (project.category === 'applications') select.value = 'Custom Software Development';
            else if (project.category === 'uiux') select.value = 'UI/UX Design';
            else select.value = 'Website Development';
          }
        });
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    }

    // Filter clicks
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });
        renderProjects(filter);
      });
    });

    // Event delegation for project modal triggers
    grid.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-modal]');
      if (!trigger) return;
      const projectId = trigger.getAttribute('data-open-modal');
      const mode = trigger.getAttribute('data-mode') || 'details';
      openModal(projectId, mode, trigger);
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    renderProjects('all');
  }

  document.addEventListener('DOMContentLoaded', initPortfolio);
})();
