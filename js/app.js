(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Fallback SVG avatar if user hasn't added/loaded image yet
  function makeFallbackSvg(label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#14232a"/>
          <stop offset="100%" stop-color="#0d131a"/>
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="url(#g)"/>
      <circle cx="150" cy="115" r="46" fill="#14d8c4" opacity="0.25"/>
      <path d="M80 250c12-46 42-70 70-70s58 24 70 70" fill="#14d8c4" opacity="0.22"/>
      <text x="150" y="280" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="16" font-weight="600">${label}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  // Toast Notification
  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(label);
    } catch (e) {
      showToast('Gagal menyalin teks.');
    }
  }

  // =========================================================================
  // TECH CATEGORY ICONS
  // =========================================================================
  const TECH_ICONS = {
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    db: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14a9 3 0 0 0 18 0V5"></path><path d="M3 12a9 3 0 0 0 18 0"></path></svg>`,
    api: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"></rect><rect x="2" y="14" width="20" height="7" rx="2"></rect><line x1="6" y1="6.5" x2="6.01" y2="6.5"></line><line x1="6" y1="17.5" x2="6.01" y2="17.5"></line></svg>`,
    qa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m9 12 2 2 4-4"></path></svg>`,
    infra: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`
  };

  // =========================================================================
  // SOCIAL ICONS
  // =========================================================================
  const SOCIAL_ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`
  };

  // =========================================================================
  // THEME TOGGLE (DARK / LIGHT)
  // =========================================================================
  function initTheme() {
    const root = document.documentElement;
    const btn = $('#theme-toggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (e) {
        // Ignore storage errors
      }
      showToast(next === 'dark' ? 'Mode Gelap aktif' : 'Mode Terang aktif');
    });
  }

  // =========================================================================
  // VIEW SWITCHER (ABOUT / PORTFOLIO / ARTICLES / HIRE ME)
  // =========================================================================
  function initNavigation() {
    const viewButtons = $$('[data-view]');
    const panels = $$('[data-view-panel]');
    const mobileBtn = $('#mobile-menu-btn');
    const mobileDrawer = $('#mobile-drawer');
    const mainPane = $('#main-pane');

    function closeMobileDrawer() {
      if (!mobileBtn || !mobileDrawer) return;
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    }

    function switchView(viewName) {
      if (!viewName) return;

      panels.forEach((panel) => {
        const isMatch = panel.dataset.viewPanel === viewName;
        panel.hidden = !isMatch;
        panel.classList.toggle('active', isMatch);
      });

      $$('.top-nav-link, .mobile-nav-item').forEach((el) => {
        el.classList.toggle('active', el.dataset.view === viewName);
      });

      closeMobileDrawer();

      if (mainPane) {
        mainPane.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (window.innerWidth <= 820) {
        mainPane.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    viewButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (btn.tagName === 'A') e.preventDefault();
        switchView(btn.dataset.view);
      });
    });

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!expanded));
        mobileDrawer.hidden = expanded;
      });
    }
  }

  // =========================================================================
  // RENDER SIDEBAR & ABOUT
  // =========================================================================
  function bindImageWithFallback(imgEl, src, label) {
    if (!imgEl) return;
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = makeFallbackSvg(label);
    };
    if (src) {
      imgEl.src = src;
    }
  }

  function renderProfileAndAbout() {
    const { profile } = DATA;

    $('#brand-monogram').textContent = profile.monogram;
    $('#sidebar-greeting').textContent = profile.greeting;
    $('#sidebar-role').textContent = profile.role;
    $('#sidebar-email').textContent = profile.email;
    $('#sidebar-phone').textContent = profile.phone;

    bindImageWithFallback($('#sidebar-avatar'), profile.images.sidebarAvatar, profile.monogram);
    bindImageWithFallback($('#collage-workspace-img'), profile.images.collageWorkspace, 'Workspace');
    bindImageWithFallback($('#collage-portrait-img'), profile.images.collagePortrait, 'Backend Dev');

    $('#sidebar-email-btn').addEventListener('click', () => {
      copyText(profile.email, 'Email berhasil disalin!');
    });

    $('#sidebar-phone-btn').addEventListener('click', () => {
      copyText(profile.phone, 'Nomor HP berhasil disalin!');
    });

    $('#sidebar-cv-btn').addEventListener('click', () => {
      if (profile.resumeUrl && profile.resumeUrl !== '#') {
        window.open(profile.resumeUrl, '_blank', 'noopener');
      } else {
        showToast('CV masih placeholder — atur resumeUrl di js/data.js');
      }
    });

    // Social circles
    $('#sidebar-socials').innerHTML = profile.socials
      .map(
        (item) => `
        <a
          class="social-circle"
          href="${escapeHtml(item.url)}"
          style="background:${escapeHtml(item.color)}"
          aria-label="${escapeHtml(item.name)}"
          title="${escapeHtml(item.name)}"
          ${item.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}
        >
          ${SOCIAL_ICONS[item.icon] || ''}
        </a>
      `
      )
      .join('');

    // About section
    const codeSnippetEl = $('#collage-code-snippet');
    if (codeSnippetEl) {
      codeSnippetEl.textContent = profile.codeSnippet;
    }
    $('#about-headline').textContent = profile.aboutHeadline;
    $('#about-description').textContent = profile.aboutDescription;

    $('#about-stats').innerHTML = profile.quickStats
      .map(
        (st) => `
        <div class="stat-chip">
          <span class="stat-chip-val">${escapeHtml(st.value)}</span>
          <span class="stat-chip-lbl">${escapeHtml(st.label)}</span>
        </div>
      `
      )
      .join('');

    // My Experience 4-column tech tiles
    $('#tech-tile-grid').innerHTML = DATA.techExperience
      .map(
        (tech) => `
        <div class="tech-tile" style="--tile-accent:${escapeHtml(tech.color || '#14d8c4')}">
          <div class="tech-tile-icon" aria-hidden="true">${TECH_ICONS[tech.icon] || TECH_ICONS.code}</div>
          <div class="tech-tile-info">
            <div class="tech-tile-name">${escapeHtml(tech.name)}</div>
            <div class="tech-tile-level">${escapeHtml(tech.level)}</div>
          </div>
        </div>
      `
      )
      .join('');

    // Career timeline cards
    $('#career-list').innerHTML = DATA.careers
      .map(
        (job) => `
        <article class="career-card">
          <div class="career-top">
            <div>
              <h4 class="career-role">${escapeHtml(job.role)}</h4>
              <div class="career-company">${escapeHtml(job.company)}</div>
            </div>
            <span class="career-period">${escapeHtml(job.period)}</span>
          </div>
          <ul class="career-bullets">
            ${job.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');

    // Hire me facts
    $('#hire-facts').innerHTML = profile.hireFacts
      .map(
        (fact) => `
        <li>
          <span class="hire-fact-label">${escapeHtml(fact.label)}</span>
          <span class="hire-fact-value">${escapeHtml(fact.value)}</span>
        </li>
      `
      )
      .join('');
  }

  // =========================================================================
  // MODAL (SHARED FOR PROJECT ARCHITECTURE & ARTICLE READER)
  // =========================================================================
  let openModalFn = null;

  function initModal() {
    const backdrop = $('#detail-modal');
    const closeBtn = $('#modal-close');

    function closeModal() {
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !backdrop.hidden) closeModal();
    });

    openModalFn = function ({ eyebrow, title, html }) {
      $('#modal-eyebrow').textContent = eyebrow;
      $('#modal-title').textContent = title;
      $('#modal-content').innerHTML = html;
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };
  }

  // =========================================================================
  // PORTFOLIO VIEW + CATEGORY FILTER
  // =========================================================================
  function initPortfolio() {
    const filtersEl = $('#project-filters');
    const gridEl = $('#portfolio-grid');
    const categories =
      Array.isArray(DATA.projectCategories) && DATA.projectCategories.length
        ? DATA.projectCategories
        : ['All', ...new Set(DATA.projects.map((p) => p.category))];
    let activeCat = 'All';

    function renderFilters() {
      filtersEl.innerHTML = categories
        .map(
          (cat) => `
          <button
            type="button"
            class="filter-pill ${cat === activeCat ? 'active' : ''}"
            data-cat="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>
        `
        )
        .join('');

      $$('.filter-pill', filtersEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat;
          renderFilters();
          renderProjects();
        });
      });
    }

    function openProjectDetail(id) {
      const p = DATA.projects.find((item) => item.id === id);
      if (!p || !openModalFn) return;

      const archFlow = p.details.architecture
        .map((node, i, arr) => {
          const arrow = i < arr.length - 1 ? '<span class="arch-arrow">&rarr;</span>' : '';
          return `<span class="arch-node">${escapeHtml(node)}</span>${arrow}`;
        })
        .join('');

      const featureItems = p.details.features || p.details.endpoints || [];
      const featuresHtml = featureItems
        .map(
          (item) => `
          <div class="endpoint-row">
            <span class="ep-method">${escapeHtml(item.badge || item.method)}</span>
            <code class="ep-path">${escapeHtml(item.name || item.path)}</code>
            <span class="ep-desc">${escapeHtml(item.desc)}</span>
          </div>
        `
        )
        .join('');

      const demoLink = p.demoUrl || p.docsUrl || '#';
      const demoAttrs = demoLink.startsWith('http')
        ? 'target="_blank" rel="noopener noreferrer"'
        : '';

      openModalFn({
        eyebrow: p.category,
        title: p.title,
        html: `
          <div class="modal-two-col">
            <div class="modal-box">
              <h4>Tantangan</h4>
              <p>${escapeHtml(p.details.problem)}</p>
            </div>
            <div class="modal-box">
              <h4>Solusi &amp; Implementasi</h4>
              <p>${escapeHtml(p.details.solution)}</p>
            </div>
          </div>

          <div>
            <h4 class="modal-subhead">Alur Sistem</h4>
            <div class="arch-flow">${archFlow}</div>
          </div>

          <div>
            <h4 class="modal-subhead">Fitur &amp; Modul Utama</h4>
            <div class="endpoint-list">${featuresHtml}</div>
          </div>

          <div>
            <h4 class="modal-subhead">Hasil &amp; Dampak</h4>
            <ul class="modal-metrics">
              ${p.details.metrics.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
            </ul>
          </div>

          <div class="project-footer">
            <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-primary btn-pill-sm">GitHub Repo</a>
            <a href="${escapeHtml(demoLink)}" ${demoAttrs} class="btn-pill btn-pill-secondary btn-pill-sm">Live Demo</a>
          </div>
        `
      });
    }

    function renderProjects() {
      const items =
        activeCat === 'All'
          ? DATA.projects
          : DATA.projects.filter((p) => p.category === activeCat);

      gridEl.innerHTML = items
        .map((p) => {
          const miniNodes = p.details.architecture
            .slice(0, 3)
            .map((node, idx, arr) => {
              const arrow = idx < arr.length - 1 ? '<span class="mini-arch-arrow">&rarr;</span>' : '';
              return `<span class="mini-arch-node">${escapeHtml(node)}</span>${arrow}`;
            })
            .join('');

          const demoLink = p.demoUrl || p.docsUrl || '#';
          const demoAttrs = demoLink.startsWith('http')
            ? 'target="_blank" rel="noopener noreferrer"'
            : '';

          return `
          <article class="project-card">
            <div class="project-arch-preview" aria-hidden="true">
              <div class="mini-arch-row">${miniNodes}</div>
            </div>
            <span class="project-cat">${escapeHtml(p.category)}</span>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="project-impact"><strong>Impact:</strong> ${escapeHtml(p.impact)}</div>
            <div class="stack-row">
              ${p.stack.map((tech) => `<span class="stack-tag">${escapeHtml(tech)}</span>`).join('')}
            </div>
            <div class="project-footer">
              <button type="button" class="btn-pill btn-pill-primary btn-pill-sm open-project-btn" data-id="${escapeHtml(p.id)}">
                Detail Studi Kasus
              </button>
              <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub &nearr;</a>
              <a href="${escapeHtml(demoLink)}" ${demoAttrs} class="text-link">Demo &nearr;</a>
            </div>
          </article>
        `;
        })
        .join('');

      $$('.open-project-btn', gridEl).forEach((btn) => {
        btn.addEventListener('click', () => openProjectDetail(btn.dataset.id));
      });
    }

    renderFilters();
    renderProjects();
  }

  // =========================================================================
  // ARTICLES VIEW
  // =========================================================================
  function initArticles() {
    const listEl = $('#articles-list');
    listEl.innerHTML = DATA.articles
      .map(
        (art) => `
        <article class="article-card">
          <div class="article-meta">
            <span class="article-tag">${escapeHtml(art.tag)}</span>
            <span>${escapeHtml(art.date)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(art.readTime)}</span>
          </div>
          <h3>${escapeHtml(art.title)}</h3>
          <p>${escapeHtml(art.excerpt)}</p>
          <button type="button" class="article-read-btn" data-article-id="${escapeHtml(art.id)}">
            Baca selengkapnya &rarr;
          </button>
        </article>
      `
      )
      .join('');

    $$('.article-read-btn', listEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        const art = DATA.articles.find((a) => a.id === btn.dataset.articleId);
        if (!art || !openModalFn) return;
        openModalFn({
          eyebrow: `${art.tag} · ${art.date} · ${art.readTime}`,
          title: art.title,
          html: `
            <div class="article-body">
              ${art.content.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
            </div>
          `
        });
      });
    });
  }

  // =========================================================================
  // CONTACT FORM
  // =========================================================================
  function initContactForm() {
    const form = $('#contact-form');
    const feedback = $('#form-feedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#sender-name').value.trim();
      const email = $('#sender-email').value.trim();
      const company = $('#sender-company').value.trim();
      const message = $('#sender-message').value.trim();

      feedback.classList.remove('error');

      if (!name || !email || !message) {
        feedback.textContent = 'Mohon isi nama, email, dan pesan terlebih dahulu.';
        feedback.classList.add('error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Format email belum valid.';
        feedback.classList.add('error');
        return;
      }

      const subject = encodeURIComponent(
        `[Hire Inquiry] ${name}${company ? ' - ' + company : ''}`
      );
      const body = encodeURIComponent(
        `Halo ${DATA.profile.monogram},\n\nNama: ${name}\nEmail: ${email}${
          company ? `\nPerusahaan/Posisi: ${company}` : ''
        }\n\nPesan:\n${message}`
      );

      feedback.textContent = 'Draft email siap! Membuka aplikasi email...';
      showToast('Membuka aplikasi email default');
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      form.reset();
    });
  }

  // =========================================================================
  // INIT
  // =========================================================================
  initTheme();
  initNavigation();
  initModal();
  renderProfileAndAbout();
  initPortfolio();
  initArticles();
  initContactForm();
})();
