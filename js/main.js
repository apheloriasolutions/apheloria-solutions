/* Apheloria — común a todas las páginas: menú, desplegable y enlaces antiguos. */

// ── Enlaces antiguos: cuando la web era un solo archivo con #inicio…#contacto ──
// index.html#productos/industrial  ->  productos.html#industriales
(function redirigirEnlacesAntiguos() {
  const hash = location.hash.slice(1);
  if (!hash) return;
  const [seccion, filtro] = hash.split('/');
  const paginas = { proyectos: 'proyectos.html', productos: 'productos.html',
                    catalogo: 'catalogo.html', contacto: 'contacto.html' };
  // los apartados de Productos cambiaron de nombre al rehacer la sección
  const apartados = { industrial: 'industriales', interior: 'interiores', exterior: 'exteriores',
                      emergencias: 'emergencia', bombillas: 'bombillas-y-accesorios',
                      decorativas: 'decorativas' };
  if (seccion === 'inicio') {
    history.replaceState(null, '', location.pathname);
    return;
  }
  const destino = paginas[seccion];
  if (destino && !location.pathname.endsWith(destino)) {
    const apartado = seccion === 'productos' ? apartados[filtro] : filtro;
    location.replace(destino + (apartado ? '#' + apartado : ''));
  }
})();

// ── Apartado activo en el menú ──
(function marcarApartado() {
  const actual = document.body.dataset.pagina;
  document.querySelectorAll('nav [data-pagina]').forEach(a =>
    a.classList.toggle('active', a.dataset.pagina === actual));
})();

// ── Menú móvil ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const abierto = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(abierto));
  });
}
function cerrarMenu() {
  if (!navLinks) return;
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  document.querySelectorAll('.nav-item.dropdown-open').forEach(i => i.classList.remove('dropdown-open'));
}
// Al pulsar un enlace del menú, se cierra. Los del desplegable de Productos solo cambian
// el final de la dirección (productos.html#decorativas): la página no se recarga y el
// menú móvil se quedaba abierto hasta pulsar la cruz. Se quita también el foco del
// enlace, porque con él dentro el desplegable sigue a la vista (:focus-within).
if (navLinks) {
  navLinks.addEventListener('click', e => {
    const enlace = e.target.closest('a');
    if (!enlace) return;
    cerrarMenu();
    enlace.blur();
  });
}
// Al volver atrás el navegador puede enseñar la página tal como se dejó, menú abierto
// incluido: se cierra también entonces.
window.addEventListener('pageshow', e => { if (e.persisted) cerrarMenu(); });

// ── Desplegable "Productos": se cierra con un poco de margen para poder
//    cruzar en diagonal hasta él sin que se cierre por el camino ──
document.querySelectorAll('.nav-item').forEach(item => {
  let temporizador = null;
  item.addEventListener('mouseenter', () => {
    clearTimeout(temporizador);
    item.classList.add('dropdown-open');
  });
  item.addEventListener('mouseleave', () => {
    temporizador = setTimeout(() => item.classList.remove('dropdown-open'), 350);
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') cerrarMenu();
});
