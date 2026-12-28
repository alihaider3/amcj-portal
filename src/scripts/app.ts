// @ts-nocheck
/**
 * AMCJ portal — progressive enhancement for every page.
 * Loaded once; page-level listeners are rebound on every Astro page load.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const ICON_PATHS = {
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  'chevron-left': '<path d="m15 6-6 6 6 6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  play: '<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="2.6"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  hospital: '<path d="M4 21V8l8-5 8 5v13"/><path d="M2 21h20"/><path d="M12 7v6M9 10h6"/>',
};

function iconSvg(name, size = 16) {
  const body = ICON_PATHS[name] || ICON_PATHS.info;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true">${body}</svg>`;
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function readJson(id) {
  const el = document.getElementById(id);
  if (!el) return null;
  try {
    return JSON.parse(el.textContent || 'null');
  } catch {
    return null;
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function pad(num) {
  return String(num).padStart(2, '0');
}

function debounce(fn, wait = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

const STORAGE = {
  theme: 'amcj-theme',
  bookmarks: 'amcj-notice-bookmarks',
  checklist: 'amcj-checklist',
  contactDraft: 'amcj-draft-contact',
  alumniDraft: 'amcj-draft-alumni',
  applicationDraft: 'amcj-draft-application',
};

/* --------------------------------------------------------------------------
   Toasts, downloads & printing
   -------------------------------------------------------------------------- */

function showToast(message, type = 'success') {
  const region = document.getElementById('toast-region');
  if (!region) return;
  while (region.children.length >= 3) region.firstElementChild?.remove();
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
  toast.innerHTML = `${iconSvg(type === 'error' ? 'alert' : 'check', 16)}<span>${esc(message)}</span>`;
  region.appendChild(toast);
  const remove = () => {
    if (!toast.isConnected) return;
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 260);
  };
  const timer = setTimeout(remove, 4600);
  toast.addEventListener('click', () => {
    clearTimeout(timer);
    remove();
  });
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function printDetail() {
  if (!document.getElementById('detail-modal')?.classList.contains('is-open')) return;
  document.body.classList.add('printing-detail');
  const cleanup = () => {
    document.body.classList.remove('printing-detail');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  setTimeout(() => {
    window.print();
    setTimeout(cleanup, 1200);
  }, 80);
}

/* --------------------------------------------------------------------------
   Theme
   -------------------------------------------------------------------------- */

function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncThemeUI() {
  const theme = getTheme();
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    button.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a1210' : '#003629');
}

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE.theme, next);
  } catch {
    /* storage may be unavailable */
  }
  syncThemeUI();
}

/* --------------------------------------------------------------------------
   App boot
   -------------------------------------------------------------------------- */

let pageController = null;
let pageStarted = false;
let navigationInFlight = false;

function startPage() {
  const bar = document.getElementById('page-progress');
  if (bar) {
    bar.classList.remove('is-loading');
    bar.classList.add('is-done');
    setTimeout(() => bar.classList.remove('is-done'), 420);
  }
  pageController?.abort();
  pageController = new AbortController();
  pageStarted = true;
  initPage(pageController.signal);
}

export function initApp() {
  if (typeof window !== 'undefined' && window.__amcjBooted) return;
  window.__amcjBooted = true;

  const progress = () => document.getElementById('page-progress');

  document.addEventListener('astro:before-preparation', () => {
    navigationInFlight = true;
    closeDrawerImmediate();
    const bar = progress();
    if (bar) {
      bar.classList.remove('is-done');
      bar.classList.add('is-loading');
    }
  });

  document.addEventListener('astro:after-swap', () => {
    document.body.classList.remove('no-scroll', 'printing-detail');
    activeModalId = null;
    modalLastFocus = null;
    lightboxState = null;
    applicationState = null;
    closeDrawerImmediate();
  });

  document.addEventListener('astro:page-load', () => {
    // Astro also emits page-load on the initial window `load` event. We boot
    // the page as soon as the module runs so controls work before images
    // finish loading, and only re-boot here after a client-side navigation.
    if (!navigationInFlight && pageStarted) {
      const bar = progress();
      if (bar) bar.classList.remove('is-loading');
      return;
    }
    navigationInFlight = false;
    startPage();
  });

  startPage();
}

/* --------------------------------------------------------------------------
   Modal & drawer infrastructure
   -------------------------------------------------------------------------- */

let activeModalId = null;
let modalLastFocus = null;
let drawerLastFocus = null;
let isDrawerOpen = false;
let lightboxState = null;
let applicationState = null;

function updateScrollLock() {
  const modalOpen = Boolean(document.querySelector('.modal.is-open:not([hidden])'));
  document.body.classList.toggle('no-scroll', modalOpen || isDrawerOpen);
}

function focusableIn(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
}

function openModalEl(modal, focusSelector = null) {
  if (!modal) return;
  document.getElementById('header-sticky')?.classList.remove('is-hidden');
  modalLastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  activeModalId = modal.id;
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    updateScrollLock();
  });
  updateScrollLock();
  setTimeout(() => {
    if (!modal.classList.contains('is-open')) return;
    const panel = modal.querySelector('.modal-panel');
    const target = focusSelector ? modal.querySelector(focusSelector) : null;
    (target || panel)?.focus?.({ preventScroll: true });
  }, 60);
}

function closeModalEl(modal) {
  if (!modal || modal.hidden || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  modal.querySelectorAll('video').forEach((video) => {
    try {
      video.pause();
    } catch {
      /* noop */
    }
  });
  const id = modal.id;
  modal.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    if (modal.classList.contains('is-open')) return;
    modal.hidden = true;
    if (activeModalId === id) {
      activeModalId = null;
      const detailBody = document.getElementById('detail-modal-body');
      if (detailBody && id === 'detail-modal') detailBody.innerHTML = '';
      lightboxState = null;
      updateScrollLock();
      if (modalLastFocus && document.contains(modalLastFocus)) {
        modalLastFocus.focus({ preventScroll: true });
      }
    }
  }, 260);
}

function openDetail(html) {
  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  if (!modal || !body) return;
  const searchModal = document.getElementById('search-modal');
  if (searchModal?.classList.contains('is-open')) closeModalEl(searchModal);
  body.innerHTML = html;
  openModalEl(modal);
}

function closeDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  if (!drawer || !drawer.classList.contains('is-open')) {
    isDrawerOpen = false;
    return;
  }
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  isDrawerOpen = false;
  document.querySelectorAll('[data-menu-toggle]').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
  updateScrollLock();
  if (drawerLastFocus && document.contains(drawerLastFocus)) drawerLastFocus.focus({ preventScroll: true });
}

function closeDrawerImmediate() {
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }
  isDrawerOpen = false;
  document.querySelectorAll('[data-menu-toggle]').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
}

function openDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  if (!drawer) return;
  const header = document.getElementById('header-sticky');
  header?.classList.remove('is-hidden');
  drawerLastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  // Drop-down menu opens right below the sticky header (navbar + notice ticker).
  if (header) {
    const bottom = Math.ceil(header.getBoundingClientRect().bottom);
    if (bottom > 0) drawer.style.setProperty('--drawer-top', `${bottom + 8}px`);
  }
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  isDrawerOpen = true;
  document.querySelectorAll('[data-menu-toggle]').forEach((btn) => btn.setAttribute('aria-expanded', 'true'));
  updateScrollLock();
  setTimeout(() => {
    let target = drawer.querySelector('.drawer-head .btn-icon');
    if (!target || target.offsetParent === null) target = drawer.querySelector('.drawer-link, .drawer-tool');
    if (target instanceof HTMLElement) target.focus({ preventScroll: true });
  }, 80);
}

/* --------------------------------------------------------------------------
   Global search
   -------------------------------------------------------------------------- */

let searchEntries = [];
let searchActiveIndex = 0;

function loadSearchIndex() {
  const data = readJson('search-index');
  searchEntries = Array.isArray(data) ? data : [];
}

function scoreEntry(entry, tokens) {
  const title = entry.title.toLowerCase();
  const keywords = (entry.keywords || '').toLowerCase();
  const category = (entry.category || '').toLowerCase();
  const description = (entry.description || '').toLowerCase();
  let score = 0;
  for (const token of tokens) {
    let tokenScore = 0;
    if (title.includes(token)) tokenScore += 7;
    if (keywords.includes(token)) tokenScore += 4;
    if (category.includes(token)) tokenScore += 2;
    if (description.includes(token)) tokenScore += 1;
    if (tokenScore === 0) return 0;
    score += tokenScore;
  }
  if (title.startsWith(tokens[0])) score += 2;
  return score;
}

function searchResultHtml(entry) {
  const icon = entry.category.startsWith('Notice') ? 'file-text' : entry.category.startsWith('Course') ? 'book' : entry.category.startsWith('Department') ? 'hospital' : 'arrow-up-right';
  return `<a class="search-result" href="${esc(entry.url)}" data-search-result>
    <span class="icon-tile">${iconSvg(icon, 16)}</span>
    <span class="search-result-main">
      <span class="search-result-cat">${esc(entry.category)}</span>
      <strong>${esc(entry.title)}</strong>
      <span class="search-result-desc">${esc(entry.description)}</span>
    </span>
    ${iconSvg('arrow-up-right', 15)}
  </a>`;
}

function renderSearch(query) {
  const results = document.getElementById('search-results');
  if (!results) return;
  const q = query.trim().toLowerCase();
  let list = [];
  if (!q) {
    list = searchEntries.filter((entry) => entry.category === 'Page').slice(0, 6);
    if (!list.length) list = searchEntries.slice(0, 6);
  } else {
    const tokens = q.split(/\s+/).filter(Boolean).slice(0, 6);
    list = searchEntries
      .map((entry) => ({ entry, score: scoreEntry(entry, tokens) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
      .slice(0, 12)
      .map((item) => item.entry);
  }
  searchActiveIndex = 0;
  if (!list.length) {
    results.innerHTML = `<div class="search-empty"><strong>No matches for “${esc(query.trim())}”</strong>Try a page name like “notices”, a course like “physiology”, or a topic like “hostel”.</div>`;
    return;
  }
  results.innerHTML =
    (q ? '' : '<div class="search-empty" style="padding:10px 12px 6px;text-align:left"><strong style="font-size:12px;font-family:var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)">Popular pages</strong></div>') +
    list.map(searchResultHtml).join('');
  highlightSearchResult(0);
}

function highlightSearchResult(index) {
  const results = document.getElementById('search-results');
  if (!results) return;
  const items = Array.from(results.querySelectorAll('[data-search-result]'));
  if (!items.length) return;
  searchActiveIndex = (index + items.length) % items.length;
  items.forEach((item, i) => item.classList.toggle('is-highlighted', i === searchActiveIndex));
  items[searchActiveIndex].scrollIntoView({ block: 'nearest' });
}

function openSearch() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input');
  if (!modal || !input) return;
  if (isDrawerOpen) closeDrawerImmediate();
  if (!searchEntries.length) loadSearchIndex();
  if (activeModalId === 'detail-modal') {
    closeModalEl(document.getElementById('detail-modal'));
  }
  openModalEl(modal, '#search-input');
  input.value = '';
  renderSearch('');
  setTimeout(() => input.focus({ preventScroll: true }), 80);
}

/* --------------------------------------------------------------------------
   Page init
   -------------------------------------------------------------------------- */

function initPage(signal) {
  const add = (target, type, handler, options) => {
    if (!target || typeof target.addEventListener !== 'function') return;
    target.addEventListener(type, handler, { signal, ...(options || {}) });
  };
  loadSearchIndex();
  syncThemeUI();
  initNavigation(add, signal);
  initHeaderScroll(add, signal);
  initTicker(add);
  initReveal(signal);
  initCounters(signal);
  initTabs(add, signal);
  initSimpleFilters(add, signal);
  initDemoForms(add, signal);
  initApplication(add, signal);
  initHome(add, signal);
  initPhaseSwitchers(add, signal);
  initNotices(add, signal);
  initAcademics(add, signal);
  initHospital(add, signal);
  initStudentLife(add, signal);
  initMedia(add, signal);
  initDirectory(add, signal);
  initGlobalDelegation(add, signal);
  handleInitialHash(signal);
}

/* --------------------------------------------------------------------------
   Navigation, header & ticker
   -------------------------------------------------------------------------- */

function normalizedPath(pathname) {
  let p = pathname.split(/[?#]/)[0] || '/';
  if (!p.endsWith('/')) p += '/';
  return p;
}

function initNavigation(add, signal) {
  const current = normalizedPath(location.pathname);
  const currentHash = location.hash;
  const matchingLinks = [];
  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    link.classList.remove('is-active');
    link.removeAttribute('aria-current');
    const href = link.getAttribute('href') || '';
    try {
      const url = new URL(href, location.href);
      if (normalizedPath(url.pathname) === current) matchingLinks.push({ link, hash: url.hash });
    } catch {
      /* ignore malformed href */
    }
  });
  if (matchingLinks.length) {
    const chosen = matchingLinks.find((m) => m.hash && m.hash === currentHash)
      || matchingLinks.find((m) => !m.hash)
      || matchingLinks[0];
    chosen.link.classList.add('is-active');
    chosen.link.setAttribute('aria-current', 'page');
  }
  document.querySelectorAll('[data-nav-trigger]').forEach((trigger) => {
    const href = trigger.getAttribute('data-href') || '';
    trigger.classList.toggle('is-active', normalizedPath(new URL(href, location.href).pathname) === current);
  });

  document.querySelectorAll('.nav-item.has-mega').forEach((item) => {
    const trigger = item.querySelector('[data-nav-trigger]');
    item.addEventListener('mouseenter', () => {
      // Only one dropdown should remain open while moving across the nav.
      document.querySelectorAll('.nav-item.open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('[data-nav-trigger]')?.setAttribute('aria-expanded', 'false');
        }
      });
    }, { signal });
    if (trigger) {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        const willOpen = !item.classList.contains('open');
        document.querySelectorAll('.nav-item.open').forEach((openItem) => {
          openItem.classList.remove('open');
          openItem.querySelector('[data-nav-trigger]')?.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      }, { signal });
    }
  });

  add(document, 'click', (event) => {
    const trigger = event.target.closest?.('[data-nav-trigger]');
    if (!trigger) {
      document.querySelectorAll('.nav-item.open').forEach((openItem) => {
        if (!openItem.contains(event.target)) {
          openItem.classList.remove('open');
          openItem.querySelector('[data-nav-trigger]')?.setAttribute('aria-expanded', 'false');
        }
      });
    }
    if (event.target.closest?.('.mega a')) {
      document.querySelectorAll('.nav-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('[data-nav-trigger]')?.setAttribute('aria-expanded', 'false');
      });
    }
  }, true);

  add(document, 'click', (event) => {
    if (event.target.closest?.('[data-menu-toggle]')) {
      if (isDrawerOpen) closeDrawer();
      else openDrawer();
      return;
    }
    if (event.target.closest?.('[data-menu-close]')) {
      closeDrawer();
      return;
    }
    const drawer = document.getElementById('mobile-drawer');
    if (drawer && isDrawerOpen && event.target.closest?.('#mobile-drawer a')) {
      closeDrawer();
    }
  });

  // Drawer focus trap
  add(document, 'keydown', (event) => {
    if (event.key !== 'Tab' || !isDrawerOpen) return;
    const drawer = document.getElementById('mobile-drawer');
    const panel = drawer?.querySelector('.drawer-panel');
    if (!panel) return;
    const focusables = focusableIn(panel);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function initHeaderScroll(add, signal) {
  const header = document.getElementById('header-sticky');
  const backToTop = document.getElementById('back-to-top');
  const scrollBar = document.getElementById('scroll-progress');
  const reduced = prefersReducedMotion();

  const syncHeaderHeight = () => {
    if (!header) return;
    const height = Math.ceil(header.getBoundingClientRect().height);
    if (height > 0) document.documentElement.style.setProperty('--header-height', `${height}px`);
  };
  syncHeaderHeight();
  add(window, 'resize', syncHeaderHeight, { passive: true });
  add(window, 'load', syncHeaderHeight);
  document.fonts?.ready.then(syncHeaderHeight).catch(() => {});
  if (header && typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(header);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }

  let lastY = Math.max(0, window.scrollY || window.pageYOffset || 0);
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const delta = y - lastY;
    header?.classList.toggle('is-scrolled', y > 12);
    header?.classList.toggle('is-condensed', y > 110);
    if (header) {
      const locked = document.body.classList.contains('no-scroll') || header.matches(':focus-within');
      if (reduced || locked || y < 220) {
        header.classList.remove('is-hidden');
      } else if (Math.abs(delta) > 5) {
        header.classList.toggle('is-hidden', delta > 0);
      }
    }
    backToTop?.classList.toggle('is-visible', y > 560);
    if (scrollBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      scrollBar.style.transform = `scaleX(${ratio})`;
    }
    lastY = y;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  add(window, 'scroll', onScroll, { passive: true });
  add(window, 'resize', onScroll, { passive: true });
  update();
}

function initTicker(add) {
  const ticker = document.getElementById('notice-ticker');
  const button = ticker?.querySelector('[data-ticker-toggle]');
  const track = ticker?.querySelector('#ticker-track');
  if (!ticker || !button || !track) return;
  let paused = prefersReducedMotion();
  const sync = () => {
    ticker.classList.toggle('is-paused', paused);
    track.classList.toggle('marquee-paused', paused);
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Resume moving notices' : 'Pause moving notices');
    button.setAttribute('title', paused ? 'Resume moving notices' : 'Pause moving notices');
  };
  sync();
  // Hover/focus on the ticker pauses it temporarily without toggling the button state.
  const hoverPause = (event) => {
    if (paused) return;
    track.classList.toggle('marquee-paused', event.type === 'mouseenter' || event.type === 'focusin');
  };
  add(ticker, 'mouseenter', hoverPause);
  add(ticker, 'mouseleave', hoverPause);
  add(ticker, 'focusin', hoverPause);
  add(ticker, 'focusout', hoverPause);
  add(button, 'click', () => {
    paused = !paused;
    sync();
  });
}

/* --------------------------------------------------------------------------
   Reveal animations, counters
   -------------------------------------------------------------------------- */

function initReveal(signal) {
  const AUTO_REVEAL_SELECTOR = [
    '.section-head',
    '.cta-band',
    '.glass-card',
    '.notice-card',
    '.course-card',
    '.dept-card',
    '.news-card',
    '.gallery-item',
    '.video-card',
    '.leader-card',
    '.home-leader-card',
    '.home-event-card',
    '.resource-card',
    '.career-block',
    '.career-item',
    '.guide-card',
    '.dir-card',
    '.dir-quick-card',
    '.ward-card',
    '.campus-card',
    '.research-card',
    '.infra-card',
    '.mv-card',
    '.fee-card',
    '.intl-card',
    '.calendar-card',
    '.timeline-item',
    '.handbook-shell',
    '.error-panel',
  ].join(', ');

  // Reveal ordinary content cards on scroll too, skipping anything already
  // animated by hand or nested inside another reveal wrapper.
  const counters = new Map();
  document.querySelectorAll(AUTO_REVEAL_SELECTOR).forEach((el) => {
    if (el.hasAttribute('data-reveal')) return;
    if (el.closest('.site-header, .drawer, .modal')) return;
    if (el.parentElement?.closest(AUTO_REVEAL_SELECTOR) || el.parentElement?.closest('[data-reveal]')) return;
    el.setAttribute('data-reveal', '');
    const parent = el.parentElement || document.body;
    const index = counters.get(parent) || 0;
    counters.set(parent, index + 1);
    if (!el.style.getPropertyValue('--d')) {
      el.style.setProperty('--d', `${Math.min(index, 5) * 55}ms`);
    }
  });

  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!items.length) return;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-revealed'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
  );
  items.forEach((item) => observer.observe(item));
  signal.addEventListener('abort', () => observer.disconnect());
}

function animateCount(el) {
  const target = Number(el.dataset.count || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 1250;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = `${prefix}${target}${suffix}`;
  };
  requestAnimationFrame(step);
}

function initCounters(signal) {
  const items = Array.from(document.querySelectorAll('[data-count]'));
  if (!items.length) return;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        if (el.dataset.counted === 'true') return;
        el.dataset.counted = 'true';
        animateCount(el);
      });
    },
    { threshold: 0.45 }
  );
  items.forEach((item) => observer.observe(item));
  signal.addEventListener('abort', () => observer.disconnect());
}

/* --------------------------------------------------------------------------
   Tabs
   -------------------------------------------------------------------------- */

function setupTabGroup(root, add, signal) {
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[data-tab-panel]'));
  if (!tabs.length || !panels.length) return null;

  const activate = (key, { focus = false, scroll = false } = {}) => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.tab === key;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && focus) tab.focus({ preventScroll: true });
    });
    panels.forEach((panel) => {
      const selected = panel.dataset.tabPanel === key;
      panel.hidden = !selected;
      panel.classList.toggle('is-active', selected);
    });
    if (scroll) {
      const target = tabs.find((t) => t.dataset.tab === key) || root;
      requestAnimationFrame(() => target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' }));
    }
    document.dispatchEvent(new CustomEvent('amcj:tabchange', { detail: { root, key } }));
  };

  tabs.forEach((tab, index) => {
    if (!tab.id) tab.id = `${root.dataset.tabs || 'tabs'}-${tab.dataset.tab}`;
    const panel = panels.find((p) => p.dataset.tabPanel === tab.dataset.tab);
    if (panel) {
      if (!panel.id) panel.id = `${tab.id}-panel`;
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', tab.id);
    }
    tab.addEventListener('click', () => activate(tab.dataset.tab), { signal });
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      activate(tabs[next].dataset.tab, { focus: true });
    }, { signal });
  });

  const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
  activate(initial.dataset.tab);
  return { root, tabs, panels, activate };
}

function initTabs(add, signal) {
  const groups = Array.from(document.querySelectorAll('[data-tabs]')).map((root) => setupTabGroup(root, add, signal)).filter(Boolean);

  const activateForHash = (hash, { scroll = false } = {}) => {
    const id = decodeURIComponent((hash || '').replace(/^#/, ''));
    if (!id) return false;
    let el = document.getElementById(id);
    if (!el) return false;
    // If the target lives inside a hidden tab panel, use its parent panel.
    const panel = el.closest('[data-tab-panel]');
    const group = el.closest('[data-tabs]') || (panel ? panel.closest('[data-tabs]') : null);
    if (!group) return false;
    const state = groups.find((g) => g.root === group);
    if (!state) return false;
    let key = null;
    if (el.matches('[role="tab"]')) key = el.dataset.tab;
    else if (panel) key = panel.dataset.tabPanel;
    else if (el.closest('[role="tab"]')) key = el.closest('[role="tab"]').dataset.tab;
    if (!key) return false;
    state.activate(key, { scroll });
    return true;
  };

  window.__amcjActivateForHash = activateForHash;

  add(window, 'hashchange', () => {
    activateForHash(location.hash, { scroll: true });
  });

  // Make same-page links to tab anchors reliable even when a client-side router
  // updates the URL with pushState (which does not emit hashchange).
  add(document, 'click', (event) => {
    const link = event.target.closest?.('a[href*="#"]');
    if (!link) return;
    const raw = link.getAttribute('href') || '';
    if (!raw || raw.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(raw) || link.target === '_blank') return;
    let url;
    try {
      url = new URL(raw, location.href);
    } catch {
      return;
    }
    if (normalizedPath(url.pathname) !== normalizedPath(location.pathname)) return;
    const id = decodeURIComponent(url.hash.replace(/^#/, ''));
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const panel = target.closest('[data-tab-panel]');
    const group = target.closest('[data-tabs]') || panel?.closest('[data-tabs]');
    if (!group) return;
    setTimeout(() => activateForHash(`#${id}`, { scroll: true }), 0);
  });
}

function handleInitialHash(signal) {
  const hash = location.hash;
  if (hash && typeof window.__amcjActivateForHash === 'function') {
    const activated = window.__amcjActivateForHash(hash, { scroll: false });
    if (activated) {
      const id = decodeURIComponent(hash.replace(/^#/, ''));
      const el = document.getElementById(id);
      if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    }
  }
}

/* --------------------------------------------------------------------------
   Simple filter groups
   -------------------------------------------------------------------------- */

/* Staggered entrance animation for category filter changes. */
function animateFilterItems(items) {
  if (prefersReducedMotion()) return;
  const visible = items.filter((item) => item && !item.hidden);
  visible.forEach((item) => {
    item.classList.remove('filter-in');
    item.style.setProperty('--fi', String(Math.min(visible.indexOf(item), 12)));
  });
  // Single reflow so every animation restarts together.
  void document.body.offsetWidth;
  visible.forEach((item) => item.classList.add('filter-in'));
}

function initSimpleFilters(add, signal) {
  const bars = Array.from(document.querySelectorAll('[data-filter-group]'));
  const groupState = new Map();

  const applyGroup = (group) => {
    const state = groupState.get(group);
    if (!state) return;
    const { active, term } = state;
    const items = Array.from(document.querySelectorAll(`[data-filter-item][data-group="${group}"]`));
    let visible = 0;
    items.forEach((item) => {
      const cats = (item.dataset.cats || '').split(/\s+/).filter(Boolean);
      const catOk = active === 'all' || cats.includes(active);
      const haystack = (item.dataset.search || item.textContent || '').toLowerCase();
      const termOk = !term || haystack.includes(term);
      const show = catOk && termOk;
      item.hidden = !show;
      if (show) visible += 1;
    });
    const countEl = document.querySelector(`[data-filter-count="${group}"]`);
    if (countEl) countEl.textContent = String(visible);
    const totalEl = document.querySelector(`[data-filter-total="${group}"]`);
    if (totalEl) totalEl.textContent = String(items.length);
    const emptyEl = document.querySelector(`[data-filter-empty="${group}"]`);
    if (emptyEl) emptyEl.hidden = visible > 0;
    document.dispatchEvent(new CustomEvent('amcj:filterchange', { detail: { group, visible, total: items.length } }));
  };

  bars.forEach((bar) => {
    const group = bar.dataset.filterGroup;
    if (!group) return;
    if (!groupState.has(group)) groupState.set(group, { active: bar.querySelector('[aria-pressed="true"]')?.dataset.filter || 'all', term: '' });
    add(bar, 'click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      const state = groupState.get(group);
      state.active = button.dataset.filter || 'all';
      bar.querySelectorAll('[data-filter]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn === button)));
      applyGroup(group);
      const items = Array.from(document.querySelectorAll(`[data-filter-item][data-group="${group}"]`));
      animateFilterItems(items);
    });
    const search = document.querySelector(`[data-filter-search="${group}"]`);
    if (search) {
      add(search, 'input', () => {
        const state = groupState.get(group);
        state.term = search.value.trim().toLowerCase();
        applyGroup(group);
      });
      // Keep state in sync if the input was pre-filled by browser restoration.
      groupState.get(group).term = search.value.trim().toLowerCase();
    }
    applyGroup(group);
  });

  signal.addEventListener('abort', () => groupState.clear());
}

/* --------------------------------------------------------------------------
   Form validation helpers + demo forms
   -------------------------------------------------------------------------- */

function setFieldError(field, message) {
  const wrapper = field.closest('.field');
  const errorEl = wrapper?.querySelector('.field-error');
  if (message) {
    field.setAttribute('aria-invalid', 'true');
    if (errorEl) errorEl.textContent = message;
  } else {
    field.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
  }
}

function fieldErrorMessage(field) {
  if (field.validity.valid) return '';
  if (field.validity.valueMissing) {
    if (field.type === 'checkbox') return 'Please tick this box to continue.';
    if (field.tagName === 'SELECT') return 'Please select an option.';
    return field.dataset.errorRequired || 'Please complete this field.';
  }
  if (field.validity.typeMismatch) {
    if (field.type === 'email') return 'Enter a valid email address, for example name@example.com.';
    return 'Enter a valid value.';
  }
  if (field.validity.tooShort) return `Please use at least ${field.minLength} characters.`;
  if (field.validity.patternMismatch) return field.dataset.errorPattern || 'Please match the requested format.';
  if (field.validity.rangeOverflow || field.validity.rangeUnderflow) return field.dataset.errorRange || 'Enter a value within the allowed range.';
  return 'Please check this field.';
}

function validateField(field) {
  if (!field || field.disabled || field.type === 'hidden' || field.closest('.hp-field')) return true;
  if (!field.willValidate) return true;
  const message = fieldErrorMessage(field);
  setFieldError(field, message);
  return !message;
}

function controlsIn(scope) {
  return Array.from(scope.querySelectorAll('input, select, textarea')).filter(
    (field) => !field.disabled && field.type !== 'hidden' && !field.closest('.hp-field')
  );
}

function validateScope(scope) {
  let firstInvalid = null;
  controlsIn(scope).forEach((field) => {
    if (!validateField(field) && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    firstInvalid.focus({ preventScroll: false });
    firstInvalid.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
  }
  return !firstInvalid;
}

function serializeForm(form) {
  const data = {};
  controlsIn(form).forEach((field) => {
    if (!field.name) return;
    if (field.type === 'checkbox') data[field.name] = field.checked;
    else if (field.type === 'radio') {
      if (field.checked) data[field.name] = field.value;
    } else data[field.name] = field.value;
  });
  return data;
}

function restoreForm(form, values) {
  if (!values || typeof values !== 'object') return;
  controlsIn(form).forEach((field) => {
    if (!field.name || !(field.name in values)) return;
    if (field.type === 'checkbox') field.checked = Boolean(values[field.name]);
    else if (field.type === 'radio') field.checked = values[field.name] === field.value;
    else field.value = values[field.name] ?? '';
  });
}

function safeGet(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function safeRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* noop */
  }
}

function initDemoForms(add, signal) {
  const forms = Array.from(document.querySelectorAll('form[data-demo-form]'));
  forms.forEach((form) => {
    const key = form.dataset.demoForm;
    const storageKey = key === 'contact' ? STORAGE.contactDraft : STORAGE.alumniDraft;
    const successEl = document.querySelector(`[data-form-success="${key}"]`);
    const statusEl = document.querySelector(`[data-draft-status="${key}"]`);
    const submitBtn = form.querySelector('[type="submit"]');
    let submitted = false;
    let busy = false;

    const markStatus = (prefix) => {
      if (!statusEl) return;
      statusEl.textContent = `${prefix} · ${formatTime()}`;
      statusEl.classList.add('is-saved');
    };

    const saveDraft = debounce(() => {
      if (submitted) return;
      const values = serializeForm(form);
      const hasContent = Object.values(values).some((v) => (typeof v === 'string' ? v.trim() !== '' : Boolean(v)));
      if (!hasContent) {
        safeRemove(storageKey);
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.classList.remove('is-saved');
        }
        return;
      }
      safeSet(storageKey, { values, savedAt: Date.now() });
      markStatus('Draft saved locally');
    }, 300);

    const stored = safeGet(storageKey);
    if (stored?.values) {
      restoreForm(form, stored.values);
      if (statusEl) {
        statusEl.textContent = `Draft restored · ${formatTime(new Date(stored.savedAt || Date.now()))}`;
        statusEl.classList.add('is-saved');
      }
    }

    controlsIn(form).forEach((field) => {
      add(field, 'input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
        saveDraft();
      });
      add(field, 'change', () => {
        if (field.getAttribute('aria-invalid') === 'true' || field.type === 'checkbox') validateField(field);
        saveDraft();
      });
    });

    add(form, 'submit', (event) => {
      event.preventDefault();
      if (busy) return;
      if (!validateScope(form)) {
        showToast('Please fix the highlighted fields.', 'error');
        return;
      }
      busy = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.label = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Preparing…';
      }
      setTimeout(() => {
        busy = false;
        submitted = true;
        const year = new Date().getFullYear();
        const ref = `AMCJ-${key.toUpperCase().slice(0, 4)}-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
        const refEl = document.querySelector(`[data-success-ref="${key}"]`);
        if (refEl) refEl.textContent = ref;
        const name = form.querySelector('[name="name"], [name="fullName"]')?.value?.trim() || '';
        const successTitle = document.querySelector(`[data-success-name="${key}"]`);
        if (successTitle) successTitle.textContent = name || 'friend';
        form.hidden = true;
        if (successEl) {
          successEl.hidden = false;
          successEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
        }
        safeRemove(storageKey);
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.classList.remove('is-saved');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          if (submitBtn.dataset.label) submitBtn.innerHTML = submitBtn.dataset.label;
        }
        showToast('Demo submission recorded in this browser — nothing was sent.');
      }, 450);
    });

    const resetBtn = document.querySelector(`[data-form-reset="${key}"]`);
    if (resetBtn) {
      add(resetBtn, 'click', () => {
        form.reset();
        submitted = false;
        controlsIn(form).forEach((field) => setFieldError(field, ''));
        form.hidden = false;
        if (successEl) successEl.hidden = true;
        safeRemove(storageKey);
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.classList.remove('is-saved');
        }
        form.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
        form.querySelector('input:not([type="hidden"]), select, textarea')?.focus({ preventScroll: true });
      });
    }
  });
}

/* --------------------------------------------------------------------------
   Multi-step application form
   -------------------------------------------------------------------------- */

function initApplication(add, signal) {
  const form = document.querySelector('form[data-application-form]');
  if (!form) return;
  const steps = Array.from(form.querySelectorAll('[data-form-step]'));
  const indicators = Array.from(document.querySelectorAll('[data-app-indicator]'));
  const progressBar = document.querySelector('[data-app-progress] span');
  const summaryEl = form.querySelector('[data-app-summary]');
  const statusEl = document.querySelector('[data-draft-status="application"]');
  const successEl = document.querySelector('[data-app-success]');
  const receiptBackup = document.querySelector('[data-app-receipt-backup]');
  const totalSteps = steps.length;
  let currentStep = 1;
  let submitted = false;
  let busy = false;
  let lastReceipt = null;

  const markStatus = (prefix) => {
    if (!statusEl) return;
    statusEl.textContent = `${prefix} · ${formatTime()}`;
    statusEl.classList.add('is-saved');
  };

  const saveDraft = debounce(() => {
    if (submitted) return;
    const values = serializeForm(form);
    const hasContent = Object.values(values).some((v) => (typeof v === 'string' ? v.trim() !== '' : Boolean(v)));
    if (!hasContent) {
      safeRemove(STORAGE.applicationDraft);
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-saved');
      }
      return;
    }
    safeSet(STORAGE.applicationDraft, { values, savedAt: Date.now() });
    markStatus('Draft saved locally');
  }, 300);

  const labelFor = (name) => {
    const field = form.querySelector(`[name="${name}"]`);
    const label = field?.closest('.field')?.querySelector('label');
    if (!label) return name;
    const clone = label.cloneNode(true);
    clone.querySelectorAll('.optional, .req').forEach((n) => n.remove());
    return clone.textContent.trim();
  };

  const displayValue = (name) => {
    const values = serializeForm(form);
    return values[name] ?? '';
  };

  const buildSummary = () => {
    if (!summaryEl) return;
    const fields = [
      ['fullName', 'Applicant name'],
      ['email', 'Email address'],
      ['phone', 'Phone / WhatsApp'],
      ['nationality', 'Nationality'],
      ['quota', 'Nationality / quota'],
      ['session', 'Intended session'],
      ['sscGpa', 'SSC / equivalent GPA'],
      ['sscYear', 'SSC passing year'],
      ['hscGpa', 'HSC / equivalent GPA'],
      ['hscYear', 'HSC passing year'],
      ['equivalency', 'Equivalency / DGME reference'],
      ['englishTest', 'English proficiency'],
    ];
    summaryEl.innerHTML = fields
      .map(([name, label]) => {
        const raw = displayValue(name);
        let value = raw;
        if (name === 'quota' || name === 'session' || name === 'englishTest') {
          const field = form.querySelector(`[name="${name}"]`);
          value = field?.selectedOptions?.[0]?.textContent?.trim() || raw;
        }
        return `<div class="summary-item"><dt>${esc(label)}</dt><dd>${esc(value || '—')}</dd></div>`;
      })
      .join('');
  };

  const showStep = (step, { focus = false, scroll = false } = {}) => {
    currentStep = Math.min(Math.max(step, 1), totalSteps);
    steps.forEach((panel) => {
      const active = Number(panel.dataset.formStep) === currentStep;
      panel.hidden = !active;
    });
    indicators.forEach((indicator) => {
      const n = Number(indicator.dataset.step);
      indicator.classList.toggle('is-active', n === currentStep);
      indicator.classList.toggle('is-done', n < currentStep);
      if (n === currentStep) indicator.setAttribute('aria-current', 'step');
      else indicator.removeAttribute('aria-current');
    });
    if (progressBar) progressBar.style.width = `${(currentStep / totalSteps) * 100}%`;
    if (currentStep === totalSteps) buildSummary();
    if (focus) {
      const activePanel = steps.find((panel) => Number(panel.dataset.formStep) === currentStep);
      const first = activePanel?.querySelector('input:not([type="hidden"]), select, textarea, button');
      if (scroll) form.closest('.apply-card')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => first?.focus({ preventScroll: true }), scroll ? 280 : 30);
    }
  };

  const stored = safeGet(STORAGE.applicationDraft);
  if (stored?.values) {
    restoreForm(form, stored.values);
    if (statusEl) {
      statusEl.textContent = `Draft restored · ${formatTime(new Date(stored.savedAt || Date.now()))}`;
      statusEl.classList.add('is-saved');
    }
  }

  controlsIn(form).forEach((field) => {
    add(field, 'input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      saveDraft();
    });
    add(field, 'change', () => {
      if (field.getAttribute('aria-invalid') === 'true' || field.type === 'checkbox' || field.tagName === 'SELECT') validateField(field);
      saveDraft();
    });
  });

  form.querySelectorAll('[data-app-next]').forEach((btn) => {
    add(btn, 'click', () => {
      const panel = steps.find((p) => Number(p.dataset.formStep) === currentStep);
      if (panel && !validateScope(panel)) {
        showToast('Please complete the highlighted fields before continuing.', 'error');
        return;
      }
      showStep(currentStep + 1, { focus: true, scroll: true });
    });
  });

  form.querySelectorAll('[data-app-prev]').forEach((btn) => {
    add(btn, 'click', () => showStep(currentStep - 1, { focus: true, scroll: true }));
  });

  const recordFromForm = () => {
    const values = serializeForm(form);
    const year = new Date().getFullYear();
    const ref = `AMCJ-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
    const quotaText = form.querySelector('[name="quota"]')?.selectedOptions?.[0]?.textContent?.trim() || values.quota || '';
    const sessionText = form.querySelector('[name="session"]')?.selectedOptions?.[0]?.textContent?.trim() || values.session || '';
    return {
      ...values,
      ref,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      quotaText,
      sessionText,
      timestamp: new Date().toLocaleString(),
    };
  };

  const fillReceipt = (data) => {
    document.querySelectorAll('[data-receipt-ref]').forEach((el) => (el.textContent = data.ref));
    document.querySelectorAll('[data-receipt-name]').forEach((el) => (el.textContent = data.fullName || '—'));
    document.querySelectorAll('[data-receipt-email]').forEach((el) => (el.textContent = data.email || '—'));
    document.querySelectorAll('[data-receipt-quota]').forEach((el) => (el.textContent = data.quotaText || '—'));
    document.querySelectorAll('[data-receipt-session]').forEach((el) => (el.textContent = data.sessionText || '—'));
    document.querySelectorAll('[data-receipt-date]').forEach((el) => (el.textContent = data.date || '—'));
    document.querySelectorAll('[data-receipt-phone]').forEach((el) => (el.textContent = data.phone || '—'));
    document.querySelectorAll('[data-receipt-nationality]').forEach((el) => (el.textContent = data.nationality || '—'));
    document.querySelectorAll('[data-receipt-academic]').forEach((el) => {
      el.textContent = `SSC ${data.sscGpa || '—'} (${data.sscYear || '—'}) · HSC ${data.hscGpa || '—'} (${data.hscYear || '—'})`;
    });
    document.querySelectorAll('[data-receipt-english]').forEach((el) => (el.textContent = data.englishTest || '—'));
  };

  const receiptText = (data) => {
    const line = '='.repeat(64);
    return [
      'ARMY MEDICAL COLLEGE JASHORE (AMCJ)',
      'Foreign Student Desk — Application inquiry receipt (DEMO)',
      line,
      `Reference: ${data.ref}`,
      `Date: ${data.date}`,
      line,
      'APPLICANT',
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Nationality: ${data.nationality}`,
      `Quota: ${data.quotaText}`,
      `Intended session: ${data.sessionText}`,
      '',
      'ACADEMIC BACKGROUND',
      `SSC / equivalent GPA: ${data.sscGpa} (${data.sscYear})`,
      `HSC / equivalent GPA: ${data.hscGpa} (${data.hscYear})`,
      `Equivalency / DGME reference: ${data.equivalency || 'Not provided'}`,
      `English proficiency: ${data.englishTest}`,
      line,
      'IMPORTANT',
      'This is a demonstration receipt. No application data was transmitted',
      'to Army Medical College Jashore or any third party. This inquiry does',
      'not constitute admission or an offer of a seat.',
      '',
      'Verify official requirements with the Foreign Student Desk:',
      'international@amcj.edu.bd · +880 1769-558310 · https://amcj.edu.bd',
      line,
    ].join('\n');
  };

  const receiptHtml = (data) => `
    <div class="detail-meta"><span class="tag tag-admission">Application receipt · Demo</span><span class="notice-code">${esc(data.ref)}</span></div>
    <h2>Application inquiry receipt</h2>
    <p>Keep this reference for your records. This receipt confirms only that the demonstration form was completed in this browser — nothing was sent to AMCJ.</p>
    <div class="receipt" style="margin-top:16px">
      <div class="receipt-row"><span>Reference</span><strong class="receipt-ref">${esc(data.ref)}</strong></div>
      <div class="receipt-row"><span>Submitted (local)</span><strong>${esc(data.timestamp)}</strong></div>
      <div class="receipt-row"><span>Applicant</span><strong>${esc(data.fullName)}</strong></div>
      <div class="receipt-row"><span>Email</span><strong>${esc(data.email)}</strong></div>
      <div class="receipt-row"><span>Phone / WhatsApp</span><strong>${esc(data.phone)}</strong></div>
      <div class="receipt-row"><span>Nationality</span><strong>${esc(data.nationality)}</strong></div>
      <div class="receipt-row"><span>Quota</span><strong>${esc(data.quotaText)}</strong></div>
      <div class="receipt-row"><span>Intended session</span><strong>${esc(data.sessionText)}</strong></div>
      <div class="receipt-row"><span>Academic</span><strong>SSC ${esc(data.sscGpa)} (${esc(data.sscYear)}) · HSC ${esc(data.hscGpa)} (${esc(data.hscYear)})</strong></div>
      <div class="receipt-row"><span>English proficiency</span><strong>${esc(data.englishTest)}</strong></div>
    </div>
    <div class="detail-callout"><h4>Next steps in a real application</h4><ul>
      <li>Email the official Foreign Student Desk at international@amcj.edu.bd with your transcripts and equivalence documents.</li>
      <li>Confirm DGME equivalence and foreign quota requirements for your session before paying any fee.</li>
      <li>Check every deadline and requirement directly with the college; this demo form submits nothing.</li>
    </ul></div>
    <div class="detail-actions">
      <button class="btn btn-primary btn-sm" type="button" data-app-print-receipt>${iconSvg('printer', 15)} Print receipt</button>
      <button class="btn btn-ghost btn-sm" type="button" data-app-download-receipt>${iconSvg('download', 15)} Download receipt (.txt)</button>
    </div>`;

  add(form, 'submit', (event) => {
    event.preventDefault();
    if (busy) return;
    const activePanel = steps.find((p) => Number(p.dataset.formStep) === currentStep);
    if (activePanel && !validateScope(activePanel)) {
      showToast('Please tick the declaration to submit your inquiry.', 'error');
      return;
    }
    busy = true;
    const submitBtn = form.querySelector('[data-app-submit]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.label = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Preparing receipt…';
    }
    setTimeout(() => {
      busy = false;
      submitted = true;
      lastReceipt = recordFromForm();
      fillReceipt(lastReceipt);
      if (receiptBackup) {
        receiptBackup.innerHTML = receiptHtml(lastReceipt);
      }
      form.hidden = true;
      const progress = document.querySelector('.apply-progress');
      if (progress) progress.hidden = true;
      if (successEl) {
        successEl.hidden = false;
        successEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
      }
      safeRemove(STORAGE.applicationDraft);
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-saved');
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitBtn.dataset.label) submitBtn.innerHTML = submitBtn.dataset.label;
      }
      showToast('Inquiry recorded in this browser. Reference generated.');
    }, 520);
  });

  const downloadBtn = document.querySelector('[data-app-download]');
  if (downloadBtn) {
    add(downloadBtn, 'click', () => {
      if (!lastReceipt) return;
      downloadText(`amcj-inquiry-receipt-${lastReceipt.ref}.txt`, receiptText(lastReceipt));
      showToast('Receipt downloaded.');
    });
  }

  const printBtn = document.querySelector('[data-app-print]');
  if (printBtn) {
    add(printBtn, 'click', () => {
      if (!lastReceipt) return;
      openDetail(receiptHtml(lastReceipt));
      setTimeout(printDetail, 380);
    });
  }

  const newBtn = document.querySelector('[data-app-new]');
  if (newBtn) {
    add(newBtn, 'click', () => {
      form.reset();
      submitted = false;
      controlsIn(form).forEach((field) => setFieldError(field, ''));
      safeRemove(STORAGE.applicationDraft);
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-saved');
      }
      if (successEl) successEl.hidden = true;
      form.hidden = false;
      const progress = document.querySelector('.apply-progress');
      if (progress) progress.hidden = false;
      showStep(1);
      form.closest('.apply-card')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => form.querySelector('input:not([type="hidden"])')?.focus({ preventScroll: true }), 320);
    });
  }

  add(document, 'click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('[data-app-print-receipt]')) {
      printDetail();
      return;
    }
    if (target.closest('[data-app-download-receipt]')) {
      if (lastReceipt) {
        downloadText(`amcj-inquiry-receipt-${lastReceipt.ref}.txt`, receiptText(lastReceipt));
        showToast('Receipt downloaded.');
      }
    }
  });

  showStep(1);
}

/* --------------------------------------------------------------------------
   Global click/keyboard delegation (search, modals, downloads)
   -------------------------------------------------------------------------- */

function initGlobalDelegation(add, signal) {
  add(document, 'click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('[data-theme-toggle]')) {
      toggleTheme();
      return;
    }
    if (target.closest('[data-open-search]')) {
      openSearch();
      return;
    }
    const closeTrigger = target.closest('[data-close-modal]');
    if (closeTrigger) {
      const modal = closeTrigger.closest('.modal');
      if (modal) closeModalEl(modal);
      return;
    }
    if (target.closest('[data-back-to-top]') || target.closest('#back-to-top')) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    if (target.closest('[data-print-detail]')) {
      printDetail();
      return;
    }
    if (target.closest('[data-backdrop-close]')) {
      closeModalEl(target.closest('.modal'));
      return;
    }
    const searchLink = target.closest('[data-search-result]');
    if (searchLink) {
      closeModalEl(document.getElementById('search-modal'));
    }
  });

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    add(searchInput, 'input', () => renderSearch(searchInput.value));
    add(searchInput, 'keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        highlightSearchResult(searchActiveIndex + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        highlightSearchResult(searchActiveIndex - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const active = document.querySelector('#search-results .search-result.is-highlighted');
        if (active) active.click();
      }
    });
  }

  add(document, 'keydown', (event) => {
    const target = event.target;
    const isTyping = target instanceof Element && Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));

    // Search shortcut: Ctrl/Cmd + K or "/"
    if ((event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !isTyping && !event.ctrlKey && !event.metaKey && !event.altKey)) {
      if (!document.querySelector('.modal.is-open')) {
        event.preventDefault();
        openSearch();
        return;
      }
    }

    if (event.key === 'Escape') {
      const openModal = document.querySelector('.modal.is-open:not([hidden])');
      if (openModal) {
        event.preventDefault();
        closeModalEl(openModal);
        return;
      }
      const openNav = document.querySelector('.nav-item.open');
      if (openNav) {
        openNav.classList.remove('open');
        openNav.querySelector('[data-nav-trigger]')?.setAttribute('aria-expanded', 'false');
        openNav.querySelector('[data-nav-trigger]')?.focus();
        return;
      }
      if (isDrawerOpen) closeDrawer();
      return;
    }

    // Focus trap for open dialogs
    if (event.key === 'Tab') {
      const openModal = document.querySelector('.modal.is-open:not([hidden])');
      if (!openModal) return;
      const panel = openModal.querySelector('.modal-panel');
      if (!panel) return;
      const focusables = focusableIn(panel);
      if (!focusables.length) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Clicking the backdrop of either modal closes it.
  document.querySelectorAll('.modal').forEach((modal) => {
    add(modal, 'mousedown', (event) => {
      if (event.target === modal) closeModalEl(modal);
      else if (event.target.classList?.contains('modal-backdrop')) closeModalEl(modal);
    });
  });

  // Pointer spotlight on frosted cards (matches the glass-card demo).
  const SPOT_CARDS = '.glass-card, .about-card, .media-card, .home-event-card, .home-leader-card';
  add(
    document,
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch' || prefersReducedMotion()) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const card = target.closest(SPOT_CARDS);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--y', `${event.clientY - rect.top}px`);
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   Home page — campus reel & phase explorer
   -------------------------------------------------------------------------- */

function initHome(add, signal) {
  const hero = document.querySelector('[data-home-hero]');
  const canvas = document.getElementById('fluid-canvas');
  if (hero && canvas) {
    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    const heroImg = document.getElementById('hero-video-still');
    const toggleBtn = document.getElementById('toggle-reel-btn');
    const statusText = document.getElementById('reel-status-text');
    const reduced = prefersReducedMotion();
    let running = !reduced;
    let t = 0;
    let rafId = null;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect?.();
      const width = Math.max(1, Math.floor(rect?.width || canvas.clientWidth || 1));
      const height = Math.max(1, Math.floor(rect?.height || canvas.clientHeight || 1));
      canvas.width = width;
      canvas.height = height;
    };

    const drawFluid = () => {
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const waves = [
        { amp: 24, freq: 0.0028, speed: 0.008, yBase: h * 0.62, color: 'rgba(158, 209, 189, 0.20)' },
        { amp: 18, freq: 0.0036, speed: -0.006, yBase: h * 0.72, color: 'rgba(200, 138, 46, 0.14)' },
      ];
      for (const wave of waves) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) {
          const y = wave.yBase + Math.sin(x * wave.freq + t * wave.speed) * wave.amp + Math.cos(x * 0.0015 - t * 0.005) * 10;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = wave.color;
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) {
        rafId = null;
        return;
      }
      t += 1;
      drawFluid();
      rafId = requestAnimationFrame(loop);
    };

    const setRunning = (next) => {
      running = Boolean(next);
      hero.classList.toggle('is-paused', !running);
      heroImg?.classList.toggle('is-paused', !running);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(!running));
        toggleBtn.setAttribute('aria-label', running ? 'Pause background campus video motion' : 'Play background campus video motion');
      }
      if (statusText) statusText.textContent = running ? 'CAMPUS REEL • FLUID MOTION ON' : 'CAMPUS REEL • PAUSED';
      if (running) {
        if (!rafId) loop();
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        drawFluid();
      }
    };

    resize();
    drawFluid();
    setRunning(running);

    add(window, 'resize', () => {
      resize();
      drawFluid();
    });
    if (toggleBtn) {
      add(toggleBtn, 'click', () => setRunning(!running));
    }
    signal.addEventListener('abort', () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    });
  }

  // Notice board category filter (home)
  const filterButtons = Array.from(document.querySelectorAll('[data-home-notice-filter]'));
  const noticeItems = Array.from(document.querySelectorAll('[data-home-notice-item]'));
  const noticeCount = document.querySelector('[data-home-notice-count]');
  if (filterButtons.length && noticeItems.length) {
    let activeCategory = 'all';
    const applyNoticeFilter = () => {
      let visible = 0;
      noticeItems.forEach((item) => {
        const show = activeCategory === 'all' || item.dataset.cat === activeCategory;
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (noticeCount) noticeCount.textContent = String(visible);
    };
    filterButtons.forEach((button) => {
      add(button, 'click', () => {
        activeCategory = button.dataset.homeNoticeFilter || 'all';
        filterButtons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });
        applyNoticeFilter();
        animateFilterItems(noticeItems);
      });
    });
    applyNoticeFilter();
  }
}

function initPhaseSwitchers(add, signal) {
  document.querySelectorAll('[data-phase-switch]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[data-phase-tab]'));
    const panels = Array.from(root.querySelectorAll('[data-phase-panel]'));
    if (!tabs.length || !panels.length) return;
    const activate = (key, { focus = false } = {}) => {
      let matched = key;
      if (!tabs.some((tab) => tab.dataset.phaseTab === key)) matched = tabs[0].dataset.phaseTab;
      tabs.forEach((tab) => {
        const selected = tab.dataset.phaseTab === matched;
        tab.setAttribute('aria-selected', String(selected));
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (selected && focus) tab.focus({ preventScroll: true });
      });
      panels.forEach((panel) => {
        const selected = panel.dataset.phasePanel === matched;
        panel.classList.toggle('is-active', selected);
        panel.hidden = !selected;
      });
    };
    tabs.forEach((tab, index) => {
      add(tab, 'click', () => activate(tab.dataset.phaseTab));
      add(tab, 'keydown', (event) => {
        const keys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        activate(tabs[next].dataset.phaseTab, { focus: true });
      });
    });
    const initialSelected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    activate(initialSelected.dataset.phaseTab);
    if (root.dataset.phaseSwitch === 'academics') {
      const param = new URLSearchParams(location.search).get('phase');
      if (param) activate(param);
    }
  });
}

/* --------------------------------------------------------------------------
   Notices page
   -------------------------------------------------------------------------- */

function initNotices(add, signal) {
  const data = readJson('notices-data');
  const grid = document.querySelector('[data-notice-grid]');
  if (!Array.isArray(data) || !grid) return;
  const byId = new Map(data.map((notice) => [notice.id, notice]));
  const cards = Array.from(grid.querySelectorAll('[data-notice-card]'));
  const searchInput = document.querySelector('[data-notice-search]');
  const sortSelect = document.querySelector('[data-notice-sort]');
  const savedToggle = document.querySelector('[data-notice-saved-toggle]');
  const savedCount = document.querySelector('[data-saved-count]');
  const countEl = document.querySelector('[data-notice-count]');
  const emptyEl = document.querySelector('[data-notice-empty]');
  const filterBar = document.querySelector('[data-notice-filters]');
  const clearBtn = document.querySelector('[data-notice-clear]');
  const state = { category: 'all', query: '', sort: 'newest', savedOnly: false, saved: new Set(safeGet(STORAGE.bookmarks) || []) };
  if (!(state.saved instanceof Set)) state.saved = new Set();

  const persistBookmarks = () => safeSet(STORAGE.bookmarks, Array.from(state.saved));

  const syncSavedCount = () => {
    if (savedCount) savedCount.textContent = String(state.saved.size);
    document.querySelectorAll('[data-bookmark]').forEach((btn) => {
      const saved = state.saved.has(btn.dataset.bookmark);
      btn.setAttribute('aria-pressed', String(saved));
      if (btn.dataset.bookmarkLabel) btn.dataset.bookmarkLabel = saved ? 'Saved' : 'Save';
      const label = btn.querySelector('[data-bookmark-text]');
      if (label) label.textContent = saved ? 'Saved' : 'Save notice';
      btn.setAttribute('aria-label', saved ? 'Remove bookmark' : 'Bookmark notice');
    });
  };

  const apply = () => {
    const query = state.query.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const id = card.dataset.noticeCard;
      const categoryOk = state.category === 'all' || card.dataset.category === state.category;
      const queryOk = !query || (card.dataset.search || card.textContent).toLowerCase().includes(query);
      const savedOk = !state.savedOnly || state.saved.has(id);
      const show = categoryOk && queryOk && savedOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const sorted = [...cards].sort((a, b) => {
      if (state.sort === 'oldest') return a.dataset.date.localeCompare(b.dataset.date);
      if (state.sort === 'title') return a.dataset.title.localeCompare(b.dataset.title);
      return b.dataset.date.localeCompare(a.dataset.date);
    });
    sorted.forEach((card) => grid.appendChild(card));
    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.hidden = visible > 0;
    syncSavedCount();
  };

  filterBar?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-notice-filter]');
    if (!button) return;
    state.category = button.dataset.noticeFilter || 'all';
    filterBar.querySelectorAll('[data-notice-filter]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn === button)));
    apply();
    animateFilterItems(cards);
  }, { signal });

  add(searchInput, 'input', () => {
    state.query = searchInput.value;
    apply();
  });

  add(sortSelect, 'change', () => {
    state.sort = sortSelect.value;
    apply();
  });

  add(savedToggle, 'click', () => {
    state.savedOnly = !state.savedOnly;
    savedToggle.setAttribute('aria-pressed', String(state.savedOnly));
    apply();
  });

  add(clearBtn, 'click', () => {
    state.category = 'all';
    state.query = '';
    state.sort = 'newest';
    state.savedOnly = false;
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'newest';
    filterBar?.querySelectorAll('[data-notice-filter]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.noticeFilter === 'all')));
    savedToggle?.setAttribute('aria-pressed', 'false');
    apply();
  });

  const noticeText = (notice) => {
    const line = '='.repeat(64);
    return [
      'ARMY MEDICAL COLLEGE JASHORE (AMCJ)',
      `${notice.category} notice · ${notice.dateLabel}`,
      line,
      notice.title,
      `Reference: ${notice.code}`,
      line,
      ...notice.body.flatMap((paragraph) => [paragraph, '']),
      'KEY POINTS',
      ...notice.highlights.map((item) => `- ${item}`),
      '',
      line,
      'Downloaded from the AMCJ portal demonstration. Always verify official',
      'notices and deadlines with the college administration or amcj.edu.bd.',
    ].join('\n');
  };

  const noticeHtml = (notice) => {
    const tagClass = notice.category === 'Admission' ? 'tag-admission' : notice.category === 'Recruitment' ? 'tag-recruitment' : 'tag-academic';
    const saved = state.saved.has(notice.id);
    return `
      <div class="detail-meta">
        <span class="tag ${tagClass}">${esc(notice.category)}</span>
        <span class="notice-code">${esc(notice.code)}</span>
        <span class="notice-code">${esc(notice.dateLabel)}</span>
      </div>
      <h2>${esc(notice.title)}</h2>
      <div class="prose" style="margin-top:12px">${notice.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="detail-callout">
        <h4>Key points</h4>
        <ul>${notice.highlights.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      </div>
      <div class="detail-actions">
        <button class="btn btn-primary btn-sm" type="button" data-download-notice="${esc(notice.id)}">${iconSvg('download', 15)} Download notice (.txt)</button>
        <button class="btn btn-ghost btn-sm" type="button" data-bookmark="${esc(notice.id)}" data-bookmark-text aria-pressed="${saved}" aria-label="${saved ? 'Remove bookmark' : 'Bookmark notice'}">${iconSvg('bookmark', 15)} <span data-bookmark-text>${saved ? 'Saved' : 'Save notice'}</span></button>
        <button class="btn btn-ghost btn-sm" type="button" data-print-detail>${iconSvg('printer', 15)} Print</button>
      </div>`;
  };

  const openNotice = (id) => {
    const notice = byId.get(id);
    if (!notice) return;
    openDetail(noticeHtml(notice));
  };

  // Read buttons and title links on cards
  add(document, 'click', (event) => {
    const opener = event.target.closest?.('[data-open-notice]');
    if (opener) {
      event.preventDefault();
      openNotice(opener.dataset.openNotice);
      return;
    }
    const bookmark = event.target.closest?.('[data-bookmark]');
    if (bookmark) {
      const id = bookmark.dataset.bookmark;
      if (!id) return;
      if (state.saved.has(id)) {
        state.saved.delete(id);
        showToast('Bookmark removed.');
      } else {
        state.saved.add(id);
        showToast('Notice bookmarked in this browser.');
      }
      persistBookmarks();
      apply();
    }
    const download = event.target.closest?.('[data-download-notice]');
    if (download) {
      const notice = byId.get(download.dataset.downloadNotice);
      if (notice) {
        downloadText(notice.downloadName, noticeText(notice));
        showToast('Notice downloaded as a text file.');
      }
    }
  });

  apply();

  // Auto-open modal from search/ticker deep link: /notices/?notice=id
  const params = new URLSearchParams(location.search);
  const requested = params.get('notice');
  if (requested && byId.has(requested)) {
    setTimeout(() => openNotice(requested), 120);
    try {
      history.replaceState(null, '', `${location.pathname}#${requested}`);
    } catch {
      /* noop */
    }
  }
}

/* --------------------------------------------------------------------------
   Academics page
   -------------------------------------------------------------------------- */

function initAcademics(add, signal) {
  const bundle = readJson('academics-data');
  if (!bundle) return;
  const { courses = [], papers = [], libraryResources = [], journals = [] } = bundle;
  const courseMap = new Map(courses.map((c) => [c.id, c]));
  const paperMap = new Map(papers.map((p) => [p.id, p]));
  const resourceMap = new Map(libraryResources.map((r) => [r.id, r]));
  const journalMap = new Map(journals.map((j) => [j.id, j]));

  const courseText = (course) =>
    [
      'ARMY MEDICAL COLLEGE JASHORE (AMCJ)',
      'MBBS course outline',
      '='.repeat(60),
      `${course.name} — ${course.exam} · ${course.hours}`,
      '',
      course.desc,
      '',
      'MODULES',
      ...course.modules.map((m) => `- ${m}`),
      '',
      'RECOMMENDED READING',
      ...course.books.map((b) => `- ${b}`),
      '',
      'Verify the current BUP/BMDC curriculum with the Academic Section.',
    ].join('\n');

  const paperText = (paper) =>
    [
      'ARMY MEDICAL COLLEGE JASHORE (AMCJ)',
      'Curated revision prompts — BUP-style practice archive',
      '='.repeat(60),
      paper.title,
      `${paper.profLabel} · ${paper.session} · ${paper.format}`,
      '',
      ...paper.questions.flatMap((q, i) => [`${i + 1}. ${q}`, '']),
      'Note: These are curated revision prompts modelled on BUP formats,',
      'not official question papers. Verify the syllabus with faculty.',
    ].join('\n');

  const resourceText = (resource) =>
    [
      'ARMY MEDICAL COLLEGE JASHORE (AMCJ)',
      'E-library resource summary',
      '='.repeat(60),
      resource.title,
      `${resource.type} · ${resource.audience}`,
      '',
      resource.desc,
      '',
      "WHAT'S INSIDE",
      ...resource.inside.map((item) => `- ${item}`),
      '',
      'ACCESS',
      resource.access,
    ].join('\n');

  const journalText = (journal) =>
    [
      'ARMY MEDICAL COLLEGE JASHORE (AMCJ)',
      'Journal of Army Medical College Jashore (JAMCJ) — focus & guidelines',
      '='.repeat(60),
      journal.title,
      journal.tag,
      '',
      journal.desc,
      '',
      'FOCUS AREAS',
      ...journal.focus.map((item) => `- ${item}`),
      '',
      'SUBMISSIONS',
      'Manuscripts should be original, follow ethics approval and consent',
      'requirements, and use a clear structured abstract. Contact the',
      'editorial desk through the college administration for the full checklist.',
    ].join('\n');

  add(document, 'click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const courseBtn = target.closest('[data-open-course]');
    if (courseBtn) {
      const course = courseMap.get(courseBtn.dataset.openCourse);
      if (!course) return;
      openDetail(`
        <div class="detail-meta"><span class="tag tag-academic">${esc(course.exam)}</span><span class="notice-code">${esc(course.hours)}</span></div>
        <h2>${esc(course.name)}</h2>
        <p>${esc(course.desc)}</p>
        <div class="detail-callout"><h4>Modules & learning experiences</h4><ul>${course.modules.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
        <div class="detail-callout"><h4>Recommended reading</h4><ul>${course.books.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-sm" type="button" data-download-course="${esc(course.id)}">${iconSvg('download', 15)} Download course outline (.txt)</button>
          <a class="btn btn-ghost btn-sm" href="/notices/#apply">Ask about admissions ${iconSvg('arrow-right', 14)}</a>
        </div>`);
      return;
    }
    const courseDl = target.closest('[data-download-course]');
    if (courseDl) {
      const course = courseMap.get(courseDl.dataset.downloadCourse);
      if (course) {
        downloadText(`amcj-course-outline-${course.id}.txt`, courseText(course));
        showToast('Course outline downloaded.');
      }
      return;
    }

    const paperBtn = target.closest('[data-open-paper]');
    if (paperBtn) {
      const paper = paperMap.get(paperBtn.dataset.openPaper);
      if (!paper) return;
      openDetail(`
        <div class="detail-meta"><span class="tag tag-academic">${esc(paper.profLabel)}</span><span class="tag">${esc(paper.session)}</span><span class="tag">${esc(paper.format)}</span></div>
        <h2>${esc(paper.title)}</h2>
        <p>Curated revision prompts modelled on BUP professional examination formats. These are practice questions, not official question papers.</p>
        <div class="detail-callout"><h4>Practice questions</h4><div style="margin-top:6px">${paper.questions.map((q, i) => `<div class="paper-question"><span class="qn">${pad(i + 1)}</span><span>${esc(q)}</span></div>`).join('')}</div></div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-sm" type="button" data-download-paper="${esc(paper.id)}">${iconSvg('download', 15)} Download practice set (.txt)</button>
          <button class="btn btn-ghost btn-sm" type="button" data-print-detail>${iconSvg('printer', 15)} Print</button>
        </div>`);
      return;
    }
    const paperDl = target.closest('[data-download-paper]');
    if (paperDl) {
      const paper = paperMap.get(paperDl.dataset.downloadPaper);
      if (paper) {
        downloadText(`amcj-practice-${paper.id}.txt`, paperText(paper));
        showToast('Practice set downloaded.');
      }
      return;
    }

    const resourceBtn = target.closest('[data-open-resource]');
    if (resourceBtn) {
      const resource = resourceMap.get(resourceBtn.dataset.openResource);
      if (!resource) return;
      openDetail(`
        <div class="detail-meta"><span class="tag tag-academic">${esc(resource.type)}</span><span class="tag">${esc(resource.audience)}</span></div>
        <h2>${esc(resource.title)}</h2>
        <p>${esc(resource.desc)}</p>
        <div class="detail-callout"><h4>What's inside</h4><ul>${resource.inside.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
        <div class="detail-callout"><h4>How to access</h4><p style="margin-top:6px">${esc(resource.access)}</p></div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-sm" type="button" data-download-resource="${esc(resource.id)}">${iconSvg('download', 15)} Download resource summary (.txt)</button>
        </div>`);
      return;
    }
    const resourceDl = target.closest('[data-download-resource]');
    if (resourceDl) {
      const resource = resourceMap.get(resourceDl.dataset.downloadResource);
      if (resource) {
        downloadText(`amcj-elibrary-${resource.id}.txt`, resourceText(resource));
        showToast('Resource summary downloaded.');
      }
      return;
    }

    const journalBtn = target.closest('[data-open-journal]');
    if (journalBtn) {
      const journal = journalMap.get(journalBtn.dataset.openJournal);
      if (!journal) return;
      openDetail(`
        <div class="detail-meta"><span class="tag tag-academic">${esc(journal.tag)}</span><span class="notice-code">JAMCJ focus area</span></div>
        <h2>${esc(journal.title)}</h2>
        <p>${esc(journal.desc)}</p>
        <div class="detail-callout"><h4>Focus areas</h4><ul>${journal.focus.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
        <div class="detail-callout"><h4>Submissions</h4><p style="margin-top:6px">Manuscripts should be original and follow ethics approval and consent requirements. Contact the editorial desk through the college administration for the full submission checklist.</p></div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-sm" type="button" data-download-journal="${esc(journal.id)}">${iconSvg('download', 15)} Download focus & guidelines (.txt)</button>
          <a class="btn btn-ghost btn-sm" href="/student-life/#research">Research & IERB ${iconSvg('arrow-right', 14)}</a>
        </div>`);
      return;
    }
    const journalDl = target.closest('[data-download-journal]');
    if (journalDl) {
      const journal = journalMap.get(journalDl.dataset.downloadJournal);
      if (journal) {
        downloadText(`amcj-jamcj-${journal.id}.txt`, journalText(journal));
        showToast('JAMCJ guidelines downloaded.');
      }
    }
  });

  // If a hash points directly at a tab (e.g. #e-library), the general tab logic handles it.
  // This listener keeps the URL hash in sync when tabs are clicked on this page.
  add(document, 'amcj:tabchange', (event) => {
    if (event.detail?.root?.closest('[data-tab-hash]')) {
      const tab = event.detail.root.querySelector(`[role="tab"][data-tab="${event.detail.key}"]`);
      const targetId = tab?.dataset.hashTarget || tab?.id;
      if (targetId && location.hash !== `#${targetId}`) {
        try {
          history.replaceState(null, '', `#${targetId}`);
        } catch {
          /* noop */
        }
      }
    }
  });
}

/* --------------------------------------------------------------------------
   Hospital page
   -------------------------------------------------------------------------- */

function initHospital(add, signal) {
  const bundle = readJson('hospital-data');
  if (!bundle) return;
  const { departments = [], leaders = [], events = [] } = bundle;
  const departmentMap = new Map(departments.map((d) => [d.id, d]));
  const leaderMap = new Map(leaders.map((l) => [l.id, l]));
  const eventMap = new Map(events.map((e) => [e.id, e]));

  add(document, 'click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const deptBtn = target.closest('[data-open-dept]');
    if (deptBtn) {
      const dept = departmentMap.get(deptBtn.dataset.openDept);
      if (!dept) return;
      openDetail(`
        <div class="detail-meta"><span class="tag tag-academic">${esc(dept.group)}</span>${dept.beds ? `<span class="tag tag-admission">${esc(dept.beds)}</span>` : ''}<span class="notice-code">${esc(dept.tagline)}</span></div>
        <h2>${esc(dept.name)}</h2>
        <p>${esc(dept.desc)}</p>
        <div class="detail-callout"><h4>Services & facilities</h4><ul>${dept.services.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
        <div class="detail-callout"><h4>Teaching & learning</h4><ul>${dept.learning.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
        <div class="detail-actions">
          <a class="btn btn-primary btn-sm" href="/academics/#curriculum">Explore the curriculum ${iconSvg('arrow-right', 14)}</a>
          <button class="btn btn-ghost btn-sm" type="button" data-print-detail>${iconSvg('printer', 15)} Print</button>
        </div>`);
      return;
    }

    const leaderBtn = target.closest('[data-open-leader]');
    if (leaderBtn) {
      const leader = leaderMap.get(leaderBtn.dataset.openLeader);
      if (!leader) return;
      const card = document.getElementById(leader.id);
      const img = card?.querySelector('.leader-photo img');
      const imgSrc = img?.getAttribute('src') || '';
      openDetail(`
        ${imgSrc ? `<div class="detail-hero" style="margin-top:0"><img src="${esc(imgSrc)}" alt="${esc(leader.name)}" style="object-position:top center;object-fit:cover;max-height:340px;width:100%"></div>` : ''}
        <div class="detail-meta" style="margin-top:16px"><span class="tag tag-academic">${esc(leader.role)}</span><span class="notice-code">${esc(leader.creds)}</span></div>
        <h2>${esc(leader.name)}</h2>
        <p style="font-size:13px">${esc(leader.sub)}</p>
        <div class="prose" style="margin-top:14px">${leader.message.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="detail-actions"><button class="btn btn-ghost btn-sm" type="button" data-print-detail>${iconSvg('printer', 15)} Print message</button></div>`);
      return;
    }

    const eventBtn = target.closest('[data-open-event]');
    if (eventBtn) {
      const item = eventMap.get(eventBtn.dataset.openEvent);
      if (!item) return;
      const card = document.querySelector(`[data-event-id="${item.id}"]`);
      const img = card?.querySelector('img');
      const imgSrc = img?.getAttribute('src') || '';
      openDetail(`
        ${imgSrc ? `<div class="detail-hero" style="margin-top:0"><img src="${esc(imgSrc)}" alt="${esc(item.title)}"></div>` : ''}
        <div class="detail-meta" style="margin-top:16px"><span class="tag tag-academic">${esc(item.category)}</span><span class="notice-code">${esc(item.dateLabel)}</span></div>
        <h2>${esc(item.title)}</h2>
        <div class="prose" style="margin-top:12px">${item.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="detail-actions">
          <a class="btn btn-primary btn-sm" href="/media/#photo-gallery">Open photo gallery ${iconSvg('arrow-right', 14)}</a>
          <button class="btn btn-ghost btn-sm" type="button" data-print-detail>${iconSvg('printer', 15)} Print update</button>
        </div>`);
    }
  });
}

/* --------------------------------------------------------------------------
   Student Life — attendance calculator & checklist
   -------------------------------------------------------------------------- */

function initStudentLife(add, signal) {
  const calc = document.querySelector('[data-attendance-calc]');
  if (calc) {
    const attended = calc.querySelector('[data-attended]');
    const total = calc.querySelector('[data-total]');
    const percentEl = calc.querySelector('[data-attendance-percent]');
    const noteEl = calc.querySelector('[data-attendance-note]');
    const meter = calc.querySelector('[data-attendance-meter]');
    const fill = meter?.querySelector('span');

    const update = () => {
      const a = Number(attended?.value);
      const t = Number(total?.value);
      const valid = Number.isFinite(a) && Number.isFinite(t) && t > 0 && a >= 0 && a <= t;
      if (!valid) {
        if (percentEl) percentEl.textContent = '—';
        if (noteEl) noteEl.textContent = 'Enter total classes held and classes attended (attended cannot exceed total).';
        if (fill) {
          fill.style.width = '0%';
          fill.classList.add('is-low');
        }
        meter?.setAttribute('aria-valuenow', '0');
        return;
      }
      const pct = (a / t) * 100;
      const rounded = Math.round(pct * 10) / 10;
      if (percentEl) percentEl.textContent = `${rounded.toFixed(1)}%`;
      if (fill) {
        fill.style.width = `${Math.min(100, pct)}%`;
        fill.classList.toggle('is-low', pct < 85);
      }
      meter?.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (pct >= 85) {
        if (noteEl) noteEl.textContent = 'At or above the 85% attendance threshold. Keep attending to stay clear.';
      } else {
        const needed = Math.max(1, Math.ceil((0.85 * t - a) / 0.15));
        if (noteEl) noteEl.textContent = `Below 85%. Attend ${needed} consecutive class${needed === 1 ? '' : 'es'} (without absence) to reach the threshold.`;
      }
    };

    add(attended, 'input', update);
    add(total, 'input', update);
    update();
  }

  const checklist = document.querySelector('[data-checklist]');
  if (checklist) {
    const inputs = Array.from(checklist.querySelectorAll('input[type="checkbox"]'));
    const countEl = document.querySelector('[data-checklist-count]');
    const bar = document.querySelector('[data-checklist-bar] span');
    const resetBtn = document.querySelector('[data-checklist-reset]');
    const stored = safeGet(STORAGE.checklist);
    if (Array.isArray(stored)) {
      inputs.forEach((input, i) => {
        input.checked = Boolean(stored[i]);
      });
    }
    const update = (persist = true) => {
      const done = inputs.filter((input) => input.checked).length;
      if (countEl) countEl.textContent = `${done} of ${inputs.length} ready`;
      if (bar) bar.style.width = `${inputs.length ? (done / inputs.length) * 100 : 0}%`;
      if (persist) safeSet(STORAGE.checklist, inputs.map((input) => input.checked));
    };
    inputs.forEach((input) => add(input, 'change', () => update(true)));
    add(resetBtn, 'click', () => {
      inputs.forEach((input) => (input.checked = false));
      safeRemove(STORAGE.checklist);
      update(false);
      showToast('Checklist reset.');
    });
    update(false);
  }
}

/* --------------------------------------------------------------------------
   Media page — lightbox & video previews
   -------------------------------------------------------------------------- */

function initMedia(add, signal) {
  const bundle = readJson('media-data');
  if (!bundle) return;
  const { galleries = [], videos = [] } = bundle;
  const galleryMap = new Map(galleries.map((g) => [g.id, g]));
  const videoMap = new Map(videos.map((v) => [v.id, v]));

  const getVisibleGallery = () =>
    Array.from(document.querySelectorAll('.gallery-item:not([hidden])')).map((button, domIndex) => {
      const id = button.dataset.galleryId;
      const meta = galleryMap.get(id) || {};
      const img = button.querySelector('img');
      return {
        id,
        domIndex,
        src: img?.getAttribute('src') || '',
        alt: img?.getAttribute('alt') || meta.title || '',
        category: meta.category || button.dataset.cat || '',
        title: meta.title || button.dataset.title || '',
        caption: meta.caption || '',
      };
    });

  const renderLightbox = () => {
    if (!lightboxState) return;
    const { items, index } = lightboxState;
    const item = items[index];
    if (!item) return;
    const body = document.getElementById('detail-modal-body');
    if (!body) return;
    body.innerHTML = `
      <div class="lightbox">
        <div class="lightbox-stage">
          <img src="${esc(item.src)}" alt="${esc(item.alt)}" />
          <button class="lightbox-nav prev" type="button" data-lightbox-prev aria-label="Previous photo">${iconSvg('chevron-left', 18)}</button>
          <button class="lightbox-nav next" type="button" data-lightbox-next aria-label="Next photo">${iconSvg('chevron-right', 18)}</button>
        </div>
        <div class="lightbox-meta">
          <div>
            <strong>${esc(item.title)}</strong>
            <span>${esc(item.caption)}</span>
          </div>
          <span class="lightbox-count">${esc(item.category)} · ${pad(index + 1)} / ${pad(items.length)}</span>
        </div>
      </div>`;
  };

  const openGalleryAt = (id) => {
    const items = getVisibleGallery();
    const index = Math.max(0, items.findIndex((item) => item.id === id));
    if (!items.length) return;
    lightboxState = { items, index };
    const body = document.getElementById('detail-modal-body');
    const modal = document.getElementById('detail-modal');
    if (!modal || !body) return;
    // Opening a new lightbox always starts with fresh state.
    body.innerHTML = '';
    renderLightbox();
    openModalEl(modal);
  };

  const stepLightbox = (delta) => {
    if (!lightboxState) return;
    const { items } = lightboxState;
    lightboxState.index = (lightboxState.index + delta + items.length) % items.length;
    renderLightbox();
  };

  const openVideo = (id) => {
    const video = videoMap.get(id);
    if (!video) return;
    const card = document.querySelector(`[data-video-id="${id}"]`);
    const poster = card?.querySelector('img')?.getAttribute('src') || '';
    openDetail(`
      <div class="video-frame">
        <video controls playsinline preload="metadata" poster="${esc(poster)}">
          <source src="${esc(video.src)}" type="video/mp4" />
          Your browser does not support embedded video. <a href="${esc(video.src)}">Download the reel</a>.
        </video>
      </div>
      <div class="detail-meta" style="margin-top:16px"><span class="tag tag-academic">${esc(video.tag)}</span><span class="notice-code">${esc(video.duration)}</span></div>
      <h2>${esc(video.title)}</h2>
      <p>${esc(video.desc)}</p>
      <div class="detail-actions">
        <a class="btn btn-ghost btn-sm" href="${esc(video.src)}" download>${iconSvg('download', 15)} Download reel (.mp4)</a>
        <a class="btn btn-ghost btn-sm" href="/media/#photo-gallery">Browse photo gallery ${iconSvg('arrow-right', 14)}</a>
      </div>`);
  };

  add(document, 'click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const galleryBtn = target.closest('.gallery-item[data-gallery-id]');
    if (galleryBtn) {
      openGalleryAt(galleryBtn.dataset.galleryId);
      return;
    }
    if (target.closest('[data-lightbox-prev]')) {
      stepLightbox(-1);
      return;
    }
    if (target.closest('[data-lightbox-next]')) {
      stepLightbox(1);
      return;
    }
    const videoBtn = target.closest('[data-open-video]');
    if (videoBtn) {
      openVideo(videoBtn.dataset.openVideo);
    }
  });

  add(document, 'keydown', (event) => {
    if (!lightboxState) return;
    const modal = document.getElementById('detail-modal');
    if (!modal?.classList.contains('is-open')) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    }
  });

  // Pause video when the detail dialog closes.
  const detailModal = document.getElementById('detail-modal');
  if (detailModal) {
    const observer = new MutationObserver(() => {
      if (!detailModal.classList.contains('is-open')) {
        detailModal.querySelectorAll('video').forEach((video) => {
          try {
            video.pause();
          } catch {
            /* noop */
          }
        });
      }
    });
    observer.observe(detailModal, { attributes: true, attributeFilter: ['class'] });
    signal.addEventListener('abort', () => observer.disconnect());
  }
}

/* --------------------------------------------------------------------------
   Directory page
   -------------------------------------------------------------------------- */

function initDirectory(add, signal) {
  const root = document.querySelector('[data-directory]');
  if (!root) return;
  const searchInput = root.querySelector('[data-dir-search]');
  const filterBar = root.querySelector('[data-dir-filters]');
  const countEl = root.querySelector('[data-dir-count]');
  const totalEl = root.querySelector('[data-dir-total]');
  const emptyEl = root.querySelector('[data-dir-empty]');
  const clearBtns = Array.from(root.querySelectorAll('[data-dir-clear]'));
  const cards = Array.from(root.querySelectorAll('[data-dir-card]'));
  const groups = Array.from(root.querySelectorAll('[data-dir-group]'));
  let activeGroup = 'all';

  const apply = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const groupOk = activeGroup === 'all' || card.dataset.group === activeGroup;
      const haystack = (card.dataset.search || card.textContent || '').toLowerCase();
      const queryOk = !query || haystack.includes(query);
      const show = groupOk && queryOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    groups.forEach((groupEl) => {
      const groupCards = Array.from(groupEl.querySelectorAll('[data-dir-card]'));
      const shown = groupCards.filter((card) => !card.hidden).length;
      groupEl.hidden = shown === 0;
      const counter = groupEl.querySelector('[data-dir-group-count]');
      if (counter) counter.textContent = `${shown} shown`;
    });
    if (countEl) countEl.textContent = String(visible);
    if (totalEl) totalEl.textContent = String(cards.length);
    if (emptyEl) emptyEl.hidden = visible > 0;
  };

  if (filterBar) {
    add(filterBar, 'click', (event) => {
      const button = event.target.closest('[data-dir-filter]');
      if (!button) return;
      activeGroup = button.dataset.dirFilter || 'all';
      filterBar.querySelectorAll('[data-dir-filter]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn === button)));
      apply();
      animateFilterItems(cards);
    });
  }

  add(searchInput, 'input', apply);

  clearBtns.forEach((btn) =>
    add(btn, 'click', () => {
      if (searchInput) searchInput.value = '';
      activeGroup = 'all';
      filterBar?.querySelectorAll('[data-dir-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dirFilter === 'all')));
      apply();
      searchInput?.focus();
    })
  );

  apply();
}
