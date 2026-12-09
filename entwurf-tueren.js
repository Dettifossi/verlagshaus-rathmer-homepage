/* Entwurf „Drei Türen“: Bücherregale aus buecher-daten.js und sanftes Einblenden.
   Ändert nichts an der bestehenden Seite. */
(function () {
  'use strict';

  // Jedes Buch genau einer Tür und einem Regal zugeordnet (Prüfung: tools in Bericht).
  var REGALE = {
    // Tür 1: Sich selbst verstehen
    'enneagramm-einstieg': ['der-code-deiner-persoenlichkeit', 'the-code-of-your-personality', 'wer-du-wirklich-bist-band-1', 'wer-du-wirklich-bist-band-2', 'wer-du-wirklich-bist-band-3', 'rathmer-s-enneagramm-typentest', 'motivationaler-enneagramm-typentest', 'motivational-enneagram-type-test-english', 'die-praxis-der-typbestimmung-taschenbuch', 'die-praxis-der-typbestimmung-gebundene-ausgabe', 'rathmer-s-grosses-enneagramm-lexikon-von-a-z-hardcover', 'rathmer-s-grosses-enneagramm-lexikon-von-a-z-taschenbuch'],
    'enneagramm-vertiefung': ['hinter-der-leidenschaft', 'die-verborgene-dynamik-der-27-subtypen', 'the-hidden-dynamics-of-the-27-subtypes', 'die-27-persoenlichkeiten-des-enneagramms', 'wenn-die-stille-brennt', 'chrono-ennea-typ-ernaehrung-im-rhythmus-der-organe', 'enneagramm-zoo', 'archetypen-der-tiere-im-enneagramm'],
    'portraets': ['@einzelstudien', 'gesichter-des-inneren-feuers-das-neue-enneagramm-buch', 'die-27-gesichter-der-seele-ein-psychologischer-subtypenroman', 'bundle-gesichter'],
    'entwicklung': ['meta-intelligenz', 'fuehrung-mit-fundament', 'die-sprache-unserer-beziehungen', 'die-sprache-unserer-sexualitaet', 'heilung-als-erinnerung', 'leidenschaft-und-heilung', 'du-bist-nicht-dein-zweifel', 'nichts-und-alles', 'der-raum-hinter-allem', 'sei-still-und-wisse-ich-bin-gott', '7-wege-zu-dir-selbst-lebenskunst-fuer-den-alltag'],
    'kalender': ['der-weltweit-erste-enneagramm-wandkalender-xxl-a3', 'der-weltweit-erste-enneagramm-wandkalender', 'der-weltweit-erste-enneagramm-tischkalender', 'der-weltweit-erste-enneagramm-kuechenkalender', 'the-eternal-enneagramm-wall-calendar', 'typ-1-die-ewige-suche-nach-vollkommenheit', 'typ-2-die-ewige-suche-nach-liebe', 'typ-3-die-ewige-suche-nach-erfolg', 'typ-4-die-ewige-suche-nach-individualitaet', 'typ-5-die-ewige-suche-nach-wissen', 'typ-6-die-ewige-suche-nach-sicherheit', 'typ-7-die-ewige-suche-nach-lebensfreude', 'typ-8-die-ewige-suche-nach-macht', 'typ-9-die-ewige-suche-nach-harmonie', 'der-ewige-kalender-der-selbsterkenntnis', 'der-ewige-kalender-der-naturwunder', 'der-ewige-kalender-der-liebe'],
    // Tür 2: Für Therapeuten und Homöopathen
    'repertorien': ['rathmer-s-repertorium-gebundene-ausgabe', 'rathmer-s-repertorium-ebook-version', 'rathmer-s-repertorium-opus-radar-zusatzmodul', 'repertorium-der-hervorstechenden-gemuetsrubriken-gebundene-a', 'repertorium-der-hervorstechenden-gemuetsrubriken-ebook', 'homoeopathische-arzneimittellehre-der-single-rubriken-aus-de', 'das-grosse-eh-repertorium-gebunden', 'das-grosse-eh-repertorium-ebook', 'enneagramm-homoeopathie-repertorium-ebook-version'],
    'lehrbuecher': ['enneagramm-homoeopathie-band-1', 'enneagramm-homoeopathie-band-2', 'enneagramm-homoeopathie-ebook-version', 'lehrbuch-der-enneagramm-homoeopathie-band-1-taschenbuch', 'lehrbuch-der-enneagramm-homoeopathie-band-2-taschenbuch', 'lehrbuch-der-enneagramm-homoeopathie-band-3-taschenbuch', 'lehrbuch-der-enneagramm-homoeopathie-band-1-ebook', 'lehrbuch-der-enneagramm-homoeopathie-band-2-ebook', 'lehrbuch-der-enneagramm-homoeopathie-band-3-ebook', 'die-dynamik-der-9-enneagramm-heilmittel-gebundene-ausgabe', 'die-dynamik-der-9-enneagramm-heilmittel-ebook', 'der-kern-der-heilmittel-the-core-of-the-remedies-gebunden', 'der-kern-der-heilmittel-the-core-of-the-remedies-ebook', 'die-enneagramm-homoeopathie-unterrichtsmaterial', 'die-enneagrammatische-homoeopathie-ebook', 'das-unterrichtsskript-zur-sehgal-ausbildung-ebook', 'fallanalyse-in-der-homoeopathie-nach-sehgal', 'gesetzeskunde-fuer-heilpraktiker'],
    'naturheilkunde': ['enneagramm-bachblueten-therapie', 'enneagramm-biochemie', 'die-enneagramm-aromatherapie'],
    // Tür 3: Hören und Erleben
    'hoeren': ['in-der-tiefe-der-zeit', 'das-seminar-wenn-masken-fallen', 'meta-intelligenz-das-hoerbuch']
  };

  // In selbst geschriebenen Texten wird kein Personenname aus Buchtiteln hervorgehoben.
  var TITEL = {
    'das-unterrichtsskript-zur-sehgal-ausbildung-ebook': 'Das Unterrichtsskript zur Ausbildung – eBook',
    'fallanalyse-in-der-homoeopathie-nach-sehgal': 'Fallanalyse in der Homöopathie'
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function regal(ul) {
    var liste = REGALE[ul.getAttribute('data-regal')] || [];
    var daten = window.BUECHER_DATEN || (typeof BUECHER_DATEN !== 'undefined' ? BUECHER_DATEN : {});
    liste.forEach(function (slug) {
      var li = el('li');
      if (slug === '@einzelstudien') {
        li.className = 'sammel';
        var a0 = el('a'); a0.href = 'einzelstudien.html';
        var c0 = el('div', 'cover'); var b = el('b', '', '27');
        c0.appendChild(b); c0.appendChild(document.createTextNode('Literarische Porträts der Subtypen'));
        a0.appendChild(c0); a0.appendChild(el('span', 't', 'Einzeln, je ein Subtyp'));
        a0.appendChild(el('div', 'p', 'Je 14,95 €'));
        li.appendChild(a0); ul.appendChild(li); return;
      }
      var d = daten[slug];
      if (!d) { console.warn('Buch fehlt in buecher-daten.js:', slug); return; }
      var a = el('a'); a.href = 'buch/' + slug + '.html';
      var c = el('div', 'cover');
      var img = el('img');
      img.src = d.cover; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      if (d.coverFallback) img.onerror = function () { this.onerror = null; this.src = d.coverFallback; };
      c.appendChild(img); a.appendChild(c);
      a.appendChild(el('span', 't', TITEL[slug] || d.title));
      if (d.price) a.appendChild(el('div', 'p', d.price));
      li.appendChild(a); ul.appendChild(li);
    });
  }

  function start() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-regal]'), regal);

    var teile = document.querySelectorAll('.zeigen');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(teile, function (t) { t.classList.add('da'); });
      return;
    }
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(teile, function (t) { io.observe(t); });
  }

  window.EW_REGALE = REGALE;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
