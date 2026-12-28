'use strict';
/* Spanish (Español) localization tables for The Angel's Curio Cabinet (El Gabinete de Curiosidades del Ángel).
 * Loaded alongside i18n.js by both index.html and desktop-game.html.
 */
(function (root) {
  const SHELL_ES = {
    docTitle: 'El Gabinete del Ángel',
    docTitleGame: 'El Gabinete de Curiosidades del Ángel | 90 Días de Otoño',
    installBtn: 'Instalar app',
    fsRecommend: 'Pantalla completa',
    fsEnterAria: 'Activar pantalla completa',
    fsExitAria: 'Salir de pantalla completa',
    rotatePwaTitle: 'Gira el dispositivo en horizontal',
    rotatePwaBody: 'Esta app está pensada para jugar en horizontal a pantalla completa. Si el bloqueo de giro está activo, desactívalo y gira el dispositivo.',
    rotateBrowserTitle: 'Se recomienda modo horizontal',
    rotateBrowserBody: 'Gira el dispositivo en horizontal para ver la tienda con mayor amplitud y claridad.',
    rotateDismiss: 'Seguir en vertical',
    updateTitle: 'Nueva versión disponible',
    updateBody: 'Actualiza de forma segura: tus datos guardados se conservarán intactos.',
    updateLater: 'Más tarde',
    updateApply: 'Actualizar ahora',
    close: 'Cerrar',
    offlineBadge: 'Modo sin conexión (Caché)',
    cachingBadge: 'Preparando datos sin conexión ({cached}/{total})',
    fsExitFailTitle: 'No se pudo salir de pantalla completa',
    fsExitFailBody: 'Pulsa Esc o usa el gesto de retroceso de tu navegador para salir.',
    fsIosTitle: 'Pantalla completa en iPhone',
    fsIosBody: 'Toca Compartir (□↑) en Safari y elige «Añadir a pantalla de inicio» para abrirlo sin barra de direcciones. También puedes seguir jugando aquí normalmente.',
    fsUnsupportedTitle: 'Pantalla completa no disponible',
    fsUnsupportedBody: 'Tu navegador o vista actual no admite la API de pantalla completa. Puedes jugar sin problemas en modo normal.',
    fsBlockedTitle: 'No se pudo activar pantalla completa',
    fsBlockedBody: 'Los ajustes del navegador impidieron la pantalla completa. Puedes seguir jugando en modo normal.',
    installNativeTitle: 'Instalar como app',
    installNativeSteps: ['Pulsa «Instalar» para añadir el juego a tu pantalla de inicio o lanzador de apps.'],
    installNativeNote: 'Podrás seguir jugando en el navegador normal en cualquier momento.',
    installIosTitle: 'Añadir a pantalla de inicio (iPhone / iPad)',
    installIosSteps: [
      'Toca el botón Compartir (□↑) en la parte inferior de Safari (o superior en iPad).',
      'Desliza el menú y toca «Añadir a pantalla de inicio».',
      'Toca «Añadir» arriba a la derecha para abrirlo directo como una app.'
    ],
    installIosNote: 'Nota: En iPhone/iPad, Safari y la app instalada pueden guardar partidas por separado. Usa Exportar/Importar partida en Ajustes para transferir tu progreso.',
    installAndroidTitle: 'Instalar como app (Android)',
    installAndroidSteps: [
      'Toca el menú del navegador (⋮) arriba a la derecha en Chrome u otro navegador compatible.',
      'Elige «Instalar aplicación» o «Añadir a pantalla de inicio».'
    ],
    installAndroidNote: 'Nota: Si abriste el enlace desde otra app, ábrelo en Chrome para instalarlo. También funciona directo en el navegador.',
    installUnsupportedTitle: 'Sobre la instalación',
    installUnsupportedSteps: [
      'La instalación directa no es compatible con este navegador o vista.',
      'Abre esta página en Chrome / Edge (PC o Android) o Safari (iPhone / iPad) para añadirla a tu pantalla de inicio.'
    ],
    installUnsupportedNote: 'No hace falta instalarla: todas las funciones están disponibles directamente en el navegador.'
  };

  const PRODUCTS_ES = {
    dust: {
      name: 'Polvo de Alas Celestial',
      rarity: 'Común',
      desc: 'Polvo luminoso que dicen agudiza el talento. Eficacia sin probar.',
      comment: 'Hmph. Su brillo basta para revelar lo que vale.'
    },
    tear: {
      name: 'Lágrima de Ángel',
      rarity: 'Común',
      desc: 'Destilado tenue que, según dicen, despierta recuerdos perdidos.',
      comment: 'Hasta las lágrimas deben guardar cierta elegancia, ¿sabe?'
    },
    feather: {
      name: 'Pluma de Ángel',
      rarity: 'Corriente',
      desc: 'Pluma de luz suave muy codiciada por nobles y coleccionistas.',
      comment: '¿Una pluma genuina? La reconocería hasta con los ojos entrecerrados.'
    },
    blood: {
      name: 'Sangre Viva de Ángel',
      rarity: 'Corriente',
      desc: 'Líquido carmesí pregonado como ingrediente de panacea.',
      comment: 'Ni siquiera su estado de conservación escapa a mi escrutinio.'
    },
    bone: {
      name: 'Hueso de Raíz Alar',
      rarity: 'Corriente',
      desc: 'Hueso arcaico apreciado en la artesanía ritual.',
      comment: 'Incluso los huesos antiguos conservan un vestigio celestial.'
    },
    voice: {
      name: 'Voz de Ángel en Frasco',
      rarity: 'Curioso',
      desc: 'Frasco sellado del que aún emana un eco lejano.',
      comment: 'Resonancia auténtica; nada de burdas imitaciones.'
    },
    halo_shard: {
      name: 'Fragmento de Aureola',
      rarity: 'Curioso',
      desc: 'Esquirla de aureola grabada con Escritura Celestial.',
      comment: 'Descifraré hasta el último glifo grabado en ella.'
    },
    oil: {
      name: 'Bálsamo Celestial',
      rarity: 'Curioso',
      desc: 'Óleo aromático y luminoso cuya fragancia perdura horas.',
      comment: 'Solo su perfume ya delata su verdadero precio.'
    },
    eye: {
      name: 'Ojo de Ángel Sellado',
      rarity: 'Raro',
      desc: 'Ojo angelical confinado bajo pesados sellos arcanos.',
      comment: 'Un sello de este calibre no es juguete para aficionados.'
    },
    silver_bone: {
      name: 'Hueso Alar de Plata',
      rarity: 'Raro',
      desc: 'Ejemplar exquisito que brilla como plata bruñida.',
      comment: 'Simetría impecable: el sello inconfundible de la calidad.'
    },
    memory: {
      name: 'Cristal de Memoria',
      rarity: 'Raro',
      desc: 'Cristal que alberga fragmentos de recuerdos del Cielo.',
      comment: '¿Quién más en la Tierra podría leer recuerdos semejantes?'
    },
    core: {
      name: 'Núcleo de Ángel Caído',
      rarity: 'Legendario',
      desc: 'Núcleo de brillo sombrío contenido bajo múltiples sellos.',
      comment: 'Peligroso, sin duda... pero innegablemente valioso.'
    },
    ark: {
      name: 'Relicario Celestial',
      rarity: 'Legendario',
      desc: 'Arca sagrada cuyo interior ningún mortal ha comprobado.',
      comment: 'Hasta la orfebrería de su sello resulta cautivadora.'
    },
    halo: {
      name: 'Aureola Primordial',
      rarity: 'Legendario',
      desc: 'Reliquia que preserva la forma más antigua de una aureola.',
      comment: '¡Un tesoro supremo del Cielo en toda regla!'
    },
    ear: { name: 'Oreja Confesional', rarity: 'Común', desc: '', comment: '' },
    nose: { name: 'Reliquia Nasal Fragante', rarity: 'Común', desc: '', comment: '' },
    little_finger: { name: 'Meñique Orante', rarity: 'Corriente', desc: '', comment: '' },
    golden_hair: { name: 'Mechón de Cabello Áureo', rarity: 'Corriente', desc: '', comment: '' },
    nail: { name: 'Fragmento de Uña Sacra', rarity: 'Corriente', desc: '', comment: '' },
    tongue: { name: 'Lengua Silenciada', rarity: 'Curioso', desc: '', comment: '' },
    teeth: { name: 'Dientes de Porcelana', rarity: 'Curioso', desc: '', comment: '' },
    skin: { name: 'Piel Sacra Preservada', rarity: 'Curioso', desc: '', comment: '' },
    spinal_cord: { name: 'Médula Espinal Prohibida', rarity: 'Raro', desc: '', comment: '' },
    trapped_soul: { name: 'Alma Cautiva', rarity: 'Legendario', desc: '', comment: '' }
  };

  const EQUIPMENT_ES = {
    shelf: { name: 'Estantes Extra', desc: 'Desbloquea 3 curiosidades / Almacén +8' },
    case: { name: 'Vitrina con Llave', desc: 'Desbloquea 3 piezas raras / Almacén +6' },
    cellar: { name: 'Bóveda Subterránea', desc: 'Desbloquea 3 legendarias / Almacén +12' },
    magnifier: { name: 'Lupa de Latón', desc: 'Tasación rebajada de 15 → 12 G (-20%)' },
    book: { name: 'Códice Celestial', desc: 'Tasa Fragmentos, Cristales de Memoria y Aureolas' },
    meter: { name: 'Medidor de Luz', desc: 'Valor exacto Grado A y +4% extra en Grado A' },
    seal: { name: 'Mesa de Sellos', desc: 'Tasa Ojos, Núcleos y Relicarios; reduce penalización sin tasar' },
    sign: { name: 'Rótulo de Latón', desc: 'Visitas diarias +1' },
    ad: { name: 'Carteles Callejeros', desc: 'Visitas +1 y más compradores de gama media-alta' },
    counter: { name: 'Mostrador de Lujo', desc: 'Mayor venta de lujo y +6% propina en curiosos o más' }
  };

  const ROUTES_ES = {
    market: { name: 'Mercado Negro Terrestre', desc: 'Ruta fiable para mercancía cotidiana.' },
    peddler: { name: 'Mercader Alacaído', desc: 'Barato, aunque abundan piezas de grado bajo.' },
    auction: { name: 'Subasta Clandestina', desc: 'Costosa, con gran probabilidad de piezas finas.' },
    heaven: { name: 'Contrabando Celestial', desc: 'Reliquias raras y legendarias en cupo limitado.' }
  };

  const CUSTOMERS_ES = {
    customer_collector: { name: 'Coleccionista Ceniza', line: 'Muéstrame algo verdaderamente raro.' },
    customer_researcher: { name: 'Erudito con Libreta', line: 'Deseo examinar el estado de conservación.' },
    customer_healer: { name: 'Boticario del Pueblo', line: 'Oí que manejas ingredientes excelentes.' },
    customer_noble: { name: 'Noble con Capa', line: 'Busco una pieza de auténtica distinción.' },
    customer_artisan: { name: 'Artesano Errante', line: '¿Tienes algo fino para trabajos de acabado?' },
    customer_seer: { name: 'Vidente Nocturna', line: 'El destino guio mis pasos hasta tu puerta.' },
    npc_passerby: { name: 'Cliente de Paso', line: '¿Alguna ganga en las estanterías hoy?' },
    npc_smuggler: { name: 'Contrabandista', line: 'Hoy vengo como comprador. Enseña tu género.' },
    npc_discount_peddler: { name: 'Vendedor Ambulante', line: 'Buenas, señorita; hoy paso a comprar.' },
    npc_regular: { name: 'Cliente Habitual', line: 'Pasaba a echar otro vistazo por aquí.' },
    npc_grandmother: { name: 'Anciana Regateadora', line: '¿Le harás una rebajita a esta anciana hoy?' },
    npc_neighbor_merchant: { name: 'Mercader Vecino', line: 'Me acerqué tras pasar por el local de al lado.' },
    npc_noble_messenger: { name: 'Enviado Noble', line: 'Adquiero una pieza en nombre de mi señor.' },
    npc_return_customer: { name: 'Comprador de Plumas', line: 'Esta vez prefiero algo silencioso.' },
    npc_fake_peddler: { name: 'Vendedor Sospechoso', line: '' },
    npc_wingless_child: { name: 'Niño sin Alas', line: '' },
    npc_covered_guest: { name: 'Visitante Velado', line: '' },
    npc_masked_collector: { name: 'Coleccionista Enmascarado', line: '' },
    npc_auctioneer: { name: 'Subastador', line: '' },
    npc_hooded_guest: { name: 'Cliente Encapuchado', line: '' },
    npc_debt_collector: { name: 'Cobrador', line: '' }
  };

  const CLIENT_NAME_JA_TO_ES = {
    '外套の貴族': 'Noble con Capa',
    '帳面を抱えた研究者': 'Erudito con Libreta',
    '夜市の占い師': 'Vidente Nocturna',
    '旅の職人': 'Artesano Errante',
    '貴族の使い': 'Enviado Noble'
  };

  const REPUTATION_ES = {
    1: { title: 'Tienducha Anónima', perkText: 'Negocio estándar' },
    2: { title: 'Comidilla del Barrio', perkText: 'Visitas +1' },
    3: { title: 'Casa de Curiosidades', perkText: 'Visitas +1 · Compra +3%' },
    4: { title: 'Boutique de Prestigio', perkText: 'Visitas +2 · Compra +4% · Propina +4%' },
    5: { title: 'Comerciante Legendaria', perkText: 'Visitas +2 · Compra +6% · Propina +8%' }
  };

  const BOOMS_ES = {
    ornaments: {
      name: 'Fiebre de Adornos',
      line: 'Los adornos celestiales causan furor entre la nobleza ahora mismo.'
    },
    specimens: {
      name: 'Fiebre de Especímenes',
      line: 'Los eruditos se disputan los especímenes anatómicos angelicales.'
    },
    mysticism: {
      name: 'Fiebre de Misticismo',
      line: 'Los estudiosos de lo arcano buscan curiosidades místicas del Cielo.'
    },
    forbidden: {
      name: 'Fiebre de Reliquias',
      line: 'Los aristócratas adquieren en secreto reliquias prohibidas de lo Alto.'
    },
    prayer: {
      name: 'Fiebre de Devoción',
      line: 'Los devotos buscan con fervor curiosidades consagradas para orar.'
    }
  };

  const SPEECH_ES = {
    prepare: [
      'Hmph. Hora de comerciar con impecable distinción una vez más.',
      'Con un ojo de tasadora sin igual como el mío, ¡las ganancias están aseguradas!'
    ],
    opening: ['¡Bien! ¡Hagamos un beneficio espléndido en la jornada de hoy!'],
    customer: [
      'Bienvenido. Dígame, ¿qué pieza ha captado su atención?',
      'Vaya, qué ojo tan refinado posee usted.'
    ],
    appraisalA: ['¡Hmph! ¡Mi ojo de tasadora jamás yerra!'],
    appraisalOther: ['Su verdadero valor salta a la vista para mí.'],
    sold: ['¡Muchísimas gracias por su distinguida compra!'],
    expensive: ['¡Oh-jo-jo! ¡Contemple el genio comercial de esta servidora!'],
    reject: ['¡Qué fastidio cuando un comprador no sabe reconocer el auténtico valor!'],
    empty: ['Cielos... nos hemos quedado sin género. Qué bochorno tan terrible.'],
    zero: ['...¡Claramente los visitantes de hoy carecían de buen gusto!'],
    loss: ['U-Un momento... estas cifras no pueden estar bien...'],
    closed: ['Con esto concluye la jornada. Revisemos el libro de cuentas.'],
    bought: ['¡Una adquisición espléndida, modestia aparte!'],
    repaid: ['Otro golpe a la deuda... todo según mi plan, faltaría más.'],
    victory: ['¡Saldada por fin! ¡Que nadie vuelva a dudar de mi talento jamás!']
  };

  const AFTER_OPENING_ES = [
    '¡Muy bien! ¡Se alza el telón de mi ilustre carrera como comerciante!',
    '...Ejem. Primero supongo que debería adquirir algo de mercancía.'
  ];

  const DEBT_CELEBRATION_ES = [
    '...¡Por fin he saldado la deuda hasta la última moneda!',
    '¡Oh-jo-jo! ¡Ahora esta tienda es verdaderamente mía de pleno derecho!',
    '...Sin embargo, sería un desperdicio terrible detenerse aquí.',
    'Es la tienda que tanto me costó defender. ¡La haré aún más grandiosa!',
    'Acumular fortuna, tasar curiosidades, discernir el valor mejor que nadie...',
    '¡Solo hay un título digno de mí a partir de hoy!',
    '¡La Comerciante Legendaria de Curiosidades!'
  ];

  const ENDINGS_ES = {
    ending_01: 'Tienda Embargada',
    ending_02: 'Por los Pelos',
    ending_03: 'Fama en el Mercado Negro',
    ending_04: 'Comerciante Legendaria'
  };

  const MOODS_ES = {
    proud: 'Orgullosa',
    happy: 'Sonriente',
    surprised: 'Sorprendida',
    worried: 'Abochornada',
    angry: 'Indignada',
    normal: 'Serena'
  };

  const SPEAKER_JA_TO_ES = {
    'リゼット': 'Lisette',
    '地の文': 'Narración',
    '演出': 'Escena',
    '天上の声': 'Voz del Cielo',
    '老人': 'Anciano',
    '借金取り': 'Cobrador',
    '客': 'Cliente',
    '客A': 'Cliente A',
    '客B': 'Cliente B',
    '通りすがりの客': 'Cliente de Paso',
    '行商人': 'Vendedor Ambulante',
    '常連客': 'Cliente Habitual',
    '老婆': 'Anciana',
    '子ども': 'Niño',
    '翼のない子ども': 'Niño sin Alas',
    '近隣商人': 'Mercader Vecino',
    '使い': 'Enviado',
    '貴族の使い': 'Enviado Noble',
    '顔を隠した客': 'Visitante Velado',
    '仮面の収集家': 'Coleccionista Enmascarado',
    '密輸商人': 'Contrabandista',
    '競売人': 'Subastador',
    'フードの客': 'Cliente Encapuchado'
  };

  root.I18N_ES = {
    SHELL_ES,
    PRODUCTS_ES,
    EQUIPMENT_ES,
    ROUTES_ES,
    CUSTOMERS_ES,
    CLIENT_NAME_JA_TO_ES,
    REPUTATION_ES,
    BOOMS_ES,
    SPEECH_ES,
    AFTER_OPENING_ES,
    DEBT_CELEBRATION_ES,
    ENDINGS_ES,
    MOODS_ES,
    SPEAKER_JA_TO_ES
  };
})(typeof window !== 'undefined' ? window : globalThis);
