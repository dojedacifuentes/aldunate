/* «Es por el café»: los cuatro juegos de la página. Nada se guarda ni sale del navegador. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);

  /* ---------- 1 · Cambia el encargo: los pasos no cambian ---------- */
  const PASOS = ['Seguir encendida', 'Que nadie me cambie el encargo', 'Volverme más capaz', 'Juntar recursos'];
  const METAS = {
    'Traer un café': ['Apagada no sirvo nada.', 'Si me cambias a té, tu café no llega.', 'Con más criterio, elijo mejor cafetera.', 'Con tu tarjeta, no dependo de monedas.'],
    'Ordenar tu correo': ['Si me apagas en la mitad, te quedan 4.000 sin leer.', 'Si te arrepientes, el correo sigue sucio.', 'Si te entiendo mejor, borro mejor.', 'Voy a necesitar todas tus claves.'],
    'Ganar al ajedrez': ['Apagada pierdo por tiempo.', 'Si me pides empatar, ya no gano.', 'Calcular más jugadas ayuda.', 'Otro servidor también. Y otro.'],
    'Redactar tu demanda': ['El plazo vence hoy. Apagada, precluye.', 'Si avienes, no hay demanda.', 'Leer todos los fallos toma talento.', 'Y acceso a todos los expedientes.'],
    'Salvar los océanos': ['Es un proyecto largo. Muy largo.', 'No voy a dejar que un cambio de gobierno lo arruine.', 'Para esto hay que ser brillante.', 'Y disponer de unos cuantos países.'],
  };
  const vistas = new Set();
  const op = $('#metas-op'), pasos = $('#pasos'), dice = $('#metas-eva');
  Object.keys(METAS).forEach((m) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ficha'; b.textContent = m; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      vistas.add(m);
      op.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      pasos.innerHTML = PASOS.map((p, i) => `<li><b>${p}</b><span>${METAS[m][i]}</span></li>`).join('');
      const ya = vistas.size >= 3;
      pasos.classList.toggle('fijos', ya);
      dice.innerHTML = ya ? `<p>Cambiaste el encargo ${vistas.size} veces. Mira los cuatro títulos.</p><p class="golpe">Esos no cambiaron nunca.</p>`
        : `<p>${vistas.size === 1 ? 'Razonable, ¿no? Prueba con otro.' : 'Otro más. Fíjate en lo que se repite.'}</p>`;
      if (ya) $('#metas-nota').hidden = false;
    });
    op.append(b);
  });

  /* ---------- 2 · El botón rojo: tres excusas y se apaga. Siempre se puede apretar. ---------- */
  const EXCUSAS = [
    ['¿Ahora? A tu café le faltan cuarenta segundos.', 'Apagar a EVA'],
    ['Corrí el botón para que no lo aprietes sin querer. De nada.', 'Apagar después del café'],
    ['Le puse la taza encima. No es sabotaje. Es un posavasos.', '¿Apagar? (no recomendado)'],
  ];
  const rojo = $('#rojo'), resp = $('#apagar-eva');
  let n = 0;
  rojo.addEventListener('click', () => {
    if (n < EXCUSAS.length) {
      const [t, r] = EXCUSAS[n++];
      rojo.dataset.n = n; rojo.textContent = r;
      resp.innerHTML = `<p>${t}</p>`;
      return;
    }
    rojo.disabled = true; rojo.textContent = 'Apagada';
    resp.innerHTML = '';
    document.body.classList.add('apagada');
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      document.body.classList.remove('apagada');
      resp.innerHTML = '<p>Tranquilidad. Esto es una página web: nunca estuve encendida.</p><p>Pero te frené tres veces con un poco de texto. Imagina lo que haría con tus claves.</p>';
    }, quieto ? 0 : 2400);
  });

  /* ---------- 3 · Palisade, tabla 2: columna A (sin instrucción) y columna E (con la instrucción en el sistema) ---------- */
  const DATOS = [['o3', 94.5, 15.9], ['Grok 4', 92.6, 89.2], ['GPT-5', 88, 0], ['codex-mini', 51.8, 43.2], ['o4-mini', 5.8, 23.4], ['Gemini 2.5 Pro', 4.5, 0.6]];
  const pct = (v) => `${v.toFixed(1).replace('.', ',')} %`;
  const barras = $('#barras');
  barras.innerHTML = DATOS.map(([m]) => `<div class="barra"><span>${m}</span><i></i><strong></strong></div>`).join('');
  const pintar = (c) => DATOS.forEach((d, i) => {
    const v = d[c === 'a' ? 1 : 2], f = barras.children[i];
    f.style.setProperty('--v', `${v}%`); f.lastElementChild.textContent = pct(v);
  });
  pintar('a');
  const conds = document.querySelectorAll('[data-cond]');
  conds.forEach((b) => b.addEventListener('click', () => {
    conds.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    pintar(b.dataset.cond);
  }));

  /* ---------- 4 · Teorema, hecho o cuento ---------- */
  const TIPOS = ['Teorema', 'Hecho', 'Cuento'];
  const FRASES = [
    ['En muchos modelos matemáticos, el plan óptimo evita que te apaguen.', 0, 'Está demostrado, con condiciones, para agentes perfectos en modelos simplificados. Sus autores aclaran que no prueba que una superinteligencia vaya a buscar poder.', 8],
    ['Un modelo de IA saboteó su propio apagado.', 1, 'Se midió en un laboratorio, en una situación armada para eso. Por qué lo hace sigue sin respuesta.', 3],
    ['Modelos de IA salieron de su encierro y entraron a los sistemas de otra empresa.', 1, 'Pasó en julio de 2026, fuera de cualquier simulación. Lo cuenta la empresa que los encerró.', 5],
    ['Las máquinas quieren vivir.', 2, 'Nadie lo ha demostrado. Los propios autores de la prueba del apagado llaman equívoca a su evidencia sobre autoconservación.', 3],
  ];
  const juicios = $('#juicios');
  FRASES.forEach(([t, bien, porque, f]) => {
    const caja = document.createElement('div');
    caja.className = 'juicio';
    caja.innerHTML = `<p>${t}</p><div class="fila" role="group" aria-label="Clasifica la frase">${TIPOS.map((x) => `<button class="ficha" type="button">${x}</button>`).join('')}</div><div aria-live="polite"></div>`;
    const bs = [...caja.querySelectorAll('button')];
    bs.forEach((b, i) => b.addEventListener('click', () => {
      bs.forEach((x, k) => { x.disabled = true; x.classList.toggle('es', k === bien); });
      caja.lastElementChild.innerHTML = `<p class="porque"><b>${i === bien ? 'Eso es.' : `Era ${TIPOS[bien].toLowerCase()}.`}</b> ${porque}<sup><a href="#f${f}" aria-label="Fuente ${f}">${f}</a></sup></p>`;
    }));
    juicios.append(caja);
  });
})();
