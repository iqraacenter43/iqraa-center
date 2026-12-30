/* Payment page: package, country, then the ways to pay that fit. Account numbers are never kept here. */
(function () {
  const c = window.IQRAA_CONFIG || {}, on = c.payMethods || {}, all = q => [...document.querySelectorAll(q)];
  const NAME = { instapay: 'InstaPay', vodafone: 'Vodafone Cash', paypal: 'PayPal', bank: 'bank transfer' };
  const asked = new URLSearchParams(location.search).get('pack');
  let pack = all('[data-pack]').find(b => b.dataset.pack === asked) || document.querySelector('[data-pack="private-8"]');
  let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
  let place = zone === 'Africa/Cairo' ? 'egypt' : 'world';
  function draw() {
    all('[data-pack]').forEach(b => b.setAttribute('aria-pressed', b === pack));
    all('[data-place]').forEach(b => b.setAttribute('aria-pressed', b.dataset.place === place));
    const [kind, n] = pack.dataset.pack.split('-'), price = pack.dataset.price;
    all('[data-method]').forEach(a => {
      const id = a.dataset.method;
      a.hidden = on[id] === false || !a.dataset.places.split(' ').includes(place);
      a.href = id === 'paypal' && c.paypalMeUser
        ? 'https://www.paypal.com/paypalme/' + encodeURIComponent(c.paypalMeUser) + '/' + price + 'USD'
        : c.whatsapp + '?text=' + encodeURIComponent('Hello Iqraa Center, I want to pay for ' + n + ' ' + kind + (n === '1' ? ' lesson' : ' lessons') + ' ($' + price + ') by ' + NAME[id] + (place === 'egypt' ? '. I am in Egypt.' : '. My country: '));
    });
    document.getElementById('egp-note').hidden = place !== 'egypt';
    document.getElementById('alt-note').hidden = place === 'egypt';
  }
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-pack]'), w = e.target.closest('[data-place]');
    if (p) pack = p; if (w) place = w.dataset.place;
    if (p || w) draw();
  });
  draw();
})();
