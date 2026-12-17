/* Menús desplegables del header (Servicios, Turismo Nacional, Rutas): hover/teclado en escritorio, tap en móvil.
   Los triggers con data-toggle-only no navegan: en escritorio el clic deja el menú abierto. */
(function () {
  var dds = document.querySelectorAll('.nav-dropdown');
  if (!dds.length) return;
  var touchMode = window.matchMedia('(max-width: 760px), (hover: none)');
  dds.forEach(function (dd) {
    var trigger = dd.querySelector('.nav-dropdown-trigger');
    function setOpen(open) {
      dd.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    trigger.addEventListener('click', function (e) {
      var toggleOnly = trigger.hasAttribute('data-toggle-only');
      if (!touchMode.matches && !toggleOnly) return; // escritorio: el clic va al destino del trigger
      e.preventDefault();
      if (!touchMode.matches) { // escritorio: el clic solo asegura que el menú quede visible
        dd.classList.remove('is-dismissed');
        trigger.setAttribute('aria-expanded', 'true');
        return;
      }
      setOpen(!dd.classList.contains('is-open'));
    });
    dd.addEventListener('mouseenter', function () { if (!touchMode.matches && !dd.classList.contains('is-dismissed')) trigger.setAttribute('aria-expanded', 'true'); });
    dd.addEventListener('mouseleave', function () { dd.classList.remove('is-dismissed'); if (!touchMode.matches) trigger.setAttribute('aria-expanded', 'false'); });
    dd.addEventListener('focusin', function () { if (!touchMode.matches && !dd.classList.contains('is-dismissed')) trigger.setAttribute('aria-expanded', 'true'); });
    dd.addEventListener('focusout', function (e) {
      if (dd.contains(e.relatedTarget)) return;
      if (!dd.matches(':hover')) dd.classList.remove('is-dismissed');
      if (!touchMode.matches) trigger.setAttribute('aria-expanded', 'false');
    });
    dd.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      setOpen(false);
      dd.classList.add('is-dismissed');
      trigger.focus();
    });
    dd.querySelectorAll('.nav-submenu a').forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
        dd.classList.add('is-dismissed');
        if (!touchMode.matches) a.blur();
      });
    });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) setOpen(false); });
  });
})();
