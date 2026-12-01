/* Türchen weiterschicken: im geöffneten Türchen ein Knopf „Weiterschicken“.
   Auf dem Handy öffnet er das Teilen-Fenster des Geräts (WhatsApp, Facebook, Instagram, SMS …); sonst gibt es Links für WhatsApp, Facebook, E-Mail und „Link kopieren“.
   Es wird nichts an uns gesendet. Geteilt wird nur der Link zum Kalender und ein kurzer Text. */
(function () {
  var karte = document.getElementById('karte');
  if (!karte) return;
  var SEITE = 'https://www.verlagshausrathmer.com/adventskalender.html';
  var st = document.createElement('style');
  st.textContent = '.teilen{margin:18px 0 6px;text-align:center}.teilen button,.teilen a{font:inherit}' +
    '.teilen .t-haupt{display:inline-block;border:0;border-radius:999px;padding:10px 22px;background:#17402a;color:#f8e7ad;font-size:1.05rem;cursor:pointer}' +
    '.teilen .t-haupt:hover,.teilen .t-haupt:focus-visible{background:#1f5a3a}' +
    '.teilen .t-wege{display:none;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}.teilen.offen .t-wege{display:flex}' +
    '.teilen .t-wege a,.teilen .t-wege button{border:1px solid #7f6119;border-radius:999px;padding:7px 14px;background:transparent;color:#4d3b0c;font-size:.95rem;cursor:pointer;text-decoration:none}' +
    '.teilen .t-hinweis{min-height:1.3em;margin:8px 0 0;font-size:.9rem;color:#4d3b0c}';
  document.head.appendChild(st);

  var box = document.createElement('div'); box.className = 'teilen';
  box.innerHTML = '<button type="button" class="t-haupt">Türchen weiterschicken</button>' +
    '<div class="t-wege">' +
    '<a data-w="wa" target="_blank" rel="noopener">WhatsApp</a>' +
    '<a data-w="fb" target="_blank" rel="noopener">Facebook</a>' +
    '<a data-w="mail">E-Mail</a>' +
    '<button type="button" data-w="bild">Bild speichern</button>' +
    '<button type="button" data-w="kopie">Link kopieren</button></div>' +
    '<p class="t-hinweis" role="status" aria-live="polite"></p>';
  var fertig = document.getElementById('fertig');
  karte.insertBefore(box, fertig);
  var haupt = box.querySelector('.t-haupt'), hinweis = box.querySelector('.t-hinweis');

  function inhalt() {
    var tag = (document.getElementById('k-tag').textContent || '').trim();
    var titel = (document.getElementById('k-titel').textContent || '').trim();
    var kopf = 'Das Türchen vom ' + tag + ' im Adventskalender des Verlagshauses Rathmer' + (titel ? ': „' + titel + '“' : '') + '. Kostenlos und ohne Anmeldung. Mehr vom Verlagshaus Rathmer: verlagshausrathmer.com';
    return { titel: 'Adventskalender – Verlagshaus Rathmer', text: kopf, url: SEITE };
  }
  function wege() {
    var d = inhalt(), voll = d.text + ' ' + d.url;
    box.querySelector('[data-w=wa]').href = 'https://wa.me/?text=' + encodeURIComponent(voll);
    box.querySelector('[data-w=fb]').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(d.url);
    box.querySelector('[data-w=mail]').href = 'mailto:?subject=' + encodeURIComponent(d.titel) + '&body=' + encodeURIComponent(voll);
  }

  // Weihnachtliches Bild zum Türchen (nur im Browser gemalt, nichts wird hochgeladen)
  function umbruch(c, text, maxB) {
    var w = text.split(/\s+/), z = [], a = '';
    w.forEach(function (x) { var t = a ? a + ' ' + x : x; if (c.measureText(t).width > maxB && a) { z.push(a); a = x; } else a = t; });
    if (a) z.push(a); return z;
  }
  function bild(cb) {
    var B = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = B; cv.height = H;
    var c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f2f1f'); g.addColorStop(1, '#1f5a3a');
    c.fillStyle = g; c.fillRect(0, 0, B, H);
    var seed = 7; function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 90; i++) { c.globalAlpha = .15 + r() * .5; c.fillStyle = '#fff'; c.beginPath(); c.arc(r() * B, r() * H, 1.5 + r() * 4, 0, 6.283); c.fill(); }
    c.globalAlpha = 1;
    c.strokeStyle = '#d9b44a'; c.lineWidth = 6; c.strokeRect(40, 40, B - 80, H - 80);
    c.lineWidth = 2; c.strokeRect(58, 58, B - 116, H - 116);
    function stern(x, y, R) { c.fillStyle = '#f8e7ad'; c.beginPath(); for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R * .42 : R; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
    stern(B / 2, 150, 46); stern(B / 2 - 150, 175, 20); stern(B / 2 + 150, 175, 20);
    c.textAlign = 'center'; c.fillStyle = '#f8e7ad';
    c.font = '600 42px Georgia, serif'; c.fillText('ADVENTSKALENDER', B / 2, 275);
    var tag = (document.getElementById('k-tag').textContent || '').trim();
    var titel = (document.getElementById('k-titel').textContent || '').trim();
    var art = (document.getElementById('k-art').textContent || '').trim();
    var zit = karte.querySelector('#k-text blockquote');
    c.fillStyle = '#d9b44a'; c.beginPath(); c.arc(B / 2, 430, 100, 0, 6.283); c.fill();
    c.fillStyle = '#0f2f1f'; c.font = 'bold 74px Georgia, serif';
    var zahl = (tag.match(/\d+/) || [tag])[0]; c.fillText(zahl, B / 2, 458);
    c.fillStyle = '#f8e7ad'; c.font = 'italic 34px Georgia, serif'; c.fillText(art, B / 2, 595);
    c.font = 'bold 66px Georgia, serif';
    var y = 690; umbruch(c, titel, 840).slice(0, 3).forEach(function (l) { c.fillText(l, B / 2, y); y += 78; });
    if (zit) {
      var t = zit.textContent.trim(), fs = t.length > 160 ? 36 : 42;
      c.font = 'italic ' + fs + 'px Georgia, serif'; c.fillStyle = '#fbf4e2'; y += 30;
      umbruch(c, t, 820).slice(0, 7).forEach(function (l) { c.fillText(l, B / 2, y); y += fs * 1.4; });
    }
    c.fillStyle = '#d9b44a'; c.font = '30px Georgia, serif';
    c.fillText('Verlagshaus Rathmer · verlagshausrathmer.com', B / 2, H - 110);
    cv.toBlob(function (b) { cb(b, 'tuerchen-' + zahl + '.png'); }, 'image/png');
  }
  haupt.onclick = function () {
    var d = inhalt();
    if (navigator.share) {
      bild(function (b, name) {
        var f = b && window.File ? new File([b], name, { type: 'image/png' }) : null;
        var mit = f && navigator.canShare && navigator.canShare({ files: [f] }) ? { title: d.titel, text: d.text + ' ' + d.url, files: [f] } : d;
        navigator.share(mit).catch(function () {});   // Abbrechen im Teilen-Fenster ist kein Fehler
      });
      return;
    }
    wege(); box.classList.toggle('offen');
  };
  box.querySelector('[data-w=bild]').onclick = function () {
    bild(function (b, name) {
      if (!b) { hinweis.textContent = 'Das Bild konnte nicht erstellt werden.'; return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove();
      hinweis.textContent = 'Das Bild ist gespeichert. Sie können es jetzt verschicken.';
    });
  };
  box.querySelector('[data-w=kopie]').onclick = function () {
    var d = inhalt(), voll = d.text + ' ' + d.url;
    function ok() { hinweis.textContent = 'Der Link ist kopiert. Sie können ihn jetzt einfügen und verschicken.'; }
    function nein() { hinweis.textContent = 'Kopieren hat nicht geklappt. Der Link lautet: ' + d.url; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(voll).then(ok, nein); else nein();
  };
  // beim Öffnen eines Türchens Zustand zurücksetzen
  new MutationObserver(function () { if (karte.open) { box.classList.remove('offen'); hinweis.textContent = ''; wege(); } }).observe(karte, { attributes: true, attributeFilter: ['open'] });
  wege();
})();
