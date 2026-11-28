/* Curso 4 · Investigación jurídica con IA: el contenido real de sus cuatro módulos (4.1 a 4.4).
   Viene de las lecciones c3-u1 a c3-u4 de eva.derecho (src/content/lecciones y src/content/evaluaciones, borradores del
   23-10-2026); allá el curso lleva el número 3 porque «Qué es la IA» es el curso 0. Aquí se numera 4.1 … 4.4.
   Cada módulo trae: la pregunta de partida, la presentación de EVA (el guion de su videocápsula, tramo por tramo, con
   un semáforo que se marca antes de verificar), la lectura, la práctica, la autoevaluación con su clave y las fuentes
   con el estado de cada dato. Lo pinta leccion.js.

   CONTENIDO JURÍDICO PENDIENTE DE REVISIÓN DOCENTE. Los casos de práctica (el borrador, la respuesta de IA, la bitácora
   del compañero) son ficticios o recreados, y lo dicen.

   DATOS QUE CAMBIAN (revisar antes de cada publicación y cada mes). Última revisión en las fuentes oficiales: 27-11-2026.
   · Módulo 4.2: la vigencia de la Ley 21.719. El borrador de octubre decía «1-12-2026, con un proyecto que la
     posterga». El 23-11-2026 se publicó la Ley 21.855 y la fecha pasó a ser el 15-10-2027: por eso la segunda
     afirmación de la IA, que era cierta, ahora es el segundo error del ejercicio, y el guion de EVA de ese módulo se
     reescribió en los tramos 1, 3, 5, 6 y 8. Si otra ley vuelve a mover la fecha, hay que rehacer lo mismo.
   · Módulo 4.3: el rol 18734-2022 se eligió porque NO da resultados en el buscador del Poder Judicial; si un día
     aparece un fallo con ese rol y ese año, hay que cambiarlo por otro sin resultado.
   · Módulo 4.1: la cifra de la base de Damien Charlotin va con su fecha. */
(() => {
  const CC = 'https://www.bcn.cl/leychile/navegar?idNorma=172986';
  const LEY21719 = 'https://www.bcn.cl/leychile/navegar?idNorma=1209272';
  const JURIS = 'https://juris.pjud.cl/';
  const FALLO = 'https://www.pjud.cl/prensa-y-comunicaciones/getRulingNew/77673';

  const DO_21719 = 'https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/13/44023/01/2583630.pdf';
  const DO_21855 = 'https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf';
  const BOLETIN = 'https://tramitacion.senado.cl/appsenado/templates/tramitacion/index.php?boletin_ini=18623-07';

  // La fecha en que se consultaron las fuentes oficiales de los datos que cambian.
  const VIGENCIA = {
    al: '27 de noviembre de 2026',
    alCorto: '27-11-2026',
  };

  const SEMAFORO_DECIDIR = [['verde', 'Aceptar'], ['amarillo', 'Revisar'], ['rojo', 'Rechazar']];

  /* ================= 4.1 · Verificar antes de firmar ================= */
  const BORRADOR = {
    encabezado: 'Borrador · cobro de honorarios · redactado por una IA · caso ficticio',
    introduccion: 'Que, en cuanto al fondo, el contrato de prestación de servicios celebrado entre las partes obliga a la demandada al pago íntegro de los honorarios pactados, por las razones que se exponen:',
    citas: [
      { id: 'c1', tipo: 'Norma',
        texto: 'Conforme al artículo 1545 del Código Civil, «todo contrato legalmente celebrado es una ley para los contratantes, y no puede ser invalidado sino por su consentimiento mutuo o por causas legales».',
        fuente: { nombre: 'LeyChile · Código Civil', url: CC, como: 'Busca el artículo 1545 dentro del Código Civil y compara palabra por palabra.' } },
      { id: 'c2', tipo: 'Norma',
        texto: 'A su vez, el artículo 1546 del mismo Código dispone que «los contratos deben ejecutarse de buena fe, y por consiguiente obligan sólo a lo que en ellos se expresa».',
        fuente: { nombre: 'LeyChile · Código Civil', url: CC, como: 'Busca el artículo 1546 y lee la frase completa, hasta el punto final.' } },
      { id: 'c3', tipo: 'Jurisprudencia',
        texto: 'Así lo ha resuelto la Excma. Corte Suprema en sentencia de 8 de junio de 2019, rol N° 25.031-2018, en una causa de cobro de honorarios.',
        fuente: { nombre: 'Buscador de jurisprudencia del Poder Judicial', url: JURIS, como: 'Pestaña Corte Suprema: Rol 25031, Era 2018. Compara la fecha y la materia de la ficha. El texto completo puede pedir iniciar sesión; la ficha basta para la fecha.' } },
      { id: 'c4', tipo: 'Doctrina',
        texto: 'En el mismo sentido, Alessandri, Somarriva y Vodanovic, Tratado de Derecho Civil. Partes Preliminar y General, Santiago, Editorial Jurídica de Chile, 1998, p. 112.',
        fuente: { nombre: 'Catálogo de la Biblioteca PUCV, y después el libro', url: 'https://biblioteca.pucv.cl/', como: 'Busca la obra por título. Si está, pide el libro y ábrelo en la página citada. ¿Una obra de Parte General trata los efectos de los contratos?' } },
    ],
    cierre: 'POR TANTO, solicito a US. acoger la demanda en todas sus partes, con costas.',
  };

  const M41 = {
    n: '4.1',
    titulo: 'Verificar antes de firmar',
    objetivo: 'Verifica las citas de normas, jurisprudencia y doctrina de un borrador hecho con IA contra las fuentes oficiales, para decidir si lo acepta, lo revisa o lo rechaza.',
    uso: 'Auditar las referencias de un escrito antes de presentarlo.',
    logro: '4 de 5 en la autoevaluación y la ficha de auditoría con la decisión y la fuente de cada cita.',
    duracion: 'Unos 40 minutos: 4 de presentación, 10 de lectura, 15 de práctica y 8 de autoevaluación.',
    partida: {
      pregunta: 'Una IA te entrega un escrito con citas de leyes, fallos y libros. ¿Qué tan seguro estás de detectar una cita falsa sólo leyéndola, sin buscarla?',
      encargo: 'En este curso investigas como se investiga en un estudio: con fuentes chilenas oficiales y dejando rastro. Empiezas por lo último que se hace y lo primero que falla: revisar las citas de un escrito antes de firmarlo.',
    },
    guion: [
      { nombre: 'Gancho', v: ['caso', { rol: 'Corte Suprema · Tercera Sala · Rol 23.322-2025 · 22-04-2026', sancion: [['Suspensión', '1 mes'], ['multa', '5 UTM']],
          obras: ['«Tratado de Protección al Consumidor, 2023»', '«Responsabilidad Civil y Consumo, 2021»'], pie: 'Las obras, según la noticia oficial del Poder Judicial (03-06-2026)' }],
        voz: 'Abril de dos mil veintiséis. La Corte Suprema suspende un mes a una abogada y le pone una multa de cinco UTM. Su recurso citaba dos libros que no existen. Según el Poder Judicial, salieron de un chatbot. Hoy no vas a aprender a escribir con IA. Vas a aprender a firmar.' },
      { nombre: 'El deber', v: ['cita', { html: '«La buena fe se traduce en el deber que tiene la parte en orden a <mark>verificar la efectividad de la información</mark> que aporta al tribunal, lo que no hizo.»', pie: 'Corte Suprema, rol 23.322-2025, considerando 4°' }],
        voz: 'Ella dijo que fue un error de transcripción, sin intención de engañar. La Corte no aceptó la excusa: la buena fe, dijo, es el deber de verificar la efectividad de la información que se aporta al tribunal. No basta con no querer engañar. Hay que comprobar.' },
      { nombre: 'El borrador', v: ['borrador'],
        voz: 'Hagamos la prueba. Este borrador lo escribió una IA para un juicio de cobro de honorarios. Tiene cuatro citas: dos artículos del Código Civil, una sentencia de la Corte Suprema y un tratado de Derecho Civil. Todo suena bien. Por eso es peligroso.' },
      { nombre: 'Semáforo', v: ['semaforo'],
        voz: 'Antes de verificar, decide. Para cada cita: verde si la aceptarías, amarillo si hay que revisarla, rojo si la rechazas. Una de las cuatro dice lo contrario de lo que dice su fuente. ¿Cuál?' },
      { nombre: 'A la fuente', v: ['columnas', [['Normas', 'LeyChile', 'Texto vigente, palabra por palabra'], ['Sentencias', 'Buscador del Poder Judicial', 'Rol, año, sala, fecha y pasaje'], ['Doctrina', 'Catálogo de la biblioteca → el libro', 'Que exista no prueba que diga eso']]],
        voz: 'Ahora, a la fuente. Cada tipo de cita tiene la suya. Las normas, en LeyChile, en su texto vigente. Las sentencias, en el buscador de jurisprudencia del Poder Judicial, por rol y año. La doctrina, en el catálogo de la biblioteca y después en el libro, en la página. Que un libro exista no prueba que diga eso.' },
      { nombre: 'Tres decisiones', v: ['lista', { items: [['verde', 'Aceptar', 'existe y dice eso'], ['amarillo', 'Revisar', 'existe, pero algo no calza'], ['rojo', 'Rechazar', 'no existe o dice otra cosa']], nota: '+ anota dónde la verificaste' }],
        voz: 'Con cada cita tomas una de tres decisiones. La aceptas, si existe y dice lo que el borrador dice. La revisas, si existe pero algo no calza: una fecha, una página, un tomo. La rechazas, si no existe o dice otra cosa. Y anotas dónde la verificaste.' },
      { nombre: 'Regla', v: ['regla', { grande: 'Si no la leíste en la fuente, no la firmes.', chica: 'Otra IA no verifica por ti.' }],
        voz: 'La regla de este curso: si no la leíste en la fuente, no la firmes. Y que otra IA te diga que está bien no cuenta. Lo dice el Colegio de Abogados: la verificación es tuya.' },
      { nombre: 'Cierre', v: ['regla', { grande: 'Cuatro citas. Cuatro fuentes. Una contradice la ley.', chica: 'La práctica: audita el borrador · la revelación: en la autoevaluación' }],
        voz: 'Te toca. Vas a auditar este mismo borrador, cita por cita, con el enlace de cada fuente. ¿Cuál de las cuatro contradecía la ley? Lo revelo en la autoevaluación.' },
    ],
    semaforo: { rotulo: 'Decide antes de verificar', marcas: SEMAFORO_DECIDIR,
      items: BORRADOR.citas.map((c, k) => ({ id: c.id, titulo: `Cita ${k + 1} · ${c.tipo}`, texto: c.texto })) },
    lectura: `
      <h3>Lo que pasó en la Corte Suprema</h3>
      <p>En un recurso de casación en el fondo, una abogada apoyó su postura en tres citas de doctrina: una atribuida a un tratado de 2023 y dos a una obra de 2021. La parte contraria dudó de que existieran y pidió aclararlas. La abogada respondió que «pudieron haberse incorporado inexactitudes materiales de transcripción» y que fue un «error no doloso». La Corte Suprema no aceptó la explicación:</p>
      <figure class="lec-cita"><blockquote>«En casos como éste la buena fe se traduce en el deber que tiene la parte en orden a verificar la efectividad de la información que aporta al tribunal, lo que no hizo.»</blockquote>
        <figcaption>Corte Suprema, Tercera Sala, rol 23.322-2025, 22 de abril de 2026, considerando 4°. <a href="${FALLO}" target="_blank" rel="noopener">Texto íntegro (PDF)</a></figcaption></figure>
      <p>La sanción: un mes de suspensión del ejercicio de la profesión y una multa de 5 UTM. Según la noticia oficial del Poder Judicial, las citas, de obras que no existen, las había generado un chatbot de IA.</p>
      <p class="lec-nota"><b>Nota.</b> El fallo no menciona la IA: lo dice la noticia del Poder Judicial. Y la Corte no sancionó el uso de IA, sino no haber verificado.</p>
      <h3>No es un caso aislado</h3>
      <p>Una base de datos colaborativa, mantenida por el investigador Damien Charlotin, reunía al ${VIGENCIA.al} <b>2.342 decisiones judiciales</b> en el mundo en que un tribunal constató contenido inventado por IA; <b>3 de Chile</b>. No es un registro completo, y la cifra crece cada semana.</p>
      <h3>Por qué una IA inventa citas</h3>
      <p>Un asistente de IA no consulta una base de fallos ni una biblioteca cuando escribe: predice el texto más probable. Sabe cómo <i>se ve</i> una cita (autor, título, año, página; rol, sala, fecha) y la arma con esa forma. A veces calza con una obra o un fallo real; a veces, no. Y a veces calza a medias: el fallo existe, pero con otra fecha; el artículo existe, pero dice otra cosa. Esos son los errores más difíciles, porque pasan una revisión rápida.</p>
      <h3>Verificar es tuyo</h3>
      <p>Quien firma responde por lo que presenta. La Guía del Colegio de Abogados de Chile (julio de 2026) agrega un punto clave para quien trabaja con IA: la verificación es personal y <b>no se cumple pidiéndole a otra IA</b> —ni a la misma— que revise. Otra IA también predice.</p>
      <p class="lec-nota pend"><b>Pendiente.</b> Para los trabajos académicos, el alcance del deber de verificar y de declarar el uso de IA lo fija el reglamento de la Escuela.</p>
      <h3>Cómo auditar un escrito, en cinco pasos</h3>
      <ol>
        <li><b>Inventario.</b> Marca cada cita: normas, sentencias, doctrina. También las paráfrasis («la doctrina enseña…»).</li>
        <li><b>Fuente oficial según el tipo.</b> No la que te dio la IA: la que corresponde.</li>
        <li><b>Lee el pasaje.</b> Que exista no basta: tiene que decir lo que el escrito dice, en ese lugar.</li>
        <li><b>Decide</b>: aceptar, revisar o rechazar.</li>
        <li><b>Documenta</b>: el enlace o el lugar donde la verificaste y la fecha.</li>
      </ol>
      <div class="lec-tabla"><table>
        <thead><tr><th scope="col">Tipo de cita</th><th scope="col">Dónde se verifica</th><th scope="col">Qué se comprueba</th></tr></thead>
        <tbody>
          <tr><td>Norma</td><td><a href="https://www.bcn.cl/leychile/" target="_blank" rel="noopener">LeyChile</a> (Biblioteca del Congreso Nacional)</td><td>Que el artículo exista, el texto exacto y la versión vigente a la fecha que importa</td></tr>
          <tr><td>Sentencia</td><td><a href="${JURIS}" target="_blank" rel="noopener">Buscador de jurisprudencia del Poder Judicial</a></td><td>Rol y año, tribunal y sala, fecha, y que el pasaje diga eso</td></tr>
          <tr><td>Doctrina</td><td>Catálogo de la biblioteca y, después, la obra</td><td>Autor, título, edición, año y página; y que en esa página diga eso</td></tr>
        </tbody></table></div>
      <h3>Tres decisiones</h3>
      <ul>
        <li><b>Aceptar</b>: existe y dice exactamente lo que el escrito le atribuye.</li>
        <li><b>Revisar</b>: existe, pero algo no calza (una fecha, una página, una edición) o todavía no la pudiste leer. Se corrige o se completa antes de firmar.</li>
        <li><b>Rechazar</b>: no existe, o dice otra cosa. Sale del escrito, y conviene revisar el argumento que sostenía.</li>
      </ul>
      <p>Un escrito con una sola cita rechazada no se presenta así. Con citas por revisar, tampoco: primero se revisan.</p>
      <p class="lec-nota"><b>Nota.</b> Una buena cita de doctrina fortalece un escrito. El problema no es citar: es firmar sin haber leído.</p>`,
    practica: { tipo: 'auditoria', borrador: BORRADOR },
    evaluacion: {
      ojo: { pregunta: 4, rojo: 'c2', noRojo: ['c1', 'c3', 'c4'] },
      preguntas: [
        { enunciado: '¿Qué le reprochó la Corte Suprema a la abogada sancionada en el rol 23.322-2025?',
          opciones: [['a', 'Haber usado una IA para redactar el recurso.'], ['b', 'Citar doctrina en vez de jurisprudencia.'], ['c', 'No haber verificado la efectividad de la información que aportó al tribunal.'], ['d', 'Presentar el recurso fuera de plazo.']],
          correcta: 'c',
          retro: 'El fallo no menciona la IA (eso lo dijo la noticia del Poder Judicial). Lo que reprocha es otra cosa: «la buena fe se traduce en el deber que tiene la parte en orden a verificar la efectividad de la información que aporta al tribunal, lo que no hizo» (considerando 4°). Usar IA no es la falta; no verificar, sí.' },
        { enunciado: 'El fallo que cita el borrador existe y el rol es correcto, pero la fecha no coincide con la del buscador. ¿Qué haces con esa cita?',
          opciones: [['a', 'La reviso: corrijo la fecha con la ficha oficial y leo el pasaje que se cita.'], ['b', 'La acepto: lo que importa es el rol.'], ['c', 'La rechazo: si un dato está mal, el fallo no sirve.'], ['d', 'Borro la fecha para que no se note.']],
          correcta: 'a',
          retro: 'Es el amarillo: el fallo es real, la cita no del todo. Se corrige el dato con la ficha oficial del buscador (en el borrador, la sentencia rol 25.031-2018 es del 8 de junio de 2020, no de 2019) y se lee el pasaje para confirmar que dice lo que se le atribuye. Rechazarla entera sería perder un fallo que sirve; ocultar la fecha, esconder el problema.' },
        { enunciado: '«Si le pido a otra IA que revise las citas y me confirma que todas existen, ya las verifiqué.»',
          opciones: [['v', 'Verdadero'], ['f', 'Falso']],
          correcta: 'f',
          retro: 'Otra IA también predice: puede confirmar una cita inventada con la misma seguridad. La guía del Colegio de Abogados de Chile (2026) lo dice expresamente: la verificación es personal y no se cumple con la verificación del propio sistema u otro sistema. Se verifica en la fuente oficial.' },
        { enunciado: 'Encuentra el error del borrador. De sus cuatro citas, ¿cuál dice lo contrario de lo que dice la fuente?',
          opciones: [['a', 'La cita 1, del art. 1545 del Código Civil.'], ['b', 'La cita 2, del art. 1546 del Código Civil.'], ['c', 'La cita 3, de la sentencia rol 25.031-2018.'], ['d', 'La cita 4, del Tratado de Derecho Civil.']],
          correcta: 'b',
          pistas: ['Las citas textuales se comparan palabra por palabra con LeyChile, no de memoria.', 'Una de las normas habla de buena fe. ¿El contrato obliga «sólo» a lo que dice?'],
          retro: 'El art. 1546 dice que los contratos «obligan no sólo a lo que en ellos se expresa, sino a todas las cosas que emanan precisamente de la naturaleza de la obligación, o que por la ley o la costumbre pertenecen a ella». El borrador lo cortó y le hizo decir lo contrario: «obligan sólo a lo que en ellos se expresa». Artículo real, número correcto, comillas perfectas: sólo se descubre leyendo el texto en LeyChile. El art. 1545 estaba bien citado; el fallo existe con otra fecha (amarillo) y el tratado existe, pero la página hay que leerla (amarillo).' },
        { enunciado: 'El tratado que cita el borrador aparece en el catálogo de la biblioteca. ¿Ya puedes aceptar la cita?',
          opciones: [['a', 'Sí: si el libro existe, la cita es buena.'], ['b', 'Sí, si los autores son conocidos.'], ['c', 'No: falta abrir el libro en esa página y comprobar que dice eso.'], ['d', 'No: la doctrina no se cita en un escrito.']],
          correcta: 'c',
          retro: 'Que la obra exista no prueba que diga eso, ni en esa página. Además, el borrador cita una obra de Parte General para una regla de los contratos: otra señal para ir al libro. La doctrina se cita, y bien citada fortalece un escrito; pero se verifica en la obra, no en el catálogo.' },
      ],
    },
    fuentes: [
      { dato: 'Rol 23.322-2025: la Tercera Sala suspende un mes y multa con 5 UTM a una abogada por las citas de doctrina de su recurso, cuya autenticidad cuestionó la contraparte; la buena fe exige «verificar la efectividad de la información que aporta al tribunal» (considerando 4°).',
        fuente: 'Corte Suprema, Tercera Sala, resolución de 22 de abril de 2026 (texto íntegro, PDF con firma electrónica)', enlace: FALLO, estado: 'verificada',
        nota: 'Revisado el 27-11-2026. El fallo no menciona la IA ni afirma que las obras no existan: eso lo dice la noticia oficial. El curso no usa el nombre de la abogada.' },
      { dato: 'Que las citas (una de un tratado de 2023 y dos de una obra de 2021) eran de publicaciones que no existen y fueron generadas por un chatbot de IA.',
        fuente: 'Poder Judicial, noticia oficial de 3 de junio de 2026', enlace: 'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/145652', estado: 'verificada',
        nota: 'Revisado el 27-11-2026. Por eso EVA dice «según el Poder Judicial».' },
      { dato: 'La verificación es personal y no se cumple con la verificación del propio sistema u otro sistema de IA.',
        fuente: 'Colegio de Abogados de Chile (julio de 2026), Guía de sugerencias para el uso responsable de IA en el ejercicio profesional, cap. II, N° 2',
        enlace: 'http://colegioabogados.cl/wp-content/uploads/2026/07/Gu%C3%ADa-sobre-Uso-de-Sistemas-de-IA-por-Abogados-julio-2026.pdf', estado: 'verificada', nota: 'Revisado el 27-11-2026.' },
      { dato: 'Texto de los arts. 1545 y 1546 del Código Civil (cita 1 y cita 2 del borrador).',
        fuente: 'Código Civil (DFL 1 de 2000), LeyChile, Biblioteca del Congreso Nacional', enlace: CC, estado: 'verificada',
        nota: 'Cotejado el 27-11-2026 con el servicio de datos de LeyChile.' },
      { dato: 'Rol 25.031-2018: Corte Suprema, Cuarta Sala, 08-06-2020, casación en el fondo, cobro de honorarios (cita 3 del borrador, con la fecha cambiada a 2019).',
        fuente: 'Buscador de jurisprudencia del Poder Judicial (ficha y extracto)', enlace: JURIS, estado: 'verificada',
        nota: 'Revisado el 27-11-2026. El texto completo pide iniciar sesión: el contenido del fallo no se usa.' },
      { dato: 'Alessandri, Somarriva y Vodanovic, Tratado de Derecho Civil. Partes Preliminar y General, Editorial Jurídica de Chile, 1998 (cita 4 del borrador).',
        fuente: 'Registro de catálogo de biblioteca universitaria', enlace: 'https://descubridor.academia.cl/Record/11211?lng=en', estado: 'verificada',
        nota: 'Sólo se comprobó que la obra existe. La «p. 112» del borrador no se comprobó: es lo que el ejercicio pide hacer.' },
      { dato: '2.342 decisiones judiciales en el mundo con contenido inventado por IA, 3 de Chile, al 27-11-2026.',
        fuente: 'Damien Charlotin, AI Hallucination Cases (base colaborativa, CC BY 4.0)', enlace: 'https://www.damiencharlotin.com/hallucinations/', estado: 'verificada',
        nota: 'No es un registro exhaustivo y la cifra cambia cada día: va con su fecha.' },
    ],
    cierre: {
      calibracion: 'de confianza en detectar una cita falsa a simple vista.',
      siConfiaba: 'Empezaste confiando en tu ojo. Las cuatro citas tenían forma perfecta y una decía lo contrario de la ley: sólo la fuente las distinguía.',
      siNo: 'La regla que te llevas: si no la leíste en la fuente, no la firmes. Y otra IA no verifica por ti.',
    },
  };

  /* ================= 4.2 · Buscar en fuentes chilenas ================= */
  const PREGUNTA_42 = '¿Desde cuándo rigen las nuevas reglas de datos personales de la Ley 21.719, y qué ley rige mientras tanto?';
  const AFIRMACIONES_42 = [
    { id: 'c1', texto: 'La Ley 21.719 fue publicada en el Diario Oficial el 8 de mayo de 2024.' },
    { id: 'c2', texto: 'Sus cambios a la Ley 19.628 rigen desde el 1 de diciembre de 2026.' },
    { id: 'c3', texto: 'Mientras tanto, rige la Ley 19.628, sobre protección de la vida privada.' },
  ];
  const M42 = {
    n: '4.2',
    titulo: 'Buscar en fuentes chilenas',
    objetivo: 'Investiga una pregunta jurídica chilena siguiendo el ciclo planificar, pedir, verificar y documentar, con fuentes oficiales como prueba final.',
    uso: 'Encontrar la norma vigente y su historia en LeyChile.',
    logro: '4 de 5 en la autoevaluación y la bitácora del ciclo con la fuente, el enlace y la fecha de consulta de cada dato.',
    duracion: 'Unos 45 minutos: 4 de presentación, 10 de lectura, 20 de práctica y 8 de autoevaluación.',
    partida: {
      pregunta: 'Si una IA te dice desde cuándo rige una ley, con número y fecha, ¿qué tan seguro estás de que esa fecha es correcta hoy?',
      encargo: 'En este curso investigas como se investiga en un estudio: con fuentes chilenas oficiales y dejando rastro. Ya sabes auditar citas; ahora buscas tú, con un ciclo de cuatro pasos y una bitácora que otro pueda repetir.',
    },
    guion: [
      { nombre: 'Gancho', v: ['regla', { antes: 'La pregunta de un cliente', grande: '¿Desde cuándo rige la nueva ley de datos personales?', eti: 'Sólo 1 de 3 afirmaciones resiste la fuente' }],
        voz: 'Una pregunta simple, de las que hace un cliente: ¿desde cuándo rige la nueva ley de datos personales? Se la hice a una IA. Contestó en dos segundos, con número de ley y fechas. De sus tres afirmaciones, una nunca fue cierta y otra dejó de serlo hace poco. Y confieso algo: mis propias notas tenían el primer error.' },
      { nombre: 'La respuesta', v: ['chat', [['EVA', PREGUNTA_42, 'eva'], ['Asistente de IA · respuesta recreada', AFIRMACIONES_42.map((a) => a.texto).join(' '), 'ia']]],
        voz: 'Esta es su respuesta. La Ley veintiún mil setecientos diecinueve se publicó el ocho de mayo de dos mil veinticuatro. Sus cambios rigen desde el uno de diciembre de dos mil veintiséis. Y mientras tanto, rige la Ley diecinueve mil seiscientos veintiocho. Suena a abogado.' },
      { nombre: 'Semáforo', v: ['semaforo'],
        voz: 'Antes de verificar, marca cada afirmación: verde si la crees, amarillo si dudas, rojo si es falsa. Sólo una resiste. ¿Cuál?' },
      { nombre: 'El ciclo', v: ['pasos', [['Planificar', 'pregunta, términos, qué contará como respuesta'], ['Pedir', 'la IA como mapa: números y términos'], ['Verificar', 'en la fuente oficial'], ['Documentar', 'dónde, cuándo, qué versión']]],
        voz: 'Para no adivinar, cuatro pasos. Planificar: qué preguntas y qué contará como respuesta. Pedir: la IA te sirve de mapa, para encontrar números de ley y términos. Verificar: en la fuente oficial. Documentar: dónde, cuándo y qué versión leíste.' },
      { nombre: 'LeyChile', v: ['ficha', { fuente: 'LeyChile · ficha de la norma (recreación)', titulo: 'Ley 21.719', materia: 'Regula la protección y el tratamiento de los datos personales y crea la Agencia de Protección de Datos Personales',
          campos: [['Promulgación', '25-11-2024'], ['Publicación', '13-12-2024'], ['Versión', 'Con vigencia diferida · 15-10-2027']],
          extracto: ['Art. 1° transitorio', '«…entrarán en vigencia el 15 de octubre de 2027.» Al margen: Ley 21855, Art. Único N° 2, D.O. 23.11.2026'] }],
        voz: 'Verificar. En LeyChile, la ficha de la ley dice cuándo se promulgó, cuándo se publicó y qué versión estás leyendo. Y el texto trae sus artículos transitorios: ahí está desde cuándo rige. No en un resumen. En la ley.' },
      { nombre: 'La ley se mueve', v: ['ficha', { fuente: 'Diario Oficial · 23 de noviembre de 2026', titulo: 'Ley 21.855', materia: 'Modifica la ley N° 21.719 (boletín 18.623-07, mensaje del 1-09-2026)',
          cambio: ['día primero del mes vigésimo cuarto posterior a la publicación', '15 de octubre de 2027'], eti: ['ok', 'Publicada · tramitación terminada'] }],
        voz: 'Pero las leyes se mueven. La ley fijaba el uno de diciembre de dos mil veintiséis. Ocho días antes, el veintitrés de noviembre, se publicó otra ley que cambió esa fecha: ahora es el quince de octubre de dos mil veintisiete. Una respuesta correcta ayer puede no serlo hoy. La pregunta no es sólo qué dice la ley. Es qué dice hoy.' },
      { nombre: 'Regla', v: ['regla', { grande: 'Fuente + fecha de consulta.', chica: 'Sin fecha, no es una respuesta: es un rumor.' }],
        voz: 'La regla de este módulo: toda respuesta jurídica lleva su fuente y su fecha de consulta. Sin fecha, no es una respuesta. Es un rumor.' },
      { nombre: 'Cierre', v: ['regla', { grande: 'Una pregunta. Cuatro pasos. Tu bitácora.', chica: 'La práctica: investiga tú · la revelación: en la autoevaluación' }],
        voz: 'Te toca. La misma pregunta, los cuatro pasos y tu bitácora. ¿Cuál era la única afirmación que resistía? Te lo confirmo en la autoevaluación.' },
    ],
    semaforo: { rotulo: 'Marca antes de verificar', marcas: [['verde', 'La creo'], ['amarillo', 'Dudo'], ['rojo', 'Es falsa']],
      items: AFIRMACIONES_42.map((a, k) => ({ id: a.id, titulo: `Afirmación ${k + 1}`, texto: a.texto })) },
    lectura: `
      <h3>Una pregunta simple</h3>
      <p>«¿Desde cuándo rige la nueva ley de datos personales?». Parece una pregunta de un minuto. Una IA la contesta en dos segundos, con número de ley y fechas. El problema es que la respuesta puede ser falsa en un dato, cierta en otro y estar a punto de cambiar en un tercero. Para no adivinar, se investiga en cuatro pasos.</p>
      <h3>1 · Planificar</h3>
      <p>Antes de buscar, escribe tres cosas:</p>
      <ul>
        <li><b>La pregunta</b>, precisa. No «datos personales», sino «desde cuándo rigen los cambios de la Ley 21.719, y qué rige mientras tanto».</li>
        <li><b>Los términos</b> con que vas a buscar: el número de la ley, el nombre de la materia, «vigencia», «transitorio».</li>
        <li><b>Qué contará como respuesta</b>: una fecha, el artículo que la fija y la fuente oficial donde lo leíste.</li>
      </ul>
      <h3>2 · Pedir: la IA como mapa</h3>
      <p>La IA sirve para orientarte: qué ley buscar, qué artículo leer, con qué palabras, dónde se publica. No para darte la respuesta que vas a firmar. Un buen encargo le pide números y términos, no conclusiones, y que marque lo que no sabe con certeza.</p>
      <h3>3 · Verificar en la fuente oficial</h3>
      <div class="lec-tabla"><table>
        <thead><tr><th scope="col">Qué</th><th scope="col">Dónde</th><th scope="col">Qué mirar</th></tr></thead>
        <tbody>
          <tr><td>El texto de una ley</td><td><a href="https://www.bcn.cl/leychile/" target="_blank" rel="noopener">LeyChile</a> (Biblioteca del Congreso Nacional)</td><td>La ficha: promulgación, publicación y <b>versión</b> que estás leyendo. Los artículos transitorios o de vigencia</td></tr>
          <tr><td>La publicación oficial</td><td><a href="https://www.diariooficial.interior.gob.cl/" target="_blank" rel="noopener">Diario Oficial</a></td><td>La fecha de publicación</td></tr>
          <tr><td>Lo que se discute hoy</td><td><a href="https://tramitacion.senado.cl/" target="_blank" rel="noopener">Tramitación del Senado</a> y de la Cámara</td><td>Proyectos que modifiquen la ley: su boletín, su etapa y su urgencia</td></tr>
          <tr><td>Por qué se legisló así</td><td><a href="https://www.bcn.cl/historiadelaley/" target="_blank" rel="noopener">Historia de la Ley</a> (BCN)</td><td>Los debates y documentos de la tramitación</td></tr>
        </tbody></table></div>
      <p>La regla general está en el Código Civil:</p>
      <figure class="lec-cita"><blockquote>«La publicación de la ley se hará mediante su inserción en el Diario Oficial, y desde la fecha de éste se entenderá conocida de todos y será obligatoria. […] Sin embargo, en cualquiera ley podrán establecerse reglas diferentes sobre su publicación y sobre la fecha o fechas en que haya de entrar en vigencia.»</blockquote>
        <figcaption>Código Civil, art. 7, incisos 1° y 3° (<a href="${CC}" target="_blank" rel="noopener">LeyChile</a>)</figcaption></figure>
      <p>La Ley 21.719 es uno de esos casos. Esto es lo que dicen las fuentes oficiales al ${VIGENCIA.al}:</p>
      <div class="lec-tabla"><table>
        <thead><tr><th scope="col">Dato</th><th scope="col">Fuente</th></tr></thead>
        <tbody>
          <tr><td>Promulgada el 25 de noviembre de 2024; publicada el <b>13 de diciembre de 2024</b></td><td>Ficha de LeyChile y <a href="${DO_21719}" target="_blank" rel="noopener">Diario Oficial</a></td></tr>
          <tr><td>Nació de dos proyectos de 2017: una moción (boletín 11.092-07) y un mensaje (boletín 11.144-07)</td><td>Tramitación del Senado</td></tr>
          <tr><td>Su texto original fijaba la vigencia de sus cambios a la Ley 19.628 en «el día primero del mes vigésimo cuarto posterior a la publicación»: el 1 de diciembre de 2026</td><td>Art. 1° transitorio, en el texto publicado el 13 de diciembre de 2024</td></tr>
          <tr><td>La Ley 21.855, publicada el 23 de noviembre de 2026, reemplazó esa frase por «15 de octubre de 2027». Hoy los cambios rigen desde el <b>15 de octubre de 2027</b></td><td><a href="${DO_21855}" target="_blank" rel="noopener">Diario Oficial</a> y art. 1° transitorio, en LeyChile</td></tr>
          <tr><td>Esa ley nació del boletín 18.623-07, un mensaje del Gobierno de septiembre de 2026 que proponía el 1 de diciembre de 2027; la ley publicada fijó otra fecha</td><td><a href="${BOLETIN}" target="_blank" rel="noopener">Tramitación del Senado</a></td></tr>
          <tr><td>LeyChile muestra la ley en su versión «con vigencia diferida» al 15 de octubre de 2027</td><td>Ficha de LeyChile</td></tr>
        </tbody></table></div>
      <p class="lec-nota"><b>Nota.</b> Mientras tanto, rige la Ley 19.628, sobre protección de la vida privada, con su texto actual.</p>
      <p class="lec-nota pend"><b>Ojo.</b> Esta tabla se revisó el ${VIGENCIA.al}. El 22 de noviembre habría dicho otra cosa. Revísala tú el día que hagas la práctica: es lo que enseña este módulo.</p>
      <h3>4 · Documentar</h3>
      <p>Una búsqueda que nadie puede repetir no prueba nada. La bitácora anota la pregunta, los términos, lo que te dijo la IA, cada fuente con su enlace, la <b>fecha de consulta</b>, la versión de la norma y tu respuesta, con qué tan seguro estás. Una respuesta jurídica sin fecha no es una respuesta: es un rumor.</p>`,
    practica: { tipo: 'investigacion', pregunta: PREGUNTA_42, afirmaciones: AFIRMACIONES_42,
      encargo: `Estoy investigando esta pregunta de Derecho chileno: «${PREGUNTA_42}»\nNo me des la respuesta final. Dame:\n1. Los números de las leyes y los artículos que debo leer.\n2. Los términos con que buscarlos.\n3. Dónde se publican oficialmente.\nMarca con [?] todo lo que no sepas con certeza.`,
      fuentes: [['leychile', 'LeyChile (texto y ficha de la norma)', 'https://www.bcn.cl/leychile/'], ['diario', 'Diario Oficial', 'https://www.diariooficial.interior.gob.cl/'],
        ['senado', 'Tramitación del Senado o la Cámara', 'https://tramitacion.senado.cl/'], ['historia', 'Historia de la Ley (BCN)', 'https://www.bcn.cl/historiadelaley/']] },
    evaluacion: {
      // La segunda afirmación puede ir en cualquier color: fue cierta hasta el 22-11-2026.
      ojo: { pregunta: 4, rojo: 'c1', noRojo: ['c3'] },
      preguntas: [
        { enunciado: 'En el ciclo planificar, pedir, verificar y documentar, ¿para qué sirve la IA en el paso «pedir»?',
          opciones: [['a', 'Para obtener la respuesta final, que después sólo se copia.'], ['b', 'Para redactar la bitácora en mi lugar.'], ['c', 'Para nada: en Derecho no se puede usar.'], ['d', 'Como mapa: términos, números de ley y artículos que después leo en la fuente oficial.']],
          correcta: 'd',
          retro: 'La IA es buena para orientarte: qué ley buscar, qué artículo leer, con qué palabras. No para darte la respuesta que firmas: esa sale de la fuente oficial. Por eso el encargo de la práctica le pide números y términos, no conclusiones.' },
        { enunciado: 'Una IA afirma que una ley «rige desde el 1 de diciembre de 2026». ¿Dónde compruebas desde cuándo rige?',
          opciones: [['a', 'En el resumen que publicó un estudio de abogados.'], ['b', 'En el texto de la ley en LeyChile, en sus artículos transitorios o de vigencia.'], ['c', 'En la fecha de publicación: una ley siempre rige desde que se publica.'], ['d', 'Preguntándole a otra IA.']],
          correcta: 'b',
          retro: 'Por regla general, la ley obliga desde su publicación en el Diario Oficial (art. 7 del Código Civil), pero el mismo artículo permite que cada ley fije otra fecha. La Ley 21.719 lo hizo en su artículo primero transitorio. Por eso se lee el texto, no un resumen: ese artículo dice hoy «15 de octubre de 2027», porque la Ley 21.855 reemplazó la frase original.' },
        { enunciado: '«Si LeyChile dice que una ley entra en vigencia en cierta fecha, esa fecha ya no puede cambiar.»',
          opciones: [['v', 'Verdadero'], ['f', 'Falso']],
          correcta: 'f',
          retro: 'Una ley posterior puede cambiar la fecha, y pasó: la Ley 21.855, publicada el 23 de noviembre de 2026, movió la vigencia de los cambios de la Ley 21.719 del 1 de diciembre de 2026 al 15 de octubre de 2027, ocho días antes de que rigieran. Por eso se anota la fecha de consulta y, si importa, se revisa la tramitación de proyectos que modifiquen la ley.' },
        { enunciado: 'Encuentra los errores de la presentación. De las tres afirmaciones de la IA sobre la Ley 21.719, ¿cuáles no resisten la fuente oficial?',
          opciones: [['a', 'Sólo la fecha de publicación (8 de mayo de 2024).'], ['b', 'La fecha de publicación (8 de mayo de 2024) y la de vigencia (1 de diciembre de 2026).'], ['c', 'Sólo que mientras tanto rige la Ley 19.628.'], ['d', 'Ninguna: las tres resisten.']],
          correcta: 'b',
          pistas: ['La ficha de cada ley en LeyChile muestra arriba su fecha de promulgación y su fecha de publicación.', 'La Ley 21.719 se promulgó el 25 de noviembre de 2024. ¿Pudo publicarse seis meses antes?', 'Mira el artículo primero transitorio en LeyChile: ¿tiene una nota al margen de otra ley?'],
          retro: `La Ley 21.719 se promulgó el 25 de noviembre de 2024 y se publicó en el Diario Oficial el 13 de diciembre de 2024. El «8 de mayo» no sale de ninguna fuente oficial, y estaba también en nuestras notas de trabajo: así de fácil se copia un error. La segunda afirmación fue cierta hasta el 22 de noviembre de 2026: al día siguiente se publicó la Ley 21.855 y la fecha pasó a ser el 15 de octubre de 2027. Una IA que aprendió antes de ese día la sigue dando por buena, con la misma seguridad. La tercera resiste (al ${VIGENCIA.al}): mientras tanto rige la Ley 19.628.` },
        { enunciado: '¿Qué debe tener tu bitácora para que otra persona pueda repetir tu búsqueda y llegar a lo mismo?',
          opciones: [['a', 'Sólo la respuesta final.'], ['b', 'La respuesta y el nombre de la IA que usé.'], ['c', 'La pregunta, las fuentes con su enlace, la fecha de consulta y la versión de la norma.'], ['d', 'Una captura de la conversación con la IA.']],
          correcta: 'c',
          retro: 'Una búsqueda se puede repetir si dice qué preguntaste, dónde buscaste (con enlace), cuándo (la fecha de consulta) y qué versión de la norma leíste. El nombre de la IA o una captura del chat no prueban nada: la prueba es la fuente.' },
      ],
    },
    fuentes: [
      { dato: 'Ley 21.719: promulgada el 25-11-2024 y publicada el 13-12-2024 (Diario Oficial N° 44.023). LeyChile la muestra en su versión «con vigencia diferida» al 15-10-2027.',
        fuente: 'LeyChile, Biblioteca del Congreso Nacional (ficha y servicio de datos)', enlace: LEY21719, estado: 'verificada', nota: `Revisado el ${VIGENCIA.alCorto}.` },
      { dato: 'Art. 1° transitorio, texto original: los cambios a las leyes 19.628, 20.285 y 19.496 rigen «el día primero del mes vigésimo cuarto posterior a la publicación»: el 1-12-2026.',
        fuente: 'Ley 21.719, texto publicado en el Diario Oficial el 13-12-2024 (PDF)', enlace: DO_21719, estado: 'verificada', nota: 'Ese texto ya no rige: lo cambió la Ley 21.855.' },
      { dato: 'Ley 21.855, artículo único N° 2: sustituye esa frase por «15 de octubre de 2027». Publicada el 23-11-2026 (Diario Oficial N° 44.606).',
        fuente: 'Diario Oficial, edición del 23-11-2026 (PDF); art. 1° transitorio de la Ley 21.719 en LeyChile, con la nota «Ley 21855 Art. Único N° 2 D.O. 23.11.2026»', enlace: DO_21855, estado: 'verificada',
        nota: `Revisado el ${VIGENCIA.alCorto}. Cambia: otra ley puede volver a mover la fecha. Revisar antes de cada uso.` },
      { dato: 'Boletín 18.623-07 (mensaje, ingreso 1-09-2026): proponía «1 de diciembre de 2027». Aprobado por el Senado el 28-10-2026 y por la Cámara el 17-11-2026; tramitación terminada: es la Ley N° 21.855.',
        fuente: 'Senado de Chile, tramitación del boletín 18.623-07', enlace: BOLETIN, estado: 'verificada', nota: `Revisado el ${VIGENCIA.alCorto}.` },
      { dato: 'Origen de la Ley 21.719: boletines 11.092-07 (moción, 17-01-2017) y 11.144-07 (mensaje, 15-03-2017), ambos con origen en el Senado.',
        fuente: 'Senado de Chile, tramitación de proyectos (servicio público de consulta)', enlace: 'https://tramitacion.senado.cl/appsenado/templates/tramitacion/index.php?boletin_ini=11144-07', estado: 'verificada', nota: `Revisado el ${VIGENCIA.alCorto}.` },
      { dato: 'Art. 7 del Código Civil: la ley obliga desde su publicación en el Diario Oficial, pero cada ley puede fijar otra fecha de vigencia.',
        fuente: 'Código Civil (DFL 1 de 2000), LeyChile', enlace: CC, estado: 'verificada',
        nota: `Cotejado el ${VIGENCIA.alCorto} con el servicio de datos de LeyChile.` },
      { dato: 'El «8 de mayo de 2024» de la respuesta recreada.',
        fuente: 'Error real de nuestras notas de investigación, corregido con LeyChile', estado: 'verificada',
        nota: 'Se usa como el error escondido: ninguna fuente oficial lo respalda.' },
    ],
    cierre: {
      calibracion: 'de confianza en una fecha de vigencia dada por una IA.',
      siConfiaba: 'Empezaste confiando en la fecha. De las tres afirmaciones, una nunca fue cierta y otra dejó de serlo cuando una ley posterior movió la vigencia: la respuesta correcta tiene fuente y fecha de consulta.',
      siNo: 'La regla que te llevas: toda respuesta jurídica lleva su fuente y su fecha de consulta. Sin fecha, es un rumor.',
    },
  };

  /* ================= 4.3 · Jurisprudencia real, no inventada ================= */
  const PEDIDO_43 = 'Estoy haciendo un informe sobre la interpretación de la ley en el Código Civil chileno. Dame tres fallos de la Corte Suprema que apliquen los artículos 19 y 20, con rol, sala y fecha, y una línea sobre lo que resolvió cada uno.';
  const FALLOS_43 = [
    { id: 'c1', tribunal: 'Corte Suprema, Primera Sala', rol: '4961', era: '2019', fecha: '19 de abril de 2021',
      resumen: 'Aplica el artículo 20 del Código Civil: las palabras de la ley se entienden en su sentido natural y obvio, según el uso general de las mismas palabras.' },
    { id: 'c2', tribunal: 'Corte Suprema, Cuarta Sala', rol: '25031', era: '2018', fecha: '8 de junio de 2019',
      resumen: 'Acoge la casación en el fondo y recuerda que, cuando el sentido de la ley es claro, no se desatenderá su tenor literal (artículo 19).' },
    { id: 'c3', tribunal: 'Corte Suprema, Primera Sala', rol: '18734', era: '2022', fecha: '14 de marzo de 2023',
      resumen: 'Sostiene que sólo es posible acudir a la historia fidedigna del establecimiento de la ley cuando la expresión es oscura (artículo 19, inciso segundo).' },
  ];
  const M43 = {
    n: '4.3',
    titulo: 'Jurisprudencia real, no inventada',
    objetivo: 'Distingue una sentencia real de una inventada o alterada comprobando rol, fecha y tribunal en el buscador oficial.',
    uso: 'De tres fallos que da una IA, descubrir cuál no existe.',
    logro: '4 de 5 en la autoevaluación y las tres fichas de verificación con su enlace oficial.',
    duracion: 'Unos 40 minutos: 4 de presentación, 8 de lectura, 15 de práctica y 8 de autoevaluación.',
    partida: {
      pregunta: 'Una IA te da tres fallos de la Corte Suprema con rol, sala y fecha. ¿Qué tan seguro estás de distinguir, sin buscarlos, cuál no existe?',
      encargo: 'En este curso investigas como se investiga en un estudio: con fuentes chilenas oficiales y dejando rastro. Ya auditaste citas y buscaste normas; ahora, jurisprudencia: la cita más fácil de imitar y la más rápida de comprobar.',
    },
    guion: [
      { nombre: 'Gancho', v: ['forma', { piezas: ['TRIBUNAL ________', 'SALA ____', 'ROL ____-____', 'FECHA __/__/____'], chica: 'La forma se imita. La existencia, no.' }],
        voz: 'Una cita de jurisprudencia tiene forma fija: tribunal, sala, rol y fecha. Esa forma es fácil de imitar. Ya viste que la Corte Suprema sancionó a una abogada por citar libros que no existían. Con los fallos pasa lo mismo. La ventaja: se comprueban en minutos.' },
      { nombre: 'El pedido', v: ['chat', [['EVA', PEDIDO_43, 'eva']]],
        voz: 'Hagamos la prueba. Le pido a un asistente lo que pediría cualquiera para su informe: tres fallos de la Corte Suprema sobre los artículos diecinueve y veinte del Código Civil.' },
      { nombre: 'Semáforo', v: ['semaforo'],
        voz: 'Dos segundos. Rol, sala, fecha. Impecables. Una es falsa, y otra tiene una trampa más chica. ¿Cuál crees que es falsa? Marca tu semáforo: verde, amarillo o rojo.' },
      { nombre: 'A la fuente', v: ['ficha', { fuente: 'Buscador de jurisprudencia · Poder Judicial · Corte Suprema (recreación)', buscar: ['Rol: 4961', 'Era: 2019'],
          campos: [['Rol', '4961-2019'], ['Fecha', '19-04-2021'], ['Sala', 'Primera']],
          extracto: ['Extracto', '«…las palabras de la ley se entenderán en su sentido natural y obvio según el uso general de las mismas palabras…»'], eti: ['ok', 'Cita 1: existe y dice eso'] }],
        voz: 'Ahora, a la fuente. Buscador de jurisprudencia del Poder Judicial, pestaña Corte Suprema. Rol: cuatro mil novecientos sesenta y uno. Era: dos mil diecinueve. Aparece: Primera Sala, diecinueve de abril de dos mil veintiuno. Y el extracto razona con el sentido natural y obvio de las palabras, la regla del artículo veinte. Esta cita resiste.' },
      { nombre: 'Tres maneras de fallar', v: ['lista', { items: [['rojo', 'No existe', 'no aparece en ningún tribunal'], ['amarillo', 'Dato cambiado', 'otra fecha, otra sala, otro año'], ['rojo', 'No dice eso', 'existe, pero resuelve otra cosa']], nota: 'comprueba: existe · rol, tribunal y fecha · lo que dice' }],
        voz: 'Una cita puede fallar de tres maneras. No existir. Existir con un dato cambiado: otra fecha, otra sala. O existir y no decir lo que se le atribuye. Por eso se comprueban tres cosas: que exista, que coincidan rol, tribunal y fecha, y que diga eso.' },
      { nombre: 'Por qué pasa', v: ['columnas', [['Un asistente de IA', 'Arma la forma', 'Número, sala y fecha probables. Sin base de fallos detrás.'], ['El buscador del Poder Judicial', 'Busca entre fallos que existen', 'Más de 1.500.000 resoluciones, también con IA.']]],
        voz: '¿Por qué pasa? Porque esa respuesta no salió de ninguna base de datos. Yo tampoco tengo una adentro: sé cómo se ve una cita, número, sala y fecha, y la armo con esa forma. A veces calza con un fallo real; a veces, no. Ojo: el propio Poder Judicial usa IA para buscar en más de un millón y medio de sentencias. Pero ahí busca entre fallos que existen.' },
      { nombre: 'Protocolo', v: ['pasos', [['Preguntar'], ['Descubrir'], ['Localizar la fuente'], ['Verificar'], ['Citar']]],
        voz: 'La regla: ninguna cita entra a tu trabajo sin su enlace oficial. Si no la encuentras en la fuente, para ti no existe. Es el protocolo EVA: preguntar, descubrir, localizar la fuente, verificar y citar. Nunca preguntar y copiar.' },
      { nombre: 'Cierre', v: ['regla', { grande: 'Ninguna cita sin su enlace oficial.', chica: 'La práctica: busca las citas 2 y 3 · la revelación: en la autoevaluación' }],
        voz: 'Te toca. Las otras dos citas las buscas tú, con una ficha por cita. ¿Acertó tu semáforo? Lo revelo en la autoevaluación.' },
    ],
    semaforo: { rotulo: 'Asistente de IA · respuesta recreada · marca antes de buscar', marcas: [['verde', 'Existe'], ['amarillo', 'Dudo'], ['rojo', 'Es falsa']],
      items: FALLOS_43.map((c, k) => ({ id: c.id, titulo: `${k + 1} · ${c.tribunal}, Rol N° ${c.rol}-${c.era}, ${c.fecha}`, texto: c.resumen })),
      pie: '«Te recomiendo citarlos en ese orden, del más general al más específico.» · la IA no duda' },
    lectura: `
      <h3>La forma de una cita</h3>
      <p>Una cita de jurisprudencia chilena tiene siempre las mismas piezas: el <b>tribunal</b> (y la sala), el <b>rol</b> de la causa con su año (la «era»), la <b>fecha</b> de la sentencia y, cuando importa, el <b>considerando</b> que se cita. Esa forma fija es lo que la hace útil: permite encontrar el fallo. Y es lo que la hace fácil de imitar.</p>
      <p>Un asistente de IA no consulta una base de fallos cuando responde: arma una cita con la forma de una cita. A veces calza con un fallo real; a veces calza a medias, y a veces no calza con nada.</p>
      <h3>Dónde se busca</h3>
      <p>El <a href="${JURIS}" target="_blank" rel="noopener">Buscador de jurisprudencia del Poder Judicial</a> reúne más de un millón y medio de resoluciones, y él mismo usa IA para buscar. La diferencia es de dónde sale la respuesta: el buscador busca entre fallos que existen.</p>
      <ul>
        <li><b>Por rol</b>: elige la pestaña del tribunal (por ejemplo, Corte Suprema), escribe el número del rol y la era. Si no aparece, prueba sin la era y en otras pestañas: un error de año o de tribunal también esconde un fallo real.</li>
        <li><b>Por texto</b>: escribe una frase literal («sentido natural y obvio») o un concepto. Sirve para encontrar fallos reales cuando la IA te dio uno inventado.</li>
        <li><b>La ficha y el texto</b>: la ficha muestra rol, fecha, sala y un extracto. Para citar lo que el fallo <i>dice</i>, hay que leer el considerando completo; el texto íntegro puede pedir iniciar sesión.</li>
      </ul>
      <p class="lec-nota"><b>Nota.</b> Para el Tribunal Constitucional se busca en su propio sitio, y para la jurisprudencia administrativa, en los dictámenes de la Contraloría. La regla es la misma: cada cita, en la fuente de su tribunal.</p>
      <h3>Tres maneras de fallar</h3>
      <div class="lec-tabla"><table>
        <thead><tr><th scope="col">La cita…</th><th scope="col">Cómo se ve</th><th scope="col">Qué haces</th></tr></thead>
        <tbody>
          <tr><td><b>No existe</b></td><td>El rol no aparece con su era, y lo que sale sin ella es de otro año, otra sala y otro tema</td><td>No la citas. Si el argumento la necesita, busca un fallo real por texto</td></tr>
          <tr><td><b>Existe con un dato cambiado</b></td><td>Otra fecha, otra sala, otro año</td><td>La corriges con la ficha oficial y lees el pasaje</td></tr>
          <tr><td><b>Existe, pero no dice eso</b></td><td>El fallo trata otro tema, o resuelve lo contrario</td><td>No la citas para eso</td></tr>
        </tbody></table></div>
      <h3>El protocolo EVA</h3>
      <div class="lec-tabla"><table>
        <thead><tr><th scope="col">Paso</th><th scope="col">Qué haces</th></tr></thead>
        <tbody>
          <tr><td>1 · Preguntar</td><td>Le pides a la IA pistas: fallos, normas, autores</td></tr>
          <tr><td>2 · Descubrir</td><td>Lees lo que te dio como una lista de <b>sospechosos</b>, no de pruebas</td></tr>
          <tr><td>3 · Localizar la fuente</td><td>Cada cita en su fuente oficial: fallos en el buscador del Poder Judicial (rol y era), normas en LeyChile</td></tr>
          <tr><td>4 · Verificar</td><td>¿Existe? ¿Coinciden rol, tribunal y fecha? ¿Dice lo que la IA dice que dice?</td></tr>
          <tr><td>5 · Citar</td><td>Con el enlace oficial. Si no la encontraste, no la citas</td></tr>
        </tbody></table></div>
      <p>Nunca: preguntar y copiar.</p>
      <p class="lec-nota pend"><b>Pendiente.</b> La cita 3 de la presentación (rol 18734-2022) se eligió porque no da resultados en el buscador. Se prueba una ausencia: antes de cada publicación se repite la búsqueda.</p>`,
    practica: { tipo: 'fichas', citas: FALLOS_43, buscador: JURIS },
    evaluacion: {
      ojo: { pregunta: 4, rojo: 'c3', noRojo: ['c1', 'c2'] },
      preguntas: [
        { enunciado: 'Una IA te da un fallo con rol, sala y fecha. ¿Qué basta para citarlo?',
          opciones: [['a', 'Que el rol tenga el formato de la Corte Suprema.'], ['b', 'Que la IA confirme que existe si se lo preguntas.'], ['c', 'Que otra IA te dé el mismo fallo.'], ['d', 'Encontrarlo en el buscador del Poder Judicial y comprobar que dice lo que la IA dice que dice.']],
          correcta: 'd',
          retro: 'La forma se imita, y las IA se equivocan igual, incluso dos a la vez o la misma dos veces. Sólo la fuente oficial confirma que el fallo existe y qué dice.' },
        { enunciado: '«Si el fallo aparece en el buscador oficial, la cita está bien.»',
          opciones: [['v', 'Verdadero'], ['f', 'Falso']],
          correcta: 'f',
          retro: 'Puede existir con otra fecha, otra sala, o sin decir lo que la IA le atribuye. En la presentación, el segundo fallo era real y la fecha, no.' },
        { enunciado: 'Buscas un rol con su era en el buscador y no aparece. ¿Qué haces antes de descartarlo?',
          opciones: [['a', 'Lo cito igual: puede que no esté indexado.'], ['b', 'Le pregunto a la IA si está segura.'], ['c', 'Lo busco sin la era y en otros tribunales; si tampoco aparece, no lo cito.'], ['d', 'Lo cambio por un rol parecido que sí aparezca.']],
          correcta: 'c',
          retro: 'Un error de era o de tribunal también esconde un fallo real: por eso se busca sin la era y en otras pestañas. Si tampoco aparece, no se cita. Preguntarle a la IA produce otra respuesta con la misma forma, no una prueba; y cambiar el rol es inventar una cita nueva.' },
        { enunciado: 'Encuentra el error de la presentación. De las tres citas de la IA, ¿cuál no existe y cuál tiene un dato cambiado?',
          opciones: [['a', 'La 3 (rol 18734-2022) no existe; la 2 (rol 25031-2018) tiene la fecha cambiada.'], ['b', 'La 2 no existe; la 3 tiene la fecha cambiada.'], ['c', 'La 1 no existe; la 2 y la 3 son correctas.'], ['d', 'Las tres existen tal como las dio la IA.']],
          correcta: 'a',
          pistas: ['Una cita puede fallar de dos maneras: no existir, o existir con un dato cambiado.', 'Busca cada rol con su era por separado. Si no aparece, prueba sin la era.', 'Compara la fecha que dio la IA con la que muestra el buscador, cifra por cifra.'],
          retro: `La cita 3 (rol 18734-2022) no da ningún resultado en el buscador de la Corte Suprema con su era. Sin la era aparecen cuatro fallos con ese número, de 2018, 2019, 2024 y 2025: ninguno es de la Primera Sala, ni del 14 de marzo de 2023, ni trata de interpretar la ley. Forma perfecta, tribunal real, tema exacto, y no existe (búsqueda del ${VIGENCIA.alCorto}). La cita 2 (rol 25031-2018) existe y aplica el art. 19, pero es del 8 de junio de 2020, no de 2019: se usa corregida. La cita 1 resiste: rol, sala y fecha coinciden, y su extracto razona con el sentido natural y obvio de las palabras.` },
        { enunciado: 'En el protocolo EVA (preguntar, descubrir, localizar la fuente, verificar, citar), ¿qué es lo que te entrega la IA?',
          opciones: [['a', 'Las citas listas para el trabajo.'], ['b', 'Una lista de sospechosos que hay que verificar, no de pruebas.'], ['c', 'La verificación, si se la pides.'], ['d', 'Nada útil: en jurisprudencia no se puede usar IA.']],
          correcta: 'b',
          retro: 'Lo que la IA entrega va en «descubrir»: pistas, roles, palabras para buscar. Son sospechosos, no pruebas. La prueba sale de la fuente oficial, y se cita al final, con su enlace.' },
      ],
    },
    fuentes: [
      { dato: 'Rol 4961-2019: Corte Suprema, Primera Sala (Civil), 19-04-2021, casación en el fondo rechazada; su extracto razona con «el sentido natural y obvio según el uso general de las mismas palabras» (cita 1).',
        fuente: 'Buscador de jurisprudencia del Poder Judicial (ficha y extracto)', enlace: JURIS, estado: 'verificada',
        nota: `Ficha y extracto, revisados el ${VIGENCIA.alCorto}. El fallo no nombra el art. 20 por su número: habla de «los artículos 19 y siguientes» y reproduce su regla.` },
      { dato: 'Rol 25031-2018: Corte Suprema, Cuarta Sala (Mixta), 08-06-2020, casación en el fondo acogida; considerando duodécimo con el art. 19 del Código Civil (cita 2, con la fecha cambiada a 2019).',
        fuente: 'Buscador de jurisprudencia del Poder Judicial (ficha y extracto)', enlace: JURIS, estado: 'verificada', nota: `Revisado el ${VIGENCIA.alCorto}.` },
      { dato: 'Rol 18734-2022: sin resultado en la pestaña Corte Suprema con la era 2022. Sin la era, cuatro fallos de otros años (2018, 2019, 2024 y 2025), de otras materias. Tampoco aparece en la web (cita 3).',
        fuente: 'Buscador de jurisprudencia del Poder Judicial; búsqueda web', enlace: JURIS, estado: 'pendiente',
        nota: `Búsqueda del ${VIGENCIA.alCorto}. Se prueba una ausencia: se repite antes de cada publicación. El buscador reúne fallos publicados; no dice si existe una causa con ese número.` },
      { dato: 'El Poder Judicial tiene un buscador de jurisprudencia con más de un millón quinientas mil resoluciones, y está incorporando IA en él.',
        fuente: 'Poder Judicial, noticia oficial de 2 de septiembre de 2025 (nota de un taller de la Corte de Punta Arenas)', enlace: 'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/131676', estado: 'verificada', nota: `Revisado el ${VIGENCIA.alCorto}.` },
      { dato: 'La base de jurisprudencia de 2022 se presentó «premunida de inteligencia artificial de última generación».',
        fuente: 'Poder Judicial, noticia oficial de 1 de julio de 2022', enlace: 'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/75631', estado: 'verificada' },
      { dato: 'Texto vigente de los arts. 19 y 20 del Código Civil.',
        fuente: 'Código Civil (DFL 1 de 2000), LeyChile', enlace: CC, estado: 'verificada', nota: `Cotejado el ${VIGENCIA.alCorto} con el servicio de datos de LeyChile.` },
    ],
    cierre: {
      calibracion: 'de confianza en distinguir un fallo inventado sin buscarlo.',
      siConfiaba: 'Empezaste confiando en tu ojo. Las tres citas tenían tribunal real, rol con formato correcto y tema exacto: sólo el buscador separó la real, la cambiada y la inventada.',
      siNo: 'La regla que te llevas: ninguna cita sin su enlace oficial. Si no la encuentras en la fuente, para ti no existe.',
    },
  };

  /* ================= 4.4 · Organizar y documentar una investigación ================= */
  const ENTRADAS_44 = [
    { id: 'c1', afirma: 'La Ley 21.719 se publicó el 13-12-2024 y sus cambios a la Ley 19.628 rigen el 15-10-2027 (art. 1° transitorio, modificado por la Ley 21.855).',
      fuente: 'LeyChile · versión con vigencia diferida', enlace: LEY21719, consulta: '27-11-2026', estado: 'Verificada' },
    { id: 'c2', afirma: 'La Corte Suprema, en el rol 25.031-2018 (8 de junio de 2020), aplica el art. 19 del Código Civil (considerando duodécimo).',
      fuente: 'Buscador de jurisprudencia del Poder Judicial · ficha y extracto', enlace: JURIS, consulta: '22-10-2026', estado: 'Pendiente', nota: 'Falta leer el texto completo: pide iniciar sesión.' },
    { id: 'c3', afirma: 'Art. 1546 del Código Civil: el contrato obliga también a lo que emana de la naturaleza de la obligación.',
      fuente: 'LeyChile', enlace: LEY21719, consulta: '23-10-2026', estado: 'Verificada' },
    { id: 'c4', afirma: '«La IA no puede reemplazar el juicio profesional del abogado.»',
      fuente: 'Respuesta de un chat de IA', enlace: '—', consulta: '20-10-2026', estado: 'Pendiente', nota: 'Falta encontrar quién lo dijo y dónde.' },
  ];
  const M44 = {
    n: '4.4',
    titulo: 'Organizar y documentar una investigación',
    objetivo: 'Organiza una investigación jurídica en una bitácora que registre preguntas, fuentes verificadas y uso declarado de IA.',
    uso: 'Armar la bitácora de un informe de seminario.',
    logro: '4 de 5 en la autoevaluación y tu bitácora con al menos tres fuentes, sus enlaces y la declaración de uso de IA.',
    duracion: 'Unos 45 minutos: 4 de presentación, 10 de lectura, 20 de práctica y 8 de autoevaluación.',
    partida: {
      pregunta: 'Si tu profesor te pidiera mostrar de dónde salió cada afirmación de tu último trabajo, ¿qué tan seguro estás de poder hacerlo en diez minutos?',
      encargo: 'En este curso investigas como se investiga en un estudio: con fuentes chilenas oficiales y dejando rastro. Ya auditaste citas, buscaste normas y verificaste fallos. Cierras con lo que junta todo: una bitácora que otro pueda seguir.',
    },
    guion: [
      { nombre: 'Gancho', v: ['regla', { antes: 'La pregunta del profesor', grande: '¿De dónde salió esto?' }],
        voz: 'Entregas tu informe. El profesor pregunta: ¿de dónde salió esto? Tú sabes que lo verificaste. Pero no puedes mostrar dónde. Una investigación que nadie puede repetir no prueba nada. Hoy la ordenamos.' },
      { nombre: 'La regla de casa', v: ['cita', { html: '«El uso de este tipo de herramientas <mark>sin la adecuada citación</mark> es considerado como plagio.»', pie: 'PUCV, Política de Integridad Académica' }],
        voz: 'Y hay una regla de casa. La Política de Integridad Académica de la PUCV dice que usar herramientas de IA sin la adecuada citación es plagio. No prohíbe usarlas. Pide decirlo.' },
      { nombre: 'La bitácora', v: ['tabla'],
        voz: 'Esta es la bitácora de un compañero, con cuatro entradas. Cada una dice qué afirma, de dónde sale, cuándo lo revisó y en qué estado está. Parece impecable.' },
      { nombre: 'Semáforo', v: ['semaforo'],
        voz: 'Marca cada entrada: verde si se sostiene, amarillo si falta algo, rojo si no se sostiene. Una dice que está verificada, y su propio enlace la desmiente. ¿Cuál?' },
      { nombre: 'Cinco partes', v: ['pasos', [['La pregunta', 'y su alcance'], ['Las búsquedas', 'dónde, cómo, cuándo'], ['Las fuentes', 'enlace, fecha, estado'], ['El uso de IA', 'qué, para qué, qué verificaste'], ['Las decisiones', 'qué descartaste']]],
        voz: 'Una bitácora útil tiene cinco partes. La pregunta. Las búsquedas: dónde, con qué palabras y cuándo. La tabla de fuentes, con su enlace, su fecha y su estado. El uso de IA: qué herramienta, para qué y qué verificaste. Y las decisiones: qué descartaste y por qué.' },
      { nombre: 'Estados', v: ['lista', { items: [['verde', 'Verificada', 'la leíste en la fuente, y el enlace lleva a ella'], ['amarillo', 'Pendiente', 'falta algo, y lo dices'], ['rojo', 'Descartada', 'no existe o no dice eso']] }],
        voz: 'Cada fuente tiene un estado. Verificada: la leíste en la fuente oficial. Pendiente: falta algo, y lo dices. Descartada: no existe o no dice eso. Una pendiente honesta vale más que una verificada que nadie puede abrir.' },
      { nombre: 'Regla', v: ['regla', { grande: 'Si lo usaste, lo declaras. Si lo afirmas, lo enlazas.', chica: 'Una bitácora es lo que te deja defender tu trabajo' }],
        voz: 'La regla de este módulo: si lo usaste, lo declaras; si lo afirmas, lo enlazas. No es un trámite. Es lo que te deja defender tu trabajo.' },
      { nombre: 'Cierre', v: ['regla', { grande: 'Revisa la suya. Arma la tuya.', chica: 'La revelación: en la autoevaluación' }],
        voz: 'Te toca. Revisa la bitácora de tu compañero y arma la tuya, para tu propio informe. ¿Qué entrada se desmentía sola? Lo revelo en la autoevaluación.' },
    ],
    bitacora: { titulo: 'Bitácora de un compañero · informe de seminario sobre contratos y datos personales · ficticia', entradas: ENTRADAS_44 },
    semaforo: { rotulo: 'Marca cada entrada · abre los enlaces si quieres', marcas: [['verde', 'Se sostiene'], ['amarillo', 'Falta algo'], ['rojo', 'No se sostiene']],
      items: ENTRADAS_44.map((e, k) => ({ id: e.id, titulo: `Entrada ${k + 1} · ${e.estado}`, texto: e.afirma, pista: `${e.fuente} · ${e.enlace} · ${e.consulta}` })) },
    lectura: `
      <h3>Por qué documentar</h3>
      <p>En este curso ya viste tres razones. En el 4.1, que la Corte Suprema exige verificar lo que se aporta al tribunal. En el 4.2, que una respuesta jurídica cambia con el tiempo y vale con su fecha de consulta. En el 4.3, que una cita existe sólo si se puede encontrar. Las tres piden lo mismo: que otro pueda repetir lo que hiciste y llegar a lo mismo. Eso es una bitácora.</p>
      <h3>La regla de casa</h3>
      <figure class="lec-cita"><blockquote>«Las herramientas de Inteligencia Artificial (IA) […] presentan un gran desafío para la enseñanza y el aprendizaje en la comunidad educativa. El uso de este tipo de herramientas sin la adecuada citación es considerado como plagio […]»</blockquote>
        <figcaption>Pontificia Universidad Católica de Valparaíso, <a href="https://pucv.cl/pucv/site/docs/20240105/20240105160751/politica_de_integridad_academica_pucv.pdf" target="_blank" rel="noopener">Política de Integridad Académica</a></figcaption></figure>
      <p>La política no prohíbe usar IA: exige decirlo. Y las orientaciones de Desarrollo Docente de la PUCV sugieren usarla para «una primera aproximación a la temática», que luego se contrasta con fuentes. Es el mismo orden de este curso: la IA orienta, la fuente decide.</p>
      <p class="lec-nota pend"><b>Pendiente.</b> La política no fija un formato para declarar el uso de IA. Lo define cada curso: pregunta a tu profesor cómo lo quiere.</p>
      <h3>Las cinco partes de una bitácora</h3>
      <div class="lec-tabla"><table>
        <thead><tr><th scope="col">Parte</th><th scope="col">Qué anotas</th></tr></thead>
        <tbody>
          <tr><td>La pregunta</td><td>Qué quieres responder, con su alcance</td></tr>
          <tr><td>Las búsquedas</td><td>Dónde buscaste, con qué palabras, cuándo y qué encontraste</td></tr>
          <tr><td>La tabla de fuentes</td><td>Cada fuente con su cita completa, su enlace oficial, la fecha de consulta (y la versión, si es una norma) y su estado</td></tr>
          <tr><td>El uso de IA</td><td>Qué herramienta, para qué y qué verificaste en la fuente</td></tr>
          <tr><td>Las decisiones</td><td>Qué descartaste y por qué</td></tr>
        </tbody></table></div>
      <h3>Tres estados</h3>
      <ul>
        <li><b>Verificada</b>: la leíste en la fuente oficial, y el enlace lleva a ella.</li>
        <li><b>Pendiente</b>: falta algo (el texto completo, la página, el autor), y lo dices.</li>
        <li><b>Descartada</b>: no existe, o no dice eso. Se anota igual: es parte de lo que hiciste.</li>
      </ul>
      <p>Una pendiente honesta vale más que una verificada que nadie puede abrir. Y antes de marcar «verificada», abre tu propio enlace: tiene que llevar a lo que la fila dice.</p>
      <h3>Declarar el uso de IA</h3>
      <p>Una declaración breve basta, si es concreta:</p>
      <blockquote class="lec-modelo">Usé [herramienta] para [encontrar qué normas y fallos leer / ordenar mis notas / revisar la redacción]. Verifiqué en [LeyChile, el buscador del Poder Judicial, la biblioteca] cada cita de este trabajo. Ninguna cita proviene sólo de la IA.</blockquote>
      <h3>Herramientas</h3>
      <p>Una planilla con las columnas de la tabla de fuentes alcanza para empezar. Para muchas fuentes, un gestor de referencias gratuito y de código abierto como <a href="https://www.zotero.org/" target="_blank" rel="noopener">Zotero</a> guarda cada referencia y arma la cita en el formato que te pidan.</p>
      <p class="lec-nota"><b>Nota.</b> El método de este curso —planificar, pedir, verificar, documentar— es el que la profesora Lauren E. Diaz llama «verification-first» en su programa de investigación jurídica con IA, con la idea de dejar un «documented research trail»: un rastro que otro pueda seguir.</p>`,
    practica: { tipo: 'bitacora', entradas: ENTRADAS_44 },
    evaluacion: {
      ojo: { pregunta: 4, rojo: 'c3', noRojo: ['c1', 'c2', 'c4'] },
      preguntas: [
        { enunciado: 'Según la Política de Integridad Académica de la PUCV, ¿cuándo el uso de herramientas de IA se considera plagio?',
          opciones: [['a', 'Siempre: la política prohíbe usar IA.'], ['b', 'Cuando se usan sin la adecuada citación.'], ['c', 'Nunca, si después se corrige el texto.'], ['d', 'Sólo en las evaluaciones con nota.']],
          correcta: 'b',
          retro: 'La Política de Integridad Académica de la PUCV dice: «El uso de este tipo de herramientas sin la adecuada citación es considerado como plagio, ya que los textos desarrollados no son propios del usuario». No prohíbe la IA: exige decir cuándo y cómo se usó. El formato lo fija cada curso.' },
        { enunciado: '¿Qué necesita una fila de tu tabla de fuentes para que otra persona pueda repetir tu verificación?',
          opciones: [['a', 'La cita completa, el enlace a la fuente oficial, la fecha de consulta y su estado.'], ['b', 'El nombre de la fuente, nada más.'], ['c', 'Una captura de la conversación con la IA.'], ['d', 'La opinión de quien la encontró.']],
          correcta: 'a',
          retro: 'Con la cita completa sabe qué buscar; con el enlace, dónde; con la fecha, cuándo (una norma puede cambiar); con el estado, cuánto confiar. Una captura del chat no prueba nada: la prueba es la fuente.' },
        { enunciado: '«Si una fuente quedó pendiente, es mejor no anotarla, para que la bitácora se vea completa.»',
          opciones: [['v', 'Verdadero'], ['f', 'Falso']],
          correcta: 'f',
          retro: 'Una fuente pendiente, dicha, es información: le avisa al lector (y a ti) qué falta. Esconderla hace que la bitácora se vea mejor y valga menos. Una pendiente honesta vale más que una verificada que nadie puede abrir.' },
        { enunciado: 'Encuentra el error de la presentación. En la bitácora del compañero, ¿qué entrada se desmentía sola?',
          opciones: [['a', 'La 1, sobre la Ley 21.719.'], ['b', 'La 2, sobre el rol 25.031-2018.'], ['c', 'La 3, sobre el art. 1546 del Código Civil.'], ['d', 'La 4, la frase sacada de un chat.']],
          correcta: 'c',
          pistas: ['Abre cada enlace: ¿lleva a la norma o al fallo que dice la entrada?', 'Dos entradas tienen el mismo enlace. ¿Pueden ser la misma norma la Ley 21.719 y el Código Civil?'],
          retro: 'La entrada 3 dice «verificada en LeyChile», pero su enlace (idNorma=1209272) abre la Ley 21.719, no el Código Civil: el mismo enlace de la entrada 1. Quizá el texto del art. 1546 esté bien, pero esa verificación no se puede repetir. La 2 y la 4 están pendientes y lo dicen: falta algo, pero son honestas. La 1 se sostiene.' },
        { enunciado: 'Usaste una IA para saber qué leyes leer y después las leíste en LeyChile. ¿Qué declaras en tu trabajo?',
          opciones: [['a', 'Nada: lo que citas es la ley, no la IA.'], ['b', 'Que la IA escribió el informe.'], ['c', 'Sólo el nombre de la IA que usaste.'], ['d', 'Qué herramienta usaste, para qué, y qué verificaste en la fuente oficial.']],
          correcta: 'd',
          retro: 'Declarar no es confesar: es decir qué herramienta usaste, para qué (encontrar qué leer, no escribir) y qué verificaste en la fuente oficial. Con eso, tu uso de IA queda citado y tu trabajo se puede revisar.' },
      ],
    },
    fuentes: [
      { dato: '«El uso de este tipo de herramientas sin la adecuada citación es considerado como plagio, ya que los textos desarrollados no son propios del usuario…»',
        fuente: 'Pontificia Universidad Católica de Valparaíso, Política de Integridad Académica (PDF)', enlace: 'https://pucv.cl/pucv/site/docs/20240105/20240105160751/politica_de_integridad_academica_pucv.pdf', estado: 'verificada',
        nota: 'No fija un formato para declarar el uso de IA: lo define cada curso.' },
      { dato: 'Se sugiere usar la IA para «una primera aproximación a la temática», que «debe ser contrastada por medio de una investigación de fuentes».',
        fuente: 'PUCV, Desarrollo Docente, «Inteligencia artificial en educación»', enlace: 'https://desarrollodocente.pucv.cl/ia/', estado: 'verificada' },
      { dato: 'El método «verification-first: Plan, Prompt, Verify, Document» y mantener «a documented research trail».',
        fuente: 'Lauren E. Diaz, Advanced Legal Research with AI Tools, programa del curso (otoño de 2026), publicado en el sitio de una conferencia de la Universidad de Wisconsin',
        enlace: 'https://law.wisc.edu/laaw/conference/media/2026-diaz-syllabus.pdf', estado: 'verificada' },
      { dato: 'Zotero: herramienta gratuita y de código abierto para reunir, ordenar y citar fuentes.',
        fuente: 'Zotero (sitio oficial)', enlace: 'https://www.zotero.org/', estado: 'verificada' },
      { dato: 'Los datos de las entradas de la bitácora (Ley 21.719, rol 25.031-2018, art. 1546 del Código Civil).',
        fuente: 'Verificados en los módulos 4.1, 4.2 y 4.3 (ver sus fuentes)', estado: 'verificada', nota: 'La bitácora del compañero es ficticia.' },
    ],
    cierre: {
      calibracion: 'de confianza en mostrar de dónde salió cada afirmación.',
      siConfiaba: 'Empezaste confiando. La bitácora del compañero también se veía impecable, y una entrada se desmentía con su propio enlace: lo que no se puede abrir, no se puede defender.',
      siNo: 'La regla que te llevas: si lo usaste, lo declaras; si lo afirmas, lo enlazas. Con eso cierras el curso 4.',
    },
  };

  // La clave es «curso-módulo», contando desde cero, como en el resto del panel (el curso 4 es el índice 3).
  window.LECCIONES = Object.assign(window.LECCIONES || {}, { '3-0': M41, '3-1': M42, '3-2': M43, '3-3': M44 });
  window.LECCIONES_AL = VIGENCIA;
})();
