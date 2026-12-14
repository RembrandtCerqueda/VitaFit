// VitaFuerza - interacciones del sitio
document.documentElement.classList.add('js');

// Menú en celular
var botonMenu = document.querySelector('.menu-boton');
var menu = document.getElementById('menu');
botonMenu.addEventListener('click', function () {
  var abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', abierto);
});

function marcar(botones, activo) {
  botones.forEach(function (b) { b.setAttribute('aria-pressed', b === activo); });
}

// Filtro de jugos
var filtros = document.querySelectorAll('[data-filtro]');
filtros.forEach(function (boton) {
  boton.addEventListener('click', function () {
    var valor = boton.getAttribute('data-filtro');
    marcar(filtros, boton);
    document.querySelectorAll('[data-momento]').forEach(function (t) {
      t.classList.toggle('oculto', valor !== 'todos' && t.getAttribute('data-momento') !== valor);
    });
  });
});

// Selector de recetas
var pestanas = document.querySelectorAll('[data-receta]');
function verReceta(boton) {
  marcar(pestanas, boton);
  document.querySelectorAll('.receta').forEach(function (r) {
    r.classList.toggle('oculto', r.id !== 'receta-' + boton.getAttribute('data-receta'));
  });
}
pestanas.forEach(function (b) { b.addEventListener('click', function () { verReceta(b); }); });
if (pestanas.length) { verReceta(pestanas[0]); }

// Formulario (demostración: no envía datos)
var formulario = document.getElementById('formulario');
if (formulario) {
  var elegido = new URLSearchParams(window.location.search).get('jugo');
  if (elegido) { document.getElementById('jugo').value = elegido; }
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('respuesta').textContent =
      '¡Gracias! Esta es una demostración, el mensaje no se envió.';
    formulario.reset();
  });
}
