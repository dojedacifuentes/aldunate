/* =====================================================================
   CURSO AUTOINSTRUIBLE · lo que el motor de láminas (motor.js) no trae
   El motor nació para una clase con relator. Aquí la persona estudia sola, así que este archivo agrega:

   1. Preguntas que se responden con un clic:  <article class="card auto" data-auto> con sus .opcion
      (la correcta lleva data-correcta) y una .respuesta que aparece al elegir.
   2. Series de un caso a la vez (práctica y autoevaluación):  <div class="serie" data-serie="practica|evaluacion">
      con los casos en un <script type="application/json"> adentro. Formato de cada caso:
        { "texto": "…", "opciones": ["…", "…"], "correcta": 1, "porque": "…" }
   3. Piezas para explorar: la apuesta inicial que se comprueba al final (data-apuesta / data-apuestas-resumen),
      la definición que se lee tocando cada parte (data-explora) y el simulador de dos máquinas (data-maquinas).
   4. El avance: qué lámina se alcanzó, la práctica y la autoevaluación quedan en este navegador
      (localStorage «curso1:<módulo>») y se copian al avance del panel de Aldunate («panel:avance»), que vive
      en el mismo sitio. Cuatro pasos por módulo, como en el panel:
        1 llegar a la mitad · 2 llegar a la práctica · 3 terminar la práctica · 4 aprobar la autoevaluación.
   Sin cuentas ni servidor: nada sale del navegador.
   ===================================================================== */
(function () {
  'use strict';

  const nodoConfig = document.getElementById('config-clase');
  let CONFIG = {};
  try { CONFIG = JSON.parse(nodoConfig.textContent); } catch (e) { /* sin configuración: valores por omisión */ }
  const CURSO = Number.isInteger(CONFIG.curso) ? CONFIG.curso : 0;      // posición del curso en el panel (0 = curso 1)
  const MODULO = Number.isInteger(CONFIG.modulo) ? CONFIG.modulo : 0;   // posición del módulo (0 = módulo 1)
  const UMBRAL = CONFIG.umbral || 4;
  const CLAVE = `curso1:m${MODULO + 1}`;

  const slides = Array.from(document.querySelectorAll('.escenario > .slide'));
  const flujo = window.matchMedia('(max-width: 760px) and (orientation: portrait)');
  const indiceDe = (sel) => slides.findIndex((s) => s.matches(sel));
  const HITO_MITAD = Math.max(0, indiceDe('[data-hito="mitad"]'));
  const HITO_PRACTICA = Math.max(0, indiceDe('[data-hito="practica"]'));

  /* ---------- Lo que se guarda ---------- */
  let estado = { max: 0, ultima: 0, practica: null, evaluacion: null, apuestas: {}, partes: [] };
  try { Object.assign(estado, JSON.parse(localStorage.getItem(CLAVE)) || {}); } catch (e) { /* modo privado */ }
  const pasos = () => [
    estado.max >= HITO_MITAD,
    estado.max >= HITO_PRACTICA,
    !!(estado.practica && estado.practica.fin),
    !!(estado.evaluacion && estado.evaluacion.aprobada),
  ];
  const hechos = () => pasos().filter(Boolean).length;
  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
      let avance = {};
      try { avance = JSON.parse(localStorage.getItem('panel:avance')) || {}; } catch (e) { avance = {}; }
      const fila = Array.isArray(avance[CURSO]) ? avance[CURSO] : [0, 0, 0, 0];
      fila[MODULO] = hechos();
      avance[CURSO] = fila;
      localStorage.setItem('panel:avance', JSON.stringify(avance));
    } catch (e) { /* modo privado: el módulo funciona igual, sin recordar */ }
    pintarAvance();
  }

  /* ---------- Avance a la vista (lámina de cierre) ---------- */
  const TEXTO_AVANCE = [
    'Todavía no empiezas: avanza por las láminas.',
    'Vas en 1 de 4 pasos: sigue hasta la práctica.',
    'Vas en 2 de 4 pasos: te falta la práctica y la autoevaluación.',
    'Vas en 3 de 4 pasos: te falta terminar la práctica o aprobar la autoevaluación.',
    'Módulo completo: 4 de 4 pasos. Quedó marcado en tu panel.',
  ];
  function pintarAvance() {
    const n = hechos();
    document.querySelectorAll('[data-avance]').forEach((caja) => {
      caja.querySelectorAll('.avance-pasos i').forEach((p, k) => p.classList.toggle('hecho', pasos()[k]));
      const t = caja.querySelector('[data-avance-texto]');
      if (t) t.textContent = TEXTO_AVANCE[n];
    });
  }

  /* ---------- Qué lámina se alcanzó ---------- */
  function vista(n) {
    if (n < 0) return;
    let cambio = false;
    if (n > estado.max) { estado.max = n; cambio = true; }
    if (n !== estado.ultima) { estado.ultima = n; cambio = true; }
    if (cambio) guardar();
  }
  // Computador: el motor marca la lámina en pantalla con «activa».
  const observador = new MutationObserver(() => {
    if (flujo.matches) return;
    vista(slides.findIndex((s) => s.classList.contains('activa')));
  });
  slides.forEach((s) => observador.observe(s, { attributes: true, attributeFilter: ['class'] }));
  // Teléfono: las láminas van una bajo la otra; cuenta la que ocupa la pantalla.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entradas) => {
      if (!flujo.matches) return;
      entradas.forEach((e) => { if (e.isIntersecting) vista(slides.indexOf(e.target)); });
    }, { threshold: 0.35 });
    slides.forEach((s) => io.observe(s));
  }

  /* ---------- Continuar donde quedó ---------- */
  const continuar = document.querySelector('[data-continuar]');
  if (continuar && estado.ultima > 0 && estado.ultima < slides.length - 1) {
    const destino = estado.ultima;
    continuar.hidden = false;
    const rotulo = continuar.querySelector('[data-continuar-texto]');
    if (rotulo) rotulo.textContent = `Continuar en la lámina ${destino + 1}`;
    continuar.addEventListener('click', () => {
      if (flujo.matches) slides[destino].scrollIntoView({ behavior: 'smooth' });
      else location.hash = `#${destino + 1}`;
    });
  }
  document.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => {
    const n = indiceDe(b.dataset.ir);
    if (n < 0) return;
    if (flujo.matches) slides[n].scrollIntoView({ behavior: 'smooth' });
    else location.hash = `#${n + 1}`;
  }));

  /* ---------- 1 · Preguntas de un clic ---------- */
  const LETRAS = ['A', 'B', 'C', 'D'];
  function resolver(tarjeta, elegida) {
    if (tarjeta.classList.contains('revelada')) return;
    const bien = elegida.hasAttribute('data-correcta');
    tarjeta.classList.add('revelada', bien ? 'acerto' : 'erro');
    tarjeta.querySelectorAll('.opcion').forEach((o) => { o.disabled = true; o.classList.toggle('elegida', o === elegida); });
    if (!bien) elegida.classList.add('fallo');
    const r = tarjeta.querySelector('.respuesta');
    if (r) {
      const chip = r.querySelector('.veredicto-chip');
      if (chip) {
        const sufijo = chip.dataset.es ? ` · ${chip.dataset.es}` : '';
        chip.textContent = (bien ? 'Correcto' : 'No era esa') + sufijo;
        chip.className = `veredicto-chip ${bien ? 'chip-bien' : 'chip-mal'}`;
      }
      r.hidden = false;
    }
  }
  // Antes que el motor: él usa .opcion para marcar el voto del grupo, que aquí no existe.
  document.addEventListener('click', (e) => {
    const op = e.target.closest('[data-auto] .opcion');
    if (!op) return;
    e.stopPropagation();
    resolver(op.closest('[data-auto]'), op);
  }, true);
  document.querySelectorAll('[data-auto] .respuesta').forEach((r) => { r.hidden = true; });

  /* ---------- 2 · Series ---------- */
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icono = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

  document.querySelectorAll('.serie[data-serie]').forEach((caja) => {
    const tipo = caja.dataset.serie;                       // «practica» o «evaluacion»
    const nodo = caja.querySelector('script[type="application/json"]');
    let casos = [];
    try { casos = JSON.parse(nodo.textContent); } catch (e) { console.error(`La serie «${tipo}» no trae casos válidos.`, e); return; }
    const esEval = tipo === 'evaluacion';
    const nombre = esEval ? 'Pregunta' : 'Programa';
    let resp = [];                                         // lo elegido en este intento
    let k = 0;

    const previo = estado[tipo];
    if (previo && Array.isArray(previo.resp) && previo.resp.length === casos.length && previo.fin) { resp = previo.resp.slice(); k = casos.length; }

    const aciertos = () => resp.filter((r, i) => r === casos[i].correcta).length;

    function puntos() {
      return `<div class="serie-puntos" aria-hidden="true">${casos.map((c, i) => {
        const cl = i < resp.length ? (resp[i] === c.correcta ? 'bien' : 'mal') : (i === k ? 'ahora' : '');
        return `<i class="${cl}"></i>`;
      }).join('')}</div>`;
    }

    function pintarCaso() {
      const c = casos[k];
      const hecho = k < resp.length;
      const dos = c.opciones.length === 2;
      caja.innerHTML = `
        <div class="serie-cab"><p class="serie-n">${nombre} ${k + 1} de ${casos.length}</p>${puntos()}</div>
        <p class="serie-q${c.texto.length > 150 ? ' larga' : ''}" id="${tipo}-q">${esc(c.texto)}</p>
        <div class="opciones${dos ? ' dos' : ''}${hecho ? ' revelada' : ''}" role="group" aria-labelledby="${tipo}-q">
          ${c.opciones.map((o, i) => `<button type="button" class="opcion${hecho && resp[k] === i ? ' elegida' : ''}${hecho && resp[k] === i && i !== c.correcta ? ' fallo' : ''}" data-i="${i}"${i === c.correcta && hecho ? ' data-correcta' : ''}${hecho ? ' disabled' : ''}>
            ${dos ? '' : `<span class="op-l">${LETRAS[i]}</span>`}<span class="op-t">${esc(o)}</span></button>`).join('')}
        </div>
        <div class="serie-pie">
          <div class="respuesta" aria-live="polite"${hecho ? '' : ' hidden'}>${hecho ? veredicto(c, resp[k]) : ''}</div>
          <button type="button" class="btn" data-sigue${hecho ? '' : ' hidden'}>${k + 1 < casos.length ? 'Siguiente' : 'Ver el resultado'}${icono('arrow-right')}</button>
        </div>`;
    }

    function veredicto(c, i) {
      const bien = i === c.correcta;
      return `<p class="veredicto-chip ${bien ? 'chip-bien' : 'chip-mal'}">${bien ? 'Correcto' : `No: era «${esc(c.opciones[c.correcta].length > 34 ? LETRAS[c.correcta] : c.opciones[c.correcta])}»`}</p><p class="explica">${esc(c.porque)}</p>`;
    }

    function pintarFin() {
      const n = aciertos();
      const aprobada = n >= UMBRAL;
      const texto = esEval
        ? (aprobada
          ? `Con ${UMBRAL} o más el módulo queda completo. No lleva nota: es para que sepas cuánto te quedó.`
          : `Necesitas ${UMBRAL} de ${casos.length} para dar el módulo por completo. Vuelve a las láminas que te hicieron dudar e inténtalo de nuevo: no hay límite de intentos.`)
        : '¿En cuál dudaste? Esa duda es la misma que tendría un tribunal. Lo que decide cada caso es una sola pregunta: ¿infiere de datos, o aplica reglas que escribió una persona?';
      caja.innerHTML = `
        <div class="serie-cab"><p class="serie-n">${esEval ? 'Tu resultado' : 'Práctica terminada'}</p>${puntos()}</div>
        <div class="serie-fin">
          <p class="serie-nota">${n} <small>de ${casos.length}</small></p>
          <p>${texto}</p>
          <div class="fila">
            <button type="button" class="btn sec" data-revisar>${icono('eye')}Revisar las respuestas</button>
            <button type="button" class="btn sec" data-otra>${icono('rotate-ccw')}Empezar de nuevo</button>
          </div>
        </div>`;
    }

    function pintar() { if (k >= casos.length) pintarFin(); else pintarCaso(); }

    caja.addEventListener('click', (e) => {
      const op = e.target.closest('.opcion');
      if (op && k < casos.length && k >= resp.length) {
        e.stopPropagation();
        resp[k] = Number(op.dataset.i);
        pintarCaso();
        const sigue = caja.querySelector('[data-sigue]');
        if (sigue) sigue.focus({ preventScroll: true });
        return;
      }
      if (e.target.closest('[data-sigue]')) {
        k += 1;
        if (k >= casos.length) {
          const n = aciertos();
          const antes = estado[tipo] || {};
          estado[tipo] = { resp: resp.slice(), fin: true, aciertos: n, aprobada: esEval ? (n >= UMBRAL || !!antes.aprobada) : true };
          guardar();
        }
        pintar();
        return;
      }
      if (e.target.closest('[data-revisar]')) { k = 0; pintar(); return; }
      if (e.target.closest('[data-otra]')) { resp = []; k = 0; pintar(); }
    }, true);

    pintar();
  });


  /* ---------- 3a · La apuesta inicial y su vuelta al final ---------- */
  const NOMBRE_APUESTA = { ia: 'Es IA', no: 'No es IA' };
  function pintarApuestas() {
    document.querySelectorAll('[data-apuesta]').forEach((g) => {
      const v = estado.apuestas[g.dataset.apuesta];
      g.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
    });
    const caja = document.querySelector('[data-apuestas-resumen]');
    if (!caja) return;
    let hechas = 0, buenas = 0;
    caja.querySelectorAll('.veredicto-ap').forEach((t) => {
      const v = estado.apuestas[t.dataset.de];
      const tuya = t.querySelector('.ap-tuya');
      t.classList.remove('acerto', 'erro');
      if (!v) { tuya.textContent = 'No apostaste en esta.'; return; }
      hechas += 1;
      const bien = v === t.dataset.es;
      if (bien) buenas += 1;
      t.classList.add(bien ? 'acerto' : 'erro');
      tuya.textContent = `Apostaste: «${NOMBRE_APUESTA[v]}». ${bien ? 'Acertaste.' : 'No era.'}`;
    });
    const texto = document.querySelector('[data-apuestas-texto]');
    if (texto && hechas) texto.innerHTML = `Acertaste <b>${buenas} de ${hechas}</b> antes de leer la definición. Ahora puedes fundar cada respuesta con el artículo 3 y el considerando 12.`;
  }
  document.querySelectorAll('[data-apuesta] button').forEach((b) => b.addEventListener('click', () => {
    estado.apuestas[b.parentElement.dataset.apuesta] = b.dataset.v;
    guardar();
    pintarApuestas();
  }));

  /* ---------- 3b · La definición, parte por parte ---------- */
  document.querySelectorAll('[data-explora]').forEach((caja) => {
    const frags = Array.from(caja.querySelectorAll('.frag'));
    const items = Array.from(caja.querySelectorAll('.explora-item'));
    const cuenta = caja.querySelector('[data-explora-cuenta]');
    const pintar = (k) => {
      frags.forEach((f) => { f.classList.toggle('activa', f.dataset.k === k); f.classList.toggle('vista', estado.partes.includes(f.dataset.k)); f.setAttribute('aria-pressed', String(f.dataset.k === k)); });
      items.forEach((it) => { it.hidden = it.dataset.k !== (k || ''); });
      const n = frags.filter((f) => estado.partes.includes(f.dataset.k)).length;
      if (cuenta) cuenta.textContent = n >= frags.length ? 'Leíste las seis partes.' : `Llevas ${n} de ${frags.length} partes. Toca las que faltan.`;
    };
    const abrir = (f) => {
      if (!estado.partes.includes(f.dataset.k)) { estado.partes.push(f.dataset.k); guardar(); }
      pintar(f.dataset.k);
    };
    // Son trozos de texto (no botones) para que la frase siga cortándose como un párrafo: se les da teclado a mano.
    frags.forEach((f) => {
      f.addEventListener('click', () => abrir(f));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); abrir(f); } });
    });
    pintar('');
  });

  /* ---------- 3c · Dos máquinas: una aplica una regla, la otra infiere de casos ---------- */
  // Dentro de la pieza, deslizar o usar la rueda no cambia de lámina.
  const aislar = (nodo) => ['wheel', 'touchstart', 'touchend'].forEach((t) => nodo.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
  document.querySelectorAll('[data-maquinas]').forEach((caja) => {
    aislar(caja);
    /* La que aplica: cinco expedientes inventados y tres reglas escritas por una persona */
    const EXP = [
      { rol: 'C-482-2026', fecha: '2026-03-14', monto: 1250000 },
      { rol: 'C-117-2026', fecha: '2026-01-22', monto: 8400000 },
      { rol: 'C-903-2025', fecha: '2025-11-05', monto: 560000 },
      { rol: 'C-261-2026', fecha: '2026-02-09', monto: 3100000 },
      { rol: 'C-655-2025', fecha: '2025-09-30', monto: 15900000 },
    ];
    const REGLAS = {
      fecha: ['Regla escrita por una persona: «el más antiguo va primero».', (x, y) => x.fecha.localeCompare(y.fecha)],
      monto: ['Regla escrita por una persona: «el de mayor monto va primero».', (x, y) => y.monto - x.monto],
      rol: ['Regla escrita por una persona: «en orden de rol, año y número».', (x, y) => (x.rol.slice(6) + x.rol.slice(2, 5)).localeCompare(y.rol.slice(6) + y.rol.slice(2, 5))],
    };
    const lista = caja.querySelector('[data-lista]');
    const textoRegla = caja.querySelector('[data-regla-texto]');
    const fechaCorta = (f) => { const [a, m, d] = f.split('-'); return `${d}-${m}-${a}`; };
    const pesos = (n) => '$' + n.toLocaleString('es-CL');
    function ordenar(regla, animar) {
      const antes = new Map(Array.from(lista.children).map((li) => [li.dataset.rol, li.getBoundingClientRect().top]));
      const orden = EXP.slice().sort(REGLAS[regla][1]);
      lista.innerHTML = orden.map((e) => `<li data-rol="${e.rol}"><b>${e.rol}</b><span>${fechaCorta(e.fecha)}</span><span>${pesos(e.monto)}</span></li>`).join('');
      textoRegla.textContent = REGLAS[regla][0];
      caja.querySelectorAll('[data-regla]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.regla === regla)));
      if (!animar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      Array.from(lista.children).forEach((li) => {                    // cada fila viaja desde donde estaba
        const de = antes.get(li.dataset.rol); if (de === undefined) return;
        const dy = de - li.getBoundingClientRect().top; if (!dy) return;
        li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    }
    caja.querySelectorAll('[data-regla]').forEach((b) => b.addEventListener('click', () => ordenar(b.dataset.regla, true)));
    ordenar('fecha', false);

    /* La que infiere: catorce casos inventados (días de atraso, ¿terminó en acuerdo?). La respuesta sale de ellos:
       pesa más cada caso mientras más se parece al nuevo. Nadie escribió «si pasa de tantos días…». */
    const CASOS = [[5, 1], [12, 1], [20, 1], [28, 1], [35, 0], [41, 1], [50, 1], [58, 0], [66, 1], [75, 0], [84, 0], [92, 0], [101, 0], [110, 0]];
    const graf = caja.querySelector('[data-graf]');
    const rango = caja.querySelector('[data-caso]');
    const dias = caja.querySelector('[data-dias]');
    const pred = caja.querySelector('[data-pred]');
    const boton = caja.querySelector('[data-entrenar]');
    const X = (d) => 24 + (d / 120) * 472;
    let vistos = 0;
    function estimar(d) {
      let si = 0, todo = 0;
      CASOS.slice(0, vistos).forEach(([x, y]) => { const w = Math.exp(-((x - d) ** 2) / (2 * 18 * 18)); si += w * y; todo += w; });
      return todo ? si / todo : null;
    }
    function dibujar() {
      const d = Number(rango.value);
      const puntos = CASOS.slice(0, vistos).map(([x, y]) => `<circle class="${y ? 'si' : 'no'}" cx="${X(x).toFixed(1)}" cy="${y ? 38 : 78}" r="7"/>`).join('');
      const marcas = [0, 30, 60, 90, 120].map((t) => `<text x="${X(t)}" y="124" text-anchor="middle">${t}</text>`).join('');
      graf.innerHTML = `<line class="eje" x1="24" y1="104" x2="496" y2="104"/>${marcas}${puntos}`
        + (vistos === CASOS.length ? `<line class="nuevo" x1="${X(d).toFixed(1)}" y1="14" x2="${X(d).toFixed(1)}" y2="104"/><circle class="nuevo" cx="${X(d).toFixed(1)}" cy="14" r="5"/>` : '');
      dias.textContent = String(d);
      if (vistos < CASOS.length) return;
      const p = Math.round(estimar(d) * 100);
      pred.innerHTML = `Predicción: <b>${p} %</b> de acuerdo. <span>Lo sacó de los casos parecidos: nadie le escribió esa regla.</span>`;
      pred.style.setProperty('--p', p + '%');
      pred.classList.add('lista');
    }
    boton.addEventListener('click', () => {
      if (vistos > 0 && vistos < CASOS.length) return;
      vistos = 0; pred.classList.remove('lista'); pred.textContent = 'Mirando los casos…'; rango.disabled = true; boton.disabled = true;
      const paso = () => {
        vistos += 1; dibujar();
        if (vistos < CASOS.length) setTimeout(paso, 130);
        else { rango.disabled = false; boton.disabled = false; boton.lastChild.textContent = 'Volver a mostrárselos'; }
      };
      paso();
    });
    rango.addEventListener('input', dibujar);
    dibujar();
  });

  pintarApuestas();
  pintarAvance();
  // La primera lámina cuenta desde que se abre.
  if (!flujo.matches) vista(Math.max(0, slides.findIndex((s) => s.classList.contains('activa'))));
})();
