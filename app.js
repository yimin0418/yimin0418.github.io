/**
 * Lightweight interactive controller for Yimin Wang's bilingual Apple-HIG homepage.
 * Zero external dependencies. Respects system appearance, reduced motion, and keyboard navigation.
 */

(() => {
  const STORAGE_LANG_KEY = "yimin_homepage_lang";
  const PROFILE = window.SITE_PROFILE;
  const CONTENT = window.SITE_CONTENT;

  // Minimal inline SVG icons modeled after Lucide (ISC license, 1.75 stroke weight).
  const ICONS = {
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/><path d="M16 13h-2"/></svg>`,
    graduation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>`,
    quote: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4"/><path d="M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>`,
    chevronRight: `<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    draft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>`,
    spark: `<svg class="status-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
  };

  // Bespoke theme-adaptive schematic SVG diagrams for research placeholders (zero external assets).
  const DIAGRAMS = {
    video: () => `
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <rect x="14" y="20" width="36" height="28" rx="5" stroke="var(--separator)" stroke-width="1.4" fill="var(--bg-cell)"/>
        <rect x="62" y="20" width="36" height="28" rx="5" stroke="var(--accent)" stroke-width="1.6" fill="var(--accent-soft)"/>
        <rect x="110" y="20" width="36" height="28" rx="5" stroke="var(--separator)" stroke-width="1.4" fill="var(--bg-cell)"/>
        <circle cx="80" cy="34" r="5" fill="var(--accent)"/>
        <circle cx="32" cy="34" r="3" fill="var(--label-3)"/>
        <circle cx="128" cy="34" r="3" fill="var(--label-3)"/>
        <path d="M22 72 H138" stroke="var(--separator)" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M32 48 C32 62, 72 60, 80 72" stroke="var(--orbit-2)" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M80 48 V72" stroke="var(--accent)" stroke-width="1.8"/>
        <path d="M128 48 C128 62, 88 60, 80 72" stroke="var(--orbit-3)" stroke-width="1.5" stroke-dasharray="3 3"/>
        <rect x="52" y="84" width="56" height="16" rx="8" fill="var(--bg-cell)" stroke="var(--accent)" stroke-width="1.4"/>
        <circle cx="64" cy="92" r="2.5" fill="var(--accent)"/>
        <path d="M72 92 H98" stroke="var(--label-2)" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
    rsi: () => `
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <circle cx="80" cy="60" r="36" stroke="var(--separator)" stroke-width="1.3" stroke-dasharray="3 4"/>
        <path d="M80 24 A36 36 0 0 1 114 72" stroke="var(--accent)" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M108 82 A36 36 0 0 1 48 76" stroke="var(--orbit-2)" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M45 64 A36 36 0 0 1 70 26" stroke="var(--orbit-3)" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="80" cy="24" r="5" fill="var(--bg-cell)" stroke="var(--accent)" stroke-width="1.8"/>
        <circle cx="111" cy="77" r="5" fill="var(--bg-cell)" stroke="var(--orbit-2)" stroke-width="1.8"/>
        <circle cx="46" cy="70" r="5" fill="var(--bg-cell)" stroke="var(--orbit-3)" stroke-width="1.8"/>
        <circle cx="80" cy="60" r="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
        <circle cx="80" cy="60" r="3.2" fill="var(--accent)"/>
      </svg>`,
    curve: () => `
      <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <line x1="20" y1="92" x2="140" y2="92" stroke="var(--separator)" stroke-width="1.3"/>
        <line x1="20" y1="62" x2="140" y2="62" stroke="var(--separator)" stroke-width="1" stroke-dasharray="2 4"/>
        <line x1="20" y1="32" x2="140" y2="32" stroke="var(--separator)" stroke-width="1" stroke-dasharray="2 4"/>
        <path d="M22 92 H44 V78 H68 V66 H94 V48 H118 V34 H136" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="136" cy="34" r="5.2" fill="var(--bg-cell)"/>
        <circle cx="136" cy="34" r="3.4" fill="var(--accent)"/>
        <circle cx="68" cy="66" r="2.6" fill="var(--orbit-2)"/>
        <circle cx="94" cy="48" r="2.6" fill="var(--orbit-3)"/>
      </svg>`,
  };

  let currentLang = resolveInitialLang();
  let currentFilter = "all";
  let currentSheetBibtex = "";
  let copyEmailTimer = null;
  let copyBibtexTimer = null;

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (fromQuery === "zh" || fromQuery === "zh-Hans") return "zh-Hans";
    if (fromQuery === "en") return "en";
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "en" || saved === "zh-Hans") return saved;
    } catch (_) {
      /* ignore storage access errors in private browsing */
    }
    return "en";
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        /* fall through to legacy textarea copy */
      }
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  function renderAll() {
    const t = CONTENT[currentLang];
    document.documentElement.lang = t.langCode;
    document.title = t.pageTitle;

    // Accessibility labels & static chrome
    document.getElementById("skip-link").textContent = t.skipToContent;
    document.getElementById("sidebar").setAttribute("aria-label", t.sidebarLabel);
    document.getElementById("tabbar").setAttribute("aria-label", t.tabbarLabel);
    document.getElementById("lang-segmented").setAttribute("aria-label", t.langGroupLabel);
    document.getElementById("sidebar-toggle").setAttribute("aria-label", t.toggleSidebarLabel);
    document.getElementById("sheet-close").setAttribute("aria-label", t.closeLabel);

    // Language segmented control pressed state
    document.querySelectorAll("#lang-segmented button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    // Sidebar identity & navigation
    document.getElementById("sidebar-name").textContent = t.hero.name;
    document.getElementById("sidebar-handle").textContent = PROFILE.githubHandle;
    document.getElementById("sidebar-sections-title").textContent = t.nav.sectionsTitle;
    document.getElementById("sidebar-links-title").textContent = t.nav.linksTitle;
    document.getElementById("toolbar-title").textContent = t.hero.name;

    const navLabels = {
      overview: t.nav.overview,
      research: t.nav.research,
      notes: t.nav.notes,
      profile: t.nav.profile,
    };
    document.querySelectorAll("[data-nav-label]").forEach((el) => {
      el.textContent = navLabels[el.dataset.navLabel] || "";
    });

    document.getElementById("sidebar-email-label").textContent = t.nav.email;
    document.getElementById("sidebar-github-label").textContent = t.nav.github;
    document.getElementById("sidebar-cv-label").textContent = t.nav.cv;
    const sidebarCvLink = document.getElementById("sidebar-cv-link");
    const sidebarCvTag = document.getElementById("sidebar-cv-tag");
    if (PROFILE.cvUrl) {
      sidebarCvLink.href = PROFILE.cvUrl;
      sidebarCvLink.target = "_blank";
      sidebarCvLink.rel = "noopener noreferrer";
      sidebarCvTag.textContent = "PDF";
    } else {
      sidebarCvLink.href = "#profile";
      sidebarCvLink.removeAttribute("target");
      sidebarCvLink.removeAttribute("rel");
      sidebarCvTag.textContent = t.nav.cvSoon;
    }

    renderHero(t);
    renderUpdates(t);
    renderResearch(t);
    renderNotes(t);
    renderProfile(t);
  }

  function renderHero(t) {
    const avatarSlot = document.getElementById("avatar-slot");
    if (PROFILE.avatarUrl) {
      avatarSlot.innerHTML = `<img src="${escapeHtml(PROFILE.avatarUrl)}" alt="${escapeHtml(t.hero.name)}">`;
    } else {
      avatarSlot.innerHTML = `<span class="avatar-monogram" aria-hidden="true">${escapeHtml(PROFILE.monogram)}</span>`;
    }

    document.getElementById("hero-name").textContent = t.hero.name;
    document.getElementById("hero-affiliation").textContent = t.hero.affiliation;
    document.getElementById("hero-bio").textContent = t.hero.bio;
    document.getElementById("hero-status").innerHTML = `${ICONS.spark}<span>${escapeHtml(t.hero.status)}</span>`;

    document.getElementById("interest-tags").innerHTML = t.hero.interests
      .map((item) => `<li class="interest-tag">${escapeHtml(item)}</li>`)
      .join("");

    const emailBtn = document.getElementById("btn-email");
    emailBtn.href = `mailto:${PROFILE.email}`;
    emailBtn.innerHTML = `${ICONS.mail}<span>${escapeHtml(t.hero.emailAction)}</span>`;

    const copyBtn = document.getElementById("btn-copy-email");
    copyBtn.innerHTML = `${ICONS.copy}<span>${escapeHtml(t.hero.copyEmailAction)}</span>`;

    const links = [
      `<a class="hero-link" href="${escapeHtml(PROFILE.githubUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${escapeHtml(t.hero.githubLink)}</span></a>`,
      PROFILE.cvUrl
        ? `<a class="hero-link" href="${escapeHtml(PROFILE.cvUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.fileText}<span>${escapeHtml(t.hero.cvLink)}</span></a>`
        : `<span class="hero-link hero-link--muted">${ICONS.fileText}<span>${escapeHtml(t.hero.cvPlaceholder)}</span></span>`,
      PROFILE.scholarUrl
        ? `<a class="hero-link" href="${escapeHtml(PROFILE.scholarUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.graduation}<span>${escapeHtml(t.hero.scholarLink)}</span></a>`
        : `<span class="hero-link hero-link--muted">${ICONS.graduation}<span>${escapeHtml(t.hero.scholarPlaceholder)}</span></span>`,
    ];
    document.getElementById("hero-links").innerHTML = links.join("");
  }

  function renderUpdates(t) {
    document.getElementById("updates-header").textContent = t.updates.header;
    document.getElementById("updates-list").innerHTML = t.updates.items
      .map(
        (item) => `
      <li class="list-item">
        <div class="list-row">
          <span class="news-date">${escapeHtml(item.date)}</span>
          <div class="list-row-main">
            <div class="list-row-title">${escapeHtml(item.text)}</div>
          </div>
          ${
            item.placeholder
              ? `<span class="pill">${ICONS.draft}<span>${escapeHtml(t.badgePlaceholder)}</span></span>`
              : ""
          }
        </div>
      </li>`
      )
      .join("");
  }

  function renderResearch(t) {
    document.getElementById("research-title").textContent = t.research.title;
    document.getElementById("research-subtitle").textContent = t.research.subtitle;

    const filterGroup = document.getElementById("research-filters");
    filterGroup.setAttribute("aria-label", t.research.filterLabel);
    filterGroup.innerHTML = t.research.filters
      .map(
        (f) =>
          `<button type="button" data-filter="${escapeHtml(f.id)}" aria-pressed="${String(
            f.id === currentFilter
          )}">${escapeHtml(f.label)}</button>`
      )
      .join("");

    const stack = document.getElementById("research-stack");
    stack.innerHTML = t.research.items
      .map((item) => {
        const hidden = currentFilter !== "all" && item.category !== currentFilter;
        const primaryActionLabel =
          item.id === "paper-video-placeholder"
            ? t.research.actions.readAbstract
            : t.research.actions.readOverview;
        const codeControl = item.codeUrl
          ? `<a class="btn btn--plain btn--compact" href="${escapeHtml(item.codeUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.code}<span>${escapeHtml(t.research.actions.code)}</span></a>`
          : `<span class="btn btn--plain btn--compact hero-link--muted" aria-disabled="true">${ICONS.code}<span>${escapeHtml(t.research.actions.codePlaceholder)}</span></span>`;

        return `
        <article class="research-card" data-category="${escapeHtml(item.category)}" ${hidden ? "hidden" : ""}>
          <div class="research-thumb">${(DIAGRAMS[item.diagram] || DIAGRAMS.video)()}</div>
          <div class="research-body">
            <div class="research-badges">
              <span class="pill pill--accent">${ICONS.draft}<span>${escapeHtml(item.badge)}</span></span>
              <span class="t-caption-1 t-secondary t-mono">${escapeHtml(item.venue)}</span>
            </div>
            <h3 class="t-title-3 research-title">${escapeHtml(item.title)}</h3>
            <p class="research-authors">${item.authorsHtml}</p>
            <p class="research-summary">${escapeHtml(item.summary)}</p>
            <div class="research-actions">
              <button type="button" class="btn btn--tinted btn--compact" data-open-research="${escapeHtml(item.id)}">
                ${ICONS.fileText}<span>${escapeHtml(primaryActionLabel)}</span>
              </button>
              ${
                item.bibtex
                  ? `<button type="button" class="btn btn--plain btn--compact" data-open-bibtex="${escapeHtml(item.id)}">${ICONS.quote}<span>${escapeHtml(t.research.actions.cite)}</span></button>`
                  : ""
              }
              ${codeControl}
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderNotes(t) {
    document.getElementById("notes-title").textContent = t.notes.title;
    document.getElementById("notes-subtitle").textContent = t.notes.subtitle;
    document.getElementById("notes-list").innerHTML = t.notes.items
      .map(
        (note) => `
      <li class="list-item">
        <button type="button" class="list-row" data-open-note="${escapeHtml(note.id)}">
          <div class="list-row-main">
            <div class="list-row-title list-row-title--serif">${escapeHtml(note.title)}</div>
            <div class="list-row-meta">
              <span class="t-mono">${escapeHtml(note.date)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(note.tag)}</span>
              <span class="pill">${ICONS.draft}<span>${escapeHtml(t.notes.badgeTemplate)}</span></span>
            </div>
          </div>
          <span class="list-row-trailing">${ICONS.chevronRight}</span>
        </button>
      </li>`
      )
      .join("");
  }

  function renderProfile(t) {
    document.getElementById("profile-title").textContent = t.profile.title;
    document.getElementById("profile-subtitle").textContent = t.profile.subtitle;

    document.getElementById("education-header").textContent = t.profile.educationHeader;
    document.getElementById("education-list").innerHTML = t.profile.education
      .map(
        (edu) => `
      <li class="list-item">
        <div class="list-row">
          <div class="list-row-main">
            <div class="list-row-title list-row-title--serif">${escapeHtml(edu.institution)}</div>
            <div class="list-row-meta">
              <span>${escapeHtml(edu.degree)}</span>
              <span aria-hidden="true">·</span>
              <span class="t-mono">${escapeHtml(edu.period)}</span>
            </div>
            <div class="list-row-meta">${escapeHtml(edu.detail)}</div>
          </div>
        </div>
      </li>`
      )
      .join("");

    document.getElementById("experience-header").textContent = t.profile.experienceHeader;
    document.getElementById("experience-list").innerHTML = t.profile.experience
      .map(
        (exp) => `
      <li class="list-item">
        <div class="list-row">
          <div class="list-row-main">
            <div class="list-row-title">${escapeHtml(exp.title)}</div>
            <div class="list-row-meta">${escapeHtml(exp.subtitle)}</div>
          </div>
          <span class="pill">${ICONS.draft}<span>${escapeHtml(exp.period)}</span></span>
        </div>
      </li>`
      )
      .join("");

    document.getElementById("connect-header").textContent = t.profile.connectHeader;
    const cvRow = PROFILE.cvUrl
      ? `<a class="list-row" href="${escapeHtml(PROFILE.cvUrl)}" target="_blank" rel="noopener noreferrer">
           <span class="list-row-title">${escapeHtml(t.profile.connectCvLabel)}</span>
           <span class="list-row-trailing t-accent">${escapeHtml(t.profile.connectCvStatusReady)}${ICONS.arrowUpRight}</span>
         </a>`
      : `<div class="list-row">
           <span class="list-row-title">${escapeHtml(t.profile.connectCvLabel)}</span>
           <span class="pill">${ICONS.draft}<span>${escapeHtml(t.profile.connectCvStatusSoon)}</span></span>
         </div>`;

    document.getElementById("connect-list").innerHTML = `
      <li class="list-item">
        <a class="list-row" href="mailto:${escapeHtml(PROFILE.email)}">
          <span class="list-row-title">${escapeHtml(t.profile.connectEmailLabel)}</span>
          <span class="list-row-trailing t-mono t-accent">${escapeHtml(PROFILE.email)}${ICONS.chevronRight}</span>
        </a>
      </li>
      <li class="list-item">
        <a class="list-row" href="${escapeHtml(PROFILE.githubUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="list-row-title">${escapeHtml(t.profile.connectGithubLabel)}</span>
          <span class="list-row-trailing t-mono t-accent">${escapeHtml(PROFILE.githubHandle)}${ICONS.chevronRight}</span>
        </a>
      </li>
      <li class="list-item">${cvRow}</li>
    `;

    document.getElementById("colophon-left").textContent = t.profile.colophonLeft;
    document.getElementById("colophon-right").textContent = t.profile.colophonRight;
  }

  // ---------- Modal Sheet Controller (sheets.md: single modal sheet at a time) ----------
  const sheetDialog = document.getElementById("detail-sheet");
  const sheetHeaderTitle = document.getElementById("sheet-header-title");
  const sheetContent = document.getElementById("sheet-content");

  function openSheet(headerTitle, htmlBody, bibtex = "") {
    currentSheetBibtex = bibtex;
    sheetHeaderTitle.textContent = headerTitle;
    sheetContent.innerHTML = htmlBody;
    if (sheetDialog.open) sheetDialog.close();
    sheetDialog.showModal();
  }

  function openResearchSheet(id, mode) {
    const t = CONTENT[currentLang];
    const item = t.research.items.find((x) => x.id === id);
    if (!item) return;

    if (mode === "bibtex" && item.bibtex) {
      openSheet(
        t.sheet.bibtexHeading,
        `
        <div class="sheet-kicker"><span class="pill pill--accent">${ICONS.draft}<span>${escapeHtml(item.badge)}</span></span></div>
        <h3>${escapeHtml(item.title)}</h3>
        <pre class="code-block">${escapeHtml(item.bibtex)}</pre>
        <p class="t-footnote t-secondary">${escapeHtml(t.sheet.placeholderNotice)}</p>
        <div class="sheet-actions">
          <button type="button" class="btn btn--prominent" id="sheet-copy-bibtex">${ICONS.copy}<span>${escapeHtml(t.sheet.copyBibtex)}</span></button>
        </div>`,
        item.bibtex
      );
      return;
    }

    const highlightsHtml = item.highlights.length
      ? `<p class="t-footnote t-secondary" style="margin-bottom:8px;font-weight:600">${escapeHtml(t.sheet.outlineHeading)}</p>
         <ul class="sheet-outline">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
      : "";

    openSheet(
      item.sheetTitle,
      `
      <div class="sheet-kicker"><span class="pill pill--accent">${ICONS.draft}<span>${escapeHtml(item.badge)}</span></span></div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.abstract)}</p>
      ${highlightsHtml}
      <p class="t-footnote t-secondary">${escapeHtml(t.sheet.placeholderNotice)}</p>
      ${
        item.bibtex
          ? `<div class="sheet-actions">
               <button type="button" class="btn btn--tinted" id="sheet-copy-bibtex">${ICONS.copy}<span>${escapeHtml(t.sheet.copyBibtex)}</span></button>
             </div>`
          : ""
      }`,
      item.bibtex || ""
    );
  }

  function openNoteSheet(id) {
    const t = CONTENT[currentLang];
    const note = t.notes.items.find((n) => n.id === id);
    if (!note) return;

    const bodyHtml = note.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const outlineHtml = note.outline.length
      ? `<p class="t-footnote t-secondary" style="margin-bottom:8px;font-weight:600">${escapeHtml(t.sheet.outlineHeading)}</p>
         <ul class="sheet-outline">${note.outline.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ul>`
      : "";

    openSheet(
      note.tag,
      `
      <div class="sheet-kicker">
        <span class="pill">${ICONS.draft}<span>${escapeHtml(t.notes.badgeTemplate)}</span></span>
        <span class="t-footnote t-secondary t-mono" style="margin-left:8px">${escapeHtml(note.date)}</span>
      </div>
      <h3>${escapeHtml(note.title)}</h3>
      ${bodyHtml}
      ${outlineHtml}
      <p class="t-footnote t-secondary">${escapeHtml(t.sheet.placeholderNotice)}</p>`
    );
  }

  // ---------- Event Wiring ----------
  document.getElementById("lang-segmented").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-lang]");
    if (!btn || btn.dataset.lang === currentLang) return;
    currentLang = btn.dataset.lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_) {
      /* ignore */
    }
    renderAll();
  });

  document.getElementById("sidebar-toggle").addEventListener("click", (event) => {
    const split = document.getElementById("split-shell");
    const collapsed = split.classList.toggle("sidebar-collapsed");
    event.currentTarget.setAttribute("aria-expanded", String(!collapsed));
  });

  document.getElementById("btn-copy-email").addEventListener("click", async (event) => {
    const btn = event.currentTarget;
    const t = CONTENT[currentLang];
    const ok = await copyText(PROFILE.email);
    if (!ok) return;
    btn.innerHTML = `${ICONS.check}<span>${escapeHtml(t.hero.copiedEmailAction)}</span>`;
    clearTimeout(copyEmailTimer);
    copyEmailTimer = setTimeout(() => {
      const latest = CONTENT[currentLang];
      btn.innerHTML = `${ICONS.copy}<span>${escapeHtml(latest.hero.copyEmailAction)}</span>`;
    }, 2200);
  });

  document.getElementById("research-filters").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-filter]");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    renderResearch(CONTENT[currentLang]);
  });

  document.getElementById("research-stack").addEventListener("click", (event) => {
    const absBtn = event.target.closest("[data-open-research]");
    if (absBtn) {
      openResearchSheet(absBtn.dataset.openResearch, "abstract");
      return;
    }
    const bibBtn = event.target.closest("[data-open-bibtex]");
    if (bibBtn) {
      openResearchSheet(bibBtn.dataset.openBibtex, "bibtex");
    }
  });

  document.getElementById("notes-list").addEventListener("click", (event) => {
    const row = event.target.closest("[data-open-note]");
    if (row) openNoteSheet(row.dataset.openNote);
  });

  document.getElementById("sheet-close").addEventListener("click", () => {
    sheetDialog.close();
  });

  // Dismiss modal sheet on clicking the dimmed area around the sheet panel
  sheetDialog.addEventListener("click", (event) => {
    if (event.target === sheetDialog || event.target.classList.contains("sheet-wrap")) {
      sheetDialog.close();
    }
  });

  sheetContent.addEventListener("click", async (event) => {
    const btn = event.target.closest("#sheet-copy-bibtex");
    if (!btn || !currentSheetBibtex) return;
    const t = CONTENT[currentLang];
    const ok = await copyText(currentSheetBibtex);
    if (!ok) return;
    btn.innerHTML = `${ICONS.check}<span>${escapeHtml(t.sheet.copiedBibtex)}</span>`;
    clearTimeout(copyBibtexTimer);
    copyBibtexTimer = setTimeout(() => {
      const latest = CONTENT[currentLang];
      btn.innerHTML = `${ICONS.copy}<span>${escapeHtml(latest.sheet.copyBibtex)}</span>`;
    }, 2200);
  });

  // ---------- Navigation Scroll-Spy & Sticky Toolbar Title ----------
  function setActiveSection(sectionId) {
    document.querySelectorAll("[data-section-link]").forEach((link) => {
      if (link.dataset.sectionLink === sectionId) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  document.querySelectorAll("[data-section-link]").forEach((link) => {
    link.addEventListener("click", () => {
      setActiveSection(link.dataset.sectionLink);
    });
  });

  const sections = [...document.querySelectorAll("section[data-section]")];
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Reveal inline toolbar title only once the hero large title scrolls out of view (toolbars.md › Phone)
  const heroTitle = document.getElementById("hero-name");
  const toolbarTitle = document.getElementById("toolbar-title");
  if ("IntersectionObserver" in window && heroTitle && toolbarTitle) {
    const titleObserver = new IntersectionObserver(
      (entries) => {
        toolbarTitle.classList.toggle("is-visible", !entries[0].isIntersecting);
      },
      { threshold: 0 }
    );
    titleObserver.observe(heroTitle);
  }

  renderAll();
})();
