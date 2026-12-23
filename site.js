// Shared by every page. Load as a classic script at the end of <body> so it runs before first paint.
(() => {
  const KEY = 'hex6-lang';
  const root = document.documentElement;
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];

  // ---------- Language ----------
  function swap(el, lang) {
    if (!('zh' in el.dataset)) el.dataset.zh = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.zh;
  }
  function swapAttr(el, attr, lang) {
    const keyEn = `en${attr.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}`; // aria-label -> enAriaLabel
    const keyZh = `zh${keyEn.slice(2)}`;
    if (!(keyZh in el.dataset)) el.dataset[keyZh] = el.getAttribute(attr) ?? '';
    el.setAttribute(attr, lang === 'en' ? el.dataset[keyEn] : el.dataset[keyZh]);
  }
  function apply(scope = document) {
    const lang = Hex6.lang;
    for (const el of scope.querySelectorAll('[data-en]')) swap(el, lang);
    for (const attr of ATTRS) for (const el of scope.querySelectorAll(`[data-en-${attr}]`)) swapAttr(el, attr, lang);
    if (scope === document) {
      root.lang = lang === 'en' ? 'en' : 'zh-CN';
      if (root.dataset.enDocTitle) { root.dataset.zhDocTitle ??= document.title; document.title = lang === 'en' ? root.dataset.enDocTitle : root.dataset.zhDocTitle; }
      // Cut Frost moves the seg marker on ui.refresh(), which ui.js runs on hex6:lang.
      for (const b of document.querySelectorAll('.lang > button')) b.setAttribute('aria-pressed', String(b.value === lang));
      document.dispatchEvent(new CustomEvent('hex6:lang', { detail: lang }));
    }
  }
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const stored = (() => { try { return localStorage.getItem(KEY); } catch { return null; } })();
  window.Hex6 = { lang: fromUrl === 'en' || fromUrl === 'zh' ? fromUrl : stored === 'en' ? 'en' : 'zh', apply,
    t: (zh, en) => (Hex6.lang === 'en' ? en : zh) };
  // The seg (Cut Frost) handles clicks and arrow keys, then reports the chosen value with hx-change.
  for (const g of document.querySelectorAll('.lang')) g.addEventListener('hx-change', e => {
    if (e.detail.value === Hex6.lang) return;
    Hex6.lang = e.detail.value;
    try { localStorage.setItem(KEY, Hex6.lang); } catch {}
    apply(); layoutNav();
  });

  // ---------- Nav: inline when it fits, popover menu when it does not ----------
  const nav = document.querySelector('.nav');
  const row = nav?.querySelector('.nav-row');
  const menu = nav?.querySelector('.site-menu');
  let lastWidth = 0;
  function layoutNav() {
    if (!nav) return;
    const wasOpen = menu.matches(':popover-open');
    nav.classList.add('is-measuring', 'is-wide');
    menu.removeAttribute('popover');
    const fits = row.scrollWidth <= row.clientWidth + 1;
    if (!fits) { nav.classList.remove('is-wide'); menu.setAttribute('popover', 'auto'); if (wasOpen) menu.showPopover(); }
    lastWidth = row.clientWidth;
    requestAnimationFrame(() => nav.classList.remove('is-measuring'));
  }
  if (nav) {
    new ResizeObserver(() => {
      // While collapsed, only re-measure when there is more room; avoids thrashing on shrink.
      if (nav.classList.contains('is-wide') || row.clientWidth > lastWidth) layoutNav(); else lastWidth = row.clientWidth;
    }).observe(row);
    // Mark the current page (paths and in-page anchors on the same page are not "current").
    const here = location.pathname.split('/').pop() || 'index.html';
    for (const a of menu.querySelectorAll('a')) {
      const u = new URL(a.href, location.href);
      if (!u.hash && (u.pathname.split('/').pop() || 'index.html') === here) a.setAttribute('aria-current', 'page');
      a.addEventListener('click', () => menu.matches(':popover-open') && menu.hidePopover());
    }
  }

  if (Hex6.lang === 'en') apply();
  layoutNav();
  root.classList.remove('i18n-pending');
})();
