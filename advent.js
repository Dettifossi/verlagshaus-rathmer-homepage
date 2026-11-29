(function () {
  var tage = window.ADVENT || {}, SPEICHER = 'vr-advent-2026';
  var jetzt = new Date(), heute = 0;
  if (jetzt >= new Date(2026, 11, 1)) heute = jetzt < new Date(2027, 0, 7) ? (jetzt < new Date(2026, 11, 25) ? jetzt.getDate() : 24) : 24;
  // Probeansicht nur auf dem eigenen Rechner: ?tag=7
  var probe = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]tag=(\d+)/.exec(location.search);
  if (probe) heute = Math.min(24, +probe[1]);
  var offen = [];
  try { offen = JSON.parse(localStorage.getItem(SPEICHER)) || []; } catch (e) {}
  var REIHE = [11, 4, 19, 7, 15, 2, 22, 9, 1, 17, 13, 6, 3, 20, 10, 23, 18, 5, 14, 8, 21, 12, 16, 24];
  var liste = document.getElementById('tueren'), karte = document.getElementById('karte'), zuletzt = null;
  var status = document.getElementById('status');
  status.textContent = heute === 0 ? 'Das erste Türchen öffnet sich am 1. Dezember.' : 'Heute ist Türchen ' + heute + ' an der Reihe.';
  function el(id) { return document.getElementById(id); }
  REIHE.forEach(function (n) {
    var li = document.createElement('li'), b = document.createElement('button');
    var da = n <= heute && !!tage[n];
    li.className = 'farbe' + (n % 4) + (n === 24 ? ' gross' : '');
    b.type = 'button';
    b.className = 'tuer' + (da ? ' bereit' : ' zu-noch') + (n === heute && da ? ' heute' : '') + (da && offen.indexOf(n) > -1 ? ' auf' : '');
    b.innerHTML = '<span class="innen" aria-hidden="true">' + (n === 24 ? '★' : '✦') + '</span><span class="blatt"><span class="zahl">' + n + '</span><span class="griff" aria-hidden="true"></span></span>';
    b.setAttribute('aria-label', 'Türchen ' + n + (da ? ' öffnen' : ', noch verschlossen'));
    b.onclick = function () {
      if (!da) {
        b.classList.remove('wackel'); void b.offsetWidth; b.classList.add('wackel');
        status.textContent = n > heute ? 'Türchen ' + n + ' öffnet sich am ' + n + '. Dezember.' : 'Türchen ' + n + ' wird gerade noch gefüllt.';
        return;
      }
      b.classList.add('auf'); zuletzt = b;
      if (offen.indexOf(n) < 0) { offen.push(n); try { localStorage.setItem(SPEICHER, JSON.stringify(offen)); } catch (e) {} }
      var t = tage[n];
      el('k-tag').textContent = n + '. Dezember'; el('k-art').textContent = t.art; el('k-titel').textContent = t.titel; el('k-text').innerHTML = t.html;
      setTimeout(function () { karte.showModal(); karte.scrollTop = 0; }, 650);
    };
    li.appendChild(b); liste.appendChild(li);
  });
  function schliessen() { karte.close(); if (zuletzt) zuletzt.focus(); }
  el('zu').onclick = schliessen; el('fertig').onclick = schliessen;
  karte.addEventListener('click', function (e) { if (e.target === karte) schliessen(); });

  // funkelnde Sterne am Himmel
  var c = el('sterne'), x = c.getContext('2d'), s = [];
  function mass() { c.width = innerWidth; c.height = innerHeight; s = []; for (var i = 0; i < Math.min(140, innerWidth / 8); i++) s.push([Math.random() * c.width, Math.random() * c.height, Math.random() * 1.4 + .3, Math.random() * 6.3]); }
  function male(t) { x.clearRect(0, 0, c.width, c.height); s.forEach(function (p) { x.globalAlpha = .25 + .55 * Math.abs(Math.sin(t / 1400 + p[3])); x.fillStyle = '#f8e7ad'; x.beginPath(); x.arc(p[0], p[1], p[2], 0, 6.3); x.fill(); }); }
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  mass(); addEventListener('resize', function () { mass(); if (ruhig) male(0); });
  if (ruhig) male(0); else (function lauf(t) { male(t || 0); requestAnimationFrame(lauf); })();

  /* NEUE FASSUNG: Die Seite vergleicht sich mit dem Stand auf dem Server und lädt sich neu, wenn sich etwas geändert hat.
     Während Musik läuft oder ein Türchen offen ist, wartet sie. */
  var stand = null, geaendert = false, zuletztGeprueft = 0;
  function holen() { return fetch(location.pathname + '?stand=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).catch(function () { return null; }); }
  function stoert() { return !!document.querySelector('dialog[open]') || !!document.querySelector('.xm-musik[aria-pressed="true"]'); }
  function pruefen() {
    if (document.visibilityState !== 'visible') return;
    if (geaendert) { if (!stoert()) location.reload(); return; }
    if (Date.now() - zuletztGeprueft < 60000) return;
    zuletztGeprueft = Date.now();
    holen().then(function (t) {
      // nur vollständige Kalenderseiten vergleichen, die Statistik-Zeile des Servers zählt nicht mit
      if (!t || t.indexOf('id="tueren"') < 0) return;
      t = t.replace(/<script[^>]*cloudflareinsights[^>]*><\/script>/g, '');
      if (stand === null) { stand = t; return; }
      if (t !== stand) { geaendert = true; if (!stoert()) location.reload(); }
    });
  }
  pruefen();
  document.addEventListener('visibilitychange', pruefen);
  addEventListener('pageshow', pruefen);
  setInterval(pruefen, 5 * 60 * 1000);
})();
