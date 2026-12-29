/* Maqueta «Panel»: estructura de dashboard (menú lateral, tarjetas, pestañas de módulos, sesiones desplegables,
   panel de materiales, chat) con la identidad de Derecho PUCV. Sin cuentas: el avance se guarda en el navegador. */
const $ = (s, r = document) => r.querySelector(s);
// Una línea de EVA bajo el título de cada sección: breve, con algo de humor.
const evaLinea = (t) => `<p class="eva-linea"><span class="mono">EVA</span>${t}</p>`;
const captura = location.search.includes('captura');
// Ajustes de lectura de cada persona (letra, contraste, menos movimiento), guardados en su navegador.
const ajustes = { letra: 'normal', contraste: false, quieto: false };
try { Object.assign(ajustes, JSON.parse(localStorage.getItem('panel:ajustes')) || {}); } catch {}
let quieto = captura || ajustes.quieto || matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Tema ---------- */
const raiz = document.documentElement;
// Cada visita empieza en oscuro (pedido del propietario, 29-10-2026); si alguien cambia a claro, dura sólo esta pestaña.
try { const t = sessionStorage.getItem('panel:tema'); if (t) raiz.dataset.tema = t; } catch {}
if (location.search.includes('oscuro')) raiz.dataset.tema = 'oscuro';
raiz.dataset.estilo = 'vidrio';
// Paleta del modo claro: «marfil» (marfil y burdeos), la elegida. Para comparar: ?paleta=vino | tinta | noche | blanco.
raiz.dataset.paleta = new URLSearchParams(location.search).get('paleta') || 'marfil';
function aplicarAjustes() {
  raiz.dataset.letra = ajustes.letra;
  raiz.toggleAttribute('data-contraste', ajustes.contraste);
  raiz.classList.toggle('quieto', captura || ajustes.quieto);
  quieto = captura || ajustes.quieto || matchMedia('(prefers-reduced-motion: reduce)').matches;
  EF.ponerQuieto(quieto);
}
aplicarAjustes();

/* ---------- Íconos de línea ---------- */
const I = (d, w = 20) => `<svg class="icono" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  inicio: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  cursos: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
  videos: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  docentes: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 4h5v6h-5"/><path d="M18 10v3"/>',
  eva: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>',
  ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  letra: '<path d="M4 19 9 5l5 14"/><path d="M6 14h6"/><path d="M15 19l3-8 3 8"/><path d="M16 16.5h4"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  ayuda: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7"/><path d="M12 17h.01"/>',
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  flecha: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  izq: '<path d="m15 6-6 6 6 6"/>', der: '<path d="m9 6 6 6-6 6"/>',
  abajo: '<path d="m6 9 6 6 6-6"/>',
  pdf: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 17h4"/>',
  carpeta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  play: '<path d="m8 5 11 7-11 7z" fill="currentColor"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  racha: '<path d="M12 3c1 3 4 4.5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>',
  ok: '<path d="m5 12 5 5 9-10"/>',
  enviar: '<path d="M4 12 20 4l-6 16-3-7z"/>',
  sonido: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
  mudo: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 5 6M22 9l-5 6"/>',
  constancia: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
  copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  pausa: '<path d="M8 5v14M16 5v14"/>',
  laboratorio: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 14h9"/>',
  recursos: '<path d="M4 4h6v16H4zM10 4h5v16h-5z"/><path d="m15.5 5 4.5 1.2-3.6 13.6-4.4-1.2"/>',
  juegos: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15.5 11h.01M17.5 14h.01"/>',
  guias: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9zM8.5 11h.01M11 11h5M8.5 15h.01M11 15h5"/>',
  mas: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  enlace: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
};

/* ---------- Escudo ---------- */
const E = window.ESCUDO;
function cruz(x, y) {
  const a = 9, l = 34, r = 13, e = 6;
  return `M${x - a} ${y - l + e} H${x - r} V${y - l - e} H${x + r} V${y - l + e} H${x + a} V${y - a} H${x + l - e} V${y - r} H${x + l + e} V${y + r} H${x + l - e} V${y + a} H${x + a} V${y + l - e} H${x + r} V${y + l + e} H${x - r} V${y + l - e} H${x - a} V${y + a} H${x - l + e} V${y + r} H${x - l - e} V${y - r} H${x - l + e} V${y - a} H${x - a} Z`;
}
// El isotipo completo, con los colores del logo publicado por la Facultad (borde dorado, campo rojo, escudete con tres
// cruces, león rampante y lema). Al abrir se traza el contorno, aparece el relleno y de vez en cuando lo cruza un brillo.
const ORO = '#b59a62', ROJO = '#a8372a';
const LEMA = (id, color) => `<g fill="${color}" font-family="'Times New Roman', Times, serif">
    <text x="415" y="128" font-size="84" text-anchor="middle" letter-spacing="20">SS.CC</text>
    <text font-size="86"><textPath href="#${id}-iz" textLength="700" lengthAdjust="spacing">PRO JURE</textPath></text>
    <text font-size="86"><textPath href="#${id}-de" textLength="770" lengthAdjust="spacing">AEQUITATE</textPath></text>
    <text x="415" y="1038" font-size="84" text-anchor="middle" letter-spacing="6">ET</text></g>`;
const CRUCES = [270, 415, 560].map((x) => `<path d="${cruz(x, 212)}"/>`).join('');
let nIso = 0;
function isotipo({ brillo = true } = {}) {
  const id = 'iso' + nIso++;
  return `<svg viewBox="-12 -12 854 1114" aria-hidden="true">
    <defs><path id="${id}-iz" d="${E.izquierda}"/><path id="${id}-de" d="${E.derecha}"/>
      <clipPath id="${id}-c"><path d="${E.exterior}"/></clipPath>
      <linearGradient id="${id}-g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path class="trazo" pathLength="1" d="${E.exterior}" fill="none" stroke="${ORO}" stroke-width="16" stroke-linejoin="round"/>
    <g class="iso-relleno">
      <path d="${E.exterior}" fill="${ORO}"/><path d="${E.campo}" fill="${ROJO}"/>
      <path d="${E.escudete}" fill="${ORO}"/><path d="${E.campoInterior}" fill="${ROJO}"/>
      <g fill="${ROJO}">${CRUCES}</g>
      <path d="${E.leon}" fill="${ORO}"/>
      ${LEMA(id, '#fff')}
    </g>
    ${brillo ? `<g clip-path="url(#${id}-c)"><rect class="iso-brillo" x="-420" y="-80" width="260" height="1260" fill="url(#${id}-g)"/></g>` : ''}
  </svg>`;
}
const escLat = $('#esc-lat');
escLat.innerHTML = isotipo();
$('.marca').addEventListener('pointermove', (e) => {
  const r = escLat.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  escLat.firstElementChild.style.transform = `rotateY(${x * 40}deg) rotateX(${-y * 30}deg)`;
});
$('.marca').addEventListener('pointerleave', () => { escLat.firstElementChild.style.transform = ''; });
$('#marca-tel').innerHTML = `${isotipo({ brillo: false })}<span>Derecho PUCV<small>con EVA</small></span>`;

// El borde de luz del vidrio toma su ángulo de la posición del puntero, como la luz del efecto Glass de Figma.
if (!quieto) {
  let pendiente = false;
  addEventListener('pointermove', (e) => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      const a = Math.atan2(e.clientY - innerHeight / 2, e.clientX - innerWidth / 2) * 180 / Math.PI + 270;
      raiz.style.setProperty('--luz', a.toFixed(0) + 'deg');
      pendiente = false;
    });
  });
}

/* ---------- Datos ---------- */
// Un tono por curso, del cian al magenta (interpolados entre Radix cyan 9, purple 9 y pink 9).
const COLORES = ['#00a2c7', '#298ac7', '#5172c6', '#7a5ac6', '#984cc0', '#ad48b5', '#c144aa', '#d6409f'];
// Títulos del catálogo de eva.derecho (src/content/catalogo.ts).
const CURSOS = [
  ['Qué es la IA', ['Las definiciones de las leyes', 'Las dudas recientes', 'Lo propio de la IA', 'De dónde viene «inteligencia»']],
  ['Cómo funciona y por qué se equivoca', ['¿Qué es una IA?', 'La siguiente palabra', 'Por qué inventa', 'Cómo pedirle bien']],
  ['Estudiar y trabajar sin perder el criterio', ['Un tutor que pregunta', 'Analizar un fallo', 'Antes de subir', 'Lo que no se delega']],
  ['Investigación jurídica con IA', ['Verificar antes de firmar', 'Fuentes chilenas', 'Jurisprudencia real', 'Documentar la investigación']],
  ['Crea tus herramientas jurídicas', ['De la idea a la herramienta', 'Tu primera herramienta', 'Pruébala antes de confiar', 'Publica con sus límites']],
  ['Ética profesional y responsabilidad', ['Secreto profesional', 'Diligencia', 'Transparencia con el cliente', 'Quién responde']],
  ['Prueba digital y deepfakes', ['Qué es un deepfake', 'Autenticidad y custodia', 'Cuándo pedir un peritaje', 'Valorar la prueba']],
  ['Regulación de la IA', ['El modelo europeo', 'El proyecto chileno', 'Datos personales e IA', 'Derechos fundamentales']],
];
// Quien entra por primera vez no tiene avance: todo parte en cero. «?demo» muestra un avance simulado y «?nuevo» simula
// la primera visita aunque el navegador ya tenga avance guardado.
const AVANCE_DEMO = { '0': [4, 4, 4, 4], '1': [4, 4, 2, 0], '2': [1, 0, 0, 0] };
const TAREAS = ['Mirar la videocápsula (5 min)', 'Hacer el ejercicio con la IA', 'Comprobar en la fuente', 'Responder la autoevaluación'];
const demo = location.search.includes('demo'), simulaNuevo = location.search.includes('nuevo');
let avance = {};
try { if (!simulaNuevo) avance = JSON.parse(localStorage.getItem('panel:avance')) || {}; } catch {}
if (demo) avance = AVANCE_DEMO;
// Los módulos con lección real (leccion.js) llevan sus pasos hechos aparte: aquí se copian al avance del panel.
for (let c = 0; c < CURSOS.length; c++) for (let m = 0; m < 4; m++) {
  if (LECCION.hay(c, m)) { avance[c] = avance[c] || [0, 0, 0, 0]; avance[c][m] = LECCION.pasos(c, m); }
}
const guardar = () => { if (demo || simulaNuevo) return; try { localStorage.setItem('panel:avance', JSON.stringify(avance)); } catch {} };
const hechas = (c, m) => (avance[c] || [])[m] || 0;
const totalCurso = (c) => [0, 1, 2, 3].reduce((s, m) => s + hechas(c, m), 0);
const modulosListos = (c) => [0, 1, 2, 3].filter((m) => hechas(c, m) === 4).length;
const pasosTotales = () => CURSOS.reduce((s, _, c) => s + totalCurso(c), 0);
// El lugar donde sigue: el primer módulo que no está completo.
function dondeSigue() {
  for (let c = 0; c < CURSOS.length; c++) for (let m = 0; m < 4; m++) if (hechas(c, m) < 4) return [c, m];
  return [0, 0];
}
let [cursoActual, moduloActual] = dondeSigue();
let nombre = '';
try { if (!simulaNuevo) nombre = localStorage.getItem('panel:nombre') || ''; } catch {}
const limpio = (t) => t.replace(/[<>&"]/g, '');

/* ---------- Menú ---------- */
const VISTAS = [['inicio', 'Inicio'], ['cursos', 'Mis cursos'], ['videos', 'Videocápsulas'], ['laboratorio', 'Laboratorio EVA'], ['juegos', 'Juegos'], ['recursos', 'Recursos'],
  ['guias', 'Guías y protocolos'], ['docentes', 'Docentes'], ['eva', 'Pregunta a EVA']];
// El menú se agrupa en verbos (Aprender, Practicar, Consultar) y EVA queda aparte, en su color.
const GRUPOS_MENU = { cursos: 'Aprender', laboratorio: 'Practicar', recursos: 'Consultar', eva: '' };
$('#menu').innerHTML = VISTAS.map(([id, t]) => `${id in GRUPOS_MENU ? `<li class="menu-grupo mono" aria-hidden="true">${GRUPOS_MENU[id]}</li>` : ''}<li><a href="#${id}" data-v="${id}"${id === 'eva' ? ' class="menu-eva"' : ''}>${I(IC[id])}${t}</a></li>`).join('') + '<li class="menu-ind" aria-hidden="true"></li>';
$('#menu-abajo').innerHTML = `<li><a href="#ajustes" id="sonido-lat" role="button"></a></li><li><a href="#ajustes" id="letra-lat" role="button" aria-haspopup="dialog">${I(IC.letra)}Letra y contraste</a></li>`;
// En el teléfono caben cinco: los cuatro más usados y «Más», que abre el resto. EVA flota encima, siempre a mano.
const EN_BARRA = [['inicio', 'Inicio'], ['cursos', 'Cursos'], ['videos', 'Videos'], ['laboratorio', 'Lab']];
$('#menu-tel').innerHTML = EN_BARRA.map(([id, t]) => `<a href="#${id}" data-v="${id}">${I(IC[id], 22)}${t}</a>`).join('')
  + `<button id="mas-tel" aria-expanded="false" aria-controls="mas-hoja">${I(IC.mas, 22)}Más</button>`;
document.body.insertAdjacentHTML('beforeend', `<div class="mas-hoja" id="mas-hoja" hidden><p class="mono">MÁS SECCIONES</p>
  ${VISTAS.filter(([id]) => !EN_BARRA.some(([b]) => b === id)).map(([id, t]) => `<a href="#${id}" data-v="${id}">${I(IC[id], 22)}${t}</a>`).join('')}</div>`);
const masHoja = $('#mas-hoja'), masBtn = $('#mas-tel');
const cerrarMas = () => { masHoja.hidden = true; masBtn.setAttribute('aria-expanded', 'false'); };
masBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  masHoja.hidden = !masHoja.hidden; masBtn.setAttribute('aria-expanded', String(!masHoja.hidden));
  if (!masHoja.hidden) { EF.sonar('abre'); EF.llegar(masHoja, 'a'); }
});
masHoja.addEventListener('click', cerrarMas);
document.addEventListener('click', (e) => { if (!e.target.closest('#mas-hoja')) cerrarMas(); });
$('#ic-buscar').innerHTML = I(IC.buscar);
$('#ayuda').innerHTML = I(IC.ayuda);
const pintarTema = () => {
  const osc = raiz.dataset.tema === 'oscuro';
  $('#tema').innerHTML = I(osc ? IC.sol : IC.luna);
  $('#tema').setAttribute('aria-label', osc ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
};
pintarTema();
$('#tema').addEventListener('click', (e) => {
  EF.sonar('tema');
  EF.cambiarTema(e.currentTarget, () => {
    raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    try { sessionStorage.setItem('panel:tema', raiz.dataset.tema); } catch {}
    pintarTema();
  });
});
// Sonido y vibración: encendidos, con un botón para apagarlos (en el menú lateral y, en el teléfono, en la cabecera).
const pintarSonido = () => {
  const si = EF.conSonido();
  $('#sonido-lat').innerHTML = `${I(si ? IC.sonido : IC.mudo)}Sonido: ${si ? 'sí' : 'no'}`;
  $('#sonido-tel').innerHTML = I(si ? IC.sonido : IC.mudo);
  for (const b of [$('#sonido-lat'), $('#sonido-tel')]) {
    b.setAttribute('aria-pressed', String(si));
    b.setAttribute('aria-label', si ? 'Apagar sonido y vibración' : 'Encender sonido y vibración');
  }
};
pintarSonido();
for (const b of [$('#sonido-lat'), $('#sonido-tel')]) {
  b.addEventListener('click', (e) => { e.preventDefault(); EF.ponerSonido(!EF.conSonido()); pintarSonido(); });
}

/* ---------- Letra y contraste ----------
   Se abre desde el menú lateral y desde el perfil (en el teléfono, el único lugar a mano). En el teléfono sale desde abajo. */
function cerrarAjustes() { $('#ajustes-pop')?.remove(); }
function abrirAjustes(ancla) {
  if ($('#ajustes-pop')) { cerrarAjustes(); return; }
  const sw = (k, t, s) => `<button class="sw" role="switch" data-k="${k}" aria-checked="${ajustes[k]}"><span>${t}<small>${s}</small></span><i></i></button>`;
  document.body.insertAdjacentHTML('beforeend', `
  <div class="pop ajustes-pop" id="ajustes-pop" role="dialog" aria-label="Letra y contraste">
    <h3>Letra y contraste</h3><p class="nota">Se guarda en este navegador.</p>
    <div class="tamanos" role="radiogroup" aria-label="Tamaño de la letra">${[['normal', 'Normal', 13], ['grande', 'Grande', 15], ['enorme', 'Enorme', 17]].map(([v, t, px]) =>
      `<button role="radio" data-letra="${v}" aria-checked="${ajustes.letra === v}" style="font-size:${px}px">A&nbsp;&nbsp;${t}</button>`).join('')}</div>
    ${sw('contraste', 'Alto contraste', 'Texto más oscuro y bordes marcados')}
    ${sw('quieto', 'Menos movimiento', 'Sin animaciones ni cruces')}
    <button class="sw" role="switch" data-k="sonido" aria-checked="${EF.conSonido()}"><span>Sonido y vibración<small>Al marcar pasos y terminar módulos</small></span><i></i></button>
    <button class="btn ancho" id="ver-recorrido" style="margin-top:14px">${I(IC.ayuda, 18)}Ver cómo funciona el sitio</button>
    <button class="btn ancho" id="ver-bienvenida" style="margin-top:8px">${I(IC.flecha, 18)}Ver la bienvenida otra vez</button>
  </div>`);
  const pop = $('#ajustes-pop');
  if (matchMedia('(min-width: 861px)').matches) {
    const r = ancla.getBoundingClientRect();
    pop.style.left = (r.right + 14) + 'px';
    pop.style.top = Math.max(12, Math.min(r.top, innerHeight - pop.offsetHeight - 12)) + 'px';
    if (r.left > innerWidth / 2) { pop.style.left = ''; pop.style.right = (innerWidth - r.right) + 'px'; pop.style.top = (r.bottom + 10) + 'px'; }
  }
  EF.llegar(document.body, '#ajustes-pop');
  pop.addEventListener('click', (e) => {
    const t = e.target.closest('[data-letra]');
    if (t) { ajustes.letra = t.dataset.letra; pop.querySelectorAll('[data-letra]').forEach((b) => b.setAttribute('aria-checked', String(b === t))); }
    const s = e.target.closest('.sw');
    if (s) {
      const k = s.dataset.k;
      if (k === 'sonido') { EF.ponerSonido(!EF.conSonido()); pintarSonido(); s.setAttribute('aria-checked', String(EF.conSonido())); return; }
      ajustes[k] = !ajustes[k]; s.setAttribute('aria-checked', String(ajustes[k]));
    }
    if (e.target.closest('#ver-recorrido')) { cerrarAjustes(); recorrido(); return; }
    if (e.target.closest('#ver-bienvenida')) { cerrarAjustes(); bienvenida(); return; }
    if (t || s) { EF.sonar('clic'); try { localStorage.setItem('panel:ajustes', JSON.stringify(ajustes)); } catch {} aplicarAjustes(); }
  });
}
$('#letra-lat').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); abrirAjustes(e.currentTarget); });
const perfil = $('.perfil');
perfil.setAttribute('role', 'button'); perfil.tabIndex = 0; perfil.setAttribute('aria-label', 'Letra, contraste y sonido');
perfil.addEventListener('click', (e) => { e.stopPropagation(); abrirAjustes(perfil); });
perfil.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirAjustes(perfil); } });
document.addEventListener('click', (e) => { if (!e.target.closest('#ajustes-pop')) cerrarAjustes(); });
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#buscar').focus(); }
  if (e.key === '/' && !e.target.closest('input, textarea')) { e.preventDefault(); $('#buscar').focus(); }
  if (e.key === 'Escape') cerrarAjustes();
});

/* ---------- Buscador ----------
   Responde mientras se escribe: términos del glosario, videocápsulas, cursos y preguntas de EVA. Sin tildes ni mayúsculas
   («alucin» encuentra «Alucinación»). Flechas para moverse, Enter para abrir, Esc para cerrar. */
const GLOSARIO = [
  ['Alucinación', 'Cuando la IA afirma con seguridad algo falso: un fallo, una norma o un dato que no existe.', 1, 2],
  ['Anonimizar', 'Quitar nombres, RUT, domicilios y todo lo que identifique a una persona antes de pegar un texto en una IA.', 2, 2],
  ['Fuente oficial', 'Donde se comprueba lo que dice la IA: Ley Chile, el buscador del Poder Judicial, el Diario Oficial.', 3, 1],
  ['Rol de la causa', 'El número que identifica una causa. Antes de citarlo, ábrelo tú en el buscador del Poder Judicial.', 3, 2],
  ['Secreto profesional', 'El deber de guardar lo que se sabe por el cliente. También pesa al usar una IA.', 5, 0],
  ['Deepfake', 'Imagen, audio o video falso hecho con IA para que parezca real.', 6, 0],
  ['Token', 'El pedazo de palabra con que trabaja un modelo de lenguaje: predice el siguiente, uno tras otro.', 1, 1],
];
const sinTildes = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
let preguntaPendiente = null;
const INDICE = [
  ...GLOSARIO.map(([t, d, c, m]) => ({ g: 'Glosario', ic: 'Aa', t, s: d, ir: () => irACurso(c, m) })),
  ...CURSOS.flatMap(([ct, mods], c) => mods.map((t, m) => ({ g: 'Videocápsulas', ic: `${c + 1}.${m + 1}`, t, s: `Curso ${c + 1} · ${ct} · 5 min`, ir: () => { location.hash = `video/${c}-${m}`; } }))),
  ...CURSOS.map(([t], c) => ({ g: 'Cursos', ic: String(c + 1), t, s: 'Curso de 4 módulos', ir: () => irACurso(c, 0) })),
  ...GUIAS.map((x) => ({ g: 'Guías y protocolos', ic: x.tipo[0], t: x.t, s: `${x.tipo} · ${x.d}`, ir: () => { if (x.pagina) location.href = x.pagina; else location.hash = `guias/${x.id}`; } })),
  ...EXPERIMENTOS.map((x) => ({ g: 'EVA Lab', ic: x.id, t: x.t, s: `Experimento · ${x.tema}`, ir: () => { location.hash = `laboratorio/${x.id}`; } })),
  ...JUEGOS.map((x) => ({ g: 'Juegos', ic: '▶', t: x.t, s: `${x.area} · ${x.temas.join(', ')}`, ir: () => { location.hash = 'juegos'; } })),
];
const ORDEN_GRUPOS = ['Glosario', 'Guías y protocolos', 'Videocápsulas', 'Cursos', 'EVA Lab', 'Juegos', 'Pregunta a EVA'];
const cajaBusca = $('.cabecera .buscador'), campo = $('#buscar');
let hallados = [], elegido = 0;
const marcar = (texto, q) => {
  const i = sinTildes(texto).indexOf(q);
  return i < 0 ? texto : `${texto.slice(0, i)}<mark>${texto.slice(i, i + q.length)}</mark>${texto.slice(i + q.length)}`;
};
function buscar() {
  const q = sinTildes(campo.value.trim());
  let html;
  if (!q) {
    hallados = [INDICE[0], INDICE.find((x) => x.t === 'Por qué inventa'), INDICE.find((x) => x.t === 'Verificar antes de firmar')];
    html = `<div class="r-grupo"><h4>Prueba con</h4>${hallados.map((x, i) => fila(x, i, '')).join('')}</div>`;
  } else {
    const ok = INDICE.filter((x) => sinTildes(x.t + ' ' + x.s).includes(q));
    const eva = PREGUNTAS.filter(([p]) => sinTildes(p).includes(q)).map(([p, v]) => ({ g: 'Pregunta a EVA', ic: '?', t: p, s: `Veredicto: ${VEREDICTO[v][1]}`, ir: () => { preguntaPendiente = p; location.hash = 'eva'; } }));
    const grupos = ORDEN_GRUPOS.map((g) => [g, [...ok, ...eva].filter((x) => x.g === g).slice(0, 3)]).filter(([, l]) => l.length);
    hallados = grupos.flatMap(([, l]) => l);
    let n = 0;
    html = hallados.length
      ? grupos.map(([g, l]) => `<div class="r-grupo"><h4>${g}</h4>${l.map((x) => fila(x, n++, q)).join('')}</div>`).join('')
      : `<p class="r-nada">Nada con «${limpio(campo.value.trim())}». Prueba con «alucinación», «fallo» o «tesis».</p>`;
  }
  elegido = 0;
  let r = $('#resultados');
  if (!r) { cajaBusca.insertAdjacentHTML('beforeend', '<div class="pop resultados" id="resultados" role="listbox"></div>'); r = $('#resultados'); }
  r.innerHTML = html + '<div class="r-pie"><span><kbd>↑↓</kbd>moverse</span><span><kbd>Enter</kbd>abrir</span><span><kbd>Esc</kbd>cerrar</span></div>';
  pintarElegido();
}
function fila(x, i, q) {
  return `<div class="r-fila" role="option" data-i="${i}"><span class="r-ic">${x.ic}</span><div>${q ? marcar(x.t, q) : x.t}<small>${x.s}</small></div></div>`;
}
function pintarElegido() {
  document.querySelectorAll('.r-fila').forEach((f) => f.setAttribute('aria-selected', String(+f.dataset.i === elegido)));
  $(`.r-fila[data-i="${elegido}"]`)?.scrollIntoView({ block: 'nearest' });
}
const cerrarBusqueda = () => $('#resultados')?.remove();
function abrirHallado(i) { const x = hallados[i]; if (!x) return; EF.sonar('clic'); cerrarBusqueda(); campo.value = ''; campo.blur(); x.ir(); }
campo.addEventListener('input', buscar);
campo.addEventListener('focus', buscar);
campo.addEventListener('blur', () => setTimeout(cerrarBusqueda, 150));
campo.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); elegido = (elegido + (e.key === 'ArrowDown' ? 1 : -1) + hallados.length) % Math.max(1, hallados.length); pintarElegido(); }
  if (e.key === 'Enter') { e.preventDefault(); abrirHallado(elegido); }
  if (e.key === 'Escape') { cerrarBusqueda(); campo.blur(); }
});
cajaBusca.addEventListener('mousedown', (e) => { const f = e.target.closest('.r-fila'); if (f) { e.preventDefault(); abrirHallado(+f.dataset.i); } });

/* ---------- Utilidades ---------- */
function contar(el, hasta, sufijo = '') {
  if (quieto) { el.textContent = hasta + sufijo; return; }
  const t0 = performance.now();
  (function paso(t) {
    const v = Math.min(1, (t - t0) / 900);
    el.textContent = Math.round(hasta * (1 - Math.pow(1 - v, 3))) + sufijo;
    if (v < 1) requestAnimationFrame(paso);
  })(t0);
}
function rayaPestanas(caja) {
  const b = $('[aria-selected="true"]', caja), raya = $('.raya', caja);
  if (b && raya) EF.moverRaya(raya, b.offsetLeft, b.offsetWidth);
}
const chip = (k) => `<span class="chip-n" style="background:${COLORES[k]}">${k + 1}</span>`;

/* ---------- Inicio ---------- */
// «Lo que no se delega»: la pregunta de la semana con tres veredictos; EVA contesta según lo que elijas.
const DELEGA = [['No', 'no'], ['Depende', 'dep'], ['Sí', 'si']];
const DELEGA_EVA = {
  no: 'Bien. Antes de citarlo, ábrelo tú en la fuente oficial: el buscador del Poder Judicial.',
  dep: 'Depende… de que exista. Yo invento fallos con mucha seguridad. Ábrelo antes de citarlo.',
  si: 'Mmm. Yo también estaba muy segura. Ábrelo en la fuente oficial antes de citarlo.',
};
// Imagen de cabecera para las tarjetas del Inicio: las mismas de Flow que usan cursos, recursos y guías.
const cabImg = (clave, alt = '') => `<div class="cab-img"><img src="img/tarjetas/${clave}-480.webp" alt="${alt}" loading="lazy" decoding="async"></div>`;
function vistaInicio() {
  const listos = CURSOS.reduce((s, _, c) => s + modulosListos(c), 0);
  const nuevo = pasosTotales() === 0;
  const [sc, sm] = dondeSigue();
  const h = hechas(sc, sm);
  const tarjeta = nuevo
    ? `<span class="eti">Empieza aquí</span><span class="num">1.1</span><h2>${CURSOS[0][1][0]}</h2>
       <p>Curso 1 · Qué es la IA. Antes de usarla, mira qué dicen las leyes que es. Una videocápsula de cinco minutos y un ejercicio corto.</p>
       <div class="pasos-mod" aria-label="Curso 1 sin empezar"><i></i><i></i><i></i><i></i></div>
       <a class="btn lleno" href="#cursos/1">Empezar el curso 1<span class="flecha">${I(IC.flecha, 18)}</span></a>`
    : `<span class="eti">Sigues en</span><span class="num">${sc + 1}.${sm + 1}</span><h2>${CURSOS[sc][1][sm]}</h2>
       <p>Curso ${sc + 1} · ${CURSOS[sc][0]}. Llevas ${h} de 4 pasos de este módulo.</p>
       <div class="pasos-mod" aria-label="Avance del curso ${sc + 1}">${[0, 1, 2, 3].map((m) => `<i class="${hechas(sc, m) === 4 ? 'ok' : hechas(sc, m) ? 'va' : ''}"></i>`).join('')}</div>
       <a class="btn lleno" href="#cursos/${sc + 1}">Continuar<span class="flecha">${I(IC.flecha, 18)}</span></a>`;
  const sem = semanaDeEstudio(), nSem = sem.filter(Boolean).length, hoyI = (new Date().getDay() + 6) % 7;
  // «Vitrina» (28-10-2026): arriba EVA y sus videos sobre vidrio; debajo, dónde sigues, la semana y una pregunta con humor.
  // Portada «Artículo 55» (elegida el 29-10-2026): curiosidad antes del catálogo. Imagen de Flow: el Código Civil abierto
  // y una esfera de datos que lee una línea. El texto es el art. 55 del Código Civil de Chile.
  return `
  <section class="portada55" aria-label="Portada">
    <div class="cara cara-55 activa">
      <img class="p55-fondo" src="img/tarjetas/portada-55-1600.webp" srcset="img/tarjetas/portada-55-900.webp 900w, img/tarjetas/portada-55-1600.webp 1600w" sizes="100vw" alt="" decoding="async" fetchpriority="high">
      <div class="p55-texto">
        <span class="p55-eti mono">Código Civil de Chile · artículo 55 · 1857</span>
        <blockquote id="p55-t">«Son personas todos los <b>individuos de la especie humana</b>, cualquiera que sea su edad, sexo, estirpe o condición.»</blockquote>
        <span class="p55-linea" aria-hidden="true"></span>
        <div class="p55-eva"><b class="mono">EVA</b><p>Yo no pertenezco a ninguna especie. Y aun así, voy a ayudarte a estudiar Derecho.</p></div>
        <div class="p55-acc"><button class="btn lleno" type="button" data-reel="VRrR5Wlb2hc">${I(IC.play, 16)}¿Qué soy, entonces?</button>
          <a class="btn p55-sec" href="#cursos/${nuevo ? 1 : sc + 1}">${nuevo ? 'Empezar por el 1.1' : `Seguir en ${sc + 1}.${sm + 1}`} →</a></div>
      </div>
      <a class="p55-baja mono" href="#vit-t">Sigue bajando · ocho cursos, cuatro videos y un laboratorio ↓</a>
    </div>
    <div class="cara cara-auto" aria-hidden="true">
      <img class="p55-fondo" src="img/tarjetas/portada-automatizacion-1600.webp" srcset="img/tarjetas/portada-automatizacion-900.webp 900w, img/tarjetas/portada-automatizacion-1600.webp 1600w" sizes="100vw" alt="" loading="lazy" decoding="async">
      <div class="p55-texto">
        <span class="p55-eti mono">Nuevo · curso en preparación</span>
        <h2 class="pa-t">Crea tu primera <b>automatización jurídica</b> con IA</h2>
        <span class="p55-linea" aria-hidden="true"></span>
        <div class="pa-vidrio"><p>Una calculadora de plazos, el panel de un caso, un clasificador o una presentación: tu primera herramienta en un solo archivo, hecha pidiéndosela bien a una IA. Sin saber programar, sin instalar nada.</p></div>
        <div class="p55-acc"><a class="btn lleno" href="#cursos">Conocer el curso<span class="flecha">${I(IC.flecha, 18)}</span></a>
          <span class="pa-pronto mono">En preparación</span></div>
      </div>
    </div>
    <button type="button" class="p55-flecha izq" aria-label="Portada anterior">${I(IC.izq, 22)}</button>
    <button type="button" class="p55-flecha der" aria-label="Portada siguiente">${I(IC.der, 22)}</button>
    <div class="p55-puntos" aria-label="Cambiar de portada">
      <button type="button" aria-current="true" aria-label="Portada: artículo 55"></button>
      <button type="button" aria-current="false" aria-label="Portada: curso nuevo de automatización jurídica"></button>
    </div>
  </section>
  <section class="escaparate" aria-labelledby="vit-t">
    <div class="vit-fondo" aria-hidden="true">${REELS.slice(0, 4).map((r) => `<img src="img/videos/${r.portada}-360.webp" alt="" loading="lazy" decoding="async">`).join('')}</div>
    <div class="vit-texto">
      <span class="vit-eti mono">${nombre ? `Hola, ${nombre} · ` : ''}EVA · Escuela de Derecho PUCV</span>
      <h1 id="vit-t">Yo respondo rápido.<br>Tú decides si tengo razón.</h1>
      <p>Ocho cursos para usar la IA en el Derecho sin perder el criterio. Sin crear cuenta, sin letra chica.</p>
      <div class="vit-acc"><a class="btn lleno" href="#cursos/${nuevo ? 1 : sc + 1}">${nuevo ? 'Empezar por el 1.1' : `Seguir en ${sc + 1}.${sm + 1}`}<span class="flecha">${I(IC.flecha, 18)}</span></a>
        <button class="btn vit-eva" type="button" data-reel="${REELS[0].id}">${I(IC.play, 16)}Ver a EVA</button></div>
    </div>
    <div class="vit-reels" id="vit-reels">${reelsVitrina()}</div>
  </section>
  <div class="tablero-v">
    <section class="caja sigues con-cab">${cabImg(`curso-${nuevo ? 1 : sc + 1}`)}${tarjeta}</section>
    <div class="caja dato dato-semana con-cab">${cabImg('rec-18')}<div><span class="eti-v mono">Esta semana</span><div class="n"><span data-n="${nSem}">${nSem}</span><small> de 7 días</small></div>
      <div class="dias-sem" aria-label="Días de esta semana en que entraste">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => `<i class="${sem[i] ? 'on' : ''}${i === hoyI ? ' hoy' : ''}">${d}</i>`).join('')}</div>
      <div class="l">${nuevo ? 'Hoy empiezas tu semana.' : 'Sin rachas que se pierden. Faltar no da culpa.'}</div></div></div>
    <section class="caja delega con-cab" aria-labelledby="del-t">${cabImg('guia-verificar-cita')}<span class="eti-v mono cian">Lo que no se delega</span>
      <h2 id="del-t">¿Basta con citar un fallo que te dio la IA?</h2>
      <div class="veredictos">${DELEGA.map(([v, cl]) => `<button type="button" class="ver ${cl}" data-v="${cl}">${v}</button>`).join('')}</div>
      <p class="del-eva" id="del-eva" aria-live="polite">Elige. Yo ya sé la respuesta, pero me encanta ver qué haces.</p></section>
    <section class="caja avance">
      <header><h2>Tus cursos</h2><span class="muestra">${nuevo ? 'AQUÍ APARECERÁ LO QUE VAYAS HACIENDO' : demo ? 'MUESTRA' : 'GUARDADO EN ESTE NAVEGADOR'}</span><div class="desplegable sel-caja"><button class="selector" type="button" id="selector" aria-expanded="false"><span>${FILTROS_AVANCE[filtroAvance][1]}</span> ${I(IC.abajo, 14)}</button>
        <ul class="lista-cursos menu-sel" id="menu-sel" hidden>${FILTROS_AVANCE.map(([, t], i) => `<li><button data-f="${i}" aria-current="${i === filtroAvance}">${t}</button></li>`).join('')}</ul></div></header>
      <ol class="barras">${CURSOS.map(([t], k) => `<li data-k="${k}"><a href="#cursos/${k + 1}" style="--c:${COLORES[k]}"><img src="img/tarjetas/curso-${k + 1}-480.webp" alt="" loading="lazy" decoding="async"><span class="cur-n mono">${String(k + 1).padStart(2, '0')}</span><span class="t">${t}</span><span class="pista"><b data-w="${totalCurso(k) / 16 * 100}"></b></span><span class="v mono">${modulosListos(k)}/4</span></a></li>`).join('')}</ol>
    </section>
  </div>`;
}
/* La semana de estudio: los días en que la persona entró, de lunes a domingo, sin castigo por faltar. */
const fechaLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let diasActivos = [];
try { if (!simulaNuevo) diasActivos = JSON.parse(localStorage.getItem('panel:dias')) || []; } catch {}
if (!demo && !diasActivos.includes(fechaLocal(new Date()))) {
  diasActivos = [...diasActivos, fechaLocal(new Date())].slice(-60);
  if (!simulaNuevo) try { localStorage.setItem('panel:dias', JSON.stringify(diasActivos)); } catch {}
}
function semanaDeEstudio() {
  const hoy = new Date(), lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
  return [0, 1, 2, 3, 4, 5, 6].map((i) => {
    if (demo) return i === (hoy.getDay() + 6) % 7 || [0, 1].includes(i);   // muestra: lunes, martes y hoy
    const d = new Date(lunes); d.setDate(lunes.getDate() + i);
    return diasActivos.includes(fechaLocal(d));
  });
}
/* Filtro de «Tu avance por curso». */
const FILTROS_AVANCE = [['todos', 'Todos los cursos'], ['curso', 'En curso'], ['listos', 'Terminados'], ['nada', 'Sin empezar']];
let filtroAvance = 0;
function filtrarAvance() {
  const f = FILTROS_AVANCE[filtroAvance][0];
  let visibles = 0;
  document.querySelectorAll('.barras li').forEach((li) => {
    const k = +li.dataset.k, total = totalCurso(k), ver = f === 'todos' || (f === 'listos' ? modulosListos(k) === 4 : f === 'nada' ? total === 0 : total > 0 && modulosListos(k) < 4);
    li.hidden = !ver; if (ver) visibles++;
  });
  $('.barras + .r-nada')?.remove();
  if (!visibles) $('.barras').insertAdjacentHTML('afterend', `<p class="r-nada">Ningún curso ${FILTROS_AVANCE[filtroAvance][1].toLowerCase()} todavía.</p>`);
}
/* El panel «Esta semana / Novedades» se quitó el 30-10-2026 a pedido del propietario: era una agenda con fechas
   ilustrativas y no aportaba. La tarjeta chica de los días de visita («Esta semana · n de 7 días») sí se queda. */
function alMontarInicio() {
  document.querySelectorAll('[data-n]').forEach((el) => contar(el, +el.dataset.n));
  // Dos portadas: a los segundos se desliza la del curso nuevo; los puntos las alternan y una interacción detiene el vaivén.
  const po = $('.portada55');
  if (po) {
    const caras = po.querySelectorAll('.cara'), puntos = po.querySelectorAll('.p55-puntos button');
    let cara = 0, reloj55 = 0, detenida = false;
    const poner = (n) => { cara = n;
      caras.forEach((c, i) => { c.classList.toggle('activa', i === n); c.setAttribute('aria-hidden', String(i !== n)); });
      puntos.forEach((p, i) => p.setAttribute('aria-current', String(i === n)));
    };
    const vaiven = () => { if (!po.isConnected) return; poner(cara ? 0 : 1); reloj55 = setTimeout(vaiven, 7000); };
    const parar = () => { detenida = true; clearTimeout(reloj55); };
    if (!quieto) reloj55 = setTimeout(vaiven, 3500);
    po.addEventListener('pointerenter', () => clearTimeout(reloj55));
    po.addEventListener('pointerleave', () => { if (!detenida && !quieto) { clearTimeout(reloj55); reloj55 = setTimeout(vaiven, 3000); } });
    po.addEventListener('pointerdown', (e) => { if (!e.target.closest('.p55-puntos, .p55-flecha')) parar(); });
    puntos.forEach((p, i) => p.addEventListener('click', () => { parar(); EF.sonar('clic'); poner(i); }));
    po.querySelectorAll('.p55-flecha').forEach((f) => f.addEventListener('click', () => { parar(); EF.sonar('clic'); poner(cara ? 0 : 1); }));
    // Las flechas del teclado también cambian de portada (salvo escribiendo en un campo).
    document.addEventListener('keydown', function flechas(e) {
      if (!po.isConnected) { document.removeEventListener('keydown', flechas); return; }
      if (e.target.closest('input, textarea') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      parar(); EF.sonar('clic'); poner(cara ? 0 : 1);
    });
  }
  $('.portada55 [data-reel]').addEventListener('click', (e) => abrirReel(e.currentTarget.dataset.reel, e.currentTarget));
  $('.p55-baja').addEventListener('click', (e) => { e.preventDefault(); $('.escaparate').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' }); });
  $('.escaparate').addEventListener('click', (e) => {
    const b = e.target.closest('[data-reel]'); if (b) abrirReel(b.dataset.reel, b);
  });
  $('.delega .veredictos').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    EF.sonar('clic');
    b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('#del-eva').innerHTML = `<b>EVA:</b> ${DELEGA_EVA[b.dataset.v]} <a href="#guias/verificar-cita">Ver el protocolo</a>`;
  });
  const barras = document.querySelectorAll('.pista b[data-w]');
  requestAnimationFrame(() => setTimeout(() => barras.forEach((b) => (b.style.width = b.dataset.w + '%')), quieto ? 0 : 120));
  filtrarAvance();
  const sel = $('#selector'), menu = $('#menu-sel');
  sel.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; sel.setAttribute('aria-expanded', String(!menu.hidden)); });
  menu.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filtroAvance = +b.dataset.f; EF.sonar('clic');
    $('span', sel).textContent = FILTROS_AVANCE[filtroAvance][1];
    menu.querySelectorAll('button').forEach((x) => x.setAttribute('aria-current', String(x === b)));
    menu.hidden = true; filtrarAvance(); EF.llegar($('.barras'), 'li:not([hidden])');
  });
  document.addEventListener('click', () => { menu.hidden = true; }, { once: true });
}

/* ---------- Cursos ---------- */
function sesionesDe(c, m) {
  const tema = CURSOS[c][1][m];
  return [
    [`Mira y anota: ${tema}`, `Entender la idea central de «${tema}» en cinco minutos y anotar una duda propia.`,
      ['Videocápsula de 5 minutos con EVA.', 'Anota una pregunta que te haya quedado: la usarás en la sesión 2.']],
    ['Hazlo con la IA', `Probar «${tema}» en una IA de verdad y fijarte en lo que responde con seguridad.`,
      ['Ejercicio guiado: le haces a la IA la pregunta que anotaste.', 'Marca cada afirmación como «la puedo comprobar» o «no sé de dónde sale».']],
    ['Comprueba y cierra', 'Contrastar lo que dijo la IA con la fuente y quedarte con lo que sí sirve.',
      ['Busca la norma o el fallo en la fuente oficial (Ley Chile, buscador del Poder Judicial).', 'Autoevaluación de cuatro preguntas. Sin nota: es para ti.']],
  ];
}
// Módulos que son una presentación aparte (carpeta curso-N/modulo-M, con el motor de curso-1/comun): el panel los abre y
// muestra su avance, que la presentación deja en «panel:avance» (curso-1/comun/js/curso.js). Clave: «curso-módulo».
const MODULO_PROPIO = {
  '0-0': { url: 'curso-1/modulo-1/index.html', dura: '15 a 20 minutos',
    que: 'Distinguir un «sistema de IA» de un programa corriente con la definición a la vista, saber de dónde viene esa definición y cuál de los textos que la usan obliga hoy.',
    como: ['Una presentación de 32 láminas que avanzas a tu ritmo, en el computador o en el teléfono.', 'Preguntas que respondes antes de cada explicación.', 'Una práctica: clasificar cinco programas.', 'Una autoevaluación de cinco preguntas. Sin nota: es para ti.'],
    pasos: ['Llegar a la mitad de las láminas', 'Llegar a la práctica', 'Terminar la práctica', 'Aprobar la autoevaluación (4 de 5)'] },
};
const propioDe = (c, m) => MODULO_PROPIO[`${c}-${m}`];
function sesionPropia(c, m) {
  const p = propioDe(c, m), h = hechas(c, m), n = `${c + 1}.${m + 1}`;
  return `<article class="sesion abierta">
    <button aria-expanded="true"><span class="nro">${n}</span>Módulo ${n}: ${CURSOS[c][1][m]}<span class="ch">${I(IC.abajo, 18)}</span></button>
    <div class="cuerpo"><div><div class="in">
      <h3>Qué vas a lograr</h3><p>${p.que}</p>
      <h3>Cómo se trabaja</h3><ul>${p.como.map((x) => `<li>${x}</li>`).join('')}</ul>
      <p style="margin:18px 0 4px"><a class="btn lleno" href="${p.url}">${I(IC.cursos, 18)}${h === 0 ? 'Empezar el módulo' : h === 4 ? 'Volver a ver el módulo' : 'Continuar el módulo'}</a></p>
      <p style="margin:10px 0 0;font-size:14px;color:var(--texto-2)">${p.dura}. Tu avance se guarda en este navegador.</p>
    </div></div></div>
  </article>`;
}
function vistaCursos() {
  const [titulo, mods] = CURSOS[cursoActual];
  // Un módulo con lección real (leccion.js) muestra sus cuatro sesiones en vez de las tres de muestra.
  const real = LECCION.hay(cursoActual, moduloActual);
  const pct = Math.round(totalCurso(cursoActual) / 16 * 100);
  const ses = sesionesDe(cursoActual, moduloActual);
  return `
  <div class="titulo"><div><a class="volver" href="#cursos">‹ Mis cursos</a><h1>Curso ${cursoActual + 1} · ${titulo}</h1><p>${DESCRIPCIONES[cursoActual]} Cada paso que marcas se guarda en este navegador.</p></div></div>
  <div class="barra-herr">
    <div class="desplegable">
      <button class="btn lleno" id="abrir-cursos" aria-expanded="false">${I(IC.cursos, 18)}Curso ${cursoActual + 1} · ${titulo}${I(IC.abajo, 16)}</button>
      <ul class="lista-cursos" id="lista-cursos" hidden>${CURSOS.map(([t], k) => `<li><button data-c="${k}" aria-current="${k === cursoActual}">${chip(k)}${t}</button></li>`).join('')}</ul>
    </div>
    <a class="btn" href="#docentes">${I(IC.docentes, 18)}Guía docente</a>
    ${modulosListos(cursoActual) === 4 ? `<button class="btn suave" id="ver-constancia">${I(IC.constancia, 18)}Constancia del curso</button>` : ''}
    <label class="buscador"><span>${I(IC.buscar, 18)}</span><input id="buscar-curso" placeholder="Buscar en el curso" aria-label="Buscar en el curso"></label>
  </div>
  <div class="progreso" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance del curso"><b id="barra-curso" style="width:${Math.max(pct, 4)}%">${pct}%</b></div>
  <div class="curso">
    <div>
      <div class="mods" role="tablist">${mods.map((t, m) => `<button role="tab" data-m="${m}" aria-selected="${m === moduloActual}" title="${t}">Módulo ${m + 1}<span class="hecho">${hechas(cursoActual, m) === 4 ? '✓' : ''}</span></button>`).join('')}</div>
      <div class="sesiones">${real ? LECCION.sesiones(cursoActual, moduloActual) : propioDe(cursoActual, moduloActual) ? sesionPropia(cursoActual, moduloActual) : ses.map(([t, obj, como], k) => `
        <article class="sesion${k === 0 ? ' abierta' : ''}">
          <button aria-expanded="${k === 0}"><span class="nro">${cursoActual + 1}.${moduloActual + 1}.${k + 1}</span>Sesión ${k + 1}: ${t}<span class="ch">${I(IC.abajo, 18)}</span></button>
          <div class="cuerpo"><div><div class="in">
            <h3>Objetivo de la sesión</h3><p>${obj}</p>
            <h3>Cómo se trabaja</h3><ul>${como.map((x) => `<li>${x}</li>`).join('')}</ul>
            <div class="pie-ses"><a href="#eva">${I(IC.eva, 16)}Pregúntale a EVA sobre esto</a><a href="#video/${cursoActual}-${moduloActual}">${I(IC.videos, 16)}Ver la videocápsula</a>${k === 0 ? `<a href="#laboratorio/${EXP_DE_CURSO[cursoActual]}">${I(IC.laboratorio, 16)}Experimento: ${EXPERIMENTOS.find((x) => x.id === EXP_DE_CURSO[cursoActual]).t}</a>` : ''}</div>
          </div></div></div>
        </article>`).join('')}
      </div>
    </div>
    <aside class="caja lado">
      <div class="pestanas" role="tablist" id="pest-lado"><button role="tab" aria-selected="true" data-p="mat">Materiales</button><button role="tab" aria-selected="false" data-p="act">Tu actividad</button><span class="raya"></span></div>
      <div class="cont" id="cont-lado"></div>
    </aside>
  </div>`;
}
function ladoMateriales() {
  const propio = propioDe(cursoActual, moduloActual);
  if (propio) return `
    <h3>El módulo</h3><ul><li><a href="${propio.url}">Presentación del módulo ${cursoActual + 1}.${moduloActual + 1}</a> (${propio.dura})</li></ul>
    <h3>Dentro de la presentación</h3><ul><li>Práctica: cinco programas, una definición</li><li>Autoevaluación de cinco preguntas</li><li>Referencias, con enlace a cada fuente</li></ul>
    <p class="muestra" style="margin:14px 0 0">REVISIÓN JURÍDICA PENDIENTE</p>`;
  const t = CURSOS[cursoActual][1][moduloActual], n = `${cursoActual + 1}.${moduloActual + 1}`;
  return `
    <h3>Para ver</h3><ul><li><a href="#video/${cursoActual}-${moduloActual}">Videocápsula ${n} · ${t}</a> (5 min)</li></ul>
    <h3>Para leer</h3><ul><li><a href="#" data-pdf>Apunte del módulo ${n}</a>, 4 páginas</li><li>Glosario: alucinación, fuente, verificación</li></ul>
    <h3>Para el ejercicio</h3><ul><li>Pauta para comprobar lo que dice la IA</li></ul>
    <div class="btns"><button class="btn ancho" data-pdf>${I(IC.pdf, 18)}Descargar guía PDF</button><button class="btn ancho" data-pdf>${I(IC.carpeta, 18)}Material para el ejercicio</button></div>
    <p class="muestra" style="margin:14px 0 0">CONTENIDO DE MUESTRA · REVISIÓN JURÍDICA PENDIENTE</p>`;
}
function ladoActividad() {
  const h = hechas(cursoActual, moduloActual);
  const propio = propioDe(cursoActual, moduloActual);
  // Un módulo con presentación propia marca sus pasos solo, a medida que se avanza en ella: aquí sólo se muestran.
  if (propio) return `<p style="margin:0 0 12px;font-size:14px;color:var(--texto-2)">Módulo ${cursoActual + 1}.${moduloActual + 1}: ${h} de 4 pasos. Se marcan solos al avanzar en la presentación.</p>
    <ul class="checks">${propio.pasos.map((t, k) => `<li><label><input type="checkbox" disabled ${k < h ? 'checked' : ''}><span>${t}</span></label></li>`).join('')}</ul>`;
  return `<p style="margin:0 0 12px;font-size:14px;color:var(--texto-2)">Módulo ${cursoActual + 1}.${moduloActual + 1}: ${h} de 4 pasos.</p>
    <ul class="checks">${TAREAS.map((t, k) => `<li><label><input type="checkbox" data-k="${k}" ${k < h ? 'checked' : ''}><span>${t}<small>${['Sesión 1', 'Sesión 2', 'Sesión 2', 'Sesión 3'][k]}</small></span></label></li>`).join('')}</ul>`;
}
// Deja en n los pasos hechos del módulo en pantalla (lo llama leccion.js): avance, barra, marca del módulo y, si se
// completó, el mismo festejo que al marcar la cuarta casilla de un módulo de muestra.
function registrarPasos(n, origen) {
  const antes = hechas(cursoActual, moduloActual);
  avance[cursoActual] = avance[cursoActual] || [0, 0, 0, 0];
  avance[cursoActual][moduloActual] = n; guardar();
  const pct = Math.round(totalCurso(cursoActual) / 16 * 100);
  const b = $('#barra-curso'); if (b) { b.style.width = Math.max(pct, 4) + '%'; b.textContent = pct + '%'; }
  const marca = $(`.mods button[data-m="${moduloActual}"] .hecho`); if (marca) marca.textContent = n === 4 ? '✓' : '';
  if (n === 4 && antes < 4) {
    const r = origen.getBoundingClientRect();
    EF.cruces(r.left + r.width / 2, r.top + r.height / 2);
    if (marca) EF.brotar(marca);
    if (modulosListos(cursoActual) === 4) {
      const cursos = CURSOS.filter((_, k) => modulosListos(k) === 4).length, c = cursoActual;
      EF.sonar('curso'); EF.vibrar([14, 60, 14, 60, 40]);
      terminados[c] = fechaLocal(new Date()); guardarTerminados();
      EF.aviso({ titulo: `Curso ${c + 1} terminado`, texto: `${CURSOS[c][0]}. Llevas ${cursos} de 8 cursos.`, icono: isotipo(), grande: true,
        accion: { texto: 'Ver constancia', al: () => constancia(c) } });
    } else {
      const listos = CURSOS.reduce((t, _, k) => t + modulosListos(k), 0);
      EF.sonar('modulo'); EF.vibrar([12, 50, 20]);
      EF.aviso({ titulo: `Módulo ${cursoActual + 1}.${moduloActual + 1} terminado`, texto: `Llevas ${listos} de 32 módulos.`, icono: isotipo({ brillo: false }) });
    }
  } else if (n > antes) { EF.sonar('marca'); EF.vibrar(8); }
}
function alMontarCursos() {
  const abrir = $('#abrir-cursos'), lista = $('#lista-cursos');
  abrir.addEventListener('click', (e) => { e.stopPropagation(); lista.hidden = !lista.hidden; abrir.setAttribute('aria-expanded', String(!lista.hidden)); });
  document.addEventListener('click', () => { lista.hidden = true; abrir.setAttribute('aria-expanded', 'false'); }, { once: true });
  lista.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; EF.sonar('clic'); irACurso(+b.dataset.c, 0); });
  $('.mods').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || +b.dataset.m === moduloActual) return;
    moduloActual = +b.dataset.m; EF.sonar('clic'); montar('curso', '.sesion, .lado .cont');
  });
  $('.sesiones').addEventListener('click', (e) => {
    const b = e.target.closest('.sesion > button'); if (!b) return;
    const s = b.parentElement, abierta = !s.classList.contains('abierta');
    s.classList.toggle('abierta', abierta); b.setAttribute('aria-expanded', String(abierta));
    if (abierta) EF.sonar('abre');
  });
  const pest = $('#pest-lado'), cont = $('#cont-lado');
  const mostrar = (p) => {
    pest.querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.p === p)));
    rayaPestanas(pest);
    const real = LECCION.hay(cursoActual, moduloActual);
    cont.innerHTML = real ? (p === 'mat' ? LECCION.materiales(cursoActual, moduloActual) : LECCION.actividad(cursoActual, moduloActual))
      : p === 'mat' ? ladoMateriales() : ladoActividad();
  };
  pest.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.getAttribute('aria-selected') === 'true') return;
    EF.sonar('clic'); mostrar(b.dataset.p); EF.llegar(cont, ':scope > h3, :scope > ul, :scope > p, .checks li, .btns');
  });
  cont.addEventListener('change', (e) => {
    const casillas = [...cont.querySelectorAll('input')];
    const n = casillas.filter((x) => x.checked).length;
    const antes = hechas(cursoActual, moduloActual);
    e.target.classList.remove('pulso'); void e.target.offsetWidth; e.target.classList.add('pulso');
    avance[cursoActual] = avance[cursoActual] || [0, 0, 0, 0];
    avance[cursoActual][moduloActual] = n; guardar();
    const pct = Math.round(totalCurso(cursoActual) / 16 * 100);
    const b = $('#barra-curso'); b.style.width = Math.max(pct, 4) + '%'; b.textContent = pct + '%';
    const marca = $(`.mods button[data-m="${moduloActual}"] .hecho`);
    marca.textContent = n === 4 ? '✓' : '';
    $('p', cont).textContent = `Módulo ${cursoActual + 1}.${moduloActual + 1}: ${n} de 4 pasos.`;
    if (n === 4 && antes < 4) {
      const r = e.target.getBoundingClientRect();
      EF.cruces(r.left + r.width / 2, r.top + r.height / 2);
      EF.brotar(marca);
      if (modulosListos(cursoActual) === 4) {
        const cursos = CURSOS.filter((_, k) => modulosListos(k) === 4).length;
        EF.sonar('curso'); EF.vibrar([14, 60, 14, 60, 40]);
        const c = cursoActual;
        terminados[c] = fechaLocal(new Date()); guardarTerminados();
        EF.aviso({ titulo: `Curso ${c + 1} terminado`, texto: `${CURSOS[c][0]}. Llevas ${cursos} de 8 cursos.`, icono: isotipo(), grande: true,
          accion: { texto: 'Ver constancia', al: () => constancia(c) } });
        if (!$('#ver-constancia')) $('#buscar-curso').closest('.buscador').insertAdjacentHTML('beforebegin', `<button class="btn suave" id="ver-constancia">${I(IC.constancia, 18)}Constancia del curso</button>`);
      } else {
        const listos = CURSOS.reduce((t, _, k) => t + modulosListos(k), 0);
        EF.sonar('modulo'); EF.vibrar([12, 50, 20]);
        EF.aviso({ titulo: `Módulo ${cursoActual + 1}.${moduloActual + 1} terminado`, texto: `Llevas ${listos} de 32 módulos.`, icono: isotipo({ brillo: false }) });
      }
    } else if (n > antes) { EF.sonar('marca'); EF.vibrar(8); } else EF.sonar('desmarca');
  });
  mostrar(location.search.includes('actividad') ? 'act' : 'mat');
  if (LECCION.hay(cursoActual, moduloActual)) LECCION.montar(cursoActual, moduloActual);
  $('.barra-herr').addEventListener('click', (e) => { if (e.target.closest('#ver-constancia')) constancia(cursoActual); });
  // «Buscar en el curso»: deja a la vista sólo las sesiones que nombran lo buscado.
  $('#buscar-curso').addEventListener('input', (e) => {
    const q = sinTildes(e.target.value.trim());
    document.querySelectorAll('.sesion').forEach((s) => {
      const ok = !q || sinTildes(s.textContent).includes(q);
      s.hidden = !ok;
      if (ok && q) { s.classList.add('abierta'); $('button', s).setAttribute('aria-expanded', 'true'); }
    });
  });
}

/* ---------- Videocápsulas ---------- */
let filtro = -1;
function tarjetasVideos() {
  return CURSOS.flatMap(([t, mods], c) => mods.map((m, j) => [c, j, t, m]))
    .filter(([c]) => filtro < 0 || c === filtro)
    .map(([c, j, t, m]) => `
      <a class="caja video" href="#video/${c}-${j}" data-c="${c}" data-m="${j}">
        <div class="mini"><span class="gr"></span><span class="k">${c + 1}.${j + 1}</span>
          ${hechas(c, j) ? '<span class="visto">VISTA</span>' : ''}
          <span class="play">${I(IC.play, 14)}</span><span class="dur">5:00</span><span class="linea" style="background:${COLORES[c]}"></span></div>
        <div class="info"><b>${m}</b><span>Curso ${c + 1} · ${t}</span></div>
      </a>`).join('');
}
function vistaVideos() {
  return `
  <div class="titulo"><div><h1>Videocápsulas</h1><p>32 videos de cinco minutos: uno por módulo. Con subtítulos y su guía en PDF.</p>${evaLinea('Cinco minutos cada una: menos de lo que tardas en elegir qué ver.')}</div></div>
  ${franjaReels()}
  ${franjaHistorias()}
  <div class="filtros" id="filtros"><button aria-pressed="${filtro < 0}" data-c="-1">Todas</button>${CURSOS.map((_, k) => `<button aria-pressed="${filtro === k}" data-c="${k}">Curso ${k + 1}</button>`).join('')}</div>
  <div class="rejilla" id="rejilla">${tarjetasVideos()}</div>`;
}
function alMontarVideos() {
  alMontarReels();
  $('#filtros').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (+b.dataset.c === filtro) return;
    filtro = +b.dataset.c; EF.sonar('clic');
    $('#filtros').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('#rejilla').innerHTML = tarjetasVideos();
    EF.llegar($('#rejilla'), '.video');
  });
  $('#rejilla').addEventListener('click', (e) => {
    const a = e.target.closest('.video'); if (!a) return;
    cursoActual = +a.dataset.c; moduloActual = +a.dataset.m;
  });
}

/* ---------- Docentes ---------- */
const PASOS = [
  ['Antes', 'un día antes', 'Preparar a la sección', ['Comparte la videocápsula 1.1 (5 min) por el aula virtual.', 'Pide a cada estudiante una pregunta de examen que crea que la IA no puede responder.']],
  ['Durante', 'en clase · 45 min', 'Tomarle el examen a la IA', ['En grupos, le hacen a la IA sus preguntas.', 'Cada grupo anota una respuesta que suena segura y está mal, y cómo lo comprobó.']],
  ['Después', '10 min', 'Cerrar y registrar', ['¿Qué error costó más ver? Cada uno lo escribe en su bitácora.', 'En el panel de la sección ves cuántos terminaron el módulo.']],
  ['Revisa tú', 'docente', 'Lo que no se delega', ['Coteja con la fuente las respuestas que los grupos dieron por correctas.', 'Revisa el contenido jurídico del módulo: la guía marca qué cotejar.']],
];
function vistaDocentes() {
  const MODS = [['1.1', '¿Qué es una IA?', 92, 'ok'], ['1.2', 'La siguiente palabra', 74, 'ok'], ['1.3', 'Por qué inventa', 51, 'lento'], ['1.4', 'Cómo pedirle bien', 18, 'ok']];
  return `
  <div class="titulo">
    <div><h1>Docentes</h1><p>Una guía por módulo para usar el curso en tu clase: antes, durante y después.</p>${evaLinea('Para quien enseña. Yo sólo respondo: enseñar es otra cosa.')}</div>
    <div class="acciones"><button class="btn" id="copiar-enlace">${I(IC.enlace, 18)}Copiar enlace para la sección</button><button class="btn lleno" data-pdf>${I(IC.pdf, 18)}Guía del módulo (PDF)</button></div>
  </div>
  <div class="curso">
    <div class="sesiones">${PASOS.map(([t, h, sub, ps], k) => `
      <article class="sesion${k === 0 ? ' abierta' : ''}">
        <button aria-expanded="${k === 0}"><span class="nro">${k + 1}</span>${t}: ${sub}<span class="pild gris" style="margin:0 0 0 auto">${h}</span><span class="ch" style="margin-left:8px">${I(IC.abajo, 18)}</span></button>
        <div class="cuerpo"><div><div class="in"><ul>${ps.map((p) => `<li>${p}</li>`).join('')}</ul></div></div></div>
      </article>`).join('')}
      <p class="muestra">GUÍA DEL MÓDULO 1.1 · CONTENIDO DE MUESTRA</p>
    </div>
    <aside class="caja lado"><div class="cont">
      <h2 style="margin-bottom:4px">Tu sección</h2><p class="muestra" style="margin:0 0 14px">DATOS FICTICIOS · SIN NOMBRES DE ESTUDIANTES</p>
      <div class="seccion-datos"><div><b data-n="42">42</b><span>en la sección</span></div><div><b data-n="31">31</b><span>abrieron 1.1</span></div><div><b data-n="12">12</b><span>terminaron</span></div></div>
      <table class="tabla"><thead><tr><th>Módulo</th><th style="width:38%">Avance</th><th></th></tr></thead>
        <tbody>${MODS.map(([n, t, v, e]) => `<tr><td><b class="mono">${n}</b> ${t}</td><td><span class="pista" style="display:block"><b data-w="${v}"></b></span></td><td style="text-align:right"><span class="estado ${e}">${e === 'ok' ? 'A tiempo' : 'Va lento'}</span></td></tr>`).join('')}</tbody></table>
    </div></aside>
  </div>`;
}
function alMontarDocentes() {
  document.querySelectorAll('[data-n]').forEach((el) => contar(el, +el.dataset.n));
  const barras = document.querySelectorAll('.pista b[data-w]');
  requestAnimationFrame(() => setTimeout(() => barras.forEach((b) => (b.style.width = b.dataset.w + '%')), quieto ? 0 : 120));
  $('.sesiones').addEventListener('click', (e) => {
    const b = e.target.closest('.sesion > button'); if (!b) return;
    const s = b.parentElement, abierta = !s.classList.contains('abierta');
    s.classList.toggle('abierta', abierta); b.setAttribute('aria-expanded', String(abierta));
    if (abierta) EF.sonar('abre');
  });
  $('#copiar-enlace').addEventListener('click', () => {
    const url = location.href.split('#')[0].split('?')[0] + '#cursos';
    copiar(url, 'Enlace copiado', 'Pégalo en el aula virtual: lleva directo a los cursos.');
  });
}

/* ---------- Avisos de lo que la maqueta todavía no tiene ---------- */
async function copiar(texto, titulo, detalle) {
  let ok = true;
  try { await navigator.clipboard.writeText(texto); } catch { ok = false; }
  EF.sonar(ok ? 'llega' : 'desmarca');
  EF.aviso(ok ? { titulo, texto: detalle, icono: I(IC.copiar, 26) } : { titulo: 'No se pudo copiar', texto: 'Tu navegador no dejó copiar. Selecciona el texto a mano.', icono: I(IC.copiar, 26) });
}
// Los PDF y materiales no existen todavía: se dice en vez de fingir una descarga.
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-pdf]')) return;
  e.preventDefault();
  EF.sonar('clic');
  EF.aviso({ titulo: 'Todavía no hay PDF', texto: 'Las guías y materiales llegarán con el contenido revisado por la Escuela.', icono: I(IC.pdf, 26) });
});

/* ---------- Constancia de avance ----------
   Al terminar un curso. Dice «constancia», no certificado: sin cuentas nadie puede verificarla. Se guarda en PDF con la
   ventana de impresión del navegador (sólo se imprime la constancia). Sin sellos ni timbres. */
let terminados = {};
try { if (!simulaNuevo) terminados = JSON.parse(localStorage.getItem('panel:terminados')) || {}; } catch {}
if (demo) terminados = { 0: fechaLocal(new Date()) };
const guardarTerminados = () => { if (demo || simulaNuevo) return; try { localStorage.setItem('panel:terminados', JSON.stringify(terminados)); } catch {} };
const fechaLarga = (iso) => { const [a, m, d] = (iso || fechaLocal(new Date())).split('-').map(Number); return new Date(a, m - 1, d).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }); };
function constancia(c) {
  $('#constancia')?.remove();
  const fecha = fechaLarga(terminados[c]);
  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal" id="constancia" role="dialog" aria-modal="true" aria-labelledby="ct-nombre">
    <div class="pop const-caja">
      <button class="cerrar" aria-label="Cerrar">×</button>
      <div class="const-esc">${isotipo({ brillo: false })}</div>
      <span class="const-eti mono">Constancia de avance</span>
      <h2 id="ct-nombre">${nombre || 'Tu nombre'}</h2>
      ${nombre ? '' : `<label class="const-nombre">¿A nombre de quién? <input id="ct-campo" maxlength="40" placeholder="Escribe tu nombre"></label>`}
      <p class="const-curso">terminó el <b>Curso ${c + 1} · ${CURSOS[c][0]}</b><br>de la Escuela de Derecho PUCV, con EVA</p>
      <div class="const-datos"><div><b>4/4</b><span>módulos</span></div><div><b>12</b><span>sesiones</span></div><div><b>${fecha.replace(/ de \d+$/, '')}</b><span>${fecha.match(/\d{4}$/)[0]}</span></div></div>
      <p class="const-nota">Esta constancia la genera tu navegador. Como no hay cuentas, nadie puede verificarla: <b>no es un certificado</b>. Sirve para mostrarle a tu profesor lo que hiciste.</p>
      <div class="const-bot"><button class="btn lleno" id="ct-pdf">${I(IC.pdf, 18)}Guardar en PDF</button><button class="btn" id="ct-copiar">${I(IC.copiar, 18)}Copiar texto</button>${c < 7 ? `<button class="btn suave" id="ct-seguir">Seguir con el curso ${c + 2}</button>` : ''}</div>
    </div>
  </div>`);
  const m = $('#constancia');
  EF.sonar('llega'); EF.llegar(document.body, '#constancia .const-caja');
  const cerrar = () => m.remove();
  const quien = () => limpio(($('#ct-campo')?.value || nombre || '').trim()) || 'Estudiante';
  $('#ct-campo')?.addEventListener('input', (e) => { $('#ct-nombre').textContent = limpio(e.target.value) || 'Tu nombre'; });
  m.addEventListener('click', (e) => {
    if (e.target === m || e.target.closest('.cerrar')) cerrar();
    if (e.target.closest('#ct-pdf')) { $('#ct-nombre').textContent = quien(); window.print(); }
    if (e.target.closest('#ct-copiar')) copiar(`Constancia de avance. ${quien()} terminó el Curso ${c + 1} · ${CURSOS[c][0]} (4 módulos, 12 sesiones) el ${fecha}. Escuela de Derecho PUCV, con EVA. Generada en el navegador: no es un certificado.`, 'Texto copiado', 'Pégalo donde quieras mostrar lo que hiciste.');
    if (e.target.closest('#ct-seguir')) { cerrar(); irACurso(c + 1, 0); }
  });
  m.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
  $('.cerrar', m).focus({ preventScroll: true });
}

/* ---------- Videocápsula ----------
   Reproductor simulado: los videos no existen todavía. Capítulos y subtítulos son un guion de muestra. Al llegar al final,
   o con «Marcar como vista», se completa el paso 1 del módulo. */
let videoSel = [0, 0], reloj, tVideo = 0, rodando = false, velocidad = 1, conSubs = true;
const CAPITULOS = [[0, 'Una pregunta para empezar'], [65, 'La idea central'], [130, 'Un caso jurídico'], [200, 'Cómo comprobarlo'], [270, 'Tu tarea']];
const subtitulo = (i, tema) => [`¿Qué tiene que ver «${tema}» con tu trabajo de abogado?`, `La idea central de «${tema}», en un minuto.`,
  'Un ejemplo con un escrito real, sin datos de ningún cliente.', 'Antes de usarlo, compruébalo en la fuente oficial.', 'Tu tarea: hazlo tú con una IA y anota lo que no puedas comprobar.'][i];
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function vistaVideo() {
  const [c, m] = videoSel, tema = CURSOS[c][1][m];
  const sig = m < 3 ? [c, m + 1] : c < 7 ? [c + 1, 0] : null;
  const vista = hechas(c, m) > 0;
  return `
  <div class="titulo"><div><a class="volver" href="#videos">‹ Videocápsulas</a><h1>${c + 1}.${m + 1} · ${tema}</h1><p>Curso ${c + 1} · ${CURSOS[c][0]} · 5 minutos</p></div>
    <div class="acciones"><button class="btn" data-pdf>${I(IC.pdf, 18)}Guía PDF</button><button class="btn lleno" id="marcar-vista" ${vista ? 'disabled' : ''}>${vista ? `${I(IC.ok, 18)}Vista` : 'Marcar como vista'}</button></div></div>
  <div class="reproductor">
    <div class="pantalla" id="pantalla" tabindex="0" aria-label="Videocápsula simulada. Espacio para reproducir o pausar.">
      <span class="gr"></span><span class="linea" style="background:${COLORES[c]}"></span>
      <span class="simulado mono">VIDEO SIMULADO</span>
      <span class="k">${c + 1}.${m + 1}</span><span class="tit">${tema}</span>
      <button class="gran-play" id="gran-play" aria-label="Reproducir">${I(IC.play, 30)}</button>
      <span class="sub" id="sub"></span>
      <div class="ctr">
        <button class="play" id="play" aria-label="Reproducir"></button><span id="t-ahora">0:00</span>
        <span class="barra" id="barra" role="slider" aria-label="Avance del video" aria-valuemin="0" aria-valuemax="300"><b id="barra-b"></b></span>
        <span>5:00</span><button class="chip" id="cc" aria-pressed="true">CC</button><button class="chip" id="vel">1×</button>
      </div>
    </div>
    <aside class="caja lado-video">
      <h3>En este video</h3>
      <ol class="capitulos" id="capitulos">${CAPITULOS.map(([s, t], i) => `<li><button data-s="${s}"><span>${mmss(s)}</span>${t}</button></li>`).join('')}</ol>
      <h3>Después de verlo</h3><p>Al marcarlo como visto se completa el paso 1 del módulo ${c + 1}.${m + 1}. Luego sigue con el ejercicio en Cursos.</p>
      ${sig ? `<a class="siguiente" href="#video/${sig[0]}-${sig[1]}"><span class="mk">${sig[0] + 1}.${sig[1] + 1}</span><span><b>Siguiente: ${CURSOS[sig[0]][1][sig[1]]}</b><small>Curso ${sig[0] + 1} · 5 min</small></span></a>` : ''}
      <p class="muestra" style="margin:14px 0 0">GUION DE MUESTRA · REVISIÓN JURÍDICA PENDIENTE</p>
    </aside>
  </div>`;
}
function alMontarVideo() {
  const [c, m] = videoSel, tema = CURSOS[c][1][m];
  tVideo = 0; rodando = false;
  const pantalla = $('#pantalla');
  const pintar = () => {
    const cap = CAPITULOS.reduce((a, [s], i) => (tVideo >= s ? i : a), 0);
    $('#t-ahora').textContent = mmss(tVideo);
    $('#barra-b').style.width = (tVideo / 300 * 100) + '%';
    $('#barra').setAttribute('aria-valuenow', Math.round(tVideo));
    $('#sub').textContent = conSubs && (rodando || tVideo > 0) ? subtitulo(cap, tema) : '';
    $('#sub').hidden = !$('#sub').textContent;
    $('#play').innerHTML = I(rodando ? IC.pausa : IC.play, 16);
    $('#play').setAttribute('aria-label', rodando ? 'Pausar' : 'Reproducir');
    pantalla.classList.toggle('rodando', rodando);
    document.querySelectorAll('#capitulos li').forEach((li, i) => li.classList.toggle('ahora', i === cap));
  };
  const marcarVista = (auto) => {
    if (hechas(c, m) > 0) return;
    avance[c] = avance[c] || [0, 0, 0, 0]; avance[c][m] = Math.max(1, avance[c][m]); guardar();
    const b = $('#marcar-vista'); b.disabled = true; b.innerHTML = `${I(IC.ok, 18)}Vista`;
    EF.sonar('marca'); EF.vibrar(8); EF.brotar(b);
    EF.aviso({ titulo: auto ? 'Terminaste la videocápsula' : 'Videocápsula vista', texto: `Paso 1 del módulo ${c + 1}.${m + 1} hecho. Sigue con el ejercicio en Cursos.`, icono: I(IC.ok, 26) });
  };
  const alternar = () => {
    if (!rodando && tVideo >= 300) tVideo = 0;
    rodando = !rodando; EF.sonar('clic');
    clearInterval(reloj);
    if (rodando) reloj = setInterval(() => {
      tVideo = Math.min(300, tVideo + 0.25 * velocidad);
      if (tVideo >= 300) { rodando = false; clearInterval(reloj); marcarVista(true); }
      pintar();
    }, 250);
    pintar();
  };
  pantalla.addEventListener('click', (e) => {
    if (e.target.closest('#cc')) { conSubs = !conSubs; e.target.closest('#cc').setAttribute('aria-pressed', String(conSubs)); pintar(); return; }
    if (e.target.closest('#vel')) { velocidad = velocidad === 1 ? 1.5 : velocidad === 1.5 ? 2 : 1; $('#vel').textContent = velocidad + '×'; EF.sonar('clic'); return; }
    const barra = e.target.closest('#barra');
    if (barra) { const r = barra.getBoundingClientRect(); tVideo = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 300; pintar(); return; }
    alternar();
  });
  pantalla.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'k') { e.preventDefault(); alternar(); } });
  $('#capitulos').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; tVideo = +b.dataset.s; if (!rodando) alternar(); else pintar(); });
  $('#marcar-vista').addEventListener('click', () => marcarVista(false));
  pintar();
}

/* ---------- Recorrido de ayuda ----------
   Cuatro pasos sobre la portada: ilumina una parte y explica qué es. Se abre con «?» o desde Letra y contraste. */
const PASOS_AYUDA = [
  ['.lateral .menu', '#menu-tel', 'Todo está aquí', 'Inicio, los ocho cursos, las videocápsulas, la guía para docentes y EVA.'],
  ['.sigues', '.sigues', 'Aquí sigues', 'Siempre te muestra el módulo que toca y cuántos pasos te faltan. Un clic y vuelves donde quedaste.'],
  ['.avance', '.avance', 'Tu avance', 'Cada curso tiene cuatro módulos. Lo que marcas queda en este navegador: no necesitas cuenta.'],
  ['.cabecera .buscador', '.perfil', 'Busca y ajusta', 'Escribe un término —por ejemplo «alucinación»— y te lleva al video, al curso o a la pregunta de EVA. Atajo: Ctrl K.'],
];
function recorrido(paso = 0) {
  if (location.hash.slice(1) !== 'inicio' && location.hash) { location.hash = 'inicio'; setTimeout(() => recorrido(paso), 450); return; }
  $('#guia')?.remove();
  const tel = matchMedia('(max-width: 860px)').matches;
  const [selPc, selTel, titulo, texto] = PASOS_AYUDA[paso];
  const el = $(tel ? selTel : selPc);
  if (!el) return;
  const texto2 = tel && paso === 3 ? 'Toca tu perfil para agrandar la letra, subir el contraste o apagar el sonido.' : texto;
  if (!el.closest('.lateral, .cabecera, .abajo-tel')) el.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
  setTimeout(() => {
    const r = el.getBoundingClientRect(), ult = paso === PASOS_AYUDA.length - 1;
    document.body.insertAdjacentHTML('beforeend', `
    <div class="guia" id="guia" role="dialog" aria-modal="true" aria-labelledby="guia-t">
      <div class="guia-hueco" style="left:${r.left - 6}px;top:${r.top - 6}px;width:${r.width + 12}px;height:${r.height + 12}px"></div>
      <div class="pop guia-caja"><span class="guia-paso mono">AYUDA · ${paso + 1} DE ${PASOS_AYUDA.length}</span><h3 id="guia-t">${titulo}</h3><p>${texto2}</p>
        <div class="guia-bot"><span class="puntos">${PASOS_AYUDA.map((_, i) => `<i class="${i === paso ? 'on' : ''}"></i>`).join('')}</span>
          ${ult ? '' : '<button class="btn" data-g="fin">Saltar</button>'}<button class="btn lleno" data-g="${ult ? 'fin' : 'sig'}">${ult ? 'Listo' : 'Siguiente'}</button></div></div>
    </div>`);
    const g = $('#guia'), caja2 = $('.guia-caja', g);
    if (!tel) {
      const abajo = r.bottom + 20 + caja2.offsetHeight < innerHeight;
      caja2.style.top = (abajo ? r.bottom + 20 : Math.max(12, r.top - caja2.offsetHeight - 20)) + 'px';
      caja2.style.left = Math.min(innerWidth - caja2.offsetWidth - 16, Math.max(16, r.left + (r.width > 400 ? 40 : r.width + 20))) + 'px';
      if (r.height > innerHeight * 0.5) { caja2.style.top = Math.max(12, r.top + 40) + 'px'; caja2.style.left = (r.right + 24) + 'px'; }
    }
    EF.llegar(g, '.guia-caja');
    g.addEventListener('click', (e) => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      EF.sonar('clic');
      g.remove();
      if (b.dataset.g === 'sig') recorrido(paso + 1);
    });
    g.addEventListener('keydown', (e) => { if (e.key === 'Escape') g.remove(); });
    $('[data-g="sig"], [data-g="fin"]:last-child', g).focus({ preventScroll: true });
  }, el.closest('.lateral, .cabecera, .abajo-tel') || quieto ? 0 : 380);
}
$('#ayuda').addEventListener('click', () => recorrido());

/* ---------- EVA ---------- */
const VEREDICTO = { no: ['#d6409f', 'No'], dep: ['#8e4ec6', 'Depende'], si: ['#00a2c7', 'Sí'] };   // Radix pink, purple y cyan 9
const PREGUNTAS = [
  ['¿Pego aquí un escrito con datos del cliente?', 'no', 'Primero quita nombres, RUT y domicilios. Lo que entra a una IA puede salir de tu control: está en juego el secreto profesional y los datos personales.', 'Anonimiza antes de pegar, siempre.'],
  ['¿Puedo usar IA en mi tesis?', 'dep', 'Para ordenar ideas, buscar contraargumentos y revisar la redacción, sí. Para escribir el capítulo por ti, no: lo que firmas tiene que ser tuyo. Y se declara.', 'Pregúntale a tu profesor guía qué permite tu programa.'],
  ['¿Basta con que cites un fallo?', 'no', 'Puedo inventar un rol que suena perfecto. Ábrelo tú en el buscador del Poder Judicial antes de citarlo.', 'Nunca cites un rol que no hayas abierto tú.'],
  ['Resume esta sentencia', 'si', 'Pega el texto y te devuelvo hechos, decisión y razonamiento en una página. Después compáralo con el fallo: los resúmenes también se equivocan.', 'El resumen no reemplaza la lectura.'],
];
let escribiendo;
function vistaEva() {
  return `
  <div class="titulo"><div><h1>Pregunta a EVA</h1><p>EVA es una inteligencia artificial: te ayuda a estudiar y te enseña a desconfiar de ella.</p></div></div>
  <div class="caja chat">
    <nav class="conv-lista" id="conv-lista"><h2>Lo que no se delega</h2>${PREGUNTAS.map(([q, v], k) => `<button data-k="${k}"><span class="semaf" style="background:${VEREDICTO[v][0]}"></span>${q}</button>`).join('')}</nav>
    <section class="conv">
      <header><span class="eva-sello">ƎVΛ</span><div><b>EVA</b><small><span class="vivo"></span>Responde al tiro · puede equivocarse: verifica</small></div></header>
      <div class="mensajes" id="mensajes">
        <div class="msj eva"><p>Hola. Pregúntame lo que quieras sobre usar IA en la carrera. Te contesto con un veredicto —sí, no o depende— y con lo que tienes que revisar tú.</p></div>
      </div>
      <form class="enviar" id="form-eva"><input id="campo-eva" placeholder="Escribe tu pregunta" aria-label="Tu pregunta"><button class="btn lleno" aria-label="Enviar">${I(IC.enviar, 18)}<span class="solo-pc">Enviar</span></button></form>
    </section>
  </div>`;
}
function alMontarEva() {
  const caja = $('#mensajes');
  const bajar = () => { caja.scrollTop = caja.scrollHeight; };
  function preguntar(q) {
    // Primero la pregunta exacta; si no, por palabras clave; si tampoco, EVA dice que no sabe y ofrece lo que sí responde.
    const n = sinTildes(q), clave = CLAVES_EVA.find(([re]) => re.test(n));
    const hallada = PREGUNTAS.find((p) => p[0] === q) || (clave && PREGUNTAS[clave[1]]);
    const [, v, texto, ojo] = hallada || [q, 'dep', 'Depende de para qué la uses. En esta maqueta sólo sé responder algunas preguntas; en la plataforma cada respuesta traerá su advertencia y sus fuentes.', ''];
    document.querySelectorAll('#conv-lista button').forEach((b) => b.setAttribute('aria-current', String(b.textContent === q)));
    clearInterval(escribiendo);
    EF.sonar('envia');
    caja.insertAdjacentHTML('beforeend', `<div class="msj yo"><p>${q.replace(/</g, '&lt;')}</p></div>`);
    caja.insertAdjacentHTML('beforeend', `<div class="msj eva" id="pensando"><span class="escribe"><i></i><i></i><i></i></span></div>`);
    bajar();
    setTimeout(() => {
      const m = $('#pensando'); m.removeAttribute('id');
      m.innerHTML = `<span class="veredicto" style="background:${VEREDICTO[v][0]}">${VEREDICTO[v][1]}</span><p class="txt"></p>`;
      EF.sonar('llega'); EF.brotar($('.veredicto', m));
      const t = $('.txt', m); let n = 0;
      const fin = () => {
        m.insertAdjacentHTML('beforeend', hallada ? `<p class="ojo">Ojo: ${ojo}</p>`
          : `<p class="ojo">Prueba con una de éstas:</p><div class="eva-chips">${PREGUNTAS.map(([p], k) => `<button data-k="${k}">${p}</button>`).join('')}</div>`);
        bajar();
      };
      if (quieto) { t.textContent = texto; fin(); return; }
      escribiendo = setInterval(() => { n += 3; t.textContent = texto.slice(0, n); bajar(); if (n >= texto.length) { clearInterval(escribiendo); fin(); } }, 16);
    }, quieto ? 0 : 700);
  }
  $('#conv-lista').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) preguntar(PREGUNTAS[+b.dataset.k][0]); });
  $('#form-eva').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#campo-eva').value.trim(); if (v) { preguntar(v); $('#campo-eva').value = ''; } });
  caja.addEventListener('click', (e) => { const b = e.target.closest('.eva-chips button'); if (b) preguntar(PREGUNTAS[+b.dataset.k][0]); });
  if (preguntaPendiente) { preguntar(preguntaPendiente); preguntaPendiente = null; } else if (captura) preguntar(PREGUNTAS[1][0]);
}
// Palabras que llevan a cada pregunta de la lista (sin tildes).
const CLAVES_EVA = [[/cliente|\brut\b|datos personales|domicilio|confidencial/, 0], [/tesis|memoria|titulo|capitulo/, 1], [/fallo|\brol\b|citar|cita |jurisprudencia/, 2], [/resum|sentencia/, 3]];

/* ---------- Navegación ---------- */
const PANTALLAS = {
  inicio: [vistaInicio, alMontarInicio], cursos: [vistaCatalogo, alMontarCatalogo], curso: [vistaCursos, alMontarCursos],
  videos: [vistaVideos, alMontarVideos], video: [vistaVideo, alMontarVideo], laboratorio: [vistaLab, alMontarLab],
  juegos: [vistaJuegos, () => {}], recursos: [vistaRecursos, alMontarRecursos], guias: [vistaGuias, alMontarGuias],
  docentes: [vistaDocentesBlanco, () => {}], eva: [vistaEva, alMontarEva],
};
// Qué sección del menú queda marcada en cada pantalla interior.
const MENU_DE = { curso: 'cursos', video: 'videos' };
// Experimento de EVA Lab que acompaña a cada curso (se ofrece en la primera sesión de cada módulo).
const EXP_DE_CURSO = ['02', '06', '03', '06', '04', '05', '04', '01'];
// Las piezas que entran subiendo, una tras otra, al llegar a una pantalla.
const PIEZAS = '.titulo, .lab-cab, .tablero > *, .barra-herr, .progreso, .mods, .sesion, .lado, .filtros, .tarjeta, .video, .chat, .pantalla, .lado-video, .exp-barra, .exp-t, .exp-escena';
function montar(id, piezas = PIEZAS) {
  const [html, despues] = PANTALLAS[id] || PANTALLAS.inicio;
  const v = $('#vista');
  clearInterval(reloj);
  v.innerHTML = `<div class="vista vista-${id}">${html()}</div>`;
  EF.llegar(v, piezas, 'seccion');
  const menu = MENU_DE[id] || id;
  document.querySelectorAll('[data-v]').forEach((a) => (a.dataset.v === menu ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  moverIndicador();
  despues();
}
// La marca del menú lateral se desliza hasta la sección activa.
function moverIndicador() {
  const a = $('#menu [aria-current="page"]'), ind = $('#menu .menu-ind');
  if (!ind) return;
  ind.style.opacity = a ? '1' : '0';
  if (a) { ind.style.transform = `translateY(${a.parentElement.offsetTop + 8}px)`; ind.style.height = (a.offsetHeight - 16) + 'px'; }
}
let moduloPedido = null;
// Entrar a un curso (y a un módulo) desde cualquier parte: buscador, EVA, guías, laboratorio.
function irACurso(c, m = null) {
  moduloPedido = m;
  if (location.hash === `#cursos/${c + 1}`) { cursoActual = c; if (m !== null) moduloActual = m; moduloPedido = null; montar('curso'); }
  else location.hash = `cursos/${c + 1}`;
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-ir-curso]'); if (!a) return;
  e.preventDefault();
  const [c, m] = a.dataset.irCurso.split('-').map(Number);
  irACurso(c, m);
});
function ruta() {
  const id = location.hash.slice(1), base = id.split(/[/?]/)[0];
  if (id === 'ajustes') return;
  // #video/2-1 abre la videocápsula 3.2 (curso y módulo cuentan desde cero). #cursos/3 abre el curso 3.
  const v = id.match(/^video\/(\d)-(\d)$/), c = id.match(/^cursos\/(\d)$/);
  if (v && +v[1] < CURSOS.length && +v[2] < 4) { videoSel = [+v[1], +v[2]]; montar('video'); }
  else if (c && +c[1] >= 1 && +c[1] <= CURSOS.length) {
    const k = +c[1] - 1;
    if (moduloPedido !== null) moduloActual = moduloPedido;
    else if (k !== cursoActual) moduloActual = Math.max(0, [0, 1, 2, 3].findIndex((m) => hechas(k, m) < 4));
    cursoActual = k; moduloPedido = null;
    montar('curso');
  } else montar(PANTALLAS[base] && !MENU_DE[base] ? base : 'inicio');
  $('#guia')?.remove(); cerrarBusqueda();
  if (!captura) scrollTo(0, 0);
}
addEventListener('hashchange', ruta);
addEventListener('resize', () => { document.querySelectorAll('.pestanas').forEach(rayaPestanas); moverIndicador(); });

/* ---------- Perfil y bienvenida (sólo la primera vez) ---------- */
function pintarPerfil() {
  $('.perfil .ini').textContent = nombre ? nombre.slice(0, 2) : 'Tú';
  $('.perfil b').textContent = nombre || 'Estudiante';
}
pintarPerfil();
// La clave lleva versión: al cambiar la bienvenida, quien vio la anterior ve la nueva una vez.
const BIENVENIDA = 'panel:bienvenida:v2';
// Desde el 29-10-2026 la bienvenida sale en cada visita (una de seis, al azar); la marca sólo sirve para no volver a
// pedir el nombre y quién eres a quien ya pasó por la entrada.
let vista0 = location.search.includes('sinbienvenida') || demo, yaVino = false;
try { yaVino = !simulaNuevo && localStorage.getItem(BIENVENIDA) === '1'; } catch {}
/* La bienvenida tiene tres etapas: 1) la pregunta con trampa (el experimento SÍ/NO de EVA Lab, en breve); 2) la
   revelación; 3) la entrada de siempre (nombre opcional y quién eres). Se puede omitir desde el primer momento y no se
   repite: queda marcada en panel:bienvenida:v2 (v2: quien vio la bienvenida anterior ve la nueva una vez). El experimento se puede repetir en EVA Lab. */
function bienvenida() {
  if ($('#bienvenida')) return;
  document.body.insertAdjacentHTML('beforeend', `
  <div class="bienvenida" id="bienvenida" role="dialog" aria-modal="true" aria-label="Bienvenida">
    <div class="bv-caja bv-grande">
      <div class="bv-top"><span class="eva-mini">${evaIsotipo()}</span><span class="mono">EVA · Escuela de Derecho PUCV</span><button class="bv-omitir" id="bv-omitir">Omitir ›</button></div>
      <div class="bv-etapa" id="bv-etapa"></div>
    </div>
  </div>`);
  const bv = $('#bienvenida'), etapa = $('#bv-etapa');
  if (!quieto) requestAnimationFrame(() => bv.classList.add('ver')); else bv.classList.add('ver');
  // Profundidad: la tarjeta se ladea apenas hacia el puntero (sólo con ratón y sin «reducir movimiento»).
  if (!quieto && matchMedia('(pointer: fine)').matches) {
    const caja = $('.bv-caja', bv);
    bv.addEventListener('pointermove', (e) => {
      const r = caja.getBoundingClientRect();
      caja.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 5).toFixed(2) + 'deg');
      caja.style.setProperty('--rx', (((e.clientY - r.top) / r.height - 0.5) * -4).toFixed(2) + 'deg');
    });
    bv.addEventListener('pointerleave', () => { caja.style.setProperty('--rx', '0deg'); caja.style.setProperty('--ry', '0deg'); });
  }
  const entrada = () => {
    $('#bv-omitir').hidden = true;
    if (yaVino) {
      etapa.innerHTML = `<div class="bv-rev"><h2>Hola de nuevo${nombre ? `, ${nombre}` : ''}.</h2><p class="bv-txt">Sigues donde quedaste.</p>
        <button class="btn lleno" data-ir="inicio">Entrar<span class="flecha">${I(IC.flecha, 18)}</span></button></div>`;
      EF.llegar(etapa, '.bv-rev > *'); $('[data-ir]', etapa).focus({ preventScroll: true }); return;
    }
    etapa.innerHTML = entradaHTML();
    EF.llegar(etapa, ':scope > *');
    setTimeout(() => $('#bv-nombre')?.focus({ preventScroll: true }), quieto ? 0 : 300);
  };
  // Una de las seis al azar, sin repetir la de la visita anterior.
  // ?bv=sino | galletas | recomendado | terminos | urgencia | camara fija una.
  const VARIANTES = ['sino', 'galletas', 'recomendado', 'terminos', 'urgencia', 'camara'];
  let variante = new URLSearchParams(location.search).get('bv');
  if (!VARIANTES.includes(variante)) {
    let ultima = ''; try { ultima = localStorage.getItem('panel:bv-ultima') || ''; } catch {}
    const opciones = VARIANTES.filter((v) => v !== ultima);
    variante = opciones[Math.floor(Math.random() * opciones.length)];
  }
  try { localStorage.setItem('panel:bv-ultima', variante); } catch {}
  if (variante === 'galletas') bvGalletas(etapa, entrada);
  else if (variante === 'recomendado') bvRecomendado(etapa, entrada);
  else if (variante === 'terminos') bvTerminos(etapa, entrada);
  else if (variante === 'urgencia') bvUrgencia(etapa, entrada);
  else if (variante === 'camara') bvCamara(etapa, entrada);
  else experimentoSiNo(etapa, {
    pregunta: '<b>¿Quieres aprender a usar IA?</b>',
    letra: 'Al responder aceptas las condiciones de EVA.',
    alFin: (v, r) => {
      // Quien dice SÍ sin dudar no ve el patrón oscuro: descubre la letra chica que aceptó (consentimiento informado).
      if (v === 'si' && r === 0) {
        etapa.innerHTML = `<div class="bv-rev bv-letra"><p class="fin-sub">Dijiste que sí sin dudar. ¿Leíste la letra chica?</p>
          <p class="fin-pre">Estuvo aquí todo el tiempo:</p>
          <blockquote>Al responder SÍ, aceptas que EVA te haga preguntas incómodas durante ocho cursos, que te pida verificar todo lo que te diga y que no le creas a la primera.</blockquote>
          <h2>Así se aceptan casi todas las condiciones de uso: rápido y sin leer.</h2>
          <p class="bv-txt">En Derecho, a eso que faltó le llamamos <b>consentimiento informado</b>. Lo practicas en EVA Lab, experimento 05: «El contrato que nadie leyó».</p>
          <button class="btn lleno" id="bv-seguir">Acepto, ahora sí leyendo<span class="flecha">${I(IC.flecha, 18)}</span></button></div>`;
        EF.sonar('llega'); EF.llegar(etapa, '.bv-rev > *');
        $('#bv-seguir').addEventListener('click', entrada);
        $('#bv-seguir').focus({ preventScroll: true });
        return;
      }
      const rev = revelacionSiNo(v, r);
      etapa.innerHTML = `<div class="bv-rev"><p class="fin-sub">${rev.sub}</p><p class="fin-pre">${rev.texto}</p>
        <h2>La IA puede influir en tus decisiones. Entender cómo funciona es una buena forma de recuperar el control.</h2>
        <p class="bv-txt">Esto tiene un nombre: <b>patrón oscuro de diseño</b>. Puedes repetir el experimento en EVA Lab.</p>
        <button class="btn lleno" id="bv-seguir">Entrar a IA y Derecho<span class="flecha">${I(IC.flecha, 18)}</span></button></div>`;
      EF.sonar('llega'); EF.llegar(etapa, '.bv-rev > *');
      $('#bv-seguir').addEventListener('click', entrada);
      $('#bv-seguir').focus({ preventScroll: true });
    },
  });
  $('#bv-omitir').addEventListener('click', () => { EF.sonar('clic'); entrada(); });
  bv.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]'); if (!b) return;
    EF.sonar('llega');
    const n = limpio($('#bv-nombre')?.value.trim() || '');
    if (n) { nombre = n; try { localStorage.setItem('panel:nombre', n); } catch {} pintarPerfil(); }
    try { localStorage.setItem(BIENVENIDA, '1'); } catch {}
    bv.classList.remove('ver'); bv.classList.add('sale');   // se va sin desenfoque: así Chrome no pinta el óvalo
    setTimeout(() => bv.remove(), quieto ? 0 : 300);
    if (b.dataset.ir && location.hash.slice(1) !== b.dataset.ir) location.hash = b.dataset.ir; else ruta();
    // La primera vez, al cerrar la bienvenida, EVA explica el sitio en el modo pausa.
    if (simulaNuevo || !window.evaVisitaVista()) setTimeout(() => window.evaVisita(), quieto ? 0 : 700);
  });
}
function entradaHTML() {
  return `
      <div class="bv-esc">${isotipo()}</div>
      <p class="bv-eti mono">Escuela de Derecho PUCV · con EVA</p>
      <h1 id="bv-t">Te damos la bienvenida a IA y Derecho</h1>
      <p class="bv-txt">Ocho cursos para usar la inteligencia artificial en la carrera sin perder el criterio. No necesitas crear cuenta: lo que avances se guarda en este navegador.</p>
      <ol class="bv-pasos">
        <li><b>1</b>Mira una videocápsula de 5 minutos.</li>
        <li><b>2</b>Hazlo tú con una IA, guiado.</li>
        <li><b>3</b>Comprueba en la fuente lo que te dijo.</li>
      </ol>
      <label class="bv-nombre">¿Cómo te llamamos? <span>(opcional, queda sólo aquí)</span><input id="bv-nombre" maxlength="24" autocomplete="given-name" placeholder="Tu nombre"></label>
      <div class="bv-botones">
        <button class="btn lleno" data-ir="inicio">Soy estudiante<span class="flecha">${I(IC.flecha, 18)}</span></button>
        <button class="btn" data-ir="docentes">${I(IC.docentes, 18)}Soy docente</button>
        <button class="btn bv-mirar" data-ir="laboratorio">Sólo quiero explorar</button>
      </div>`;
}
iniciarEva();
ruta();
if (!vista0) bienvenida();
addEventListener('load', () => (window.requestIdleCallback || setTimeout)(calentarImagenes, { timeout: 2500 }), { once: true });

// Al volver con «atrás» desde una presentación (curso-N/modulo-M) el navegador puede mostrar el panel tal como quedó,
// con el avance anterior: se vuelve a cargar para leer el avance nuevo.
window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
