/* HISTORIAS DE EVA · lo común: poner las imágenes y la barra de avance.
   Cada historia declara window.HISTORIA = { nube, sitio, imagenes } antes de este archivo (ver es-por-el-cafe/imagenes.js).
   Una escena es <figure class="cuadro" data-img="clave">. Si la clave tiene archivos, se pone la imagen, que el
   navegador baja sólo al acercarse; si no, queda un marcador con lo que va a mostrar. */
(() => {
  'use strict';
  const { nube = '', sitio = '', imagenes = {} } = window.HISTORIA || {};
  document.querySelectorAll('.cuadro[data-img]').forEach((f) => {
    const im = imagenes[f.dataset.img];
    if (!im) return;
    const img = document.createElement('img');
    if (!im.anchos) {
      f.classList.add('falta');
      img.src = '/curso-1/comun/img/simbolo.svg'; img.alt = '';
      const b = document.createElement('b'), s = document.createElement('span');
      b.textContent = 'Imagen por generar'; s.textContent = im.alt;
      f.append(img, b, s);
      return;
    }
    // La carpeta: la de la nube, o la del sitio mientras la imagen no se haya subido.
    const dir = im.nube ? nube : sitio;
    const url = (w) => `${dir}${im.archivo}-${w}.webp`;
    img.loading = 'lazy'; img.decoding = 'async'; img.width = 800; img.height = 1000; img.alt = im.alt;
    img.sizes = '(max-width: 860px) min(100vw - 40px, 520px), 440px';
    img.srcset = im.anchos.map((w) => `${url(w)} ${w}w`).join(', ');
    img.src = url(im.anchos[0]);
    f.append(img);
  });

  const barra = document.querySelector('.avance');
  let pedido = false;
  const medir = () => {
    pedido = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
  };
  if (barra) {
    addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(medir); } }, { passive: true });
    medir();
  }
})();
