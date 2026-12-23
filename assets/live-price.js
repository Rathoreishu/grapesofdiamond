/* Live prices on Grapes of Diamond pages: same formula and gold-rate source as the homepage, shared 24h cache. */
(function () {
  var PCT = { '9K': .375, '14K': .585, '18K': .75 }, ADJ = 0.06, GST = 0.03, MK = 1500;
  var I = {oval:{w:{'9K':2.8,'14K':3,'18K':3.2},ct:3,d:23400},ruby:{w:{'9K':7,'14K':7.2,'18K':7.3},ct:4.8,d:23400},tennis:{w:{'9K':22,'14K':23,'18K':24},ct:3.5,d:23400},round:{w:{'9K':5,'14K':6,'18K':7},ct:8,d:23400},collar:{w:{'9K':35,'14K':38,'18K':40},ct:3.5,d:23500},emerald:{w:{'9K':5,'14K':6,'18K':7},ct:3.5,d:23500},bracelet:{w:{'9K':38,'14K':40,'18K':42},ct:3,d:23400},knot:{w:{'9K':6,'14K':7,'18K':8},ct:2,d:23400},pear:{w:{'9K':5,'14K':6,'18K':7},ct:6.6,d:23400},cuban:{w:{'9K':24,'14K':26,'18K':28},ct:3.5,d:23500},stack:{w:{'9K':4,'14K':5,'18K':6},ct:4,d:23500},star:{w:{'9K':6.5,'14K':7,'18K':7.5},ct:3,d:23500},slice:{w:{'9K':4,'14K':4.5,'18K':5},ct:2,d:23500}};
  function inr(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }
  function paint(r24) {
    document.querySelectorAll('[data-k][data-kt]').forEach(function (el) {
      var it = I[el.dataset.k], kt = el.dataset.kt; if (!it || !it.w[kt]) return;
      var v = it.w[kt] * (r24 * PCT[kt] + MK) + it.ct * it.d;
      el.textContent = inr(Math.round(v * (1 + GST) / 100) * 100);
    });
  }
  var c = null; try { c = JSON.parse(localStorage.getItem('god-rate') || 'null'); } catch (e) {}
  if (c && c.r > 1000 && Date.now() - c.t < 864e5) { paint(c.r); return; }
  var ctl = window.AbortController ? new AbortController() : null; if (ctl) setTimeout(function () { ctl.abort(); }, 6000);
  fetch('https://xaus.com/api/v1/spot?currency=INR&unit=gram', ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); }).then(function (j) {
    var s = +(j.xau && j.xau.price); if (!(s > 1000)) return; var r24 = s * (1 + ADJ);
    try { localStorage.setItem('god-rate', JSON.stringify({ r: r24, t: Date.now() })); } catch (e) {}
    paint(r24);
  }).catch(function () {});
})();
