// Likes and comments under each article. Readers need no account.
// ENDPOINT is the Google Apps Script web app that stores them; while it is empty nothing is shown.
(() => {
  'use strict';
  const ENDPOINT = window.JR_REACTIONS_ENDPOINT ?? 'https://script.google.com/macros/s/AKfycbwEAxvnvju1HDLXm0_J1lshXqY7vpF4crfQZpceQJRUEgQgC6lsSb7MYZIFppo2o4zx/exec';
  const slug = (location.pathname.match(/^\/articles\/([a-z0-9-]+)\//) || [])[1] || window.JR_REACTIONS_SLUG;
  const footer = document.querySelector('footer');
  if (!ENDPOINT || !slug || !footer) return;

  const T = {
    zh: { ask: '讀完有什麼想法？', like: '讚', name: '暱稱（可不填）', text: '寫下你的留言…', send: '送出留言', sending: '送出中…',
      note: '不用註冊。暱稱和留言會公開顯示。', guest: '訪客', author: '作者', count: n => n ? `${n} 則留言` : '還沒有留言，歡迎第一個留言。',
      sent: '留言已送出，謝謝你。', held: '留言已收到，作者看過後就會顯示。', slow: '留言有點頻繁，請十分鐘後再試。',
      fail: '沒有送出去，你寫的內容還在，請再試一次。', load: '留言暫時讀不到，請稍後重新整理。', likeFail: '讚沒有存到，請再按一次。' },
    en: { ask: 'What did you think?', like: 'Like', name: 'Name (optional)', text: 'Write a comment…', send: 'Post comment', sending: 'Posting…',
      note: 'No account needed. Your name and comment will be public.', guest: 'Guest', author: 'Author', count: n => n ? `${n} comment${n > 1 ? 's' : ''}` : 'No comments yet. Be the first.',
      sent: 'Your comment is posted. Thank you.', held: 'Received. It will appear once the author has read it.', slow: 'Too many comments just now. Please try again in ten minutes.',
      fail: 'That did not send. Your text is still here, so please try again.', load: 'Comments cannot be loaded right now. Please refresh later.', likeFail: 'Your like was not saved. Please try again.' },
  };
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let visitor = store.get('jr-visitor');
  if (!/^[a-z0-9]{16,40}$/.test(visitor || '')) {
    visitor = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    store.set('jr-visitor', visitor);
  }

  const host = document.createElement('section');
  const inBody = footer.parentElement === document.body;
  host.style.cssText = `display:block;max-width:${inBody ? 900 : 760}px;margin:64px auto 40px;box-sizing:border-box;${inBody ? 'padding:0 24px;' : ''}`;
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{color:#15303d;font:16px/1.75 Inter,"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif}
    *{box-sizing:border-box}[hidden]{display:none!important}
    .top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:2px solid #126e77;padding-top:22px}
    h2{font:600 24px/1.4 "Noto Serif TC","Songti TC",Georgia,serif;margin:0}
    button{font:inherit;cursor:pointer;border-radius:4px}
    button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #61bdc9;outline-offset:2px}
    .like{display:flex;align-items:center;gap:9px;min-height:44px;padding:6px 18px;border:1px solid #126e77;background:#fff;color:#126e77;font-weight:600}
    .like svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}
    .like[aria-pressed=true]{background:#126e77;color:#fff}.like[aria-pressed=true] svg{fill:currentColor;stroke:#126e77}
    form{margin:20px 0 0;display:grid;gap:10px}
    input,textarea{width:100%;font:inherit;color:inherit;background:#fff;border:1px solid #b9cccf;border-radius:4px;padding:10px 13px}
    input{max-width:280px}textarea{min-height:104px;resize:vertical}::placeholder{color:#5c717a}
    .trap{position:absolute;left:-9999px}
    .row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    small{font-size:14px;color:#52666f}
    .send{min-height:44px;padding:6px 20px;border:0;background:#15303d;color:#fff;font-weight:600}.send:disabled{opacity:.6;cursor:default}
    .msg{margin:0;color:#126e77;font-weight:600}.msg:empty{display:none}.msg.bad{color:#a63a1e}
    h3{font-size:15px;font-weight:600;color:#52666f;margin:28px 0 0}
    ol{list-style:none;margin:0;padding:0}li{padding:16px 0;border-bottom:1px solid #dfe6e8}
    li p{margin:3px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}b{overflow-wrap:anywhere}time{font-size:14px;color:#52666f;margin-left:10px}
    .reply{margin:12px 0 0;padding:10px 16px;background:#f1f7f7;border-radius:4px}
    .tag{font-size:13px;color:#126e77;margin-left:8px}
  </style>
  <div class="top"><h2 data-t="ask"></h2><button class="like" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10.5 11.2 3c1.6 0 2.6 1.2 2.3 2.8L12.8 9.500H19a2 2 0 0 1 2 2.400l-1.400 7A2 2 0 0 1 17.600 20.500H7zM3 10.500h4v10H3z"/></svg><span data-t="like"></span><span class="n"></span></button></div>
  <p class="msg likemsg" role="status"></p>
  <form><input name="name" maxlength="30" autocomplete="nickname"><textarea name="text" maxlength="1000" required></textarea>
    <input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="row"><small data-t="note"></small><button class="send"></button></div><p class="msg formmsg" role="status"></p></form>
  <h3></h3><ol></ol>`;
  footer.before(host);

  const $ = s => root.querySelector(s);
  const likeKey = 'jr-like-' + slug;
  let liked = store.get(likeKey) === '1', likes = null, comments = null, failed = false, sending = false, liking = false, likeMsg = '', formMsg = '', t;

  function item(c) {
    const li = document.createElement('li'), who = document.createElement('b'), when = document.createElement('time'), p = document.createElement('p');
    const d = new Date(c.time), two = n => String(n).padStart(2, '0');
    who.textContent = c.name || t.guest;
    when.dateTime = c.time; when.textContent = `${d.getFullYear()}.${two(d.getMonth() + 1)}.${two(d.getDate())}`;
    p.textContent = c.text; li.append(who, when, p);
    if (c.reply) {
      const box = document.createElement('div'), me = document.createElement('b'), tag = document.createElement('span'), r = document.createElement('p');
      box.className = 'reply'; me.textContent = 'Jekyll'; tag.className = 'tag'; tag.textContent = t.author; r.textContent = c.reply;
      box.append(me, tag, r); li.append(box);
    }
    return li;
  }
  function draw() {
    t = document.documentElement.lang === 'en' ? T.en : T.zh;
    root.querySelectorAll('[data-t]').forEach(el => { el.textContent = t[el.dataset.t]; });
    for (const f of ['name', 'text']) { const el = $(`[name=${f}]`); el.placeholder = t[f]; el.setAttribute('aria-label', t[f]); }
    $('.like').setAttribute('aria-pressed', String(liked));
    $('.n').textContent = likes ?? '';
    $('.send').textContent = sending ? t.sending : t.send; $('.send').disabled = sending;
    $('.likemsg').textContent = likeMsg && t[likeMsg]; $('.likemsg').classList.toggle('bad', !!likeMsg);
    $('.formmsg').textContent = formMsg && t[formMsg]; $('.formmsg').classList.toggle('bad', formMsg === 'slow' || formMsg === 'fail');
    $('h3').textContent = comments ? t.count(comments.length) : failed ? t.load : '';
    $('ol').replaceChildren(...(comments || []).map(item));
  }
  // A plain-text body keeps this a "simple" request, which Apps Script needs because it cannot answer CORS preflights.
  async function call(body) {
    const r = await fetch(body ? ENDPOINT : `${ENDPOINT}?slug=${slug}`, body && { method: 'POST', body: JSON.stringify({ slug, visitor, ...body }) });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }
  async function load() {
    try {
      const d = await call();
      if (!d.ok) throw new Error(d.error);
      if (!liking) likes = d.likes;
      comments = d.comments; failed = false;
    } catch { failed = !comments; }
    draw();
  }
  $('.like').onclick = async () => {
    if (liking) return;
    liking = true; likeMsg = '';
    const before = likes;
    liked = !liked; if (likes !== null) likes = Math.max(0, likes + (liked ? 1 : -1)); draw();
    try {
      const d = await call({ action: 'like', on: liked });
      if (!d.ok) throw new Error(d.error);
      likes = d.likes; store.set(likeKey, liked ? '1' : '');
    } catch { liked = !liked; likes = before; likeMsg = 'likeFail'; }
    liking = false; draw();
  };
  $('form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, text = f.elements.text.value.trim(), name = f.elements.name.value.trim();
    if (!text || sending) return;
    sending = true; formMsg = ''; draw();
    try {
      const d = await call({ action: 'comment', name, text, website: f.elements.website.value });
      if (d.ok) {
        f.elements.text.value = ''; formMsg = d.held ? 'held' : 'sent';
        if (!d.held) comments = [...(comments || []), { time: new Date().toISOString(), name, text, reply: '' }];
      } else formMsg = d.error === 'slow' ? 'slow' : 'fail';
    } catch { formMsg = 'fail'; }
    sending = false; draw();
    if (formMsg === 'sent') load();
  };
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  draw();
  const near = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { near.disconnect(); load(); } }, { rootMargin: '800px' });
  near.observe(host);
})();
