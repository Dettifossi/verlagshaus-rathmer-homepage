/* Spiel mit Augenzwinkern: zu jedem der 27 Subtypen ein Lied. Antippen spielt es auf der Spieluhr. */
(function () {
  var ziel = document.querySelector('.handy');
  if (!ziel) return;
  // je Enneagrammtyp: Selbsterhaltung, Sozial, Sexuell – [Lied, Titel, Augenzwinkern]
  var T = [
    [['alle-jahre-wieder', 'Alle Jahre wieder', 'Alles hat seine verlässliche Ordnung.'], ['macht-hoch-die-tuer', 'Macht hoch die Tür', 'feierlich, aufrecht, vorbildlich'], ['tochter-zion', 'Tochter Zion, freue dich', 'Eifer mit Pauken und Trompeten']],
    [['ihr-kinderlein', 'Ihr Kinderlein, kommet', 'kindlich und zum Liebhaben'], ['kommet-ihr-hirten', 'Kommet, ihr Hirten', 'lädt alle ein und geht voran'], ['suesser-die-glocken', 'Süßer die Glocken nie klingen', 'Wer kann da widerstehen?']],
    [['morgen-kommt', 'Morgen kommt der Weihnachtsmann', 'Die Bescherung will gut vorbereitet sein.'], ['hoert-der-engel', 'Hark! The Herald Angels Sing', 'der große Auftritt'], ['o-tannenbaum', 'O Tannenbaum', 'schön geschmückt und gern angesehen']],
    [['es-ist-ein-ros', 'Es ist ein Ros entsprungen', 'blüht tapfer mitten im Winter'], ['maria-dornwald', 'Maria durch ein Dornwald ging', 'der Weg durch die Dornen'], ['herbei-o-glaeubigen', 'Adeste Fideles', 'große Leidenschaft, großer Klang']],
    [['still-still-still', 'Still, still, still', 'bitte Ruhe und Rückzug'], ['was-soll-das', 'Was soll das bedeuten', 'erst einmal verstehen'], ['stille-nacht', 'Stille Nacht', 'die vertraute Nähe im Stillen']],
    [['am-weihnachtsbaume', 'Am Weihnachtsbaume die Lichter brennen', 'Wärme und Licht zu Hause'], ['zu-bethlehem', 'Zu Bethlehem geboren', 'Treue, die sich festlegt'], ['joy-to-the-world', 'Joy to the World', 'kraftvoll nach vorn']],
    [['we-wish-you', 'We Wish You a Merry Christmas', 'die fröhliche Runde unter Freunden'], ['engel-auf-den-feldern', 'Engel auf den Feldern singen', 'Freude, die allen dienen will'], ['jingle-bells', 'Jingle Bells', 'Schlittenfahrt und Schwärmerei']],
    [['kling-gloeckchen', 'Kling, Glöckchen', 'Es klopft: Lasst mich rein, sofort!'], ['lasst-uns-froh', 'Lasst uns froh und munter sein', 'die starke Gemeinschaft'], ['ding-dong', 'Ding Dong Merrily on High', 'mit voller Wucht']],
    [['o-du-froehliche', 'O du fröhliche', 'behaglich und rundum zufrieden'], ['schneefloeckchen', 'Schneeflöckchen, Weißröckchen', 'Viele Flocken, und jede macht mit.'], ['leise-rieselt', 'Leise rieselt der Schnee', 'sanft eins werden mit allem']]
  ];
  var VORN = ['Selbsterhaltungs', 'Soziale', 'Sexuelle'];
  var WORT = ['Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'];

  var s = document.createElement('section');
  s.className = 'typen'; s.setAttribute('aria-labelledby', 'typen-titel');
  var h = '<div class="typen-kopf"><div class="typen-stern" aria-hidden="true">✦ ✦ ✦</div><h2 id="typen-titel">Welches Lied passt zu Ihrem Subtyp?</h2>' +
    '<p>27 Weihnachtslieder für 27 Typen. Nicht ganz ernst gemeint, mit einem Augenzwinkern.</p>' +
    '<p class="typen-tipp">Wählen Sie Ihren Enneagrammtyp. Ein Tipp auf das Lied lässt die Spieluhr spielen.</p></div>';
  T.forEach(function (drei, n) {
    h += '<details><summary><span class="typen-zahl">' + (n + 1) + '</span> Typ ' + WORT[n] + '</summary><ul>';
    drei.forEach(function (l, a) {
      h += '<li><button type="button" data-lied="' + l[0] + '"><span class="typen-art">' + (a === 0 ? 'Selbsterhaltungs-' + WORT[n] : VORN[a] + ' ' + WORT[n]) + '</span>' +
        '<span class="typen-lied">♪ ' + l[1] + '</span><span class="typen-witz">' + l[2] + '</span></button></li>';
    });
    h += '</ul></details>';
  });
  h += '<div class="typen-schluss"><div class="typen-stern" aria-hidden="true">✦</div>' +
    '<p>Dies ist eine verspielte Zuordnung. Sie passt nicht hundertprozentig, eher der Tendenz nach.</p>' +
    '<p>Auch als ein bestimmter Typ dürfen Sie ganz andere Lieder lieben. Das liegt an der verborgenen Dynamik der 27 Subtypen: Durch sie können wir auch andere Vorlieben entwickeln. So wirkt das große Ganze.</p>' +
    '<p>Gerade vor Weihnachten erkennen wir oft, dass sich nicht alles in Konzepte fassen lässt. Vieles bleibt ein Geheimnis, so wie Weihnachten.</p></div>';
  s.innerHTML = h;
  s.id = 'lieder-subtypen';
  ziel.parentNode.insertBefore(s, ziel);

  // Wegweiser oben im Kalender: ein Tipp führt hinunter zum Spiel
  var oben = document.querySelector('header .spiel');
  if (oben) {
    var w = document.createElement('a');
    w.className = 'typen-weg'; w.href = '#lieder-subtypen'; w.textContent = '✦ Welches Lied passt zu Ihrem Subtyp? ↓';
    w.onclick = function (e) { e.preventDefault(); s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    oben.parentNode.insertBefore(w, oben.nextSibling);
  }

  s.addEventListener('toggle', function (e) {
    if (e.target.open) [].forEach.call(s.querySelectorAll('details'), function (d) { if (d !== e.target) d.open = false; });
  }, true);
  s.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lied]'), wahl = document.querySelector('.xm-wahl');
    if (!b || !wahl) return;
    wahl.value = b.getAttribute('data-lied'); if (wahl.onchange) wahl.onchange();
    [].forEach.call(s.querySelectorAll('button'), function (x) { x.classList.toggle('spielt', x === b); });
  });
})();
