// Counts one visit per page in the owner's own spreadsheet. No cookies, IP address or name is stored.
// To leave your own visits out, open the site once with #no-count at the end of the address (#count undoes it).
(() => {
  'use strict';
  const ENDPOINT = window.JR_VISITS_ENDPOINT ?? 'https://script.google.com/macros/s/AKfycbxuOCKs3zJVdIVilgUU7hegbvD0swblm6tM4igDSEbmHY7GQSNvBU5eccFQ_0ncRVlm6g/exec';
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  if (location.hash === '#no-count' || location.hash === '#count') {
    const off = location.hash === '#no-count';
    store.set('jr-no-count', off ? '1' : '');
    alert(off ? '這個瀏覽器之後不會列入訪客統計。' : '這個瀏覽器會重新列入訪客統計。');
  }
  const live = location.hostname === 'jekyllchung.github.io' || window.JR_VISITS_ENDPOINT;
  if (!ENDPOINT || !live) return;
  const page = location.pathname.replace(/index\.html$/, '');

  // Articles show their view count only when the owner has switched that on in the spreadsheet
  const footer = document.querySelector('footer');
  if (/^\/articles\/./.test(page) && footer) fetch(`${ENDPOINT}?page=${encodeURIComponent(page)}`).then(r => r.json()).then(d => {
    if (typeof d.views !== 'number') return;
    const el = document.createElement('span'), n = d.views.toLocaleString();
    el.className = 'jr-views';
    const draw = () => { el.textContent = document.documentElement.lang === 'en' ? `${n} view${d.views === 1 ? '' : 's'}` : `瀏覽 ${n} 次`; };
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    draw(); (footer.querySelector('.wrap') || footer).append(' ', el);
  }).catch(() => {});

  if (store.get('jr-no-count') === '1' || (navigator.webdriver && !window.JR_VISITS_ENDPOINT)) return;

  // A random id, so one reader's visits can be told apart from another's
  let visitor = store.get('jr-visits-id');
  if (!/^[a-z0-9]{16,40}$/.test(visitor || '')) {
    visitor = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    store.set('jr-visits-id', visitor);
  }
  const ua = navigator.userAgent;
  const from = () => {
    let host = '';
    try { host = new URL(document.referrer).hostname; } catch {}
    if (host === location.hostname) return 'self';
    // These apps often open links without saying where the reader came from
    return host || (/FBAN|FBAV/.test(ua) ? 'facebook.com' : /Instagram/.test(ua) ? 'instagram.com' : /\bLine\//.test(ua) ? 'line.me' : '');
  };
  const device = /iPad|Tablet|Android(?!.*Mobile)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? '平板' : /Mobi|iPhone|Android/.test(ua) ? '手機' : '電腦';
  const send = () => fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({
    action: 'view', visitor, page, title: document.title.split(/[｜|]/)[0].trim(),
    from: from(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone, device }) }).catch(() => {});
  // Wait until the page has really been on screen, so preloaded and background tabs do not count
  let timer;
  const check = () => { clearTimeout(timer); if (document.visibilityState === 'visible') timer = setTimeout(() => { document.removeEventListener('visibilitychange', check); send(); }, 1500); };
  document.addEventListener('visibilitychange', check);
  check();
})();
