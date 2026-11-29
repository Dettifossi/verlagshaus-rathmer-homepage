/* Weihnachtsschmuck für die Startseite: Tannenzweige, Baum, leiser Schnee, kurzer Gruß.
   Gilt nur im Zeitraum VON–BIS und verschwindet danach von selbst. Zum Entfernen: die Script-Zeile in der Seite löschen. */
(function () {
  var VON = new Date(2026, 10, 28), BIS = new Date(2027, 0, 7);   /* bis einschließlich 6. Januar 2027 */
  var jetzt = new Date();
  if (jetzt < VON || jetzt >= BIS) return;
  var en = (document.documentElement.lang || 'de').slice(0, 2) === 'en';
  var T = en ? { h: 'A peaceful Advent season!', p: 'Here you will find gifts for your loved ones and for yourself.', zu: 'Close', aus: 'Turn decoration off', an: 'Turn decoration on', musik: 'Music', stopp: 'Stop', lied: 'Choose a Christmas song' }
             : { h: 'Eine schöne Adventszeit!', p: 'Hier finden Sie Geschenke für Ihre Lieben und für sich selbst.', zu: 'Schließen', aus: 'Schmuck ausschalten', an: 'Schmuck einschalten', musik: 'Musik', stopp: 'Stopp', lied: 'Weihnachtslied wählen' };
  function lies(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function schreib(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    'html.xm body{background-image:radial-gradient(ellipse 70% 420px at 8% 0,rgba(34,96,64,.16),transparent 70%),radial-gradient(ellipse 70% 420px at 92% 0,rgba(160,40,40,.12),transparent 70%)}' +
    '.xm-d{position:fixed;pointer-events:none;z-index:40;display:none}html.xm .xm-d{display:block}' +
    '.xm-zweig{top:70px;width:min(30vw,260px);height:auto;opacity:.92}.xm-zl{left:0}.xm-zr{right:0;transform:scaleX(-1)}' +
    '.xm-baum{left:max(8px,env(safe-area-inset-left,0px));bottom:62px;width:clamp(58px,9vw,128px);height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}' +
    '.xm-schnee{inset:0;width:100vw;height:100vh;z-index:41}' +
    '.xm-licht{animation:xmfunkel 2.6s ease-in-out infinite}.xm-licht:nth-of-type(2n){animation-delay:.9s}.xm-licht:nth-of-type(3n){animation-delay:1.7s}@keyframes xmfunkel{50%{opacity:.35}}' +
    '.xm-knopf{position:fixed;left:max(10px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:42;width:42px;height:42px;border-radius:50%;border:1px solid #c9a227;background:#14301f;color:#fff;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)}' +
    'html:not(.xm) .xm-knopf{background:#f4f2ea;filter:grayscale(1);opacity:.75}' +
    '.xm-gruss{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:9000;width:min(92vw,460px);box-sizing:border-box;padding:26px 24px 22px;border-radius:18px;text-align:center;background:linear-gradient(160deg,#17412c,#0e2519);color:#fbf4e2;border:2px solid #d8b454;box-shadow:0 20px 50px rgba(0,0,0,.45);opacity:0;transition:opacity .6s}' +
    '.xm-gruss.da{opacity:1}.xm-gruss b{display:block;font-size:1.55rem;line-height:1.25;color:#f4d88a;margin:4px 0 8px}.xm-gruss p{margin:0;font-size:1.08rem;line-height:1.45;color:#fbf4e2}' +
    '.xm-gruss button{margin-top:16px;padding:8px 20px;border-radius:999px;border:1px solid #d8b454;background:transparent;color:#fbf4e2;font:inherit;cursor:pointer}' +
    '.xm-musik{position:fixed;left:calc(max(10px,env(safe-area-inset-left,0px)) + 52px);bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:42;height:42px;padding:0 14px;border-radius:999px;border:1px solid #c9a227;background:#14301f;color:#fbf4e2;font:inherit;font-size:.9rem;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)}.xm-musik[hidden]{display:none}.xm-musik[aria-pressed=true]{background:#f4d88a;color:#14301f}' +
    '.xm-wahl{position:fixed;left:calc(max(10px,env(safe-area-inset-left,0px)) + 164px);bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:42;height:42px;width:min(240px,calc(100vw - 184px));padding:0 10px;border-radius:999px;border:1px solid #c9a227;background:#14301f;color:#fbf4e2;font:inherit;font-size:.9rem;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)}.xm-wahl[hidden]{display:none}.xm-musik{min-width:104px}' +
    '.xm-sing{position:fixed;right:max(10px,env(safe-area-inset-right,0px));bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 50px);z-index:43;height:40px;padding:0 16px;border-radius:999px;border:1px solid #c9a227;background:#f4d88a;color:#14301f;font:inherit;font-size:.95rem;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)}.xm-sing[hidden]{display:none}' +
    '.xm-feld{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 98px);z-index:8000;width:min(94vw,520px);height:min(46vh,340px);box-sizing:border-box;overflow-y:auto;padding:14px 18px 60px;text-align:center;border:2px solid #d8b454;border-radius:18px;background:rgba(14,36,25,.97);color:#fbf4e2;box-shadow:0 16px 40px rgba(0,0,0,.45);font-family:"EB Garamond",Georgia,serif}.xm-feld[hidden]{display:none}' +
    '.xm-feld h3{margin:14px 0 6px;font:600 .78rem/1.4 inherit;letter-spacing:.22em;text-transform:uppercase;color:#d8b454}.xm-feld p{margin:0;padding:5px 8px;font-size:1.4rem;line-height:1.35;border-radius:10px;opacity:.75;transition:background .3s,color .3s,opacity .3s}.xm-feld p.vorbei{opacity:.4}.xm-feld p.jetzt{opacity:1;background:#f4d88a;color:#14301f;font-weight:600}' +
    '.xm-feld-zu{position:sticky;top:0;float:right;margin:-6px -8px 0 0;width:36px;height:36px;border-radius:50%;border:1px solid #d8b454;background:#14301f;color:#fbf4e2;font-size:1.4rem;line-height:1;cursor:pointer}' +
    '.xm-wahl{-webkit-appearance:none;-moz-appearance:none;appearance:none;border:2px solid #e6c566;padding:0 34px 0 14px;font-size:1rem;text-overflow:ellipsis;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'18\' height=\'18\' viewBox=\'0 0 18 18\'%3E%3Cpath d=\'M9 1l2 5 5 .4-4 3.4 1.3 5.2L9 12.2 4.700 15l1.300-5.2-4-3.4 5-.4z\' fill=\'%23f4d88a\'/%3E%3C/svg%3E") no-repeat right 11px center,linear-gradient(160deg,#a8303a,#5c1016);animation:xmglanz 3.2s ease-in-out infinite}' +
    '.xm-wahl option{background:#5c1016;color:#fff6dc}@keyframes xmglanz{0%,100%{box-shadow:0 4px 12px rgba(0,0,0,.3),0 0 0 0 rgba(244,216,138,0)}50%{box-shadow:0 4px 12px rgba(0,0,0,.3),0 0 14px 3px rgba(244,216,138,.55)}}' +
    '@media (prefers-reduced-motion:reduce){.xm-wahl{animation:none}}' +
    '@media (max-width:700px){.xm-zweig{width:38vw;opacity:.88;top:66px}.xm-baum{bottom:60px;width:54px;opacity:.95}}' +
    '@media (prefers-reduced-motion:reduce){.xm-schnee{display:none!important}.xm-licht{animation:none}.xm-gruss{transition:none}}' +
    '@media print{.xm-d,.xm-knopf,.xm-musik,.xm-wahl,.xm-sing,.xm-feld,.xm-gruss{display:none!important}}';
  document.head.appendChild(css);

  function kugel(x, y, f) { return '<path d="M' + x + ' ' + (y - 14) + 'v7" stroke="#c9a227" stroke-width="1.5"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="' + f + '"/><circle cx="' + (x - 2.5) + '" cy="' + (y - 2.5) + '" r="2.2" fill="#fff" opacity=".6"/>'; }
  /* Tannenzweig aus vielen Nadeln entlang zweier Äste */
  function ast(x1, y1, qx, qy, x2, y2) {
    var s = '<path d="M' + x1 + ' ' + y1 + 'Q' + qx + ' ' + qy + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="#5a3c22" stroke-width="3"/>';
    for (var i = 0; i <= 34; i++) {
      var t = i / 34, x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * qx + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * qy + t * t * y2;
      var l = 20 * (1 - t * .55), farbe = i % 2 ? '#1f5c3a' : '#2e7a4c';
      s += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (l * .45).toFixed(1) + ' ' + l.toFixed(1) + 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + l.toFixed(1) + ' ' + (-l * .2).toFixed(1) + '" stroke="' + farbe + '" stroke-width="2.6" stroke-linecap="round"/>';
    }
    return s;
  }
  var zweig = '<svg viewBox="0 0 240 160" aria-hidden="true">' + ast(-6, 6, 90, 8, 205, 52) + ast(-6, 20, 40, 66, 108, 112) + kugel(78, 62, '#b3262a') + kugel(138, 66, '#d4a62a') + kugel(66, 112, '#b3262a') + '</svg>';
  var lichter = [[50, 52], [38, 76], [66, 80], [29, 102], [52, 106], [74, 100], [44, 128], [68, 126]].map(function (p, i) { return '<circle class="xm-licht" cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="' + ['#ffd86b', '#ff6b5e', '#fff3c4'][i % 3] + '"/>'; }).join('');
  var baum = '<svg viewBox="0 0 100 160" aria-hidden="true"><rect x="43" y="136" width="14" height="18" rx="2" fill="#6b4423"/><path d="M50 24L76 66H62L84 102H68L94 138H6L32 102H16L38 66H24Z" fill="#1f5c3a" stroke="#2e7a4c" stroke-width="2" stroke-linejoin="round"/>' + lichter + '<path d="M50 4l4.700 11 12 1-9 8 3 12-10.700-6.500L39.300 36l3-12-9-8 12-1z" fill="#f2c94c" stroke="#c9a227"/></svg>';

  function teil(klasse, html) { var d = document.createElement('div'); d.className = 'xm-d ' + klasse; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html; var s = d.firstChild; if (s) { s.style.width = '100%'; s.style.height = 'auto'; s.style.display = 'block'; } document.body.appendChild(d); return d; }

  /* SPIELUHR: gemeinfreie Weihnachtslieder, eigene Spieluhr-Aufnahmen. Lädt und spielt nur auf Knopfdruck. */
  function spieluhr() {
    var LIEDER = [['stille-nacht', 'Stille Nacht', 'Silent Night'],
      ['o-du-froehliche', 'O du fröhliche', 'O du fröhliche (German carol)'],
      ['alle-jahre-wieder', 'Alle Jahre wieder', 'Alle Jahre wieder (German carol)'],
      ['leise-rieselt', 'Leise rieselt der Schnee', 'Softly Falls the Snow'],
      ['o-tannenbaum', 'O Tannenbaum', 'O Christmas Tree'],
      ['es-ist-ein-ros', 'Es ist ein Ros entsprungen', 'Lo, How a Rose E\'er Blooming'],
      ['ihr-kinderlein', 'Ihr Kinderlein, kommet', 'Ihr Kinderlein, kommet (German carol)'],
      ['kling-gloeckchen', 'Kling, Glöckchen', 'Kling, Glöckchen (German carol)'],
      ['suesser-die-glocken', 'Süßer die Glocken nie klingen', 'Süßer die Glocken nie klingen (German carol)'],
      ['am-weihnachtsbaume', 'Am Weihnachtsbaume die Lichter brennen', 'Am Weihnachtsbaume die Lichter brennen (German carol)'],
      ['schneefloeckchen', 'Schneeflöckchen, Weißröckchen', 'Schneeflöckchen, Weißröckchen (German carol)'],
      ['lasst-uns-froh', 'Lasst uns froh und munter sein', 'Lasst uns froh und munter sein (German carol)'],
      ['morgen-kommt', 'Morgen kommt der Weihnachtsmann', 'Twinkle melody'],
      ['macht-hoch-die-tuer', 'Macht hoch die Tür', 'Macht hoch die Tür (German carol)'],
      ['zu-bethlehem', 'Zu Bethlehem geboren', 'Zu Bethlehem geboren (German carol)'],
      ['was-soll-das', 'Was soll das bedeuten', 'Was soll das bedeuten (German carol)'],
      ['jingle-bells', 'Jingle Bells', 'Jingle Bells'],
      ['we-wish-you', 'We Wish You a Merry Christmas', 'We Wish You a Merry Christmas'],
      ['joy-to-the-world', 'Joy to the World', 'Joy to the World'],
      ['herbei-o-glaeubigen', 'Adeste Fideles (Herbei, o ihr Gläubigen)', 'O Come, All Ye Faithful'],
      ['tochter-zion', 'Tochter Zion, freue dich', 'Tochter Zion (German carol)'],
      ['kommet-ihr-hirten', 'Kommet, ihr Hirten', 'Come, All Ye Shepherds'],
      ['still-still-still', 'Still, still, still', 'Still, Still, Still'],
      ['engel-auf-den-feldern', 'Engel auf den Feldern singen', 'Angels We Have Heard on High'],
      ['hoert-der-engel', 'Hark! The Herald Angels Sing', 'Hark! The Herald Angels Sing'],
      ['maria-dornwald', 'Maria durch ein Dornwald ging', 'Maria Walks Amid the Thorn'],
      ['ding-dong', 'Ding Dong Merrily on High', 'Ding Dong Merrily on High']];
    var ZEICHEN = { 'stille-nacht': '🌙', 'o-du-froehliche': '✨', 'alle-jahre-wieder': '🎅', 'leise-rieselt': '❄️', 'o-tannenbaum': '🎄', 'es-ist-ein-ros': '🌹', 'ihr-kinderlein': '🐑', 'kling-gloeckchen': '🛎️',
      'suesser-die-glocken': '🔔', 'am-weihnachtsbaume': '🕯️', 'schneefloeckchen': '⛄', 'lasst-uns-froh': '🍪', 'morgen-kommt': '🎁', 'macht-hoch-die-tuer': '👑', 'zu-bethlehem': '🌟', 'was-soll-das': '⭐',
      'jingle-bells': '🛷', 'we-wish-you': '🧦', 'joy-to-the-world': '👼',
      'herbei-o-glaeubigen': '🙏', 'tochter-zion': '🎺', 'kommet-ihr-hirten': '🐏', 'still-still-still': '🌌', 'engel-auf-den-feldern': '🎶', 'hoert-der-engel': '🕊️', 'maria-dornwald': '🌿', 'ding-dong': '🎊' };
    var ton = document.createElement('audio'); ton.preload = 'none'; ton.loop = true; ton.setAttribute('data-xm', '1');
    var wahl = document.createElement('select'); wahl.className = 'xm-wahl';
    var gruppe = document.createElement('optgroup'); gruppe.label = en ? '27 carols for 27 types: pick yours' : '27 Lieder für 27 Typen: Suchen Sie sich Ihres aus'; wahl.appendChild(gruppe);
    LIEDER.forEach(function (l) { var o = document.createElement('option'); o.value = l[0]; o.textContent = (ZEICHEN[l[0]] || '✨') + '  ' + (en ? l[2] : l[1]); gruppe.appendChild(o); });
    var geladen = '';
    return {
      wahl: wahl, ton: ton,
      an: function () { if (geladen !== wahl.value) { geladen = wahl.value; ton.src = 'weihnachtsmusik/' + geladen + '.m4a?v=4'; } var p = ton.play(); if (p && p.catch) p.catch(function () {}); },
      aus: function () { ton.pause(); },
      laeuft: function () { return !ton.paused; }
    };
  }

  function start() {
    teil('xm-zweig xm-zl', zweig); teil('xm-zweig xm-zr', zweig); teil('xm-baum', baum);
    var c = document.createElement('canvas'); c.className = 'xm-d xm-schnee'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var x = c.getContext('2d'), W = 0, H = 0, flocken = [], laeuft = 0, ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function masse() { W = c.width = innerWidth; H = c.height = innerHeight; var n = Math.min(70, Math.round(W / 18)); flocken = []; for (var i = 0; i < n; i++) flocken.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, v: .25 + Math.random() * .65, p: Math.random() * 6.3 }); }
    function bild() {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < flocken.length; i++) { var f = flocken[i]; f.y += f.v; f.p += .012; f.x += Math.sin(f.p) * .3; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.2832); x.fillStyle = 'rgba(255,255,255,.88)'; x.shadowColor = 'rgba(70,100,140,.65)'; x.shadowBlur = 3; x.fill(); }
      laeuft = requestAnimationFrame(bild);
    }
    function schnee(an) { if (laeuft) { cancelAnimationFrame(laeuft); laeuft = 0; } if (an && !ruhig) { masse(); bild(); } }
    addEventListener('resize', function () { if (laeuft) masse(); });

    var k = document.createElement('button'); k.type = 'button'; k.className = 'xm-knopf'; k.textContent = '🎄'; document.body.appendChild(k);
    var uhrwerk = spieluhr(), mk = document.createElement('button'); mk.type = 'button'; mk.className = 'xm-musik';
    var wahl = uhrwerk.wahl; wahl.setAttribute('aria-label', T.lied);
    function musikText() { var l = uhrwerk.laeuft(); mk.textContent = l ? '⏹ ' + T.stopp : '🎵 ' + T.musik; mk.setAttribute('aria-pressed', String(l)); }
    function los() { [].forEach.call(document.querySelectorAll('audio'), function (x) { x.pause(); }); uhrwerk.an(); }
    document.body.appendChild(mk); document.body.appendChild(wahl); musikText();
    mk.onclick = function () { if (uhrwerk.laeuft()) uhrwerk.aus(); else los(); };
    wahl.onchange = function () { los(); feldNeu(); };

    /* MITSINGEN: Textfeld zum Aufklappen, die laufende Zeile leuchtet */
    var texte = null, sk = document.createElement('button'), feld = document.createElement('div'), offen = false, zeilen = [], aktiv = -1, takt = 0;
    sk.type = 'button'; sk.className = 'xm-sing'; sk.hidden = true; sk.textContent = '🎤 ' + (en ? 'Sing along' : 'Mitsingen'); sk.setAttribute('aria-expanded', 'false');
    feld.className = 'xm-feld'; feld.hidden = true; feld.setAttribute('role', 'region'); feld.setAttribute('aria-label', en ? 'Lyrics' : 'Liedtext');
    document.body.appendChild(sk); document.body.appendChild(feld);
    function knopfZeigen() { sk.hidden = !texte || !document.documentElement.classList.contains('xm'); if (sk.hidden) zu(); }
    function zu() { offen = false; feld.hidden = true; sk.setAttribute('aria-expanded', 'false'); clearInterval(takt); }
    function mitlauf() {
      if (!zeilen.length) return;
      var t = uhrwerk.ton.currentTime, neu = -1;
      for (var i = 0; i < zeilen.length; i++) if (t >= zeilen[i][0] - .12) neu = i;
      if (neu === aktiv) return;
      aktiv = neu;
      var p = feld.querySelectorAll('p');
      for (var j = 0; j < p.length; j++) p[j].className = j === neu ? 'jetzt' : (j < neu ? 'vorbei' : '');
      var ziel = neu < 0 ? p[0] : p[neu];
      if (ziel) feld.scrollTo({ top: ziel.offsetTop - feld.clientHeight / 2 + ziel.offsetHeight / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    function feldNeu() {
      knopfZeigen(); if (!offen) return;
      zeilen = texte[wahl.value] || []; aktiv = -2; feld.textContent = '';
      var x = document.createElement('button'); x.type = 'button'; x.className = 'xm-feld-zu'; x.textContent = '×'; x.setAttribute('aria-label', en ? 'Close lyrics' : 'Liedtext schließen'); x.onclick = zu; feld.appendChild(x);
      var runde = 0;
      if (!zeilen.length) { var n = document.createElement('p'); n.className = 'xm-ohne'; n.textContent = en ? 'The lyrics for this song will follow soon.' : 'Der Text zu diesem Lied folgt bald.'; feld.appendChild(n); aktiv = -1; return; }
      zeilen.forEach(function (z) {
        if (z[2] !== runde) { runde = z[2]; var h = document.createElement('h3'); h.textContent = (en ? 'Verse ' : 'Strophe ') + runde; feld.appendChild(h); }
        var p = document.createElement('p'); p.textContent = z[1]; feld.appendChild(p);
      });
      mitlauf();
    }
    sk.onclick = function () {
      if (offen) { zu(); return; }
      offen = true; feld.hidden = false; sk.setAttribute('aria-expanded', 'true'); feldNeu();
      clearInterval(takt); takt = setInterval(mitlauf, 150);
      if (!uhrwerk.laeuft()) { uhrwerk.ton.currentTime = 0; los(); }
    };
    fetch('weihnachtsmusik/mitsingen.json?v=1').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { texte = j; knopfZeigen(); }).catch(function () {});
    uhrwerk.ton.addEventListener('play', musikText); uhrwerk.ton.addEventListener('pause', musikText);
    // startet ein anderes Tonstück auf der Seite, schweigt die Spieluhr
    document.addEventListener('play', function (e) { if (e.target !== uhrwerk.ton) uhrwerk.aus(); }, true);
    addEventListener('pagehide', function () { uhrwerk.aus(); });
    function setze(an) { mk.hidden = !an; wahl.hidden = !an; if (!an) { uhrwerk.aus(); sk.hidden = true; zu(); } document.documentElement.classList.toggle('xm', an); k.setAttribute('aria-pressed', String(an)); k.setAttribute('aria-label', an ? T.aus : T.an); k.title = an ? T.aus : T.an; schnee(an); if (an) knopfZeigen(); }
    var an = lies('vr-weihnacht') !== 'aus';
    setze(an);
    k.onclick = function () { an = !an; schreib('vr-weihnacht', an ? 'an' : 'aus'); setze(an); };

    /* Gruß: einmal am Tag, etwa 5 Sekunden */
    var heute = jetzt.toISOString().slice(0, 10);
    if (an && lies('vr-weihnachtsgruss') !== heute) {
      schreib('vr-weihnachtsgruss', heute);
      var g = document.createElement('div'); g.className = 'xm-gruss'; g.setAttribute('role', 'status');
      g.innerHTML = '<span aria-hidden="true" style="font-size:2rem">🎄</span><b></b><p></p><button type="button"></button>';
      g.querySelector('b').textContent = T.h; g.querySelector('p').textContent = T.p; g.querySelector('button').textContent = T.zu;
      document.body.appendChild(g);
      var weg = function () { g.classList.remove('da'); setTimeout(function () { g.remove(); }, 650); };
      setTimeout(function () { g.classList.add('da'); }, 600);
      var uhr = setTimeout(weg, 6200);
      g.querySelector('button').onclick = function () { clearTimeout(uhr); weg(); };
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
