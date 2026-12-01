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
  haupt.onclick = function () {
    var d = inhalt();
    if (navigator.share) {
      navigator.share(d).catch(function () {});   // Abbrechen im Teilen-Fenster ist kein Fehler
      return;
    }
    wege(); box.classList.toggle('offen');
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
