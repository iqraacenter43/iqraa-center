/* Where the visitor came from: platform name only, kept while the tab is open. */
(function () {
  let s = '';
  try {
    const q = new URLSearchParams(location.search);
    s = (q.get('from') || q.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30) || sessionStorage.getItem('iqraa_from') || '';
    if (!s) {
      const m = [[/instagram\./, 'instagram'], [/facebook\.|fb\./, 'facebook'], [/tiktok\./, 'tiktok'], [/youtube\.|youtu\.be/, 'youtube'], [/\/\/(www\.)?(t\.me|telegram\.)|org\.telegram/, 'telegram'], [/google\./, 'google']].find(x => x[0].test(document.referrer));
      if (m) s = m[1];
    }
    if (s) sessionStorage.setItem('iqraa_from', s);
  } catch (e) {}
  window.IQRAA_FROM = s || 'direct';
})();
(function () {
  const c = window.IQRAA_CONFIG || {};
  const get = (obj, path) => path.split('.').reduce((v, k) => v && v[k], obj);
  document.querySelectorAll('[data-config-link]').forEach(el => { const v = get(c, el.dataset.configLink); if (v) el.href = v; });
  document.querySelectorAll('[data-email]').forEach(el => { el.href = 'mailto:' + c.email; el.textContent = c.email; });
  const s = c.socials || {};
  const host = document.getElementById('social-links');
  if (host) host.innerHTML = [['YouTube', s.youtube], ['Facebook', s.facebook], ['TikTok', s.tiktok], ['Instagram', s.instagram], ['Telegram', s.telegram]]
    .filter(x => x[1]).map(x => '<a href="' + x[1] + '" target="_blank" rel="noopener noreferrer">' + x[0] + '</a>').join(' · ');
  const yt = document.getElementById('youtube-button'); if (yt && s.youtube) yt.href = s.youtube;

  /* ---------- Video player (one dialog for every video) ---------- */
  const T = (k, f) => ((window.IQRAA_DICT || {})[k]) || f;
  const esc = x => String(x).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  const dlg = document.getElementById('player'), frame = document.getElementById('player-frame');
  let lastFocus = null;
  function play(id, isShort, title) {
    if (!dlg || !frame) { window.open('https://www.youtube.com/' + (isShort ? 'shorts/' : 'watch?v=') + id, '_blank'); return; }
    lastFocus = document.activeElement;
    dlg.classList.toggle('is-short', !!isShort);
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" title="' + esc(title || 'Iqraa Center video') + '" allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function stop() { if (frame) frame.innerHTML = ''; if (lastFocus) lastFocus.focus(); }
  if (dlg) {
    dlg.addEventListener('close', stop);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    document.getElementById('player-x').addEventListener('click', () => dlg.close());
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-play]'); if (!b) return;
    e.preventDefault(); play(b.dataset.play, b.dataset.short === '1', b.dataset.title);
  });

  /* ---------- Alphabet wall ---------- */
  const abc = document.getElementById('abc');
  if (abc && c.letters) {
    abc.innerHTML = c.letters.map(([ar, name, id, views]) =>
      '<button type="button" class="tile' + (views ? ' hot' : '') + '" data-play="' + id + '" data-short="1" data-title="' + esc(name) + '" aria-label="' + esc(name) + '">' +
      '<span class="t-ar" lang="ar">' + ar + '</span><span class="t-name" dir="ltr">' + esc(name) + '</span>' +
      (views ? '<span class="t-views" dir="ltr">&#9654; ' + views + '</span>' : '') + '</button>').join('');
  }

  /* ---------- Intro video ---------- */
  const intro = document.getElementById('intro-video');
  if (intro && c.introVideo) { intro.dataset.play = c.introVideo; intro.dataset.title = 'Welcome to Iqraa Center'; }

  /* ---------- Video library with topic tabs ---------- */
  const tabs = document.getElementById('lib-tabs'), panel = document.getElementById('lib-panel');
  const lib = c.library || [];
  let current = 0;
  function card(v, isShort) {
    return '<button type="button" class="vcard' + (isShort ? ' short' : '') + '" data-play="' + v[0] + '" data-short="' + (isShort ? 1 : 0) + '" data-title="' + esc(v[1]) + '">' +
      '<span class="thumb"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + v[0] + '/' + (isShort ? 'hqdefault' : 'mqdefault') + '.jpg" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg\'"><span class="play" aria-hidden="true"></span></span>' +
      '<span class="vtitle" dir="auto">' + esc(v[1]) + '</span></button>';
  }
  function showTab(i) {
    current = i; const g = lib[i]; if (!g || !panel) return;
    tabs.querySelectorAll('[role=tab]').forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'tab-' + i);
    let h = '<div class="vgrid">' + (g.long || []).map(v => card(v, false)).join('') + '</div>';
    if (g.shorts && g.shorts.length) h += '<h3 class="shorts-h">' + esc(T('shortsLabel', 'One-minute Shorts')) + '</h3><div class="srow">' + g.shorts.map(v => card(v, true)).join('') + '</div>';
    if (g.playlist) h += '<p class="series"><a href="https://www.youtube.com/playlist?list=' + g.playlist + '" target="_blank" rel="noopener noreferrer">' + esc(T('fullSeries', 'Watch the full series on YouTube')) + '</a></p>';
    panel.innerHTML = h;
  }
  if (tabs && lib.length) {
    tabs.innerHTML = lib.map((g, i) => '<button type="button" role="tab" id="tab-' + i + '" data-i18n="' + g.key + '">' + g.key + '</button>').join('');
    tabs.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) showTab([...tabs.children].indexOf(t)); });
    tabs.addEventListener('keydown', e => {
      const n = lib.length; let k = null;
      if (e.key === 'ArrowRight') k = document.documentElement.dir === 'rtl' ? current - 1 : current + 1;
      if (e.key === 'ArrowLeft') k = document.documentElement.dir === 'rtl' ? current + 1 : current - 1;
      if (k === null) return; k = (k + n) % n; showTab(k); tabs.children[k].focus();
    });
    showTab(0);
    document.addEventListener('iqraa-lang', () => showTab(current));
  }
  function countdown(url) {
    const b = document.getElementById('auto-banner'); if (!b) return;
    let t = 6; const num = document.getElementById('count'); num.textContent = t; b.hidden = false;
    document.getElementById('go-now').href = url;
    const id = setInterval(() => { t--; num.textContent = t; if (t <= 0) { clearInterval(id); location.href = url; } }, 1000);
    document.getElementById('stay').onclick = () => { clearInterval(id); b.hidden = true; };
  }
})();

/* Hero word: tap a letter of اقرأ to see how it sounds */
(function () {
  const letters = document.querySelectorAll('.word-ar .l');
  const card = document.getElementById('word-hint');
  if (!letters.length || !card) return;
  let active = 0;
  function show(n) {
    active = n;
    letters.forEach(l => l.classList.toggle('on', l.dataset.l === String(n)));
    const d = window.IQRAA_DICT || {};
    if (n && d['l' + n]) card.textContent = d['l' + n];
  }
  letters.forEach(l => {
    l.addEventListener('click', () => show(Number(l.dataset.l)));
    l.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(Number(l.dataset.l)); } });
  });
  document.addEventListener('iqraa-lang', () => { if (active) show(active); });
})();

/* Pay buttons: open PayPal.Me with the package amount, or WhatsApp if no PayPal user is set */
(function () {
  const c = window.IQRAA_CONFIG || {};
  document.querySelectorAll('[data-amount]').forEach(btn => {
    const amount = btn.dataset.amount, pkg = btn.dataset.pkg || '';
    if (c.paypalMeUser) {
      btn.href = 'https://www.paypal.com/paypalme/' + encodeURIComponent(c.paypalMeUser) + '/' + amount + 'USD';
    } else if (c.whatsapp) {
      btn.href = c.whatsapp + '?text=' + encodeURIComponent('Hello Iqraa Center, I want to pay for ' + pkg + ' ($' + amount + ').');
    }
    btn.target = '_blank'; btn.rel = 'noopener noreferrer';
  });
})();
