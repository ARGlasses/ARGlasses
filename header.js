// deploy bump 001

// header.js — mobile-friendly dropdowns + off-canvas (no touchend double-fire)
(function () {
  if (window.__headerInit) return;
  window.__headerInit = true;

  // Spin the browser-tab favicon whenever the homepage's manufacturer filter
  // is changed or cleared. Use a temporary animated SVG favicon, then restore
  // the site's original icon so the motion is a single 360-degree flourish.
  function spinFilterFavicon() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const icon = document.querySelector('link[rel~="icon"]');
    if (!icon) return;
    const originalHref = icon.dataset.filterSpinOriginal || icon.href;
    icon.dataset.filterSpinOriginal = originalHref;
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">' +
      '<g transform-origin="20 20"><image href="https://www.arglasses.com/images/logo40x40.webp" width="40" height="40"/>' +
      '<animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur=".8s" fill="freeze"/></g></svg>';
    icon.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    if (window.__faviconFilterSpinTimer) clearTimeout(window.__faviconFilterSpinTimer);
    window.__faviconFilterSpinTimer = setTimeout(() => {
      icon.href = originalHref;
    }, 950);
  }

  document.addEventListener('change', event => {
    if (event.target.closest && event.target.closest('.manufacturer-filter')) {
      spinFilterFavicon();
    }
  });
  document.addEventListener('click', event => {
    if (event.target.closest && event.target.closest('.manufacturer-filter .manufacturer-clear')) {
      spinFilterFavicon();
    }
  });

  // ---------- Helpers ----------
  const mqMobile = '(max-width: 768px)';
  const isMobile = () => window.matchMedia(mqMobile).matches;

  function qs(sel, root = document) { return root.querySelector(sel); }
  function qsa(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

  function openDrawer() {
    const menu = qs('#primary-nav');
    const backdrop = qs('#backdrop');
    const toggle = qs('#menu-toggle');
    if (!menu || !backdrop) return;
    menu.classList.add('open');
    backdrop.classList.add('show');
    menu.setAttribute('aria-hidden', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const menu = qs('#primary-nav');
    const backdrop = qs('#backdrop');
    const toggle = qs('#menu-toggle');
    if (!menu || !backdrop) return;
    menu.classList.remove('open');
    backdrop.classList.remove('show');
    menu.setAttribute('aria-hidden', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    // collapse any open submenus
    qsa('#primary-nav .dropdown.open').forEach(li => li.classList.remove('open'));
    qsa('#primary-nav .submenu-toggle[aria-expanded="true"]').forEach(btn => btn.setAttribute('aria-expanded', 'false'));
  }

  function toggleSubmenuFrom(el) {
    const li = el.closest('.dropdown');
    if (!li) return;
    const btn = li.querySelector('.submenu-toggle');
    const isOpen = li.classList.toggle('open');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
  }

  // ---------- Populate dynamic submenus (Products/News) ----------
  function populateDynamicLists() {
    qsa('#primary-nav .dropdown-menu[data-page]').forEach(listEl => {
      const pageHref = new URL(listEl.getAttribute('data-page'), location.href).toString();
      const articleSel = listEl.getAttribute('data-article-selector') || 'article';
      const titleSel = listEl.getAttribute('data-title-selector') || 'h1';

      fetch(pageHref, { credentials: 'same-origin' })
        .then(r => r.text())
        .then(html => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const nodes = Array.from(doc.querySelectorAll(articleSel)).slice(0, 9);
          const items = nodes.map((el, i) => {
            const id = el.getAttribute('id') || `item-${i + 1}`;
            const t = el.querySelector(titleSel) || el.querySelector('h1, h2, [role="heading"]');
            const title = (t ? t.textContent : `Item ${i + 1}`).trim();
            return { href: `${pageHref}#${id}`, title };
          });

          const htmlList = items.map(it => `<li><a href="${it.href}">${it.title}</a></li>`).join('');
          listEl.innerHTML = htmlList;
        })
        .catch(() => {
          listEl.innerHTML = '';
        });
    });
  }

  // ---------- Event wiring (click only) ----------
  function bindEvents() {
    if (window.__headerEventsBound) return;
    window.__headerEventsBound = true;
    const backdrop = qs('#backdrop');
    const menu = qs('#primary-nav');

    // Open/close drawer and handle submenu toggles
    document.addEventListener('click', (e) => {
      // The homepage logo must not reload the homepage itself. A same-document
      // reload tears down the fixed header and restarts the full-screen gallery,
      // which looks like the header vanishes and the page jumps.
      const homeLink = e.target.closest('#navbar .logo a');
      if (homeLink) {
        const currentPath = location.pathname.replace(/\\/+$/, '') || '/';
        if (currentPath === '/' || currentPath === '/index.html') {
          e.preventDefault();
          if (menu && menu.classList.contains('open')) closeDrawer();
          return;
        }
      }

      const toggle = e.target.closest('#menu-toggle');
      if (toggle) {
        // The button's inline handler owns the toggle so it still works if
        // shared-header initialization has not completed yet.
        return;
      }

      const close = e.target.closest('.drawer-close');
      if (close) {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (backdrop && e.target === backdrop) {
        closeDrawer();
        return;
      }

      // Submenu handling on mobile (chevron or label)
      const submenuTrigger = e.target.closest('.has-submenu, .submenu-toggle');
      if (submenuTrigger && isMobile()) {
        e.preventDefault();
        e.stopPropagation();
        toggleSubmenuFrom(submenuTrigger);
        return;
      }

      // Clicking a link inside the open drawer: let navigation proceed
      if (isMobile() && e.target.closest('#primary-nav a')) {
        return;
      }
    }, { capture: true, passive: false });

    // Keyboard + resize
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu && menu.classList.contains('open')) closeDrawer();
    });
    window.addEventListener('resize', () => { if (!isMobile()) closeDrawer(); });
  }

  // ---------- Theme switch (optional) ----------
  function initNavbarScrollTheme() {
    const navbar = document.getElementById('navbar');
    const heroSection = document.querySelector('.hero');
    if (!navbar || !heroSection) return;
    function setNavbarTheme(heroVisible) {
      if (heroVisible) {
        navbar.classList.remove('light-nav');
        navbar.classList.add('dark-nav');
      } else {
        navbar.classList.remove('dark-nav');
        navbar.classList.add('light-nav');
      }
    }

    // Use IntersectionObserver instead of reading layout on every scroll event.
    // This preserves the same visual behaviour while avoiding repeated forced reflow.
    const observer = new IntersectionObserver(
      ([entry]) => setNavbarTheme(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(heroSection);
  }

  function init() {
    if (!document.getElementById('primary-nav')) return;
    populateDynamicLists();
    bindEvents();
    initNavbarScrollTheme();
  }

  // Run when header is injected or DOM is ready
  window.__initHeader = init;
  window.addEventListener('header:ready', init);
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(init, 0);
  } else {
    window.addEventListener('DOMContentLoaded', init);
  }
})();
