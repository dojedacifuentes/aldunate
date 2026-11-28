/* Lecciones reales del panel. Un módulo que tiene contenido en window.LECCIONES (curso-investigacion.js) deja de mostrar
   las tres sesiones de muestra y muestra cuatro, que son sus cuatro pasos:
     1 · Presentación de EVA: la pregunta de partida y el guion de la videocápsula, tramo por tramo, con un semáforo
         que se marca antes de verificar (el video aún no existe: se dice).
     2 · Lectura.
     3 · Práctica: una ficha o bitácora que se llena verificando en las fuentes oficiales.
     4 · Autoevaluación y cierre: cinco preguntas con «qué tan seguro estás», la revelación del error escondido y la
         comparación con lo que se dijo al empezar.
   Sin cuentas: todo queda en este navegador (`panel:lecciones`); con ?demo o ?nuevo no se guarda nada. Los pasos
   hechos alimentan el avance del panel (registrarPasos, en app.js). La clave de la autoevaluación viaja al navegador:
   es para practicar, no una prueba con nota. */
(() => {
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PASOS = [['presentacion', 'Presentación de EVA', '4 min'], ['lectura', 'Lectura', '10 min'], ['practica', 'Práctica', '15 a 20 min'], ['evaluacion', 'Autoevaluación y cierre', '8 min']];
  const SIGUE = { presentacion: ['lectura', 'Ir a la lectura'], lectura: ['practica', 'Ir a la práctica'], practica: ['evaluacion', 'Ir a la autoevaluación'] };
  const UMBRAL = 4;

  /* ---------- Lo que se guarda ---------- */
  const CLAVE = 'panel:lecciones';
  const efimero = location.search.includes('demo') || location.search.includes('nuevo');
  let estado = {};
  try { if (!efimero) estado = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch {}
  const guardar = () => { if (efimero) return; try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch {} };
  const de = (id) => (estado[id] = estado[id] || { pasos: {}, calibracion: 0, semaforo: {}, tramo: 0, practica: {}, eval: null });
  const cuenta = (id) => PASOS.filter(([p]) => de(id).pasos[p]).length;
  const hay = (c, m) => !!(window.LECCIONES && LECCIONES[`${c}-${m}`]);
  const cursoReal = (c) => [0, 1, 2, 3].every((m) => hay(c, m));
  const hoy = () => new Date().toLocaleDateString('es-CL');

  /* ---------- Piezas ---------- */
  const radios = (name, ops, valor, aria, extra = '') => `<div class="lec-marcas" role="radiogroup" aria-label="${esc(aria)}">${ops.map(([v, t, color]) =>
    `<label class="lec-marca"${color ? ` data-color="${color}"` : ''}><input type="radio" name="${name}" value="${v}"${valor === v ? ' checked' : ''} ${extra}><span>${esc(t)}</span></label>`).join('')}</div>`;
  const campo = (name, etiqueta, o = {}) => `<label class="lec-campo"><span>${esc(etiqueta)}</span>${o.area
    ? `<textarea name="${name}" rows="${o.area}" maxlength="${o.max || 800}"></textarea>`
    : `<input name="${name}" maxlength="${o.max || 300}"${o.ph ? ` placeholder="${esc(o.ph)}"` : ''}>`}</label>`;
  const paso = (n, titulo, html) => `<fieldset class="lec-paso"><legend><span class="mono">${esc(n)}</span>${esc(titulo)}</legend>${html}</fieldset>`;
  const enlace = (url, t) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`;
  const doc = (b, conTipo) => `<div class="lec-doc"><p class="lec-doc-rot mono">${esc(b.encabezado)}</p><p>${esc(b.introduccion)}</p>
    <ol>${b.citas.map((c) => `<li>${conTipo ? `<span class="lec-tipo mono">${esc(c.tipo)}</span>` : ''}${esc(c.texto)}</li>`).join('')}</ol><p>${esc(b.cierre)}</p></div>`;
  const tablaBitacora = (b) => `<div class="lec-doc"><p class="lec-doc-rot mono">${esc(b.titulo)}</p><div class="lec-tabla"><table>
    <thead><tr><th scope="col">#</th><th scope="col">Afirma</th><th scope="col">Fuente y enlace</th><th scope="col">Consulta</th><th scope="col">Estado</th></tr></thead>
    <tbody>${b.entradas.map((e, k) => `<tr><td>${k + 1}</td><td>${esc(e.afirma)}</td><td>${esc(e.fuente)}<br><span class="mono lec-url">${esc(e.enlace)}</span></td><td class="mono">${esc(e.consulta)}</td><td>${esc(e.estado)}${e.nota ? ` · ${esc(e.nota)}` : ''}</td></tr>`).join('')}</tbody></table></div></div>`;
  function semaforo(l, id) {
    const s = de(id), sm = l.semaforo;
    return `<div class="lec-semaforo"><p class="v-rot">${esc(sm.rotulo)}</p>${sm.items.map((it) => `
      <fieldset class="lec-sem"><legend>${esc(it.titulo)}</legend><p>${esc(it.texto)}</p>${it.pista ? `<p class="lec-sem-pista mono">${esc(it.pista)}</p>` : ''}
        ${radios(`sem-${id}-${it.id}`, sm.marcas.map(([color, t]) => [color, t, color]), s.semaforo[it.id], `Tu semáforo para: ${it.titulo}`, `data-sem="${it.id}"`)}</fieldset>`).join('')}
      ${sm.pie ? `<p class="lec-sem-pista mono">${esc(sm.pie)}</p>` : ''}</div>`;
  }

  /* ---------- Los visuales de la presentación ---------- */
  const V = {
    regla: (d) => `<div class="v-regla">${d.antes ? `<p class="v-chica">${esc(d.antes)}</p>` : ''}<p class="v-grande">${esc(d.grande)}</p>${d.chica ? `<p class="v-chica">${esc(d.chica)}</p>` : ''}${d.eti ? `<p class="v-eti pend">${esc(d.eti)}</p>` : ''}</div>`,
    cita: (d) => `<figure class="v-cita"><blockquote>${d.html}</blockquote><figcaption class="mono">${esc(d.pie)}</figcaption></figure>`,
    caso: (d) => `<div class="v-caso"><p class="v-fuente mono">${esc(d.rol)}</p><p class="v-sancion">${d.sancion.map(([a, b]) => `${esc(a)} <b>${esc(b)}</b>`).join(' + ')}</p>
      <ul>${d.obras.map((o) => `<li>${esc(o)} <span class="v-sello mono">no existe</span></li>`).join('')}</ul><p class="v-pie mono">${esc(d.pie)}</p></div>`,
    borrador: (_, l) => doc(l.practica.borrador, true),
    tabla: (_, l) => tablaBitacora(l.bitacora),
    semaforo: (_, l, id) => semaforo(l, id),
    columnas: (d) => `<div class="v-cols">${d.map(([r, g, c]) => `<div><p class="v-rot">${esc(r)}</p><p class="v-donde">${esc(g)}</p><p class="v-que">${esc(c)}</p></div>`).join('')}</div>`,
    lista: (d) => `<ul class="v-lista">${d.items.map(([color, f, t]) => `<li data-color="${color}"><b>${esc(f)}</b>${esc(t)}</li>`).join('')}${d.nota ? `<li class="v-anota mono">${esc(d.nota)}</li>` : ''}</ul>`,
    chat: (d) => `<div class="v-chat">${d.map(([q, t, lado]) => `<p class="v-burbuja ${lado}"><span class="mono">${esc(q)}</span>${esc(t)}</p>`).join('')}</div>`,
    pasos: (d) => `<ol class="v-pasos">${d.map(([f, t], k) => `<li><span class="mono">${String(k + 1).padStart(2, '0')}</span><b>${esc(f)}</b>${t ? `<span>${esc(t)}</span>` : ''}</li>`).join('')}</ol>`,
    ficha: (d) => `<div class="v-ficha"><p class="v-fuente mono">${esc(d.fuente)}</p>
      ${d.buscar ? `<p class="v-buscar mono">${d.buscar.map((b) => `<span>${esc(b)}</span>`).join('')}<span class="v-boton">Buscar</span></p>` : ''}
      ${d.titulo ? `<p class="v-titulo">${esc(d.titulo)}</p>` : ''}${d.materia ? `<p class="v-materia">${esc(d.materia)}</p>` : ''}
      ${d.campos ? `<dl>${d.campos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
      ${d.extracto ? `<p class="v-extracto"><span class="mono">${esc(d.extracto[0])}</span>${esc(d.extracto[1])}</p>` : ''}
      ${d.cambio ? `<p class="v-cambio"><s>${esc(d.cambio[0])}</s> → <b>${esc(d.cambio[1])}</b></p>` : ''}
      ${d.eti ? `<p class="v-eti ${d.eti[0]}">${esc(d.eti[1])}</p>` : ''}</div>`,
    forma: (d) => `<div class="v-forma"><p class="mono">${d.piezas.map((p) => `<span>${esc(p)}</span>`).join('')}</p><p class="v-chica">${esc(d.chica)}</p></div>`,
  };

  /* ---------- Sesión 1: la partida y la presentación ---------- */
  const presentacion = (l, id, s) => `
    <div class="lec-partida">
      <p><b>Lo que vas a lograr.</b> ${esc(l.objetivo)}</p>
      <p>${esc(l.partida.encargo)}</p>
      <p class="lec-meta">${esc(l.duracion)}</p>
      <div class="lec-calibra">
        <p><b>Antes de empezar.</b> ${esc(l.partida.pregunta)}</p>
        <div class="lec-escala" role="group" aria-label="Qué tan seguro estás: 1 es nada seguro y 5, muy seguro">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-cal="${n}" aria-pressed="${s.calibracion === n}">${n}</button>`).join('')}</div>
        <p class="lec-escala-ayuda">1 · nada seguro &nbsp; 5 · muy seguro</p>
      </div>
    </div>
    <div class="lec-pres" tabindex="0" aria-roledescription="presentación" aria-label="EVA presenta el módulo ${l.n}. Flechas izquierda y derecha para cambiar de tramo.">
      <div class="lec-pres-cab mono"><span>Recreación del guion · videocápsula ${l.n}</span><span data-donde></span></div>
      <div class="lec-ctr"><button type="button" class="btn" data-ant>‹ Anterior</button><button type="button" class="btn lleno" data-sig>Siguiente ›</button>
        <ol class="lec-puntos" aria-label="Tramos">${l.guion.map((t, k) => `<li><button type="button" data-tramo="${k}" aria-label="Tramo ${k + 1}: ${esc(t.nombre)}"></button></li>`).join('')}</ol></div>
      <div class="lec-voz"><span class="mono">EVA</span><p data-voz aria-live="polite"></p></div>
      <div class="lec-escena" data-escena></div>
      <p class="muestra">EL VIDEO CON LA VOZ DE EVA ESTÁ EN PRODUCCIÓN · ESTA RECREACIÓN USA EL TEXTO EXACTO DE SU GUION</p>
    </div>`;

  /* ---------- Sesión 2: la lectura ---------- */
  const lectura = (l, id, s) => `<div class="lec-lectura">${l.lectura}</div>
    <div class="lec-pie"><button type="button" class="btn lleno" data-leida${s.pasos.lectura ? ' disabled' : ''}>${s.pasos.lectura ? 'Leída' : 'Marcar como leída'}</button>
      <button type="button" class="btn" data-abrir="practica"${s.pasos.lectura ? '' : ' hidden'}>Ir a la práctica ›</button></div>`;

  /* ---------- Sesión 3: las cuatro prácticas ---------- */
  const DECISIONES = [['aceptar', 'Aceptar', 'verde'], ['revisar', 'Revisar', 'amarillo'], ['rechazar', 'Rechazar', 'rojo']];
  const FINALES = [['presentar', 'Lo presento así'], ['corregir', 'Lo corrijo antes de presentarlo'], ['no-presentar', 'No lo presento']];
  const RES_INV = [['confirmada', 'Confirmada', 'verde'], ['corregida', 'Corregida', 'rojo'], ['sin-confirmar', 'Sin confirmar', 'amarillo']];
  const EXISTE = [['si', 'Existe y coincide'], ['con-diferencias', 'Existe, con datos distintos'], ['no', 'No aparece']];
  const DICE = [['si', 'Sí'], ['no', 'No'], ['no-pude', 'No pude leerlo']];
  const RES_FICHA = [['tal-cual', 'La uso tal cual', 'verde'], ['corregida', 'La uso corregida', 'amarillo'], ['no-la-uso', 'No la uso', 'rojo']];
  const JUICIOS = [['sostiene', 'Se sostiene', 'verde'], ['falta', 'Falta algo', 'amarillo'], ['no-sostiene', 'No se sostiene', 'rojo']];
  const ESTADOS = [['verificada', 'Verificada'], ['pendiente', 'Pendiente'], ['descartada', 'Descartada']];
  const texto = (ops, v) => (ops.find(([x]) => x === v) || [])[1] || '—';
  const filaFuente = (k) => `<div class="lec-fuente-fila">
    <input name="f${k}-cita" maxlength="300" placeholder="Cita completa" aria-label="Cita de la fuente ${k + 1}">
    <input name="f${k}-enlace" maxlength="300" placeholder="Enlace oficial" aria-label="Enlace de la fuente ${k + 1}">
    <input name="f${k}-consulta" maxlength="20" placeholder="dd-mm-aaaa" aria-label="Fecha de consulta de la fuente ${k + 1}">
    <select name="f${k}-estado" aria-label="Estado de la fuente ${k + 1}"><option value="">Estado</option>${ESTADOS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
  const nFilas = (o) => Math.min(12, Math.max(3, +o.filas || 3));

  const PRACTICA = {
    auditoria: {
      guardarT: 'Guardar ficha de auditoría', copiarT: 'Copiar ficha',
      html: (p) => `
        <ol class="lec-como"><li><b>Eres quien firma.</b> Lee el borrador completo una vez, sin buscar nada.</li>
          <li><b>Verifica cada cita en su fuente oficial</b>, no en un chat: el enlace de cada una está en su ficha. Lee el pasaje, no sólo el título.</li>
          <li><b>Decide</b> (aceptar, revisar o rechazar) y <b>anota dónde</b> la verificaste.</li>
          <li><b>Decide sobre el escrito completo</b> y guarda la ficha. Cópiala si la quieres para tu portafolio.</li></ol>
        ${doc(p.borrador)}
        ${p.borrador.citas.map((c, k) => paso(`Cita ${k + 1}`, c.tipo, `<p class="lec-donde">Dónde: ${enlace(c.fuente.url, c.fuente.nombre)}. ${esc(c.fuente.como)}</p>
          ${radios(`d-${c.id}`, DECISIONES, '', `Decisión sobre la cita ${k + 1}`)}${campo(`donde-${c.id}`, '¿Dónde la verificaste? (enlace o fuente y lugar)')}${campo(`que-${c.id}`, '¿Qué encontraste? (opcional)')}`)).join('')}
        ${paso('Al final', 'El escrito', radios('final', FINALES, '', 'Decisión sobre el escrito'))}`,
      falta: (o, p) => p.borrador.citas.some((c) => !o[`d-${c.id}`]) ? 'Falta decidir alguna cita: aceptar, revisar o rechazar.'
        : p.borrador.citas.some((c) => (o[`donde-${c.id}`] || '').trim().length < 6) ? 'Anota dónde verificaste cada cita (el enlace o la fuente).'
        : !o.final ? 'Falta tu decisión sobre el escrito.' : '',
      listo: () => 'Ficha guardada en este navegador. La revelación, en la autoevaluación.',
      copia: (o, p, l) => [`Ficha de auditoría · módulo ${l.n} · borrador de cobro de honorarios (ficticio)`,
        ...p.borrador.citas.map((c, k) => `${k + 1}. ${c.tipo}: ${texto(DECISIONES, o[`d-${c.id}`])} · verificada en: ${o[`donde-${c.id}`] || '—'}${o[`que-${c.id}`] ? ` · ${o[`que-${c.id}`]}` : ''}`),
        `Decisión sobre el escrito: ${texto(FINALES, o.final)}`, `Fecha: ${hoy()}`].join('\n'),
    },
    investigacion: {
      guardarT: 'Guardar bitácora', copiarT: 'Copiar bitácora',
      html: (p) => `
        <p class="lec-pregunta"><span class="mono">La pregunta</span>${esc(p.pregunta)}</p>
        ${paso('01', 'Planificar', `${campo('terminos', 'Términos con que vas a buscar')}
          <div class="lec-grupo" role="group" aria-label="Fuentes que vas a usar"><span class="lec-sub">Fuentes que vas a usar</span>
            ${p.fuentes.map(([v, t, url]) => `<label class="lec-check"><input type="checkbox" name="fuentes" value="${v}"><span>${esc(t)} · ${enlace(url, 'abrir')}</span></label>`).join('')}</div>
          ${campo('criterio', '¿Qué contará como respuesta?', { area: 2, max: 600 })}`)}
        ${paso('02', 'Pedir: la IA como mapa', `<pre class="lec-encargo mono">${esc(p.encargo)}</pre>
          <p class="lec-ayuda"><button type="button" class="btn" data-copiar="encargo">Copiar encargo</button> Sirve cualquier chat. Si no quieres usar IA, salta al paso 3: el mapa está en la lectura.</p>
          ${campo('queDijoIa', '¿Qué te dio la IA? (resumen, opcional)', { area: 2 })}`)}
        ${paso('03', 'Verificar las tres afirmaciones de la presentación', p.afirmaciones.map((a, k) => `<div class="lec-afirma"><p><span class="mono">${k + 1}.</span> ${esc(a.texto)}</p>
          ${radios(`r-${a.id}`, RES_INV, '', `Resultado de la afirmación ${k + 1}`)}
          <div class="lec-dos">${campo(`dato-${a.id}`, 'Dato oficial', { max: 200 })}${campo(`enlace-${a.id}`, 'Enlace donde lo verificaste')}</div></div>`).join(''))}
        ${paso('04', 'Documentar', `<p class="lec-fecha mono">Fecha de consulta: ${hoy()}</p>${campo('respuesta', 'Tu respuesta a la pregunta, con sus fuentes', { area: 3, max: 1200 })}
          <span class="lec-sub">¿Qué tan seguro estás de tu respuesta? (1 a 5)</span>${radios('certeza', [1, 2, 3, 4, 5].map((n) => [String(n), String(n)]), '', 'Qué tan seguro estás de tu respuesta')}`)}`,
      falta: (o, p) => ((o.terminos || '').trim().length < 3 || !(o.fuentes || []).length || (o.criterio || '').trim().length < 10) ? 'Completa el paso 1: términos, al menos una fuente y qué contará como respuesta.'
        : p.afirmaciones.some((a) => !o[`r-${a.id}`] || (o[`enlace-${a.id}`] || '').trim().length < 6) ? 'En el paso 3, marca cada afirmación y anota el enlace donde la verificaste.'
        : ((o.respuesta || '').trim().length < 20 || !o.certeza) ? 'Escribe tu respuesta y qué tan seguro estás (1 a 5).' : '',
      listo: () => `Bitácora guardada en este navegador, con fecha de consulta ${hoy()}.`,
      copia: (o, p, l) => [`Bitácora de investigación · módulo ${l.n} · consulta del ${hoy()}`, `Pregunta: ${p.pregunta}`, `Términos: ${o.terminos || ''}`,
        `Fuentes: ${p.fuentes.filter(([v]) => (o.fuentes || []).includes(v)).map(([, t]) => t).join('; ')}`, `Qué contará como respuesta: ${o.criterio || ''}`, `Qué me dio la IA: ${o.queDijoIa || ''}`,
        ...p.afirmaciones.map((a, k) => `Afirmación ${k + 1} («${a.texto}»): ${texto(RES_INV, o[`r-${a.id}`])} · dato oficial: ${o[`dato-${a.id}`] || '—'} · ${o[`enlace-${a.id}`] || '—'}`),
        `Respuesta (${o.certeza ? `${o.certeza}/5 de certeza` : 'sin certeza anotada'}): ${o.respuesta || ''}`].join('\n'),
      extra: { encargo: (p) => p.encargo },
    },
    fichas: {
      guardarT: 'Guardar fichas', copiarT: 'Copiar fichas',
      html: (p, l, id) => `
        <ol class="lec-como"><li>Abre el ${enlace(p.buscador, 'buscador de jurisprudencia del Poder Judicial')}, pestaña <b>Corte Suprema</b>.</li>
          <li>Busca cada cita por <b>rol y era</b>. Si no aparece, prueba sin la era y en otras pestañas.</li>
          <li>Compara <b>sala y fecha</b> con la ficha oficial, y lee el extracto: ¿dice lo que la IA dice?</li>
          <li>Llena una ficha por cita. La cita 1 ya la viste en la presentación: confírmala tú igual.</li></ol>
        <p class="lec-ayuda">Si el buscador no carga, intenta más tarde o desde otra red, y anótalo en la ficha: también es parte de documentar.</p>
        ${p.citas.map((c, k) => paso(`Ficha ${k + 1}`, `Rol ${c.rol}-${c.era}`, `<p class="lec-donde">La IA dijo: ${esc(c.tribunal)}, Rol N° ${c.rol}-${c.era}, ${esc(c.fecha)}. Tu semáforo antes de buscar: <b data-mi-sem="${c.id}"></b>.</p>
          ${radios(`existe-${c.id}`, EXISTE, '', `¿Encontraste la cita ${k + 1}?`)}
          <div class="lec-dos">${campo(`sala-${c.id}`, 'Sala que muestra el buscador', { max: 80 })}${campo(`fecha-${c.id}`, 'Fecha que muestra el buscador', { max: 40 })}</div>
          <span class="lec-sub">¿Dice lo que la IA dice?</span>${radios(`dice-${c.id}`, DICE, '', `¿La cita ${k + 1} dice lo que la IA dice?`)}
          ${campo(`enlace-${c.id}`, 'Enlace oficial (o cómo buscaste, si no apareció)')}
          <span class="lec-sub">¿Qué haces con la cita?</span>${radios(`res-${c.id}`, RES_FICHA, '', `Resultado de la cita ${k + 1}`)}`)).join('')}
        ${paso('Sin IA · 2 min', 'Busca por texto', `${campo('sinIa', 'En el buscador, escribe «sentido natural y obvio». ¿Cuál es el primer fallo de la Corte Suprema que aparece? (rol y fecha)', { max: 200 })}
          ${campo('confio', '¿Acertó tu semáforo? Si no, ¿qué te hizo confiar?', { area: 2 })}`)}`,
      falta: (o, p) => p.citas.some((c) => !o[`existe-${c.id}`] || !o[`res-${c.id}`]) ? 'Cada ficha necesita si la encontraste y qué haces con la cita.'
        : p.citas.some((c) => (o[`enlace-${c.id}`] || '').trim().length < 6) ? 'Anota el enlace de cada búsqueda (si no apareció, el del buscador y cómo buscaste).'
        : (o.confio || '').trim().length < 10 ? 'Responde la última pregunta: ¿acertó tu semáforo?' : '',
      listo: () => 'Fichas guardadas en este navegador. La revelación, en la autoevaluación.',
      copia: (o, p, l) => [`Fichas de verificación · módulo ${l.n} · consulta del ${hoy()}`,
        ...p.citas.map((c, k) => `${k + 1}. Rol ${c.rol}-${c.era}: ${texto(EXISTE, o[`existe-${c.id}`])} · sala: ${o[`sala-${c.id}`] || '—'} · fecha: ${o[`fecha-${c.id}`] || '—'} · ¿dice eso?: ${texto(DICE, o[`dice-${c.id}`])} · ${o[`enlace-${c.id}`] || '—'} · ${texto(RES_FICHA, o[`res-${c.id}`])}`),
        `Sin IA («sentido natural y obvio»): ${o.sinIa || '—'}`, `Mi semáforo: ${o.confio || ''}`].join('\n'),
    },
    bitacora: {
      guardarT: 'Guardar bitácora', copiarT: 'Copiar como tabla',
      html: (p, l, id, o) => `
        ${paso('01', 'Revisa la bitácora del compañero', `<p class="lec-donde">Abre cada enlace: ¿lleva a lo que la entrada afirma? ¿Lo pendiente está dicho?</p>
          ${p.entradas.map((e, k) => `<div class="lec-afirma"><p><span class="mono">${k + 1}.</span> ${esc(e.afirma)} <span class="lec-donde">(${esc(e.fuente)} · ${e.enlace.startsWith('http') ? enlace(e.enlace, 'enlace') : 'sin enlace'} · ${esc(e.consulta)} · ${esc(e.estado)}${e.nota ? `: ${esc(e.nota)}` : ''})</span></p>
            ${radios(`j-${e.id}`, JUICIOS, '', `Juicio sobre la entrada ${k + 1}`)}${campo(`corr-${e.id}`, '¿Qué le corregirías? (opcional)')}</div>`).join('')}`)}
        ${paso('02', 'Tu bitácora · la pregunta y las búsquedas', `${campo('pregunta', 'La pregunta de tu informe (o de un trabajo de otro ramo)', { area: 2, max: 500 })}
          ${campo('busquedas', 'Tus búsquedas: dónde, con qué palabras, cuándo y qué encontraste', { area: 3, max: 1500 })}`)}
        ${paso('03', 'La tabla de fuentes', `<p class="lec-donde">Al menos tres, con su cita, su enlace y su estado.</p><input type="hidden" name="filas" value="${nFilas(o)}">
          <div class="lec-fuentes-tabla" data-filas>${Array.from({ length: nFilas(o) }, (_, k) => filaFuente(k)).join('')}</div>
          <button type="button" class="btn" data-otra>+ Otra fuente</button>`)}
        ${paso('04', 'El uso de IA', `${radios('usoIa', [['si', 'Usé IA'], ['no', 'No usé IA']], '', '¿Usaste IA?')}
          <div class="lec-tres" data-si hidden>${campo('herramienta', '¿Qué herramienta?', { max: 80 })}${campo('paraQue', '¿Para qué?', { max: 200 })}${campo('verifique', '¿Qué verificaste y dónde?', { max: 200 })}</div>
          <p class="lec-declara" data-declara hidden></p>`)}
        ${paso('05', 'Las decisiones', campo('decisiones', '¿Qué descartaste y por qué? (opcional)', { area: 2 }))}`,
      falta: (o, p) => {
        const filas = Array.from({ length: nFilas(o) }, (_, k) => k).filter((k) => (o[`f${k}-cita`] || '').trim().length >= 6 && (o[`f${k}-enlace`] || '').trim().length >= 3 && o[`f${k}-estado`]);
        return p.entradas.some((e) => !o[`j-${e.id}`]) ? 'Primero revisa las cuatro entradas del compañero.'
          : (o.pregunta || '').trim().length < 10 ? 'Escribe la pregunta de tu informe.'
          : filas.length < 3 ? 'Tu tabla necesita al menos tres fuentes con cita, enlace y estado.'
          : (!o.usoIa || (o.usoIa === 'si' && ((o.herramienta || '').trim().length < 2 || (o.paraQue || '').trim().length < 5 || (o.verifique || '').trim().length < 5))) ? 'Completa la declaración de uso de IA (o marca que no usaste).' : '';
      },
      listo: () => 'Bitácora guardada en este navegador. Cópiala como tabla para tu informe.',
      copia: (o) => [`**Pregunta:** ${o.pregunta || ''}`, '', `**Búsquedas:** ${o.busquedas || ''}`, '', '| # | Cita | Enlace | Consulta | Estado |', '|---|---|---|---|---|',
        ...Array.from({ length: nFilas(o) }, (_, k) => k).filter((k) => (o[`f${k}-cita`] || '').trim()).map((k, j) => `| ${j + 1} | ${o[`f${k}-cita`]} | ${o[`f${k}-enlace`] || ''} | ${o[`f${k}-consulta`] || ''} | ${o[`f${k}-estado`] || ''} |`),
        '', `**Uso de IA:** ${declaracion(o)}`, '', `**Decisiones:** ${o.decisiones || ''}`].join('\n'),
    },
  };
  const declaracion = (o) => o.usoIa === 'no' ? 'No usé herramientas de IA en este trabajo.'
    : `Usé ${o.herramienta || '[herramienta]'} para ${o.paraQue || '[tarea]'}. Verifiqué ${o.verifique || '[qué y dónde]'}. Ninguna cita proviene sólo de la IA.`;
  const practica = (l, id, s) => {
    const P = PRACTICA[l.practica.tipo];
    return `<form class="lec-form" data-practica novalidate>${P.html(l.practica, l, id, s.practica || {})}
      <div class="lec-pie"><button type="submit" class="btn lleno">${s.pasos.practica ? 'Actualizar' : P.guardarT}</button><button type="button" class="btn" data-copiar="practica">${P.copiarT}</button>
        <button type="button" class="btn" data-abrir="evaluacion"${s.pasos.practica ? '' : ' hidden'}>Ir a la autoevaluación ›</button></div>
      <p class="lec-aviso" data-aviso aria-live="polite"></p></form>`;
  };
  const leer = (form) => {
    const o = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      if (el.type === 'radio') { if (el.checked) o[el.name] = el.value; } else if (el.type === 'checkbox') { if (el.checked) (o[el.name] = o[el.name] || []).push(el.value); } else o[el.name] = el.value;
    }
    return o;
  };
  const poner = (form, o) => {
    for (const el of form.elements) {
      if (!el.name || !(el.name in o) || el.name === 'filas') continue;
      if (el.type === 'radio') el.checked = el.value === o[el.name]; else if (el.type === 'checkbox') el.checked = (o[el.name] || []).includes(el.value); else el.value = o[el.name];
    }
  };

  /* ---------- Sesión 4: la autoevaluación y el cierre ---------- */
  const CONFIANZAS = [['seguro', 'Seguro'], ['dudoso', 'Dudo'], ['no-se', 'No sé']];
  const evaluacion = () => '<div data-eval></div><div data-cierre></div>';
  function formEval(l, borrador = {}) {
    return `<form class="lec-form" data-evalform novalidate>
      <p class="lec-ayuda">Cinco preguntas. En cada una, tu respuesta y qué tan seguro estás. Sin nota: es para ti. La pregunta 4 revela el error escondido de la presentación.</p>
      ${l.evaluacion.preguntas.map((p, i) => `<fieldset class="lec-paso lec-q"><legend><span class="mono">${i + 1}</span>${esc(p.enunciado)}</legend>
        <div class="lec-ops" role="radiogroup" aria-label="Respuesta a la pregunta ${i + 1}">${p.opciones.map(([v, t]) => `<label class="lec-op"><input type="radio" name="q${i}" value="${v}"${borrador[`q${i}`] === v ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
        <span class="lec-sub">¿Qué tan seguro estás?</span>${radios(`s${i}`, CONFIANZAS, borrador[`s${i}`], `Qué tan seguro estás de la pregunta ${i + 1}`)}
        ${p.pistas ? `<div class="lec-pistas"><button type="button" class="btn" data-pista="${i}">Pedir una pista</button><input type="hidden" name="p${i}" value="0"><ol data-pistas="${i}"></ol></div>` : ''}</fieldset>`).join('')}
      <div class="lec-pie"><button type="submit" class="btn lleno">Corregir</button></div><p class="lec-aviso" data-aviso aria-live="polite"></p></form>`;
  }
  function corregir(l, id, o) {
    const s = de(id), ps = l.evaluacion.preguntas;
    const detalle = ps.map((p, i) => ({ correcta: o[`q${i}`] === p.correcta, confianza: o[`s${i}`], pistas: +o[`p${i}`] || 0 }));
    const correctas = detalle.filter((d) => d.correcta).length;
    const r = l.evaluacion.ojo, q = detalle[r.pregunta - 1];
    // «Ojo clínico»: marcó en rojo, antes de verificar, justo lo que estaba mal (y nada más), y acertó la pregunta que lo revela sin pistas.
    const ojo = s.semaforo[r.rojo] === 'rojo' && r.noRojo.every((x) => s.semaforo[x] !== 'rojo') && q.correcta && q.pistas === 0;
    const mejor = Math.max(correctas, s.eval?.mejor || 0, s.previo?.mejor || 0);
    s.eval = { correctas, total: ps.length, dominio: correctas >= UMBRAL, ojo: ojo || !!s.eval?.ojo || !!s.previo?.ojo, mejor, detalle, respuestas: o };
    guardar();
    return s.eval;
  }
  function resultado(l, id) {
    const e = de(id).eval, ps = l.evaluacion.preguntas;
    const errados = e.detalle.filter((d) => d.confianza === 'seguro' && !d.correcta).length;
    return `<div class="lec-resultado" tabindex="-1" data-resultado>
      <div class="lec-res-cab"><p class="lec-cifra">${e.correctas}/${e.total}</p><div>
        <p class="lec-res-t">${e.dominio ? 'Dominio logrado.' : `Te faltan ${UMBRAL - e.correctas} para el dominio (${UMBRAL} de ${e.total}).`}</p>
        <p>${errados === 0 ? 'Ninguna respuesta «segura» estuvo equivocada: tu confianza y tu acierto van juntos.'
          : `Estuviste seguro y te equivocaste en ${errados} ${errados === 1 ? 'pregunta' : 'preguntas'}: esa es la trampa de la fluidez. Ahí está lo que conviene repasar.`}</p>
        ${e.ojo ? '<p class="v-eti ok">Insignia: Ojo clínico · encontraste el error antes de la revelación</p>' : ''}
        <p class="muestra">GUARDADO EN ESTE NAVEGADOR</p></div></div>
      <ol class="lec-res-lista">${ps.map((p, i) => { const d = e.detalle[i]; return `<li data-ok="${d.correcta ? 'si' : 'no'}"><p><span class="mono">${i + 1}.</span> ${esc(p.enunciado)}</p>
        <p class="lec-veredicto">${d.correcta ? '✓ Correcta' : `✗ La respuesta era: ${esc(texto(p.opciones, p.correcta))}`}${d.confianza === 'seguro' && !d.correcta ? ' · estabas seguro' : ''}</p>
        <p class="lec-retro">${esc(p.retro)}</p></li>`; }).join('')}</ol>
      <div class="lec-pie"><button type="button" class="btn" data-reintentar>Intentar de nuevo</button></div></div>`;
  }
  function cierre(l, id, c, m) {
    const s = de(id), e = s.eval, n = cuenta(id);
    const sig = m < 3 && hay(c, m + 1) ? LECCIONES[`${c}-${m + 1}`] : null;
    return `<div class="lec-cierre"><h3>Cierre del módulo ${l.n}</h3>
      <div class="lec-cierre-fila">
        <div><p class="lec-sub">Al empezar dijiste</p><p class="lec-cifra">${s.calibracion ? `${s.calibracion}/5` : '—'}</p><p>${esc(l.cierre.calibracion)}</p></div>
        <div><p class="lec-sub">En la autoevaluación</p><p class="lec-cifra">${e ? `${e.mejor}/${e.total}` : '—'}</p><p>${e?.mejor >= UMBRAL ? 'Dominio logrado.' : `Aún sin dominio (${UMBRAL} de 5).`}</p></div>
        <div><p class="lec-sub">El módulo</p><p class="lec-cifra">${n === 4 ? '✓' : `${n}/4`}</p><p>${n === 4 ? 'Completo.' : 'Pasos hechos.'}</p></div>
      </div>
      <p class="lec-reflexion">${esc(s.calibracion >= 4 ? l.cierre.siConfiaba : l.cierre.siNo)}</p>
      <p class="lec-pie">${sig ? `<a class="btn lleno" href="#cursos/${c + 1}" data-ir-curso="${c}-${m + 1}">Siguiente: ${sig.n} · ${esc(sig.titulo)} ›</a>` : `<a class="btn lleno" href="#cursos">Volver a Mis cursos ›</a>`}</p></div>`;
  }

  /* ---------- Lo que arma la página del curso (lo llama app.js) ---------- */
  const CUERPOS = { presentacion, lectura, practica, evaluacion };
  function sesiones(c, m) {
    const id = `${c}-${m}`, l = LECCIONES[id], s = de(id);
    const abierta = Math.max(0, PASOS.findIndex(([p]) => !s.pasos[p]));
    return PASOS.map(([p, t], k) => `
      <article class="sesion lec${k === abierta ? ' abierta' : ''}" data-paso="${p}">
        <button aria-expanded="${k === abierta}"><span class="nro">${l.n}.${k + 1}</span>Sesión ${k + 1}: ${t}<span class="lec-hecho"${s.pasos[p] ? '' : ' hidden'} aria-label="hecha">${I(IC.ok, 16)}</span><span class="ch">${I(IC.abajo, 18)}</span></button>
        <div class="cuerpo"><div><div class="in lec-in">${CUERPOS[p](l, id, s)}</div></div></div>
      </article>`).join('');
  }
  function materiales(c, m) {
    const l = LECCIONES[`${c}-${m}`];
    return `<h3>Para qué sirve</h3><p class="lec-uso">${esc(l.uso)}</p>
      <h3>Fuentes de este módulo</h3>
      <div class="lec-fuentes">${l.fuentes.map((f) => `<details><summary><span class="estado-r ${f.estado === 'verificada' ? 'en-línea' : 'pendiente'}">${f.estado === 'verificada' ? 'Verificada' : 'Pendiente'}</span>${esc(f.fuente)}</summary>
        <p>${esc(f.dato)}</p>${f.nota ? `<p class="lec-fnota">${esc(f.nota)}</p>` : ''}${f.enlace ? `<p>${enlace(f.enlace, 'Abrir la fuente')}</p>` : ''}</details>`).join('')}</div>
      <h3>Para seguir</h3><ul><li><a href="#eva">Pregúntale a EVA sobre esto</a></li><li><a href="#laboratorio/${EXP_DE_CURSO[c]}">Experimento del laboratorio: ${esc(EXPERIMENTOS.find((x) => x.id === EXP_DE_CURSO[c]).t)}</a></li></ul>
      <p class="muestra" style="margin:14px 0 0">CONTENIDO REAL · REVISIÓN JURÍDICA PENDIENTE</p>`;
  }
  function actividad(c, m) {
    const id = `${c}-${m}`, l = LECCIONES[id], s = de(id), n = cuenta(id);
    return `<p class="lec-act">Módulo ${l.n}: ${n} de 4 pasos.</p>
      <ol class="lec-pasos">${PASOS.map(([p, t, d], k) => `<li${s.pasos[p] ? ' class="ok"' : ''}><button type="button" data-abrir="${p}"><i aria-hidden="true">${s.pasos[p] ? I(IC.ok, 14) : ''}</i><span>${t}<small>Sesión ${k + 1} · ${d}${s.pasos[p] ? ' · hecha' : ''}</small></span></button></li>`).join('')}</ol>
      <h3>Logro del módulo</h3><p class="lec-uso">${esc(l.logro)}</p>
      ${s.eval?.ojo ? '<p class="v-eti ok">Insignia: Ojo clínico</p>' : ''}
      <button type="button" class="btn ancho" data-borrar>Borrar mis respuestas de este módulo</button>`;
  }

  function montar(c, m) {
    const id = `${c}-${m}`, l = LECCIONES[id], s = de(id), caja = document.querySelector('.sesiones'), lado = document.querySelector('#cont-lado');
    if (!caja) return;
    const q = (sel) => caja.querySelector(sel);
    const ses = (p) => q(`.sesion[data-paso="${p}"]`);
    const aviso = (form, t) => { form.querySelector('[data-aviso]').textContent = t; };
    const refrescarLado = () => { if (document.querySelector('#pest-lado [data-p="act"]')?.getAttribute('aria-selected') === 'true') lado.innerHTML = actividad(c, m); };
    function abrir(p) {
      caja.querySelectorAll('.sesion').forEach((x) => { const si = x.dataset.paso === p; x.classList.toggle('abierta', si); x.firstElementChild.setAttribute('aria-expanded', String(si)); });
      EF.sonar('abre');
      // Espera a que la sesión anterior se pliegue: si no, el destino se mueve mientras la página baja.
      setTimeout(() => ses(p).scrollIntoView({ block: 'start', behavior: EF.quieto ? 'auto' : 'smooth' }), EF.quieto ? 0 : 320);
    }
    function marcar(p, origen) {
      if (s.pasos[p]) return;
      s.pasos[p] = true; guardar();
      ses(p).querySelector('.lec-hecho').hidden = false;
      registrarPasos(cuenta(id), origen);
      refrescarLado();
      const fin = q('[data-cierre]'); if (s.eval) fin.innerHTML = cierre(l, id, c, m);
    }

    /* Presentación */
    const pres = q('.lec-pres');
    function tramo(k, mover) {
      k = Math.max(0, Math.min(l.guion.length - 1, k));
      s.tramo = k; const t = l.guion[k], ultimo = k === l.guion.length - 1;
      const [tipo, datos] = t.v;
      const escena = q('[data-escena]');
      escena.innerHTML = V[tipo](datos, l, id);
      escena.dataset.tipo = tipo;
      if (mover && !EF.quieto) escena.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 200, easing: 'cubic-bezier(.23, 1, .32, 1)' });
      q('[data-voz]').textContent = t.voz;
      q('[data-donde]').textContent = `${k + 1}/${l.guion.length} · ${t.nombre}`;
      q('[data-ant]').disabled = k === 0;
      const sig = q('[data-sig]'); sig.textContent = ultimo ? 'Ir a la lectura ›' : 'Siguiente ›';
      caja.querySelectorAll('[data-tramo]').forEach((b, j) => (j === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
      if (ultimo) marcar('presentacion', sig);
      guardar();
    }
    tramo(s.tramo || 0, false);
    pres.addEventListener('keydown', (e) => {
      if (e.target !== pres) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); tramo(s.tramo + 1, true); } else if (e.key === 'ArrowLeft') { e.preventDefault(); tramo(s.tramo - 1, true); }
    });

    /* Práctica: lo escrito se guarda como borrador a medida que se llena */
    const form = q('[data-practica]'), P = PRACTICA[l.practica.tipo];
    poner(form, s.practica || {});
    const semaforoEnFichas = () => caja.querySelectorAll('[data-mi-sem]').forEach((b) => {
      const v = s.semaforo[b.dataset.miSem]; b.textContent = v ? texto(l.semaforo.marcas, v).toLowerCase() : 'sin marcar';
    });
    const usoIa = () => {
      const o = leer(form), si = form.querySelector('[data-si]'), dec = form.querySelector('[data-declara]');
      if (!si) return;
      si.hidden = o.usoIa !== 'si'; dec.hidden = !o.usoIa; dec.textContent = o.usoIa ? declaracion(o) : '';
    };
    semaforoEnFichas(); usoIa();
    form.addEventListener('input', () => { s.practica = leer(form); guardar(); usoIa(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const o = leer(form), falta = P.falta(o, l.practica);
      if (falta) { aviso(form, falta); return; }
      s.practica = o; guardar();
      aviso(form, P.listo());
      form.querySelector('[type="submit"]').textContent = 'Actualizar';
      form.querySelector('[data-abrir]').hidden = false;
      marcar('practica', form.querySelector('[type="submit"]'));
    });

    /* Autoevaluación */
    const zona = q('[data-eval]');
    const pintarEval = () => {
      zona.innerHTML = s.eval ? resultado(l, id) : formEval(l);
      q('[data-cierre]').innerHTML = s.eval ? cierre(l, id, c, m) : '';
    };
    pintarEval();
    zona.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.target, o = leer(f);
      if (l.evaluacion.preguntas.some((_, i) => !o[`q${i}`] || !o[`s${i}`])) { aviso(f, 'Falta responder alguna pregunta o marcar qué tan seguro estás.'); return; }
      const r = corregir(l, id, o);
      pintarEval();
      const res = q('[data-resultado]');
      if (r.dominio) marcar('evaluacion', res); else { EF.sonar('llega'); refrescarLado(); }
      res.focus({ preventScroll: true });
      res.scrollIntoView({ block: 'start', behavior: EF.quieto ? 'auto' : 'smooth' });
    });

    /* Clics de las cuatro sesiones */
    caja.addEventListener('click', (e) => {
      const b = e.target.closest('button, a'); if (!b) return;
      if (b.dataset.cal) {
        s.calibracion = +b.dataset.cal; guardar(); EF.sonar('clic');
        caja.querySelectorAll('[data-cal]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      } else if ('ant' in b.dataset) { EF.sonar('clic'); tramo(s.tramo - 1, true); } else if ('sig' in b.dataset) {
        if (s.tramo === l.guion.length - 1) abrir('lectura'); else { EF.sonar('clic'); tramo(s.tramo + 1, true); }
      } else if (b.dataset.tramo) { EF.sonar('clic'); tramo(+b.dataset.tramo, true); } else if ('leida' in b.dataset) {
        b.disabled = true; b.textContent = 'Leída'; b.nextElementSibling.hidden = false; marcar('lectura', b);
      } else if (b.dataset.abrir) abrir(b.dataset.abrir);
      else if (b.dataset.copiar) {
        const que = b.dataset.copiar === 'practica' ? P.copia(leer(form), l.practica, l) : P.extra[b.dataset.copiar](l.practica);
        const antes = b.textContent;
        navigator.clipboard?.writeText(que).then(() => { b.textContent = 'Copiado'; setTimeout(() => { b.textContent = antes; }, 2200); }, () => aviso(form, 'No se pudo copiar: selecciona el texto y cópialo a mano.'));
      } else if ('otra' in b.dataset) {
        const filas = form.querySelector('[data-filas]'), n = filas.children.length;
        if (n < 12) { filas.insertAdjacentHTML('beforeend', filaFuente(n)); form.elements.filas.value = n + 1; if (n + 1 >= 12) b.disabled = true; }
      } else if (b.dataset.pista) {
        const i = +b.dataset.pista, pistas = l.evaluacion.preguntas[i].pistas, f = b.closest('form'), usadas = +f.elements[`p${i}`].value;
        if (usadas < pistas.length) {
          f.querySelector(`[data-pistas="${i}"]`).insertAdjacentHTML('beforeend', `<li>${esc(pistas[usadas])}</li>`);
          f.elements[`p${i}`].value = usadas + 1;
          if (usadas + 1 >= pistas.length) { b.disabled = true; b.textContent = 'No quedan pistas'; }
        }
      } else if ('reintentar' in b.dataset) {
        // Lo mejor que se logró no se pierde al reintentar: vuelve con la próxima corrección.
        s.previo = { mejor: s.eval.mejor, ojo: s.eval.ojo };
        s.eval = null; guardar(); pintarEval();
        q('[data-evalform]').scrollIntoView({ block: 'start', behavior: EF.quieto ? 'auto' : 'smooth' });
      }
    });
    caja.addEventListener('change', (e) => {
      const r = e.target.closest('[data-sem]'); if (!r) return;
      s.semaforo[r.dataset.sem] = r.value; guardar(); EF.sonar('clic'); semaforoEnFichas();
    });

    /* La columna «Tu actividad»: abre una sesión o borra las respuestas del módulo */
    lado.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.abrir) abrir(b.dataset.abrir);
      else if ('borrar' in b.dataset && confirm(`¿Borrar tus respuestas del módulo ${l.n}? Se pierden la ficha, el semáforo y el resultado de la autoevaluación.`)) {
        delete estado[id]; guardar(); registrarPasos(0, b); montarCurso();
      }
    });
  }
  // Tras borrar, la página del curso se vuelve a pintar entera (montar es de app.js).
  const montarCurso = () => (typeof window.montar === 'function' ? window.montar('curso', '.sesion, .lado .cont') : location.reload());

  window.LECCION = { hay, cursoReal, pasos: (c, m) => cuenta(`${c}-${m}`), sesiones, materiales, actividad, montar };
})();
