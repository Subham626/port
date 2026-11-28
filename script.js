/**
 * Subham Sharma Portfolio — Interactive Logic
 * Pure Vanilla JavaScript (ES6+), no external runtime dependencies.
 */

(function () {
  'use strict';

  /* ========================================================================
     1. LIVE SILIGURI (IST) DIGITAL CLOCK
     ======================================================================== */
  const clockEl = document.getElementById('ist-clock');

  function updateISTClock() {
    if (!clockEl) return;
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(now);
    clockEl.textContent = formatted;
  }

  updateISTClock();
  setInterval(updateISTClock, 1000);

  /* ========================================================================
     2. THEME SWITCH (Light Paper / Dark Obsidian with localStorage)
     ======================================================================== */
  const THEME_KEY = 'subham_portfolio_theme';
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleText = document.getElementById('theme-toggle-text');

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    if (themeToggleText) {
      themeToggleText.textContent = resolved === 'dark' ? 'Dark (Obsidian)' : 'Light (Paper)';
    }
    try {
      localStorage.setItem(THEME_KEY, resolved);
    } catch (err) {
      // Ignore storage write failure
    }
  }

  // Sync button label with whatever theme was restored in <head>
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ========================================================================
     3. AUDIENCE SWITCH (For Recruiters vs. For Clients)
     ======================================================================== */
  const AUDIENCE_COPY = {
    recruiters: {
      subheading:
        'Full-Stack Web Developer focused on clean relational databases, server-side PHP and Python logic, and straightforward frontend code without framework bloat.',
      label: 'TECHNICAL FOCUS // RECRUITERS',
      highlights: [
        'Normalized MySQL schemas with foreign keys, role checks, and CSV/SQL exports.',
        'Server-side workflows in PHP & Python backed by dependency-free Vanilla JS.',
        'Clean semantic HTML5, responsive CSS Grid, and predictable print stylesheets.'
      ]
    },
    clients: {
      subheading:
        'I build practical business software that saves manual work—from CRMs that stop missed follow-ups to GST billing tools and fast websites that bring local leads.',
      label: 'BUSINESS OUTCOMES // CLIENTS',
      highlights: [
        'Custom CRMs and tariff engines tailored to how your team actually works.',
        'Automated ₹ GST quotes, UPI QR codes, and print-ready PDF invoices in seconds.',
        'Fast WordPress and static sites configured cleanly for Google Search Console.'
      ]
    }
  };

  const audienceBtns = document.querySelectorAll('[data-audience]');
  const heroSubheadingEl = document.getElementById('hero-subheading');
  const highlightsLabelEl = document.getElementById('highlights-label');
  const highlightsListEl = document.getElementById('highlights-list');

  function setAudienceMode(mode) {
    const data = AUDIENCE_COPY[mode] || AUDIENCE_COPY.recruiters;

    audienceBtns.forEach(function (btn) {
      const isSelected = btn.getAttribute('data-audience') === mode;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (heroSubheadingEl) {
      heroSubheadingEl.textContent = data.subheading;
    }
    if (highlightsLabelEl) {
      highlightsLabelEl.textContent = data.label;
    }
    if (highlightsListEl) {
      highlightsListEl.innerHTML = '';
      data.highlights.forEach(function (text) {
        const li = document.createElement('li');
        li.textContent = text;
        highlightsListEl.appendChild(li);
      });
    }
  }

  audienceBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setAudienceMode(btn.getAttribute('data-audience'));
    });
  });

  /* ========================================================================
     4. PRINT / SAVE RESUME TRIGGER
     ======================================================================== */
  const printResumeBtn = document.getElementById('print-resume-btn');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', function () {
      window.print();
    });
  }

  /* ========================================================================
     5. PROJECT TECHNICAL NOTES MODAL
     ======================================================================== */
  const PROJECT_NOTES = {
    crm: {
      tag: 'PHP // MYSQL // JAVASCRIPT',
      title: 'Lead & Operations CRM — Technical Notes',
      schema: [
        'users (id PK, name, email UNIQUE, password_hash, role ENUM("admin","agent"))',
        'leads (id PK, client_name, phone, city, source, assigned_to FK -> users.id,',
        '       status ENUM("New","Follow-Up","Converted","Lost"), next_followup_at DATETIME)',
        'lead_logs (id PK, lead_id FK -> leads.id, user_id FK -> users.id, note, created_at)'
      ].join('\n'),
      problem:
        'Sales agents were updating the same incoming enquiries simultaneously, causing duplicate calls and missed 24-hour follow-ups. I solved this by introducing row-level assignment locks in MySQL transactions, indexing next_followup_at for fast daily recall queries, and streaming UTF-8 Excel/CSV plus raw SQL table dumps directly via PHP headers without loading large result sets into memory.'
    },
    invoice: {
      tag: 'JAVASCRIPT // HTML & CSS // PYTHON',
      title: 'Quotation & GST Invoice Generator — Technical Notes',
      schema: [
        'QuotePayload {',
        '  quote_no: string, client_gstin: string, gst_slab: 5 | 12 | 18,',
        '  markup_pct: number, items: Array<{ day, description, base_inr }>,',
        '  upi_vpa: string  // Generates standard upi://pay?... QR payload',
        '}'
      ].join('\n'),
      problem:
        'Manual multi-day quotes frequently broke when markup percentages or GST slabs changed last minute, and browsers added awkward page splits across line items during PDF export. I isolated all currency arithmetic in integer paise before converting back to ₹ with en-IN formatting, embedded client-side UPI deep-link QR generation, and wrote strict @media print rules with break-inside: avoid on invoice rows.'
    },
    itinerary: {
      tag: 'PHP // SQL // BOOTSTRAP 5',
      title: 'Custom Travel Itinerary & Rate Engine — Technical Notes',
      schema: [
        'hotels (id PK, region, hotel_name, room_type, peak_rate, offpeak_rate)',
        'cabs (id PK, vehicle_type, seats, day_tariff, extra_km_rate)',
        'itineraries (id PK, share_slug UNIQUE, pax_count, days, total_inr, created_at)',
        'itinerary_days (id PK, itinerary_id FK -> itineraries.id, day_no, hotel_id, cab_id)'
      ].join('\n'),
      problem:
        'Regional tour prices change across peak and off-season dates, and group per-head splits vary depending on extra beds and vehicle capacity. I normalized seasonal tariff tables in SQL and built a deterministic pricing engine in PHP that calculates room-sharing remainders, cab counts, and per-person ₹ totals while generating tamper-safe random share slugs for client previews.'
    },
    seo: {
      tag: 'WORDPRESS // HTML & CSS // JAVASCRIPT',
      title: 'Commercial Business Website & Technical SEO — Technical Notes',
      schema: [
        'Structured Data (JSON-LD): LocalBusiness + Service + FAQPage',
        'Enquiry Table: wp_custom_enquiries (id PK, name, phone, service, page_url, created_at)',
        'Performance Budget: < 25 KB custom CSS/JS, deferred non-critical scripts'
      ].join('\n'),
      problem:
        'The client site suffered from heavy page-builder scripts, duplicate canonical URLs, and unindexed service pages in Google Search Console. I stripped unnecessary theme assets, implemented clean semantic HTML with LocalBusiness JSON-LD schema, fixed XML sitemap and canonical tags, and wired a lightweight enquiry handler with honeypot spam checks.'
    }
  };

  const modalEl = document.getElementById('notes-modal');
  const modalTagEl = document.getElementById('modal-tag');
  const modalTitleEl = document.getElementById('modal-title');
  const modalSchemaEl = document.getElementById('modal-schema');
  const modalProblemEl = document.getElementById('modal-problem');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const noteButtons = document.querySelectorAll('.technical-notes-btn');
  let lastFocusedTrigger = null;

  function openProjectModal(key, triggerBtn) {
    const info = PROJECT_NOTES[key];
    if (!info || !modalEl) return;

    lastFocusedTrigger = triggerBtn || null;
    modalTagEl.textContent = info.tag;
    modalTitleEl.textContent = info.title;
    modalSchemaEl.textContent = info.schema;
    modalProblemEl.textContent = info.problem;

    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  noteButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openProjectModal(btn.getAttribute('data-project'), btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalEl) {
    modalEl.addEventListener('click', function (event) {
      if (event.target === modalEl) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeProjectModal();
    }
  });

  /* ========================================================================
     6. TOAST NOTIFICATION & CLIPBOARD HELPER
     ======================================================================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg);
        },
        function () {
          fallbackCopy(text, successMsg);
        }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast('Copy failed. Please select and copy manually.');
    }
    document.body.removeChild(textarea);
  }

  /* ========================================================================
     7. FOOTER EMAIL COPY & CURRENT YEAR
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      copyTextToClipboard('ss9017129@gmail.com', 'Email copied: ss9017129@gmail.com');
    });
  }

  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
