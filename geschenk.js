/* Beim ersten Besuch liegt der Adventskalender als Geschenk bereit, das man auspackt. */
(function () {
  var KEY = 'vr-advent-ausgepackt';
  var probe = /[?&]geschenk=1/.test(location.search);
  var vonGeschenkseite = /\/geschenk\//.test(document.referrer);
  var schon = false; try { schon = !!localStorage.getItem(KEY) || !!localStorage.getItem('vr-advent-2026'); } catch (e) {}
  function merken() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
  if (vonGeschenkseite && !probe) { merken(); return; }
  if (schon && !probe) return;
  if (!window.HTMLDialogElement) return;

  var d = document.createElement('dialog');
  d.className = 'paket-fenster'; d.setAttribute('aria-labelledby', 'paket-titel');
  d.innerHTML = '<div class="paket-innen"><p class="paket-dach">Verlagshaus Rathmer</p><h2 id="paket-titel">Ein kleines Geschenk für Sie</h2>' +
    '<button type="button" class="paket" aria-label="Geschenk auspacken">' +
    '<svg viewBox="0 0 220 220" aria-hidden="true"><circle class="schein" cx="110" cy="116" r="96"/>' +
    '<g class="kasten"><rect x="42" y="102" width="136" height="98" rx="8" fill="#9c2b2b"/><rect x="42" y="102" width="136" height="16" fill="#000" opacity=".18"/><rect x="97" y="102" width="26" height="98" fill="#e6c566"/></g>' +
    '<g class="deckel"><rect x="32" y="76" width="156" height="32" rx="7" fill="#b73636"/><rect x="97" y="76" width="26" height="32" fill="#f4d88a"/>' +
    '<path d="M110 76 C80 30 40 46 62 66 C74 78 96 77 110 76 Z M110 76 C140 30 180 46 158 66 C146 78 124 77 110 76 Z" fill="#f4d88a" stroke="#c9962f" stroke-width="3"/><circle cx="110" cy="74" r="11" fill="#e6c566"/></g></svg></button>' +
    '<p class="paket-text">Tippen Sie auf das Päckchen, um es auszupacken.</p></div>';
  document.body.appendChild(d);
  var knopf = d.querySelector('.paket'), offen = false;
  function weg() { merken(); d.close(); d.remove(); }
  knopf.onclick = function () {
    if (offen) return; offen = true;
    d.classList.add('auf');
    d.querySelector('.paket-text').textContent = 'Ihr Adventskalender. Eine schöne Adventszeit!';
    setTimeout(weg, matchMedia('(prefers-reduced-motion: reduce)').matches ? 900 : 2300);
  };
  d.addEventListener('cancel', merken);
  d.tabIndex = -1; d.showModal(); d.focus();
})();
