/* Iqraa Center: search, path finder, five-step demo, lesson library and plans. */
(function () {
  const c = window.IQRAA_CONFIG || {}, lib = window.IQRAA_LIBRARY || [];
  const $ = id => document.getElementById(id);

  /* YouTube total: the saved real number first, then the newest one from the booking system. It never goes down. */
  const lv = $('live-views');
  if (lv) {
    let n = c.youtubeViews || 0;
    const show = v => { lv.textContent = v.toLocaleString('en-US'); };
    if (n) show(n);
    if (c.bookingApi) fetch(c.bookingApi + '?stats=1').then(r => r.json()).then(d => { if (Number.isInteger(d.views) && d.views > n) show(n = d.views); }).catch(() => {});
  }
  const T = (k, f) => (window.IQRAA_DICT || {})[k] || f || '';
  const esc = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const TOPICS = ['letters', 'marks', 'sounds', 'quran', 'phrases', 'words', 'verbs', 'grammar', 'start'];

  /* ---------- One list for every lesson ---------- */
  const all = lib.map(v => ({ id: v[0], title: v[1], topic: v[2], short: v[3] === 's', words: v[4] || '' }))
    .concat((c.letters || []).map(l => ({ id: l[2], ar: l[0], title: l[1] + ': ' + l[0], topic: 'letters', short: true, words: 'letter alphabet pronunciation حرف ' + l[1] + (l[0] === 'ع' ? ' ain عين' : '') })));

  /* Same spelling for search: no vowel marks, one form of alef, no accents */
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ʿʾ’‘'“”"]/g, '').replace(/ё/g, 'е').replace(/ı/g, 'i').replace(/(^|\s)ال(?=[ء-ي]{3})/g, '$1').trim();
  function find(list, q, text) {
    const raw = q.trim(), one = /^[\u0621-\u064a]$/.test(raw), parts = norm(q).split(/[\s:،,]+/).filter(Boolean);
    if (!parts.length) return [];
    return list.map(x => {
      const title = norm(x.title), hay = title + ' ' + norm(text(x));
      if (one) { // one Arabic letter: its own lesson first, then lessons whose title names it
        const n = x.ar === raw ? 9 : title.split(/[\s:?،]+/).includes(norm(raw)) ? 5 : 0; return [n, x];
      }
      const words = hay.split(/[\s:?،,.()]+/);
      let n = 0;
      for (const p of parts) {
        if (!words.some(w => w.startsWith(p))) return [0, x];
        n += 1 + (title.split(/[\s:?،,.()]+/).some(w => w.startsWith(p)) ? 2 : 0) + (words.includes(p) ? 2 : 0);
      }
      return [n, x];
    }).filter(r => r[0]).sort((a, b) => b[0] - a[0]).map(r => r[1]);
  }
  const lessonText = v => v.words + ' ' + T('t' + v.topic) + ' ' + v.topic;
  const searchLessons = (q, list) => find(list || all, q, lessonText);

  // Shorts: a small copy in assets/thumbs; a new video without one uses YouTube's
  const thumb = v => '<img loading="lazy" decoding="async" alt="" src="' + (v.short ? 'assets/thumbs/' + v.id + '.jpg' : 'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg') +
    '" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg\'">';
  const name = v => esc(v.title).replace(/[\u0621-\u0652]+(?: [\u0621-\u0652]+)*/g, '<span class="in-ar" lang="ar">$&</span>');
  const data = v => 'data-play="' + v.id + '" data-short="' + (v.short ? 1 : 0) + '" data-title="' + esc(v.title) + '"';
  const card = v => '<button type="button" class="vcard' + (v.short ? ' short' : '') + '" ' + data(v) + '>' +
    '<span class="thumb' + (v.ar ? ' letter-thumb' : '') + '">' + (v.ar ? '<span lang="ar">' + v.ar + '</span>' : thumb(v)) +
    '<span class="len">' + esc(T(v.short ? 'kShort' : 'kLong')) + '</span><span class="play" aria-hidden="true"></span></span>' +
    '<span class="vtitle" dir="ltr">' + name(v) + '</span><span class="topic">' + esc(T('t' + v.topic)) + '</span></button>';

  /* ---------- Search panel (button in the header, or the / key) ---------- */
  const dlg = $('search'), sIn = $('s-input'), sOut = $('s-out');
  const PAGES = [
    ['index.html#letters', 'lettersTitle', 'lettersLead'], ['index.html#levels', 'lvTitle', 'lvBooks'], ['index.html#how', 'hwTitle', 'hwLead'],
    ['lessons.html', 'libTitle', 'libLead'], ['index.html#teacher', 'teacherTitle', 'teacherText'], ['prices.html', 'plTitle', 'plLead', 'navPrices'],
    ['book.html', 'bookTitle', 'bookText'], ['level-test.html', 'testTitle', 'testOptional'], ['index.html#faq', 'faq2q', 'faq2a'], ['index.html#faq', 'faq4q', 'faq4a'], ['index.html#faq', 'faq5q', 'lvBooks'], ['pay.html', 'payTitle', 'payText']];
  const topicPills = attr => TOPICS.map(t => '<a class="pill" style="text-decoration:none" href="lessons.html?topic=' + t + '"' + (attr || '') + '>' + esc(T('t' + t)) + '</a>').join('');
  function drawSearch() {
    const q = sIn.value;
    if (!q.trim()) { sOut.innerHTML = '<h3>' + esc(T('searchTry')) + '</h3><div class="pills">' + topicPills() + '</div>'; return; }
    const v = searchLessons(q), p = find(PAGES.map(x => ({ url: x[0], title: T(x[1]), sub: T(x[2]), more: T(x[3] || '') })), q, x => x.sub + ' ' + x.more).slice(0, 3);
    let h = '';
    if (p.length) h += '<h3>' + esc(T('searchPages')) + '</h3>' + p.map(x => '<a class="hit" href="' + x.url + '"><span><b>' + esc(x.title) + '</b><small>' + esc(x.sub) + '</small></span></a>').join('');
    if (v.length) h += '<h3>' + esc(T('searchLessons')) + '</h3>' + v.slice(0, 8).map(x => '<button type="button" class="hit" ' + data(x) + '>' +
      (x.ar ? '<span class="l-ico" lang="ar">' + x.ar + '</span>' : thumb(x)) + '<span><b dir="ltr">' + name(x) + '</b><small>' + esc(T('t' + x.topic)) + '</small></span></button>').join('');
    if (v.length > 8) h += '<p><a class="link-btn" href="lessons.html?q=' + encodeURIComponent(q.trim()) + '">' + esc(T('libMore')) + ' (' + v.length + ')</a></p>';
    sOut.innerHTML = h || '<p>' + esc(T('searchNone')) + '</p><div class="pills">' + topicPills() + '</div>';
  }
  if (dlg) {
    const open = () => { sIn.value = ''; drawSearch(); dlg.showModal(); sIn.focus(); };
    document.querySelectorAll('[data-search]').forEach(b => b.addEventListener('click', open));
    document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,select') && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); } });
    sIn.addEventListener('input', drawSearch);
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.s-x') || e.target.closest('a')) dlg.close(); });
    dlg.querySelector('form').addEventListener('submit', e => { e.preventDefault(); if (sIn.value.trim()) location.href = 'lessons.html?q=' + encodeURIComponent(sIn.value.trim()); });
  }

  /* ---------- Path finder ---------- */
  const finder = $('finder');
  if (finder) {
    let goal = '', level = '';
    const FIRST = { letters: ['c2JTkHikrPw', 'marks'], quran: ['6_Zyx-h5StE', 'quran'], daily: ['JAz-KG6J8Cs', 'phrases'], child: ['wG5TTr87VuM', 'letters'] };
    const VALUE = { letters: 'Letters and writing', quran: 'Quran reading', daily: 'Daily Arabic', child: 'For my child' };
    const LV = { no: ['pfNo', 'No'], little: ['pfLittle', 'A little'], yes: ['pfYes', 'Yes'] };
    const draw = () => {
      finder.querySelectorAll('[data-goal]').forEach(b => b.setAttribute('aria-pressed', b.dataset.goal === goal));
      finder.querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', b.dataset.level === level));
      $('pf-2').hidden = !goal; $('pf-3').hidden = !level;
      if (!goal || !level) return;
      $('pf-text').textContent = T(LV[level][0]);
      $('pf-book').href = 'book.html?goal=' + encodeURIComponent(VALUE[goal]) + '&level=' + encodeURIComponent(LV[level][1]);
      const v = all.find(x => x.id === FIRST[goal][0]), w = $('pf-watch');
      w.dataset.play = v.id; w.dataset.short = '1'; w.dataset.title = v.title;
    };
    finder.addEventListener('click', e => {
      const b = e.target.closest('[data-goal],[data-level]'); if (!b) return;
      if (b.dataset.goal) goal = b.dataset.goal; else level = b.dataset.level; draw();
    });
    document.addEventListener('iqraa-lang', draw);
  }

  /* ---------- A new word in five steps ---------- */
  const stage = $('stage');
  if (stage) {
    const HEART = '<svg class="heart" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.4C5 16 1 12 1 7.2 1 3.700 3.700 1 7 1c2 0 3.900 1 5 2.600C13.100 2 15 1 17 1c3.300 0 6 2.700 6 6.200 0 4.800-4 8.800-11 14.200z"/></svg>';
    const word = cls => '<p class="w ' + (cls || '') + '" lang="ar"><span>قَ&zwj;</span><span>&zwj;لْ&zwj;</span><span>&zwj;بْ</span></p>';
    const say = '<p class="say"><span dir="ltr">qalb</span> <i>' + '%m</i></p>';
    const steps = document.querySelectorAll('#hw-steps button');
    let now = 0, timers = [], audio = null;
    const stop = () => { timers.forEach(clearTimeout); timers = []; if (audio) audio.pause(); };
    const play = f => { audio = new Audio('assets/audio/' + f + '.m4a'); audio.play().catch(() => {}); };
    const SOUND = [null, 'qalb', 'qalb_slow', 'qalb', null, 'qalb'];
    function show(n, quiet) {
      stop(); now = n;
      steps.forEach((b, i) => i + 1 === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
      stage.className = 'stage' + (n > 1 ? ' small' : '');
      const btn = '<div class="cta">' + (SOUND[n] ? '<button type="button" class="link-btn" data-replay>' + esc(T('hwPlay')) + '</button>' : '') +
        '<button type="button" class="btn navy" data-next>' + esc(T(n === 5 ? 'hwAgain' : 'hwNext')) + '</button></div>';
      const mean = say.replace('%m', esc(T('hwMean')));
      stage.innerHTML = (n === 1 ? HEART : n === 2 ? word('slow') : n === 3 ? word() + mean :
        n === 4 ? HEART + '<p class="say">' + esc(T('hwSay')) + '</p><div class="dots"><i></i><i></i><i></i></div>' : HEART + word() + mean) + btn;
      if (n === 2) stage.querySelectorAll('.w span').forEach((s, i) => { if (quiet) s.className = 'on'; else timers.push(setTimeout(() => { s.className = 'on'; }, i * 1000 + 80)); });
      if (n === 4) stage.querySelectorAll('.dots i').forEach((s, i) => { timers.push(setTimeout(() => { s.className = 'on'; }, (i + 1) * 1000)); });
      if (SOUND[n] && !quiet) play(SOUND[n]);
    }
    steps.forEach((b, i) => b.addEventListener('click', () => show(i + 1)));
    stage.addEventListener('click', e => {
      if (e.target.closest('[data-next]')) { show(now === 5 ? 1 : now + 1); stage.querySelector('[data-next]').focus({ preventScroll: true }); }
      if (e.target.closest('[data-replay]')) show(now);
    });
    document.addEventListener('iqraa-lang', () => show(now || 1, true));
  }

  /* ---------- Home: six lessons to start with ---------- */
  const pick = $('home-lessons');
  if (pick) {
    const ids = ['6_Zyx-h5StE', '8j_l95X32GE', 'JAz-KG6J8Cs', 'yoiKpgUqCQc', 'KtHjXcMfYKQ', 'syxuFDLgDOM', '-gBZs4HZQd8', 'c2JTkHikrPw'];
    const draw = () => { pick.innerHTML = ids.map(i => card(all.find(v => v.id === i))).join(''); $('home-topics').innerHTML = topicPills(); };
    document.addEventListener('iqraa-lang', draw);
  }

  /* ---------- Lessons page ---------- */
  const grid = $('lib-grid');
  if (grid) {
    const p = new URLSearchParams(location.search), input = $('lib-q'), STEP = 24;
    let topic = TOPICS.includes(p.get('topic')) ? p.get('topic') : '', len = '', max = STEP;
    input.value = p.get('q') || '';
    const pill = (v, on, label, a) => '<button type="button" class="pill" data-' + a + '="' + v + '" aria-pressed="' + on + '">' + esc(label) + '</button>';
    function draw() {
      $('lib-topics').innerHTML = pill('', !topic, T('tAll'), 'topic') + TOPICS.map(t => pill(t, topic === t, T('t' + t), 'topic')).join('');
      $('lib-len').innerHTML = pill('', !len, T('kAny'), 'len') + pill('s', len === 's', T('kShort'), 'len') + pill('l', len === 'l', T('kLong'), 'len');
      let list = all.filter(v => (!topic || v.topic === topic) && (!len || v.short === (len === 's')));
      if (input.value.trim()) list = searchLessons(input.value, list);
      $('lib-n').textContent = T('libCount').replace('{n}', list.length);
      grid.innerHTML = list.slice(0, max).map(card).join('');
      $('lib-empty').hidden = !!list.length; $('lib-more').hidden = list.length <= max;
      const u = new URLSearchParams(); if (input.value.trim()) u.set('q', input.value.trim()); if (topic) u.set('topic', topic);
      try { history.replaceState(null, '', location.pathname + (String(u) ? '?' + u : '')); } catch (e) {}
    }
    input.addEventListener('input', () => { max = STEP; draw(); });
    $('lib-form').addEventListener('submit', e => { e.preventDefault(); input.blur(); });
    $('lib-tools').addEventListener('click', e => {
      const b = e.target.closest('.pill'); if (!b) return; const a = 'topic' in b.dataset ? 'topic' : 'len', v = b.dataset[a];
      if (a === 'topic') topic = v; else len = v; max = STEP; draw();
      $('lib-tools').querySelector('[data-' + a + '="' + v + '"]').focus();
    });
    $('lib-more').addEventListener('click', () => { const n = max; max += STEP; draw(); if (grid.children[n]) grid.children[n].focus(); });
    document.addEventListener('iqraa-lang', draw);
  }

  /* ---------- Plans page: kind of lesson, then number of lessons, then the price ---------- */
  const quote = $('quote');
  if (quote) {
    // number of lessons: total price in US dollars. Change prices here, in the comparison table of prices.html and in pay.html.
    const PRICE = { private: { 1: 12, 4: 44, 8: 80, 12: 108 }, group: { 4: 24, 8: 44 } };
    const NAME = { 1: 'oneLesson', 4: 'fourLessons', 8: 'eightLessons', 12: 'twelveLessons' };
    let kind = location.hash === '#group' ? 'group' : 'private', n = 0;
    const money = x => '$' + (x % 1 ? x.toFixed(2) : x);
    function draw() {
      document.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind));
      if (!PRICE[kind][n]) n = 0;
      $('pl-n').innerHTML = Object.keys(PRICE[kind]).map(k => '<button type="button" class="pill" data-n="' + k + '" aria-pressed="' + (+k === n) + '">' + esc(T(NAME[k])) + '</button>').join('');
      const t = PRICE[kind][n];
      $('q-hint').hidden = !!t; $('q-price').hidden = !t; $('q-pay').hidden = !t;
      if (!t) return;
      $('q-name').textContent = T(kind === 'private' ? 'plPrivate' : 'plGroup') + (document.documentElement.dir === 'rtl' ? '، ' : ', ') + T(NAME[n]);
      $('q-total').textContent = money(t);
      $('q-pay').href = 'pay.html?pack=' + kind + '-' + n;
      $('q-each').textContent = n > 1 ? money(t / n) + ' ' + T('perLesson') : '';
      $('q-student').hidden = kind !== 'group';
    }
    document.addEventListener('click', e => {
      const k = e.target.closest('[data-kind]'), b = e.target.closest('[data-n]');
      if (k) { kind = k.dataset.kind; draw(); }
      if (b) { n = +b.dataset.n; draw(); $('pl-n').querySelector('[data-n="' + n + '"]').focus(); }
    });
    document.addEventListener('iqraa-lang', draw);
  }
})();
