/* Free lesson booking: shows the teacher's free times in the visitor's time zone. */
(function () {
  const c = window.IQRAA_CONFIG || {}, $ = id => document.getElementById(id);
  const form = $('booking'); if (!form) return;
  const T = k => (window.IQRAA_DICT || {})[k] || '';
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const from = window.IQRAA_FROM || new URLSearchParams(location.search).get('from') || 'direct';
  let slots = [], day = '', slot = '', done = null, error = '';

  const locale = () => { const l = document.documentElement.lang || 'en'; return l === 'ar' ? 'ar-EG-u-nu-latn' : l === 'ur' ? 'ur-PK-u-nu-latn' : l !== 'en' ? l : /^en/.test(navigator.language) ? navigator.language : 'en-GB'; };
  const f = (iso, o) => new Intl.DateTimeFormat(locale(), o).format(new Date(iso));
  const key = iso => new Date(iso).toLocaleDateString('en-CA');
  const full = iso => f(iso, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
  const wa = text => c.whatsapp + '?text=' + encodeURIComponent(text);

  function button(cls, pressed, click) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.setAttribute('aria-pressed', pressed); b.addEventListener('click', click);
    return b;
  }
  function draw() {
    document.body.dataset.at = done ? 3 : slot ? 2 : 1;
    $('tz').textContent = tz.replace(/_/g, ' ');
    $('other-wa').href = wa(document.documentElement.lang === 'ar'
      ? 'السلام عليكم، أريد حجز حصتي المجانية، والمواعيد المعروضة لا تناسبني. منطقتي الزمنية: ' + tz + '. المواعيد التي تناسبني: '
      : 'Assalamu alaikum! I would like to book my free Arabic lesson, but the times on the page do not suit me. My time zone is ' + tz + '. Times that suit me: ');
    const days = [...new Set(slots.map(key))];
    if (!days.includes(day)) day = days[0] || '';
    $('days').replaceChildren(...days.map(d => {
      const iso = slots.find(s => key(s) === d), b = button('day', d === day, () => { day = d; slot = ''; draw(); $('days').querySelector('[aria-pressed=true]').focus(); });
      const n = document.createElement('b'); n.textContent = f(iso, { day: 'numeric' });
      b.append(f(iso, { weekday: 'short' }), n, f(iso, { month: 'short' })); return b;
    }));
    const time = s => {
      const b = button('time', s === slot, () => { slot = s; $('pick-err').hidden = true; draw(); $('times').querySelector('[aria-pressed=true]').focus(); next(); });
      b.textContent = f(s, { hour: 'numeric', minute: '2-digit' }); return b;
    };
    // Hours grouped by part of the day, in the visitor's own time.
    const today = slots.filter(s => key(s) === day), hour = s => new Date(s).getHours();
    $('times').replaceChildren(...[['dpMorning', 6, 12, 'Morning'], ['dpNoon', 12, 17, 'Afternoon'], ['dpEvening', 17, 24, 'Evening'], ['dpNight', 0, 6, 'Late night']].flatMap(([k, a, b, en]) => {
      const part = today.filter(s => hour(s) >= a && hour(s) < b); if (!part.length) return [];
      const g = document.createElement('div'), h = document.createElement('h3'), r = document.createElement('div');
      g.className = 'day-part'; h.textContent = T(k) || en; r.className = 'chips'; r.append(...part.map(time)); g.append(h, r); return [g];
    }));
    $('chosen').textContent = slot ? full(slot) : ''; $('chosen').parentNode.hidden = !slot;
    if (error) $('form-err').textContent = T(error);
    if (done) $('done-when').textContent = full(done.start);
  }
  // On phones the form is two short screens: the time first, then the details.
  const phone = matchMedia('(max-width:700px)');
  function step(n) {
    document.body.dataset.step = n;
    if (phone.matches) scrollTo({ top: 0, behavior: 'instant' });
  }
  function next() {
    if (!phone.matches) return;
    if ((history.state || {}).step !== 2) history.pushState({ step: 2 }, '');
    step(2); $('details-h').focus({ preventScroll: true });
  }
  addEventListener('popstate', () => { if (!done) step((history.state || {}).step === 2 && slot ? 2 : 1); });
  $('change').addEventListener('click', () => { if ((history.state || {}).step === 2) history.back(); else step(1); });
  function pickError(k) { $('pick-err').dataset.i18n = k; $('pick-err').textContent = T(k); $('pick-err').hidden = false; }
  function showAsk() {
    form.hidden = true; $('ask').hidden = false;
    $('ask-wa').href = wa('Assalamu alaikum! I would like to book my free Arabic lesson. My time zone is ' + tz + '. Two times that suit me: ');
  }
  async function load() {
    if (!c.bookingApi) return showAsk();
    try {
      const r = await fetch(c.bookingApi, { signal: AbortSignal.timeout(20000) }), d = await r.json();
      slots = d.slots || [];
    } catch (e) { slots = []; }
    if (!slots.length) return showAsk();
    $('slots-msg').hidden = true; $('other').hidden = false; draw();
  }
  function fail(k) {
    error = k; $('form-err').textContent = T(k); $('form-err').hidden = false;
    if (k === 'bkFail' || k === 'bkAlready') $('ask').hidden = false, $('ask').querySelector('p').hidden = true,
      $('ask-wa').href = wa('Assalamu alaikum! I need help with my free lesson booking. My time zone is ' + tz + '.');
  }
  const valid = {
    name: v => v.trim().length > 1,
    phone: v => /^(\+|00)?[1-9]\d{7,14}$/.test(v.replace(/[\s().-]/g, '')),
    email: v => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(v.trim())
  };
  function check(id) {
    const ok = valid[id]($(id).value);
    $(id).setAttribute('aria-invalid', !ok); $(id + '-err').hidden = ok; return ok;
  }
  Object.keys(valid).forEach(id => $(id).addEventListener('input', () => { if ($(id).getAttribute('aria-invalid') === 'true') check(id); }));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    error = ''; $('form-err').hidden = true; $('ask').hidden = true;
    const bad = Object.keys(valid).filter(id => !check(id));
    $('pick-err').hidden = true;
    if (!slot) { pickError('bkPickErr'); step(1); $('pick-h').scrollIntoView({ block: 'start' }); $('days').querySelector('button').focus({ preventScroll: true }); return; }
    if (bad.length) { $(bad[0]).focus(); return; }
    const v = Object.fromEntries(new FormData(form)), btn = $('submit');
    btn.disabled = true; btn.textContent = T('bkSending');
    let d;
    try {
      // Plain text keeps this a simple request, which Google Apps Script accepts from another site.
      const r = await fetch(c.bookingApi, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: AbortSignal.timeout(45000),
        body: JSON.stringify({ ...v, start: slot, tz, from, lang: document.documentElement.lang }) });
      d = await r.json();
    } catch (x) { d = { error: 'net' }; }
    btn.disabled = false; btn.textContent = T('bkSubmit');
    if (d.ok) return finish(d, v);
    if (d.error === 'taken') { slots = slots.filter(s => s !== slot); slot = ''; if (!slots.length) return showAsk(); draw(); if (phone.matches) { step(1); return pickError('bkTaken'); } }
    fail({ taken: 'bkTaken', already: 'bkAlready', fields: 'bkFieldErr' }[d.error] || 'bkFail');
  });

  function finish(d, v) {
    done = d; step(3); form.hidden = true; $('first-lesson').hidden = true; $('done').hidden = false; draw();
    const en = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(new Date(d.start));
    $('done-wa').href = wa('Assalamu alaikum! I am ' + v.name.trim() + '. I booked my free lesson: ' + en + ' (' + tz + ' time). I want to learn: ' + v.goal + '.');
    $('done-zoom').href = d.zoom;
    const stamp = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
    $('done-cal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Free Arabic lesson - Iqraa Center') +
      '&dates=' + stamp(d.start) + '/' + stamp(Date.parse(d.start) + 1800000) + '&location=' + encodeURIComponent(d.zoom);
    $('done').focus(); $('done').scrollIntoView({ block: 'start' });
  }
  document.addEventListener('iqraa-lang', draw);
  // Counts page opens only (once per tab), no visitor details.
  try {
    if (c.bookingApi && !sessionStorage.getItem('iqraa_counted')) {
      sessionStorage.setItem('iqraa_counted', '1');
      fetch(c.bookingApi + '?ev=view&src=' + encodeURIComponent(from), { mode: 'no-cors', keepalive: true }).catch(() => {});
    }
  } catch (e) {}
  step(1); draw(); load();
})();
