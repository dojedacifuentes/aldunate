/* El juez que no come. Traducción del código de Glöckner (2016, apéndice): 36 % de casos favorables;
   7,37 minutos para un sí y 5,21 para un no (desviación 2); sesiones de 60 minutos.
   «sin»: el juez para cuando se le acabó la hora. «con»: deja para después el caso que no alcanza a terminar. */
(() => {
  const caja = document.querySelector('[data-juez]');
  if (!caja) return;
  const graf = caja.querySelector('.juez-graf'), dice = caja.querySelector('.juez-dice'), cuerpo = caja.querySelector('tbody');
  const SESIONES = 30000, LUGARES = 12, MERITO = .36, TOPE = 60;

  const normal = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  function simular(mira) {
    const si = Array(LUGARES).fill(0), n = Array(LUGARES).fill(0);
    let sesion = 1, minutos = 0, lugar = 0;
    while (true) {
      const favorable = Math.random() < MERITO, dura = (favorable ? 7.37 : 5.21) + 2 * normal();
      if (lugar && (mira ? minutos + dura >= 60 : minutos >= 60)) { minutos = 0; lugar = 0; if (++sesion > SESIONES) break; }
      if (lugar < LUGARES) { n[lugar]++; if (favorable) si[lugar]++; }
      minutos += dura; lugar++;
    }
    return si.map((x, i) => 100 * x / n[i]);
  }

  let datos, modo = 'sin', vista, marca = null, cuadro = 0;
  const pct = (x) => Math.round(x) + ' %';
  const NS = 'http://www.w3.org/2000/svg';
  const nodo = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; return e; };
  const M = { i: 46, d: 18, a: 14, b: 30 };
  let ancho = 0, alto = 0;
  const x = (i) => M.i + 14 + i * (ancho - M.i - M.d - 14) / (LUGARES - 1);
  const y = (v) => M.a + (1 - v / TOPE) * (alto - M.a - M.b);

  function dibujar() {
    ancho = graf.clientWidth; alto = graf.clientHeight;
    if (!ancho) return;
    const s = nodo('svg', { viewBox: `0 0 ${ancho} ${alto}`, 'aria-hidden': 'true' });
    for (const v of [0, 20, 40, 60]) {
      s.append(nodo('line', { class: 'rej', x1: M.i, x2: ancho - 2, y1: y(v), y2: y(v) }), nodo('text', { x: M.i - 8, y: y(v) + 5, 'text-anchor': 'end' }, v + ' %'));
    }
    for (let i = 0; i < LUGARES; i++) s.append(nodo('text', { x: x(i), y: alto - 8, 'text-anchor': 'middle' }, i + 1));
    s.append(nodo('line', { class: 'ref', x1: M.i, x2: ancho - 2, y1: y(36), y2: y(36) }),
      nodo('text', { x: ancho - 4, y: y(36) - 14, 'text-anchor': 'end' }, 'Lo que merecen los casos: 36 %'));
    if (marca != null) s.append(nodo('line', { class: 'mira', x1: x(marca), x2: x(marca), y1: M.a, y2: y(0) }));
    s.append(nodo('polyline', { class: 'lin', points: vista.map((v, i) => `${x(i)},${y(v)}`).join(' ') }));
    vista.forEach((v, i) => s.append(nodo('circle', { class: 'pto', cx: x(i), cy: y(v), r: i === marca ? 6.5 : 5 })));
    const f = LUGARES - 1;
    s.append(nodo('text', { class: 'val', x: x(0), y: y(vista[0]) - 13, 'text-anchor': 'middle' }, pct(vista[0])),
      nodo('text', { class: 'val', x: x(f), y: y(vista[f]) + 25, 'text-anchor': 'middle' }, pct(vista[f])));
    graf.replaceChildren(s);
    if (marca != null) {
      const g = document.createElement('div'), b = document.createElement('b');
      g.className = 'juez-glo'; b.textContent = pct(vista[marca]); g.append(b, `Caso ${marca + 1}`); graf.append(g);
      g.style.left = Math.max(0, Math.min(ancho - g.offsetWidth, x(marca) - g.offsetWidth / 2)) + 'px';
      g.style.top = Math.max(0, y(vista[marca]) - g.offsetHeight - 16) + 'px';
    }
  }

  function mostrar(animar) {
    const de = vista || datos[modo], a = datos[modo], f = LUGARES - 1;
    dice.textContent = modo === 'sin'
      ? `Sin reloj la línea queda casi plana: ${pct(a[0])} en el primer caso y ${pct(a[f])} en el número ${LUGARES}.`
      : `Con reloj parte en ${pct(a[0])} y termina en ${pct(a[f])}. El juez es el mismo y los casos se sortean igual que antes.`;
    cuerpo.replaceChildren(...datos.sin.map((v, i) => {
      const tr = document.createElement('tr'), th = document.createElement('th'); th.scope = 'row'; th.textContent = i + 1; tr.append(th);
      for (const w of [v, datos.con[i]]) { const td = document.createElement('td'); td.textContent = pct(w); tr.append(td); }
      return tr;
    }));
    const turno = ++cuadro, fin = () => { if (turno === cuadro) { cuadro++; vista = a; dibujar(); } };
    if (!animar || matchMedia('(prefers-reduced-motion: reduce)').matches) return fin();
    const t0 = performance.now(), dura = 700;
    const paso = (t) => {
      if (turno !== cuadro) return;
      const p = Math.min(1, Math.max(0, (t - t0) / dura)), q = 1 - (1 - p) ** 3;
      vista = a.map((v, i) => de[i] + (v - de[i]) * q); dibujar();
      if (p < 1) requestAnimationFrame(paso); else fin();
    };
    requestAnimationFrame(paso); setTimeout(fin, dura + 200);
  }

  const sortear = () => { datos = { sin: simular(false), con: simular(true) }; };
  caja.querySelectorAll('input[name=reloj]').forEach((r) => r.addEventListener('change', () => { modo = r.value; marca = null; mostrar(true); }));
  caja.querySelector('.juez-otra').addEventListener('click', () => { sortear(); marca = null; mostrar(true); });
  const apuntar = (e) => {
    const p = e.clientX - graf.getBoundingClientRect().left;
    const i = Math.max(0, Math.min(LUGARES - 1, Math.round((p - x(0)) / (x(1) - x(0)))));
    if (i !== marca) { marca = i; dibujar(); }
  };
  graf.addEventListener('pointermove', apuntar);
  graf.addEventListener('pointerdown', apuntar);
  graf.addEventListener('pointerleave', () => { marca = null; dibujar(); });
  graf.addEventListener('blur', () => { marca = null; dibujar(); });
  graf.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault(); marca = marca == null ? (d > 0 ? 0 : LUGARES - 1) : Math.max(0, Math.min(LUGARES - 1, marca + d)); dibujar();
  });
  new ResizeObserver(() => { if (graf.clientWidth !== ancho && vista) dibujar(); }).observe(graf);
  modo = caja.querySelector('input[name=reloj]:checked').value;
  sortear(); mostrar(false);
})();
