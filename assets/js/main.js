// Lightbox de la galería. Sin JS, cada foto abre el JPG directamente.
(function () {
  var visor = document.querySelector('.visor');
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('[data-galeria] a'));
  if (!visor || !visor.showModal || !enlaces.length) return;

  var img = visor.querySelector('img');
  var pie = visor.querySelector('figcaption');
  var actual = 0;

  function mostrar(i) {
    actual = (i + enlaces.length) % enlaces.length;
    var miniatura = enlaces[actual].querySelector('img');
    // Foto completa (640 px), no la miniatura
    img.src = enlaces[actual].getAttribute('href').replace(/\.jpg$/, '.webp');
    img.alt = miniatura.alt;
    img.width = miniatura.getAttribute('width');
    img.height = miniatura.getAttribute('height');
    pie.textContent = enlaces[actual].parentNode.querySelector('figcaption').textContent;
  }

  enlaces.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      mostrar(i);
      visor.showModal();
    });
  });

  visor.querySelector('[data-ant]').addEventListener('click', function () { mostrar(actual - 1); });
  visor.querySelector('[data-sig]').addEventListener('click', function () { mostrar(actual + 1); });
  visor.querySelector('[data-cerrar]').addEventListener('click', function () { visor.close(); });
  // Clic en el fondo oscuro cierra
  visor.addEventListener('click', function (e) { if (e.target === visor) visor.close(); });
  visor.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
  // Al cerrar, el foco vuelve a la foto que se abrió
  visor.addEventListener('close', function () { enlaces[actual].focus(); });
})();
