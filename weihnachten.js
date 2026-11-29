/* Weihnachtsschmuck für die Startseite: Tannenzweige, Baum, leiser Schnee, kurzer Gruß.
   Gilt nur im Zeitraum VON–BIS und verschwindet danach von selbst. Zum Entfernen: die Script-Zeile in der Seite löschen. */
(function () {
  var VON = new Date(2026, 10, 28), BIS = new Date(2027, 0, 7);   /* bis einschließlich 6. Januar 2027 */
  var jetzt = new Date();
  if (jetzt < VON || jetzt >= BIS) return;
  var en = (document.documentElement.lang || 'de').slice(0, 2) === 'en';
  var T = en ? { h: 'A peaceful Advent season!', p: 'Here you will find gifts for your loved ones and for yourself.', zu: 'Close', aus: 'Turn decoration off', an: 'Turn decoration on', musik: 'Christmas music', stopp: 'Stop music' }
             : { h: 'Eine schöne Adventszeit!', p: 'Hier finden Sie Geschenke für Ihre Lieben und für sich selbst.', zu: 'Schließen', aus: 'Schmuck ausschalten', an: 'Schmuck einschalten', musik: 'Weihnachtsmusik', stopp: 'Musik stoppen' };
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
    '@media (max-width:700px){.xm-zweig{width:38vw;opacity:.88;top:66px}.xm-baum{bottom:60px;width:54px;opacity:.95}}' +
    '@media (prefers-reduced-motion:reduce){.xm-schnee{display:none!important}.xm-licht{animation:none}.xm-gruss{transition:none}}' +
    '@media print{.xm-d,.xm-knopf,.xm-musik,.xm-gruss{display:none!important}}';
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

  /* SPIELUHR: „Stille Nacht“ (Franz X. Gruber, 1818), im Browser erzeugt, keine Aufnahme. Startet nur auf Knopfdruck. */
  function spieluhr() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    var NOTEN = [[0,60,9],[0,79,30],[1,64,9],[1.5,81,30],[2,67,9],[2,79,30],[3,60,9],[3,76,30],[4,64,9],[5,67,9],[6,60,9],[6,79,30],[7,64,9],[7.5,81,30],[8,67,9],[8,79,30],[9,60,9],[9,76,30],[10,64,9],[11,67,9],[12,67,9],[12,86,30],[13,71,9],[14,74,9],[14,86,30],[15,67,9],[15,83,30],[16,71,9],[17,74,9],[18,60,9],[18,84,30],[19,64,9],[20,67,9],[20,84,30],[21,60,9],[21,79,30],[22,64,9],[23,67,9],[24,65,9],[24,81,30],[25,69,9],[26,72,9],[26,81,30],[27,65,9],[27,84,30],[28,69,9],[28.5,83,30],[29,72,9],[29,81,30],[30,60,9],[30,79,30],[31,64,9],[31.5,81,30],[32,67,9],[32,79,30],[33,60,9],[33,76,30],[34,64,9],[35,67,9],[36,65,9],[36,81,30],[37,69,9],[38,72,9],[38,81,30],[39,65,9],[39,84,30],[40,69,9],[40.5,83,30],[41,72,9],[41,81,30],[42,60,9],[42,79,30],[43,64,9],[43.5,81,30],[44,67,9],[44,79,30],[45,60,9],[45,76,30],[46,64,9],[47,67,9],[48,67,9],[48,86,30],[49,71,9],[50,74,9],[50,86,30],[51,67,9],[51,89,30],[52,71,9],[52.5,86,30],[53,74,9],[53,83,30],[54,60,9],[54,84,30],[55,64,9],[56,67,9],[57,60,9],[57,88,30],[58,64,9],[59,67,9],[60,60,9],[60,84,30],[61,64,9],[61,79,30],[62,67,9],[62,76,30],[63,67,9],[63,79,30],[64,71,9],[64.5,77,30],[65,74,9],[65,74,30],[66,60,9],[66,72,30],[67,64,9],[68,67,9],[69,60,9],[70,64,9],[71,67,9]], SCHLAG = .56, LAENGE = 72, ctx = null, aus = null, uhr = 0, laeuft = false;
    function ton(zeit, midi, laut) {
      var f = 440 * Math.pow(2, (midi - 69) / 12);
      [[1, 1, 1.8], [3, .22, .5], [5.4, .07, .22]].forEach(function (p) {
        if (f * p[0] > 12000) return;
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * p[0];
        g.gain.setValueAtTime(0.0001, zeit); g.gain.linearRampToValueAtTime(laut * p[1] * .55, zeit + .004); g.gain.exponentialRampToValueAtTime(0.0001, zeit + p[2]);
        o.connect(g); g.connect(aus); o.start(zeit); o.stop(zeit + p[2] + .05);
      });
    }
    function runde() { if (!laeuft) return; var a = ctx.currentTime + .15; NOTEN.forEach(function (n) { ton(a + n[0] * SCHLAG, n[1], n[2] / 100); }); uhr = setTimeout(runde, (LAENGE * SCHLAG + 4) * 1000); }
    return {
      an: function () {
        ctx = new AC(); aus = ctx.createGain(); aus.gain.value = .8;
        var d = ctx.createDelay(); d.delayTime.value = .23; var r = ctx.createGain(); r.gain.value = .22;
        aus.connect(ctx.destination); aus.connect(d); d.connect(r); r.connect(d); r.connect(ctx.destination);
        laeuft = true; if (ctx.resume) ctx.resume(); runde();
      },
      aus: function () { laeuft = false; clearTimeout(uhr); if (ctx) { ctx.close(); ctx = null; } },
      laeuft: function () { return laeuft; }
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
    function musikText() { var l = uhrwerk && uhrwerk.laeuft(); mk.textContent = l ? '⏹ ' + T.stopp : '🎵 ' + T.musik; mk.setAttribute('aria-pressed', String(!!l)); }
    if (uhrwerk) { document.body.appendChild(mk); musikText();
      mk.onclick = function () { if (uhrwerk.laeuft()) uhrwerk.aus(); else { [].forEach.call(document.querySelectorAll('audio'), function (a) { a.pause(); }); uhrwerk.an(); } musikText(); };
      addEventListener('pagehide', function () { uhrwerk.aus(); musikText(); });
    }
    function setze(an) { mk.hidden = !an; if (!an && uhrwerk && uhrwerk.laeuft()) { uhrwerk.aus(); musikText(); } document.documentElement.classList.toggle('xm', an); k.setAttribute('aria-pressed', String(an)); k.setAttribute('aria-label', an ? T.aus : T.an); k.title = an ? T.aus : T.an; schnee(an); }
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
