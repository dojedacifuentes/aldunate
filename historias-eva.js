/* Historias de EVA: páginas propias para leer y jugar (historias/<nombre>/), una tarjeta por historia en Videocápsulas.
   Para sumar otra: su carpeta en historias/ y una línea aquí. La tarjeta sólo baja su portada; lo demás se carga al abrirla. */
const HISTORIAS = [
  { url: 'historias/es-por-el-cafe/index.html', t: 'Es por el café', min: 5,
    img: 'historias/es-por-el-cafe/img/retrato', anchos: [480, 960],
    alt: 'EVA de frente, con una sonrisa leve, en un laboratorio de luces azules y violetas.' },
];
function franjaHistorias() {
  return `
  <section class="reels" aria-labelledby="historias-t">
    <div class="reels-cab"><h2 id="historias-t">Historias de EVA</h2><p>Para leer y jugar, a tu ritmo.</p></div>
    <div class="reels-fila">${HISTORIAS.map((h, k) => `
      <a class="reel" href="${h.url}" style="text-decoration:none">
        <img src="${h.img}-${h.anchos[0]}.webp" srcset="${h.anchos.map((w) => `${h.img}-${w}.webp ${w}w`).join(', ')}" sizes="(max-width: 860px) 46vw, 220px" width="480" height="600" alt="${h.alt}" loading="lazy" decoding="async">
        <span class="reel-pie"><span class="reel-eti mono">HISTORIA ${k + 1} · ${h.min} MIN</span><b>${h.t}</b></span>
      </a>`).join('')}
    </div>
  </section>`;
}
