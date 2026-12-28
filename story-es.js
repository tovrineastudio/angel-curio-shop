'use strict';
/* Spanish (Español) narrative, codex, guide, opening, event, and ending scripts
 * for El Gabinete de Curiosidades del Ángel (The Angel's Curio Cabinet).
 */
(function (root) {
  const CODEX_RARITY_LABELS_ES = ['Común', 'Fino', 'Curioso', 'Raro', 'Legendario'];

  const CODEX_MANUSCRIPT_ES = {
    dust: {
      category: 'Vestigio Celestial',
      description: [
        'Polvo finísimo y suavemente luminoso que, según dicen, se desprende de las alas angelicales.',
        'Durante siglos se comerciaba como ingrediente de elixires para agudizar el talento, aunque ningún registro fiable confirma tal virtud.',
        'Al ser una de las curiosidades celestiales más comunes, suele ser el primer ejemplar que examina un tasador principiante.'
      ],
      memo: 'Si el talento se obtuviera espolvoreándose polvillo, los exámenes del Cielo habrían sobrado por completo.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    tear: {
      category: 'Elixir Celestial',
      description: [
        'Líquido de tenue fulgor que afirman destilado de lágrimas de ángel.',
        'La tradición sostiene que despierta recuerdos olvidados; viejas crónicas cuentan que basta una gota para soñar con tiempos remotos.',
        'Sin embargo, sigue sin esclarecerse si se debe a la esencia del líquido o a la simple sugestión de quien lo bebe.'
      ],
      memo: '¿Que si los ángeles lloran? Por supuesto, siempre que el motivo esté verdaderamente a la altura.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    feather: {
      category: 'Reliquia Anatómica',
      description: [
        'Una sola pluma que habría caído del ala de un ángel.',
        'Su raquis pálido guarda una luz serena que, según el ángulo, vira hacia un destello dorado.',
        'Muy apreciada entre nobles y coleccionistas como talismán de fortuna, aunque antiguas notas hablan de plumas sin dueño que sollozan a medianoche.'
      ],
      memo: 'Hermosa pluma, ¿verdad? Aunque no podría asegurar que su anterior dueño fuera ni la mitad de hermoso.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'En el evento N03 se registra tasada al inspeccionarla (Grado B+) en la opción B', 'Sin expansión de tienda']
    },
    blood: {
      category: 'Elixir Celestial',
      description: [
        'Líquido carmesí de brillo sutil ofrecido como sangre preservada de ángel.',
        'Durante siglos se pregonó como ingrediente de panacea, pero su verdadero valor medicinal sigue en entredicho.',
        'Algunos ejemplares no se coagulan tras años de guarda —prueba celestial para los creyentes, aunque los escépticos sospechan imitaciones alquímicas.'
      ],
      memo: '¿Panacea, dice? En cuanto un mercader pronuncia «remedio universal», conviene empezar a desconfiar.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    bone: {
      category: 'Reliquia Anatómica',
      description: [
        'Hueso de forma singular que, según la creencia, sostenía el ala de un ángel.',
        'Su curvatura no existe en ninguna criatura terrestre, e inspiró a viejos talleres en el diseño de útiles rituales y ornamentos.',
        'Autenticarlo exige comprobar no solo la silueta, sino también la tenue respuesta luminosa de su superficie.'
      ],
      memo: 'Un hueso que cargaba con el peso de las alas. Poco vistoso, mas mucho más trabajador de lo que aparenta.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    voice: {
      category: 'Fenómeno Sellado',
      description: [
        'Curiosidad que encierra la voz de un ángel dentro de un frasco de vidrio.',
        'Al acercar el oído pueden percibirse una melodía tenue o algo parecido a un susurro.',
        'Las crónicas discrepan sobre si se trata de un himno de bendición, una plegaria o una súplica de auxilio.',
        'No existe ningún informe fiable sobre lo que ocurriría al retirar el tapón.'
      ],
      memo: 'Encerrar una voz en una botella es un método bastante brusco. Podrían pensar un poco en el trabajo del tasador.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Subasta Clandestina', 'Requiere Estantes Extra']
    },
    halo_shard: {
      category: 'Reliquia Sagrada',
      description: [
        'Esquirla entre metal y cristal que habría pertenecido a una aureola suspendida sobre la frente de un ángel.',
        'Su superficie conserva antigua Escritura Celestial que muy pocos mortales logran descifrar con exactitud.',
        'Algunos sostienen que la aureola indicaba el rango angelical, aunque un solo fragmento jamás basta para identificar a su portador.',
        'Los ejemplares que aún irradian luz pese a estar quebrados gozan de gran estima entre coleccionistas.'
      ],
      memo: 'Quebrada o no, una aureola sigue siendo una aureola. Qué superficial es creer que solo lo intacto posee valor.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Subasta Clandestina', 'Requiere Estantes Extra', 'Tasar requiere Códice Celestial']
    },
    oil: {
      category: 'Elixir Celestial',
      description: [
        'Óleo fragante de presunto origen celestial, dotado de una luz suave y un aroma dulce.',
        'Basta impregnar una tela con una gota para que su perfume delicado perdure durante horas.',
        'En ritos antiguos se empleaba para bendiciones y purificaciones, pero su receta exacta se ha perdido.',
        'Los frascos suelen lucir una orfebrería primorosa; muchos clientes valoran tanto el envase como el bálsamo.'
      ],
      memo: 'Grata fragancia, sin duda. Pero no soy tan novata como para dejar que un perfume nuble mi tasación.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Subasta Clandestina', 'Requiere Estantes Extra']
    },
    eye: {
      category: 'Reliquia Sellada',
      description: [
        'Globo ocular atribuido a un ángel, resguardado en un recipiente de vidrio con sellos rigurosos.',
        'Su iris azul profundo refleja la luz con un destello inquietantemente vivo.',
        'Cuenta la leyenda que sigue observando a su alrededor tras perder a su dueño, y no pocos clientes dicen sentir su mirada.',
        'Se desaconseja romper el sello; tasarlo exige equipo especializado y sumo cuidado.'
      ],
      memo: '…Me está mirando fijamente. Perfecto: que el ejemplar contemple cómo trabaja una maestra tasadora.',
      acquisition: ['Subasta Clandestina', 'Contrabando Celestial', 'Requiere Vitrina con Llave', 'Tasar requiere Mesa de Sellos', 'En el evento S04 se registra al reforzar el sello y tasarlo en la opción A']
    },
    silver_bone: {
      category: 'Reliquia Anatómica',
      description: [
        'Ejemplar primoroso de hueso alar que resplandece con un lustre blanco plateado.',
        'A diferencia de los huesos comunes, según la luz parece metal cuidadosamente bruñido.',
        'Antiguos registros lo atribuían a ángeles de alta jerarquía, aunque faltan pruebas concluyentes.',
        'Los especímenes bien conservados escasean y se aprecian tanto por su belleza escultórica como por su linaje.'
      ],
      memo: 'Hermosos hasta la médula. Tal vez los ángeles no carezcan por completo de virtudes.',
      acquisition: ['Subasta Clandestina', 'Contrabando Celestial', 'Requiere Vitrina con Llave']
    },
    memory: {
      category: 'Medio de Memoria',
      description: [
        'Cristal de notable transparencia que sería un fragmento solidificado de memoria celestial.',
        'Al trasluz, a veces se dibujan en su interior siluetas de paisajes o figuras.',
        'Los eruditos aún discuten si son recuerdos auténticos o proyecciones de la imaginación del observador.',
        'Ciertos ejemplares conservan Escritura Celestial en sus facetas, por lo que exigen descifrado experto.'
      ],
      memo: 'Hasta los recuerdos convertidos en mercancía… el comercio terrestre no tiene límites. Aunque no hay oro que compre los míos.',
      acquisition: ['Subasta Clandestina', 'Contrabando Celestial', 'Requiere Vitrina con Llave', 'Tasar requiere Códice Celestial', 'En el evento S05 se registra al adquirirlo tasado (Grado A) en la opción A']
    },
    core: {
      category: 'Reliquia Prohibida',
      description: [
        'Núcleo de resplandor sombrío que, según rumores, fue extraído del interior de un ángel caído.',
        'Capas de sellos cubren su superficie, aunque los testigos aseguran que reacciona distinto según quien se acerque.',
        'Se ignora si fue un órgano vital o un cristal formado en el instante mismo de la caída.',
        'Rehuido tanto en el Cielo como en la Tierra, exige custodia estricta tanto por su peligro como por su rareza.'
      ],
      memo: '¿El corazón de un caído? Aborrecido allá arriba, sin duda… pero el Cielo no tiene el monopolio de decidir qué vale algo.',
      acquisition: ['Contrabando Celestial', 'Requiere Bóveda Subterránea', 'Tasar requiere Mesa de Sellos']
    },
    ark: {
      category: 'Reliquia Sagrada',
      description: [
        'Pequeño relicario de profusa ornamentación empleado en antiguas ceremonias celestiales.',
        'Los rumores aseguran que guarda un secreto trascendental, aunque ningún registro fiable confirma que alguien lo haya abierto.',
        'Labrado en materiales rarísimos con filigrana magistral, posee un valor altísimo como obra de arte al margen de su contenido.'
      ],
      memo: '¿Sin valor por ignorar su contenido? Al contrario: el misterio mismo se cotiza a precio de rey.',
      acquisition: ['Contrabando Celestial', 'Requiere Bóveda Subterránea', 'Tasar requiere Mesa de Sellos']
    },
    halo: {
      category: 'Reliquia Primordial',
      description: [
        'Reliquia legendaria que conserva un diseño de aureola más antiguo que cualquier forma conocida.',
        'Su aro entrelaza compleja Escritura Celestial y ornamentos superpuestos que incluso hoy cuesta descifrar por completo.',
        'Se dice que antaño la aureola designaba tanto el rango como el oficio en el Cielo.',
        'De ser genuina, podría revelar cómo fijaba el propio Cielo la medida de todo valor.'
      ],
      memo: 'Una aureola no dicta el valor de nada. Quien posee ojo para juzgar es quien decide su verdadero precio.',
      acquisition: ['Contrabando Celestial', 'Requiere Bóveda Subterránea', 'Tasar requiere Códice Celestial']
    },
    ear: {
      category: 'Reliquia Anatómica',
      description: [
        'Ejemplar de oreja lisa como porcelana blanca, presuntamente cercenada a un ángel.',
        'Se cuenta que en el Cielo los ángeles escuchan tanto las plegarias como las confesiones de culpas inconfesables.',
        'Por ello, la superstición afirma que aún guarda los secretos que oyó.',
        'Ningún informe verídico recoge sonido alguno; su tasación depende del contorno delicado y su conservación.'
      ],
      memo: '¿Una oreja que oyó demasiados secretos? Qué lástima. En el comercio, saber fingir que no se oyó nada es vital.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    nose: {
      category: 'Reliquia Anatómica',
      description: [
        'Pequeño ejemplar preservado centrado en el puente nasal, atribuido al rostro de un ángel.',
        'Un puñado rarísimo desprende un aroma leve parecido a flores o hierbas silvestres.',
        'Viejos diarios mercantiles afirman que los ángeles olfateaban el pecado y la mentira, sin prueba alguna.',
        'Abundan imitaciones perfumadas; hay que revisar con esmero el corte y las huellas de conservación.'
      ],
      memo: '¿Una nariz que olfatea mentiras? Si fuera cierto, la mitad de los mercaderes de la Tierra quebraría mañana mismo.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    little_finger: {
      category: 'Reliquia Anatómica',
      description: [
        'Dedo meñique de un ángel preservado en el delicado ademán de la plegaria.',
        'Sus articulaciones esbeltas difieren de la anatomía mortal, y las piezas ligadas a la devoción conservan un tenue brillo.',
        'Antaño la nobleza los guardaba en cofres enjoyados como amuletos familiares.',
        'No existe, sin embargo, indicio alguno en tasación que respalde que conceda plegarias.'
      ],
      memo: '¿Un milagro con un solo meñique? Qué cómodo resultaría… aunque la etiqueta de precio rara vez es tan modesta.',
      acquisition: ['Mercado Negro Terrestre', 'Sin expansión de tienda']
    },
    golden_hair: {
      category: 'Reliquia Capilar',
      description: [
        'Mechón anudado que reluce como hilo de oro, supuestamente cortado de un ángel.',
        'Cada hebra es finísima y vira del oro intenso a la plata pálida según incida la luz.',
        'La tradición dice que antaño estaba prohibido bajar a la Tierra cabellos cortados en el Cielo.',
        'Sea cual fuere la verdad, los artesanos codician mechones parejos y lustrosos para joyería y bordados.'
      ],
      memo: 'Hasta el cabello convertido en género… los ángeles no tienen descanso. Y ni se le ocurra tocar el mío.',
      acquisition: ['Mercader Alacaído', 'Sin expansión de tienda']
    },
    nail: {
      category: 'Tejido Sacro',
      description: [
        'Esquirla translúcida de uña que afirman recortada de la yema de un ángel.',
        'Incluso las láminas finísimas mantienen un leve lustre y revelan finas vetas de luz al inclinarlas.',
        'Crónicas antiguas narran la costumbre de guardar recortes como prueba de que un ángel pisó la Tierra.',
        'A diferencia de reliquias de dedos enteros, se evalúa su claridad, integridad y microscópicos grabados.'
      ],
      memo: 'Sagrado hasta la punta de las uñas: qué pomposo es el título de «ángel». Otra cosa es que valga lo que piden.',
      acquisition: ['Mercado Negro Terrestre', 'Mercader Alacaído', 'Sin expansión de tienda']
    },
    tongue: {
      category: 'Reliquia Sellada',
      description: [
        'Lengua preservada atribuida a un ángel que antaño pronunciaba palabras de bendición.',
        'Dentro de su pesado frasco, las finas marcas de su superficie destellan de vez en cuando.',
        'A diferencia de la voz en frasco, esta reliquia pretende ser el órgano mismo del habla.',
        'Susurra el folclore que el ángel privado de su lengua jamás vuelve a bendecir, sin que conste prueba alguna.'
      ],
      memo: 'Así que hasta el silencio tiene precio. Si me ahorra escuchar tonterías, no parece tan mal negocio.',
      acquisition: ['Mercader Alacaído', 'Subasta Clandestina', 'Requiere Estantes Extra']
    },
    teeth: {
      category: 'Tejido Sacro',
      description: [
        'Juego de dientes atribuidos a un ángel, dispuestos con primor sobre una peana ornamental.',
        'Destacan por un esmalte liso como porcelana y contornos sutiles distintos de la dentadura humana.',
        'Como se afirma que los ángeles no precisan alimento mortal, los sabios debaten sin fin qué función cumplían.',
        'El desgaste y las trazas de cada pieza permiten conjeturar rasgos de su portador original.'
      ],
      memo: 'Curioso que seres que jamás comen tengan dientes. Aunque en el Cielo había más de una cara que habría mordido con gusto.',
      acquisition: ['Subasta Clandestina', 'Requiere Estantes Extra']
    },
    skin: {
      category: 'Reliquia Dérmica',
      description: [
        'Tira delgada de piel preservada que aseguran obtenida de un ángel.',
        'Al acercarla a una lámpara, afloran tenues patrones desconocidos para la biología terrestre.',
        'Viejos tratados juran que la piel angelical no admite cicatrices, pero los ejemplares muestran cortes nítidos.',
        'Tal contradicción sigue alimentando debates sobre su autenticidad y la anatomía celestial.'
      ],
      memo: 'Piel que no cicatriza… con impecables marcas de corte. Las leyendas tienen la manía de recordar solo lo conveniente.',
      acquisition: ['Subasta Clandestina', 'Requiere Estantes Extra']
    },
    spinal_cord: {
      category: 'Reliquia Neural',
      description: [
        'Esbelto ejemplar nervioso que, según informes, fue extraído de la columna vertebral de un ángel.',
        'A diferencia de huesos y esqueletos, se considera el tejido que transmitía el movimiento corporal.',
        'Algunos relatos señalan que quien toca el frasco percibe el peso fantasma de alas en su propia espalda.',
        'Se desconoce si el fenómeno nace del tejido mismo o del sello.',
        'Por lo turbio de su obtención, incluso coleccionistas curtidos vacilan en manipularlo.'
      ],
      memo: 'No bastaban solo los huesos para mover aquellas alas… ¿Por qué me hormiguea la espalda si ni siquiera he tocado el frasco?',
      acquisition: ['Subasta Clandestina', 'Contrabando Celestial', 'Requiere Vitrina con Llave']
    },
    trapped_soul: {
      category: 'Reliquia Espiritual',
      description: [
        'Recipiente sellado extraordinariamente raro que, según rumores, encierra el alma misma de un ángel.',
        'En su interior flota una luz pálida sin forma fija que a ratos esboza la silueta de una figura.',
        'Mientras el Cristal de Memoria retiene fragmentos de recuerdos, esta pieza afirma retener el ser completo.',
        'La tasación terrestre carece de medio alguno para demostrar qué es un alma o si resta conciencia dentro.',
        'Codiciada con fervor como emblema supremo de un comercio capaz de poner dueño incluso a lo celestial.'
      ],
      memo: 'Poner precio hasta a un alma… qué osadía la de los mercaderes terrestres. Pero jamás cedí al comprador el derecho de fijar su valor.',
      acquisition: ['Contrabando Celestial', 'Requiere Bóveda Subterránea']
    }
  };

  const GUIDE_PARTS_ES = [
    {
      badge: 'Parte 1',
      title: 'Básicos de Tienda',
      subtitle: 'Sigue los botones iluminados en tu Día 1',
      pages: [
        {
          title: '1. Compra género en el «Mercado Negro»',
          lead: 'Pulsa el botón iluminado «Mercado Negro» arriba a la derecha para comprar curiosidades.',
          spotlightLabel: '▼ ¡Empieza aquí! Pulsa para comprar',
          steps: [
            { label: 'Meta', text: 'Salda tu deuda de <strong>45,000 G</strong> en <strong>90 días de otoño</strong>.' },
            { label: 'Siguiente', text: 'Pulsa <span class="guide-chip">Mercado Negro</span> arriba a la derecha para pasar al siguiente paso.' }
          ],
          tip: 'Puedes cerrar esta guía cuando quieras con «Cerrar ×» o «Saltar».'
        },
        {
          title: '2. Elige una pieza y pulsa «Comprar»',
          lead: 'Decide cuántas curiosidades adquirir y luego regresa a la tienda.',
          spotlightLabel: () => (typeof stock === 'function' && stock() > 0)
            ? '▼ ¡Listo! Pulsa para volver a tienda'
            : '✦ Elige cantidad y pulsa «Comprar»',
          steps: [
            { label: 'Compra', text: 'Usa <span class="guide-chip">−</span> <span class="guide-chip">＋</span> para elegir cantidad (1–10) y pulsa <span class="guide-chip">Comprar</span> (a la derecha puedes <span class="guide-chip">Desbloquear</span> rutas).' },
            { label: 'Regresar', text: 'Cuando termines, pulsa <span class="guide-chip">Volver a tienda</span> arriba a la derecha.' }
          ],
          actionStatus: () => (typeof stock === 'function' && stock() > 0)
            ? `✓ ¡Compraste ${stock()} ud(s).! Pulsa «Volver a tienda» arriba a la derecha.`
            : ''
        },
        {
          title: '3. Revisa tu stock en «Estanterías»',
          lead: 'Pulsa cualquier espacio para ver inventario total, almacén y estado de tasación.',
          spotlightLabel: '✦ Pulsa una pieza para ver detalles',
          steps: [
            { label: 'Etiqueta', text: 'Cada espacio muestra «Exp ○ · T○ ?○ A○» (expuesto, tasado, sin tasar, Grado A).' },
            { label: 'Detalles', text: 'Al pulsar una pieza verás <strong>stock total, almacén y costo</strong> (lo no expuesto puede colocarse con <span class="guide-chip">Cambiar pieza</span>).' }
          ],
          tip: 'Puedes abrir detalles tranquilamente: la guía continúa aquí mismo al cerrar la ventana.'
        },
        {
          title: '4. «Auto-surtir», tasación y precios',
          lead: 'Pulsa «Auto-surtir» sobre los estantes para colocar tu inventario automáticamente.',
          spotlightLabel: () => (typeof displayStock === 'function' && displayStock() > 0)
            ? '✦ Pulsa piezas para tasar o fijar precio'
            : '▼ ¡Pulsa «Auto-surtir» para llenar estantes!',
          steps: [
            { label: 'Auto-surtir', text: 'Elige <span class="guide-chip">Recomendado</span> / <span class="guide-chip">Alto margen</span> / <span class="guide-chip">Liquidar</span> y pulsa <span class="guide-chip">Auto-surtir</span>.' },
            { label: 'Manual', text: 'Usa <span class="guide-chip">＋ Colocar</span> o los detalles (<span class="guide-chip">Exponer +1</span>, <span class="guide-chip">Guardar −1</span>, <span class="guide-chip">Reponer igual</span>, <span class="guide-chip">Tasar 15 G</span>, <span class="guide-chip">−10</span> <span class="guide-chip">＋10</span> <span class="guide-chip">Fijar</span>).' }
          ],
          tip: 'Consulta la página de Tasación en «Funciones útiles» para ver valores de Grados A/B/C y equipo especial.',
          actionStatus: () => {
            if (typeof displayStock === 'function' && displayStock() > 0) {
              return `✓ ¡${displayStock()} ud(s). expuestas! Pasa a la siguiente página para abrir la tienda.`;
            }
            if (typeof stock === 'function' && stock() > 0) {
              return `Tienes ${stock()} ud(s). en almacén. ¡Prueba a pulsar «Auto-surtir»!`;
            }
            return '';
          }
        },
        {
          title: '5. «Abrir tienda» y atención al cliente',
          lead: 'Con los estantes surtidos, pulsa «Abrir tienda» arriba a la derecha para iniciar el día.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Elige «Vender» o «Rechazar»'
            : '▼ ¡Pulsa aquí para abrir la tienda!',
          steps: [
            { label: 'Venta', text: 'Tras pulsar <span class="guide-chip">Abrir tienda</span>, revisa la oferta, elige <span class="guide-chip">Vender</span> o <span class="guide-chip">Rechazar</span> y pulsa <span class="guide-chip">Siguiente</span> (o <span class="guide-chip">Cerrar y contar</span> al final).' },
            { label: 'Velocidad', text: 'Usa <span class="guide-chip">1×</span> <span class="guide-chip">×2</span> <span class="guide-chip">×4</span> sobre el mostrador para atención automática, o <span class="guide-chip">Cerrar ya</span> para terminar antes.' }
          ]
        },
        {
          title: '6. «Informe diario» y «Día siguiente →»',
          lead: 'Al cerrar, revisa el balance del día y avanza a la siguiente jornada.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'closed')
            ? '✦ Revisa y pulsa «Día siguiente →»'
            : '✦ Balance y avance aparecen al cerrar',
          steps: [
            { label: 'Informe', text: 'Abre <span class="guide-chip">Informe diario</span> para ver ventas, costo y ganancia bruta (tras cerrar aún puedes comprar o pagar deuda).' },
            { label: 'Avanzar', text: 'Pulsa <span class="guide-chip">Día siguiente →</span> para seguir (tras cerrar el Día 90 verás <span class="guide-chip">Balance final →</span>).' }
          ],
          tip: '¡Eso cubre lo básico! Continúa a «Funciones útiles» para dominar Tasación, Códice, Libro Mayor y Equipo.'
        }
      ]
    },
    {
      badge: 'Parte 2',
      title: 'Funciones Útiles',
      subtitle: 'Domina Tasación, Códice, Libro Mayor y Equipo',
      pages: [
        {
          title: 'Tasación — Grado, precio y registro en el Códice',
          lead: 'Toda pieza recién comprada llega «Sin tasar». Tásala en detalles para revelar grado y valor justo.',
          spotlightLabel: () => {
            const hasUnknown = typeof state !== 'undefined' && state.inventory?.some(x => !x.known && x.qty > 0);
            return hasUnknown ? '▼ ¡Tienes piezas sin tasar! Pulsa aquí' : '✦ Pulsa una pieza para tasar';
          },
          steps: [
            { label: 'Cómo', text: 'Pulsa una pieza del estante y luego <span class="guide-chip">Tasar 15 G</span> (comprar no basta: <strong>tasar la registra en el Códice</strong>).' },
            { label: 'Grados', text: 'Revela el valor real: <strong>A: ~1.5×</strong> (se vende bien caro) / <strong>B: 1.0×</strong> (base) / <strong>C: 0.7×</strong> (conviene rebajar).' },
            { label: 'Equipo', text: 'Lo tasado se vende mucho mejor. Piezas altas requieren <span class="guide-chip">Códice Celestial</span> o <span class="guide-chip">Mesa de Sellos</span>; <span class="guide-chip">Lupa de Latón</span> (12 G) y <span class="guide-chip">Medidor de Luz</span> mejoran la eficacia.' }
          ],
          actionStatus: () => {
            if (typeof state === 'undefined' || !Array.isArray(state.inventory)) return '';
            const unknown = state.inventory.reduce((n, x) => n + (!x.known ? x.qty : 0), 0);
            const known = state.inventory.reduce((n, x) => n + (x.known ? x.qty : 0), 0);
            const qualityA = state.inventory.reduce((n, x) => n + (x.known && x.quality === 'A' ? x.qty : 0), 0);
            const fee = typeof appraisalFee === 'function' ? appraisalFee() : 15;
            if (unknown > 0) return `Tienes ${unknown} pieza(s) sin tasar. ¡Pulsa un estante y prueba «Tasar ${fee} G»!`;
            if (known > 0) return `✓ Todas tus ${known} pieza(s) están tasadas (Grado A: ${qualityA}). Ajusta el precio según su valor.`;
            return 'Tras comprar mercancía, pulsa un estante para tasar desde la ventana de detalles.';
          },
          tip: 'Auto-surtir prioriza automáticamente piezas tasadas cuando coloca curiosidades costosas.'
        },
        {
          title: 'Códice — Registros y pistas de obtención',
          lead: 'Grimorio donde quedan anotados la historia, notas de Lisette y fuentes de cada curiosidad tasada.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Botón del Códice'
            : '✦ Aquí se registran tus tasaciones',
          steps: [
            { label: 'Abrir', text: 'Abre <span class="guide-chip">Códice</span> desde el menú y pulsa <span class="guide-chip">Volver a tienda</span> para regresar.' },
            { label: 'Uso', text: '<strong>Tasar</strong> registra categoría, rareza (★1–5), historia, origen y nota de Lisette (18+ entradas cuentan para el mejor final).' }
          ]
        },
        {
          title: 'Libro Mayor — Finanzas, deuda y rendimiento',
          lead: 'Abre «Libro y Equipo» para revisar ingresos, deuda restante e historial de movimientos.',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Botón Libro y Equipo'
            : '✦ Cambia de pestaña para finanzas y deuda',
          steps: [
            { label: 'Deuda', text: 'Alterna entre <span class="guide-chip">Resumen</span>, <span class="guide-chip">Deuda</span>, <span class="guide-chip">Equipo</span> e <span class="guide-chip">Historial</span>, y abona con <span class="guide-chip">Pagar 100 G</span> / <span class="guide-chip">Pagar máx.</span>.' },
            { label: 'Control', text: 'Usa el gráfico diario (<span class="guide-chip">7 días</span> / <span class="guide-chip">30 días</span> / <span class="guide-chip">Todo</span>) y <span class="guide-chip">Metas</span> para planear pagos (sin intereses).' }
          ]
        },
        {
          title: 'Equipo — Expansión, Tasación y Promoción',
          lead: 'Adquiere mejoras permanentes desde el panel de Equipo en «Libro y Equipo».',
          spotlightLabel: () => (typeof state !== 'undefined' && state.phase === 'serving')
            ? '✦ Botón Libro y Equipo'
            : '✦ Compra y gestiona mejoras aquí',
          steps: [
            { label: 'Tipos', text: 'Explora <span class="guide-chip">Expansión</span>, <span class="guide-chip">Tasación</span> y <span class="guide-chip">Promoción</span>; pulsa cada mejora para ver requisitos y comprar (efectos pasivos).' },
            { label: 'Efecto', text: 'Expansión desbloquea <strong>piezas altas y almacén 12→38</strong>; Tasación aporta <strong>descuento y tasación especial</strong>; Promoción aumenta <strong>visitas y ventas de lujo</strong>.' }
          ],
          tip: '¡Puedes volver a abrir esta guía cuando quieras desde el botón «Guía» en cualquier pantalla!'
        }
      ]
    }
  ];

  const OPENING_MEDIA_ES = {
    opening_01: { label: 'Destierro del Cielo', placeholder: 'Una ciudad celestial de mármol blanco. Vestida con galas celestes, Lisette es despojada de sus alas y arrojada hacia la Tierra.' },
    opening_02: { label: 'Callejón tras la Caída', placeholder: 'Un callejón polvoriento junto al Mercado Negro. Lisette yace en el suelo con sus ropas rasgadas y vendas en la espalda, oyendo el lejano murmullo de monedas y comercio.' },
    opening_03: { label: 'La Vieja Tienda de Antigüedades', placeholder: 'Una tienda polvorienta repleta de plumas y frascos. Un anciano ofrece un contrato mientras Lisette, encantada con un vestido gótico negro y esmeralda, sonríe orgullosa.' },
    opening_04: { label: 'El Cobro a la Mañana Siguiente', placeholder: 'La misma tienda a la mañana siguiente. Un cobrador rudo planta el contrato ante una atónita Lisette al revelarle la deuda de 45,000 G.' }
  };

  const OPENING_SCENES_ES = [
    {
      id: 'opening_01', act: 'Acto I', title: 'El Destierro', lines: [
        ['Voz Celestial', 'Índice de talento: por debajo del mínimo. Se ejecuta la sentencia de destierro.'],
        ['Lisette', '…¿Disculpe?'],
        ['Lisette', '¡¿Quéee?! ¡Tiene que haber algún error!'],
        ['Lisette', '¡Mi ojo para la tasación no tiene rival en todo el Cielo!'],
        ['Lisette', '¡Jamás —JAMÁS— aceptaré un veredicto tan absurdo!']
      ]
    },
    {
      id: 'opening_02', act: 'Acto II', title: 'Juramento en la Tierra', lines: [
        ['Lisette', '…Cielos, qué lugar tan insufriblemente polvoriento.'],
        ['Lisette', 'Aun así, todos aquí abajo se desviven por esos pequeños discos de metal.'],
        ['Lisette', '…¡Ajá!'],
        ['Lisette', '¡Conque en la Tierra quien posee más oro recibe el mayor respeto!'],
        ['Lisette', '¡Pues muy bien: me convertiré en la persona más acaudalada de todas!'],
        ['Lisette', '¡Oh-jo-jo-jo! ¡Haré que se arrepientan de haber dudado de mi talento!']
      ]
    },
    {
      id: 'opening_03', act: 'Acto III', title: 'Un Contrato Sospechoso', lines: [
        ['Anciano', 'Vaya… ¿desea iniciar un negocio propio, señorita?'],
        ['Lisette', '¡En efecto! ¡Busco un establecimiento distinguido a la altura de mi categoría!'],
        ['Anciano', 'Entonces, ¿qué le parece este mismo local? Una histórica tienda especializada en curiosidades angelicales.'],
        ['Lisette', '¡Vaya…! ¡Esta pluma es auténtica!'],
        ['Lisette', '¡Y este frasco de vidrio también… una pieza verdaderamente notable!'],
        ['Anciano', '¡Magnífico! ¡Qué ojo tan certero posee!'],
        ['Lisette', '¡Faltaría más! ¡Mi vista de tasadora jamás se equivoca!'],
        ['Anciano', 'Una propietaria como es debido debe vestir acorde. Le obsequio también este vestido.'],
        ['Lisette', '¡Cielos! ¡Por fin alguien con buen gusto en este sitio!'],
        ['Anciano', 'Bien, si tuviera la amabilidad de firmar aquí en el contrato…'],
        ['Lisette', '¡Con sumo gusto!'],
        ['Lisette', '¡Hmph! ¡Al fin, señora de mi propio dominio!'],
        ['Anciano', 'Sí, sí… le deseo la más larga de las prosperidades…']
      ]
    },
    {
      id: 'opening_04', act: 'Acto IV', title: 'El Plazo de 90 Días', lines: [
        ['Cobrador', 'Oye. ¿Tú eres la nueva dueña?'],
        ['Lisette', 'Así es. ¿Y qué asunto le trae por aquí?'],
        ['Cobrador', 'El dueño anterior debía 45,000 G. Según el contrato, acabas de heredar toda la deuda.'],
        ['Lisette', '………'],
        ['Lisette', '…¿C-Cuarenta y cinco… mil?'],
        ['Cobrador', 'Tienes 90 días para pagarla. Si fallas el plazo, nos quedamos con la tienda.'],
        ['Lisette', '¡E-Espere un momento!'],
        ['Lisette', '¡Nadie me mencionó ni una palabra de semejante cosa!'],
        ['Cobrador', 'Ahí viene bien clarito en el contrato.'],
        ['Lisette', '¡La letra es demasiado diminuta!'],
        ['Cobrador', 'Bueno, mucha suerte con eso, señorita.'],
        ['Lisette', '………'],
        ['Lisette', 'J-Je… jejeje…'],
        ['Lisette', '¡Muy bien! ¡Acepto el desafío!'],
        ['Lisette', '¡Con noventa días enteros, ganar unos meros 45,000 G será juego de niños!'],
        ['Lisette', '………'],
        ['Lisette', '…Por cierto…'],
        ['Lisette', '¿En qué consiste exactamente eso de «abastecerse al por mayor»?']
      ]
    }
  ];

  const ENDING_SCRIPTS_ES = Object.freeze({
    ending_01: {
      description: 'No logró saldar la deuda, pero ni siquiera el cobrador pudo embargar su orgullo.',
      lines: [
        [null, 'Suena la campanilla de la tienda. El cobrador entra al local.'],
        ['Cobrador', '…Llegó el día acordado.'], ['Lisette', '………'], ['Cobrador', 'Tienes el oro listo, ¿verdad?'], ['Lisette', 'E-Eso, bueno…'], ['Cobrador', 'Todavía queda esto pendiente en los libros.'],
        [null, 'Deuda restante: {debt} G'], ['Lisette', '…Estuve tan cerca…'], ['Cobrador', 'Trato es trato. La tienda pasa a nuestras manos.'], ['Lisette', '¡N-No puede ser…!'], ['Cobrador', 'Dame la llave.'],
        [null, 'Una llave metálica resuena suavemente sobre el mostrador.'], ['Lisette', '………'], ['Cobrador', 'Sin rencores. Así funcionan los negocios en la Tierra.'],
        [null, 'El cobrador se marcha. La puerta se cierra y la tienda queda en silencio.'], ['Lisette', '…Así que he vuelto a fracasar.'], ['Lisette', 'Primero en el Cielo, y ahora en la Tierra…'],
        [null, 'Un breve silencio.'], ['Lisette', '………'], ['Lisette', '…No.'],
        ['Lisette', 'Esta vez, al fin comprendo un poco lo que es el comercio.'], ['Lisette', 'Por consiguiente…'], ['Lisette', '¡La próxima vez jamás perderé!'],
        [null, 'Lisette alza el mentón. La pantalla se funde lentamente a negro.']
      ]
    },
    ending_02: {
      description: 'Solo quedó un puñado de monedas de oro… y la única tienda del mundo verdaderamente suya.',
      lines: [
        [null, 'Tintineo de monedas contadas. Golpe seco de un libro mayor al cerrarse.'], ['Cobrador', '…45,000 G. Contados y recibidos al completo.'], ['Lisette', 'J-Je…'], ['Lisette', 'Faltaría más… No existe lo imposible para alguien de mi…'],
        ['Cobrador', 'Tienes cara de caerte redonda ahora mismo.'], ['Lisette', 'Imaginaciones suyas…'], ['Cobrador', 'Como digas. Cuenta saldada. La tienda es toda tuya.'], ['Lisette', '…Sí.'], ['Cobrador', 'Cuídate. Y procura no volver a acabar en mi libreta.'],
        [null, 'Se cierra la puerta. Unos segundos de quietud.'], ['Lisette', '………'], ['Lisette', '………¡De verdad sobreviví…!'], [null, 'Lisette se desploma de bruces sobre el mostrador.'],
        ['Lisette', 'No quiero volver a ver otra moneda de oro nunca más…'], [null, 'Tras la puerta se oye la voz de un cliente.'], ['Cliente', 'Disculpe, ¿siguen abiertos?'], ['Lisette', '………'], ['Lisette', '…¡Por supuesto que sí!'], ['Lisette', '¡Bienvenido a El Gabinete de Curiosidades del Ángel!'],
        [null, 'Lisette se incorpora deprisa y alborotada. Fundido a negro.']
      ]
    },
    ending_03: {
      description: 'La muchacha desterrada por el Cielo se alzó en la Tierra como una auténtica mercader.',
      lines: [
        [null, 'Una pesada bolsa de oro cae sobre el mostrador.'], ['Cobrador', '…Pagado al completo, hasta la última moneda.'], ['Lisette', '¡Oh-jo-jo! ¡El único desenlace digno de mí!'], ['Cobrador', 'Hay que reconocértelo: jamás pensé que una señorita tan mimada lo lograría.'], ['Lisette', '¡Que le sirva de lección para no subestimar mi talento!'],
        ['Cobrador', 'Y eso que el primer día ni sabías qué era comprar al por mayor.'], ['Lisette', '¡E-Eso ya es historia antigua!'], ['Cobrador', 'Incluso en el Mercado Negro ya corre el nombre de tu tienda.'], ['Lisette', '¡Vaya! ¡Cómo no iba a correr! ¡Siéntase libre de difundirlo aún más!'],
        ['Cobrador', '…No cambias nunca, ¿eh?'], ['Cobrador', 'Eso sí, la próxima vez hazte un favor y lee la letra pequeña.'], ['Lisette', '¡No hace falta que me lo recuerde!'],
        [null, 'El cobrador se despide. La campanilla de la puerta repica alegre.'], ['Lisette', '…Jeje.'], ['Lisette', 'Esta pequeña tienda se ha vuelto bastante espléndida, ¿verdad?'], ['Lisette', 'Pensar lo cubierta de polvo que estaba cuando llegué.'],
        [null, 'La mirada recorre con calma los estantes rebosantes de curiosidades.'], ['Lisette', 'Y ahora… ¿qué prodigios llegarán aquí próximamente?'], ['Lisette', '¡Mi historia apenas acaba de empezar!'], [null, 'Una luz cálida baña el suelo de la tienda. Fundido a negro.']
      ]
    },
    ending_04: {
      description: 'El ángel tildado de incompetente halló en la Tierra un valor enteramente suyo.',
      lines: [
        [null, 'Un bullicio animado llena la próspera tienda entre el tintineo de monedas.'], ['Cliente A', '¡Dicen que esta pieza rarísima solo se consigue aquí!'], ['Cliente B', 'Si se trata de reliquias celestes, todos recomiendan que las tase primero Lady Lisette.'], ['Lisette', '¡Oh-jo-jo! ¡Qué gusto tan exquisito tienen todos ustedes!'],
        [null, 'Los clientes se marchan y vuelve la calma. El cobrador cierra el último libro.'], ['Cobrador', '…Deuda saldada. Y mírate, qué manera de prosperar.'], ['Lisette', 'Aún es muy pronto para asombrarse.'], ['Cobrador', '¿Eh?'], ['Lisette', '¡No creerá que pienso detenerme en esto!'], ['Cobrador', '…De verdad te volviste una mercader formidable.'],
        [null, 'El cobrador se marcha. Una música nocturna serena envuelve el local.'], ['Lisette', '………'], ['Lisette', 'Al recordar aquel día en que fui arrojada a la Tierra…'], ['Lisette', 'Creí haberlo perdido absolutamente todo.'],
        [null, 'Lisette contempla las relucientes vitrinas de su tienda.'], ['Lisette', 'Y, sin embargo, mire a mi alrededor: tantos tesoros hallados con mis propios ojos.'], ['Lisette', '…Jeje.'], [null, 'Lisette mira por la ventana hacia la lejana ciudad celestial en lo alto.'],
        ['Lisette', 'Contemplen desde allá arriba, habitantes del Cielo.'], ['Lisette', '¡Pueden arrepentirse cuanto gusten de haberme llamado incompetente!'], ['Lisette', '¡Ninguna simple cifra decide jamás el valor del talento de un alma!'], ['Lisette', '¡Y yo acabo de demostrarlo sin sombra de duda!'],
        [null, 'Lisette yergue el pecho con orgullo.'], ['Lisette', '¡Oh-jo-jo-jo!'], [null, 'Tras la ventana brilla la ciudad celestial. El letrero de la tienda permanece un instante antes de fundirse lentamente a negro.']
      ]
    }
  });

  const NORMAL_EVENTS_ES = {
    N01: {
      title: 'Etiqueta Equivocada', actor: 'Cliente de Paso',
      lines: [
        ['Lisette', '¡Vaya! ¡Un cliente esperando incluso antes de abrir!'],
        ['Cliente de Paso', 'Claro, con un precio así, ¿quién no compraría?'],
        ['Lisette', 'Hmph. ¡Cada pieza de mi gabinete es una ganga espléndida!'],
        ['Cliente de Paso', '¿Pluma de Ángel a 10 G, eh?'],
        ['Lisette', '………'],
        ['Lisette', '…¿Diez?'],
        ['Cliente de Paso', 'Creo que se equivocó con la etiqueta, señorita.'],
        ['Lisette', '¡E-Eso es imposi… ay!!']
      ],
      choices: [['A', 'Corregir la etiqueta al instante'], ['B', 'Ofrecer pequeña rebaja de disculpa']]
    },
    N02: {
      title: 'La Pluma Devuelta', actor: 'Cliente',
      lines: [
        ['Cliente', 'Esta pluma que compré ayer… quiero devolverla.'],
        ['Lisette', 'Vaya por Dios. ¿No fue de su agrado?'],
        ['Cliente', 'Tiembla por la noche. Y peor: susurra el nombre de alguien.'],
        ['Lisette', '………'],
        ['Lisette', 'Cielos… eso suena extraordinariamente raro.'],
        ['Cliente', '¡Deje de admirarla y haga algo al respecto!']
      ],
      choices: [['A', 'Aceptar la devolución'], ['B', 'Rechazar la devolución']]
    },
    N03: {
      title: 'Vendedor Sospechoso', actor: 'Vendedor',
      lines: [
        ['Vendedor', 'Eh, señorita, traigo una joyita. Le dejo una Pluma de Ángel a precio especial.'],
        ['Lisette', '¡Vaya! ¿Un trato especial en reconocimiento a mi talento?'],
        ['Vendedor', '¡Claro! A simple vista se nota que está destinada a la grandeza.'],
        ['Lisette', '¡Oh-jo-jo! ¡Al fin alguien con ojo para la distinción!'],
        ['Vendedor', '…Y bien, ¿qué me dice?']
      ],
      choices: [['A', 'Comprarla al momento'], ['B', 'Tasar antes de comprar'], ['C', 'Rechazar']]
    },
    N04: {
      title: 'Recomendación Habitual', actor: 'Cliente Habitual',
      lines: [
        ['Cliente Habitual', 'Dicen por ahí que su tienda está ganando muy buena fama últimamente.'],
        ['Lisette', '¡Faltaría más! Conmigo como propietaria, ¿cómo no iba a hacerlo?'],
        ['Cliente Habitual', '¿Quiere que le mande a algunos conocidos?'],
        ['Lisette', '¡Vaya! ¡Pues sí, por favor!'],
        ['Cliente Habitual', 'Por supuesto, les hará algún detallito a los que vengan de mi parte, ¿no?'],
        ['Lisette', '…¿Disculpe?']
      ],
      choices: [['A', 'Dar descuento a recomendados'], ['B', 'Recibirlos a precio normal']]
    },
    N05: {
      title: 'El Frasco Agrietado', actor: null,
      lines: [
        ['Lisette', 'Bien, coloquemos la mercancía de hoy con la debida elegancia…'],
        ['Narración', 'Clinc.'],
        ['Lisette', '…¿Oh?'],
        ['Lisette', '¿Una grieta… en el vidrio?'],
        ['Narración', 'El líquido del interior comienza a filtrarse lentamente.'],
        ['Lisette', '¡O-Oiga! ¡No gotee sin mi permiso!']
      ],
      choices: [['A', 'Reparar el frasco'], ['B', 'Liquidarlo barato con tara'], ['C', 'Descartarlo']]
    },
    N06: {
      title: 'La Anciana Regateadora', actor: 'Anciana',
      lines: [
        ['Anciana', 'Sea un encanto y rebájeme un poquito esta pieza, ¿quiere?'],
        ['Lisette', 'Disculpe, ¡es una curiosidad de noble estirpe celestial!'],
        ['Anciana', '¿De verdad le cobraría el precio entero a una pobre anciana?'],
        ['Lisette', 'Ugh…'],
        ['Anciana', 'Vamos, hágale una rebajita a esta vieja, cielo.'],
        ['Lisette', '¡E-El regateo nunca figuró en el temario del Cielo!']
      ],
      choices: [['A', 'Vender con rebaja'], ['B', 'Negarse a regatear']]
    },
    N07: {
      title: 'Polvo de Alas Falso', actor: 'Vendedor',
      lines: [
        ['Vendedor', '¡Conseguí Polvo de Alas Celestial auténtico!'],
        ['Lisette', 'Oh, ¿de veras?'],
        ['Vendedor', '¡Por supuesto! ¡Mire ese brillo!'],
        ['Lisette', '………'],
        ['Lisette', '…Curioso. La luminiscencia parpadea de un modo muy antinatural.'],
        ['Vendedor', '¡S-Son imaginaciones suyas!']
      ],
      choices: [['A', 'Comprarlo barato igual'], ['B', 'Despedirlo']]
    },
    N08: {
      title: 'Día de Lluvia', actor: null,
      lines: [
        ['Narración', 'Una lluvia intensa repiquetea sin tregua contra los cristales.'],
        ['Lisette', '…Cielos, qué aguacero tan implacable.'],
        ['Lisette', 'Apenas saldrá un alma a la calle con este tiempo.'],
        ['Lisette', '…¡No! ¡No voy a rendirme ante una simple tormenta!']
      ],
      choices: [['A', 'Repartir carteles urgentes'], ['B', 'Abrir con normalidad']]
    },
    N09: {
      title: 'El Pequeño Ángel Perdido', actor: 'Niño sin Alas',
      lines: [
        ['Niño', '…Disculpe…'],
        ['Lisette', 'Vaya. ¿Qué le ocurre?'],
        ['Niño', 'No sé cómo volver a casa…'],
        ['Lisette', '………'],
        ['Narración', 'La mirada de Lisette se posa en la espalda del niño, donde quedan tenues cicatrices de alas cercenadas.'],
        ['Lisette', '…Ya veo. Así que tú también…'],
        ['Niño', '…?'],
        ['Lisette', '¡Ejem! Ante todo, ¡toma algo caliente para comer!']
      ],
      choices: [['A', 'Darle comida y buscar refugio'], ['B', 'Indicarle el refugio municipal']]
    },
    N10: {
      title: 'Guerra de Precios', actor: 'Mercader Vecino',
      lines: [
        ['Mercader Vecino', 'La tienda de enfrente acaba de lanzar una liquidación masiva.'],
        ['Lisette', '¡Cielos! Qué forma tan vulgar de hacer comercio.'],
        ['Mercader Vecino', '¿No le van a quitar la clientela?'],
        ['Lisette', '¡Hmph! ¡Conque osan retarme a un duelo mercantil!']
      ],
      choices: [['A', 'Bajar precios para competir'], ['B', 'Competir solo por calidad']]
    },
    N11: {
      title: 'Encargo al por Mayor', actor: 'Enviado Noble',
      lines: [
        ['Enviado', 'Mi señor desea adquirir dos ejemplares de esta pieza.'],
        ['Lisette', '¡Vaya! ¡Un cliente de gran porte!'],
        ['Enviado', 'Al llevar dos de una vez, ¿podría concedernos una leve rebaja?'],
        ['Lisette', '…¿Una rebaja?'],
        ['Enviado', 'En efecto. Estoy dispuesto a pagar en oro ahora mismo.'],
        ['Lisette', 'J-Hmph. ¡Así que esto es una auténtica negociación mercantil!']
      ],
      choices: [['A', 'Aceptar el pedido doble'], ['B', 'Mantener el precio íntegro']]
    },
    N12: {
      title: 'Limpieza de la Tienda', actor: null,
      lines: [
        ['Lisette', '…¿Oh?'],
        ['Narración', 'Al pasar un dedo enguantado por el estante queda una gruesa marca de polvo.'],
        ['Lisette', '¡¿Q-Qué hace todo este polvo aquí?!'],
        ['Lisette', '¡Un gabinete ilustre no puede parecer una ruina abandonada!'],
        ['Lisette', '…¿Espere? ¿Ya estaba así cuando me mudé?']
      ],
      choices: [['A', 'Contratar limpieza'], ['B', 'Limpiar usted misma'], ['C', 'Dejarlo como está']]
    }
  };

  const SPECIAL_EVENTS_ES = {
    S01: {
      title: 'La Pluma que Llora', actor: 'Visitante Velado',
      lines: [
        ['Narración', 'A altas horas de la noche, un sollozo suave resuena desde los estantes vacíos.'],
        ['Lisette', '…¿Hola? ¿Hay alguien ahí?'],
        ['Narración', 'Sobre el estante reposa una única Pluma de Ángel tasada.'],
        ['Narración', 'Cada vez que la pluma tiembla, un leve gemido flota en el aire.'],
        ['Lisette', '…¿No estará llorando de verdad esta pluma?'],
        ['Lisette', 'Vamos, la mercancía debería guardar silencio fuera de horario…'],
        ['Narración', 'A la mañana siguiente llega un visitante con el rostro cubierto por un velo.'],
        ['Visitante Velado', 'Anoche oí una voz salir de esta tienda.'],
        ['Lisette', '…¿Usted también la oyó?'],
        ['Visitante Velado', 'Véndame esa pluma. Pagaré cinco veces su precio habitual.'],
        ['Lisette', '…Parece usted extraordinariamente bien informado.']
      ],
      choices: [['A', 'Vender a precio altísimo'], ['B', 'Conservarla guardada'], ['C', 'Deshacerse de ella']],
      replies: {
        A: [['Visitante Velado', 'Por fin… podrá descansar en paz.'], ['Lisette', '…¿Descansar? ¿A quién se refiere?'], ['Narración', 'El visitante se marcha sin responder.']],
        B: [['Lisette', '…Descubriré yo misma la verdad tras esta voz.'], ['Narración', 'Aquella noche, la pluma no volvió a llorar jamás.']],
        C: [['Lisette', '…No soporto dejarla llorando ni un instante más.']]
      }
    },
    S02: {
      title: 'El Coleccionista Silencioso', actor: 'Coleccionista Enmascarado',
      lines: [
        ['Narración', 'Un cliente con máscara negra entra sin pronunciar una sola palabra.'],
        ['Lisette', 'Bienvenido. ¿Qué desea buscar hoy?'],
        ['Narración', 'Sin hablar, señala directamente la Vitrina con Llave.'],
        ['Lisette', '…¿Esa pieza?'],
        ['Narración', 'Desliza un papel sobre el mostrador. La cifra escrita triplica el precio fijado.'],
        ['Lisette', '………'],
        ['Lisette', 'Vaya, qué cliente tan sumamente generoso.'],
        ['Narración', 'Una segunda nota advierte: «No preguntes de dónde salió».']
      ],
      choices: [['A', 'Venderla'], ['B', 'Rechazar']],
      replies: {
        A: [['Lisette', '…Entendido. Muchas gracias por su compra.'], ['Narración', 'Tomando la pieza, el visitante se esfuma sin hacer un solo ruido.']],
        B: [['Lisette', 'Disculpe, mas incluso este gabinete se rige por sus propios principios.'], ['Narración', 'El enmascarado se retira en silencio.']]
      }
    },
    S03: {
      title: 'Carta Sellada del Cielo', actor: 'Contrabandista',
      lines: [
        ['Narración', 'Un sobre plateado reposa en el umbral, lacrado con un blasón del Cielo.'],
        ['Lisette', '…Esto es…'],
        ['Narración', 'Sus dedos se detienen en el aire.'],
        ['Lisette', 'Escritura de sellado celestial… ¿Por qué aquí?'],
        ['Narración', 'En ese instante, un contrabandista surge del callejón.'],
        ['Contrabandista', '¿Quieres saber qué dice dentro o convertirlo directo en oro?'],
        ['Lisette', '…Qué pregunta tan impertinente.'],
        ['Contrabandista', 'Ese sobre vale una buena suma. Mientras el sello siga intacto.']
      ],
      choices: [['A', 'Descifrar la carta'], ['B', 'Venderla al contrabandista'], ['C', 'Guardarla sellada']],
      replies: {
        A: [['Lisette', '…Logré descifrarla.'], ['Narración', '«Se ha avistado un par de alas sin registrar en la Tierra».'], ['Lisette', '…¿Qué demonios significa eso?']],
        B: [['Contrabandista', 'Decisión inteligente.'], ['Lisette', '…Son solo negocios. Sí, puros negocios.']],
        C: [['Lisette', 'Por ahora… fingiré no haberla visto jamás.']]
      }
    },
    S04: {
      title: 'El Ojo Sellado', actor: null,
      lines: [
        ['Lisette', '…Qué peculiar.'],
        ['Narración', 'Dentro de la vitrina, el ojo sellado en vidrio gira despacio.'],
        ['Narración', 'Si Lisette va a la derecha, el iris la sigue; si va a la izquierda, también.'],
        ['Lisette', '…¿Me estás mirando?'],
        ['Narración', 'Con calma deliberada, el ojo parpadea.'],
        ['Lisette', '…¡Ah!'],
        ['Narración', 'Tras un tenso silencio, Lisette endereza la postura.'],
        ['Lisette', '…Haga el favor de no subestimar a una maestra tasadora.']
      ],
      choices: [['A', 'Reforzar el sello'], ['B', 'Venderlo tal cual'], ['C', 'Retirarlo hoy de la venta']],
      replies: {
        A: [['Lisette', '…Listo. Eso bastará para mantenerte bien quieto.'], ['Narración', 'El ojo se cierra apaciblemente.']],
        B: [['Lisette', '…Qué estupendo que encontrara un nuevo dueño.'], ['Narración', 'Por un resquicio del envoltorio, el ojo seguía clavado en ella.']],
        C: [['Lisette', '…Hoy te tomarás un pequeño descanso.']]
      }
    },
    S05: {
      title: 'Invitación a la Subasta', actor: 'Subastador',
      lines: [
        ['Narración', 'Llega a la tienda un sobre negro con una invitación en tinta dorada.'],
        ['Lisette', '¡Vaya! ¿Una invitación a una subasta privada?'],
        ['Lisette', '¡Hmph! ¡Al fin mi prestigio recibe el reconocimiento debido!'],
        ['Narración', 'Bajo la ciudad, mercaderes enmascarados se reúnen en un salón a la luz de las velas.'],
        ['Subastador', 'Lote estelar de esta noche: un Cristal de Memoria, calidad garantizada.'],
        ['Lisette', '…Eso sí es una auténtica maravilla.'],
        ['Subastador', 'La puja inicial se fija en 1,600 G.']
      ],
      choices: [['A', 'Ganar la puja'], ['B', 'Dejarlo pasar']],
      replies: {
        A: [['Lisette', '¡Oh-jo-jo! ¡Querer superarme en una puja… les falta un siglo!']],
        B: [['Lisette', '…Llamaremos a la salida de hoy «estudio de mercado».'], ['Narración', 'Cae el martillo y el cristal pasa a manos de otro mercader.']]
      }
    },
    S06: {
      title: 'La Aureola Perdida', actor: 'Cliente Encapuchado',
      lines: [
        ['Narración', 'Justo antes del cierre, una figura solitaria entra oculta bajo una honda capucha.'],
        ['Cliente Encapuchado', '…Muéstrame la aureola.'],
        ['Lisette', '¿Se refiere a esta pieza?'],
        ['Cliente Encapuchado', '…No hay duda.'],
        ['Lisette', 'Parece usted bastante entendido en reliquias celestes.'],
        ['Cliente Encapuchado', 'Esa reliquia no pertenece a la Tierra.'],
        ['Lisette', '…Vaya por Dios. Mi gabinete rebosa de cosas que no pertenecen a la Tierra.'],
        ['Narración', 'El visitante deja escapar una risa queda.'],
        ['Cliente Encapuchado', 'Entonces pagaré lo que vale.']
      ],
      choices: [['A', 'Vender por suma regia'], ['B', 'Rechazar y conservarla']],
      replies: {
        A: [['Cliente Encapuchado', 'Al fin podré devolverla.'], ['Lisette', '…¿Devolver qué, exactamente?'], ['Narración', 'El visitante no ofrece respuesta.']],
        B: [['Lisette', 'Aún no he terminado de medir el verdadero valor de esta reliquia.'], ['Cliente Encapuchado', '…Te arrepentirás de esto.'], ['Lisette', 'Si me arrepiento o no lo decido únicamente yo.']]
      }
    }
  };

  const DEBT_EVENT_DATA_ES = {
    D01: {
      title: 'Primer Recordatorio',
      base: [
        ['Narración', 'Se abre la puerta de la tienda y entra un hombre demasiado familiar.'],
        ['Cobrador', 'Buenas. ¿Qué tal marcha el negocio?'],
        ['Lisette', '¡Oh-jo-jo! ¡Espléndidamente, faltaría más!'],
        ['Cobrador', 'Ajá. ¿Y cuánto has devuelto ya?'],
        ['Lisette', '………'],
        ['Cobrador', '…Oye.'],
        ['Lisette', '¡A-Apenas estoy entrando en calor!'],
        ['Cobrador', 'Ya pasó un tercio del otoño. No olvides el trato.'],
        ['Lisette', '¡Como si pudiera olvidarlo!']
      ],
      good: [
        ['Cobrador', '…Vaya, vaya. ¿Ya pagaste tanto?'],
        ['Lisette', '¡Faltaría más! ¿Empieza a captar la magnitud de mi talento?'],
        ['Cobrador', 'Solo no te confíes y compres género de más.']
      ],
      paid: [
        ['Cobrador', '…Jamás imaginé que saldarías toda la cuenta tan pronto.'],
        ['Lisette', '¡Oh-jo-jo! ¡Una mera bagatela para mí!'],
        ['Cobrador', 'Entonces disfruta llevando tu propio negocio de aquí en adelante.']
      ]
    },
    D02: {
      title: 'Inspección Intermedia',
      base: [
        ['Narración', 'El cobrador se inclina sobre el mostrador para ojear el libro mayor.'],
        ['Cobrador', 'Va siendo hora de ponerse seria, señorita.'],
        ['Lisette', '¡Lo he tomado en serio desde el primer día!'],
        ['Cobrador', '…Curioso, porque tus libros todavía pesan bastante.'],
        ['Lisette', '…¡Tsk!'],
        ['Cobrador', 'Quedan treinta días. Veamos cifras de verdad.']
      ],
      good: [
        ['Cobrador', '…Nada mal. Apenas queda nada pendiente.'],
        ['Lisette', '¡Hmph! ¡Jamás subestime mi brillantez!'],
        ['Cobrador', 'Aun así, no bajes la guardia hasta la última moneda.']
      ],
      bad: [
        ['Cobrador', '…A este ritmo, acabaré recuperando las llaves de la tienda.'],
        ['Lisette', '¡E-Eso jamás ocurrirá!'],
        ['Cobrador', 'Treinta días restantes. Más te vale obrar un milagro.']
      ],
      paid: [
        ['Cobrador', 'Ya no queda nada que cobrar. Solo pasé a ver el local.'],
        ['Lisette', '¡Vaya! ¿Entonces seguro que piensa comprar algo?'],
        ['Cobrador', '…Siempre pensando en vender, ¿eh?']
      ]
    },
    D03: {
      title: 'Último Aviso',
      base: [
        ['Narración', 'Un viento frío de otoño sacude la puerta de entrada.'],
        ['Cobrador', 'Quedan diez días.'],
        ['Lisette', '…Lo sé perfectamente.'],
        ['Cobrador', 'Ya no valen excusas de aquí al final.'],
        ['Lisette', 'No tengo la menor intención de darlas.'],
        ['Cobrador', '…Je.'],
        ['Lisette', 'Defenderé esta tienda con mis propias manos; recuérdelo bien.'],
        ['Cobrador', '…Te tomo la palabra.']
      ],
      good: [
        ['Cobrador', 'Diez días y solo te queda una pizca.'],
        ['Lisette', 'En efecto. Tras llegar hasta aquí, no flaquearé ahora.'],
        ['Cobrador', 'No tropieces en la meta.'],
        ['Lisette', 'Faltaría más. Seguiré comerciando hasta el último día.']
      ],
      bad: [
        ['Cobrador', '¿De verdad crees que podrás reunir esa suma en diez días?'],
        ['Lisette', '………'],
        ['Cobrador', 'Ya no valen excusas.'],
        ['Lisette', '…Lo sé.'],
        ['Lisette', 'Aun así, me niego a rendirme antes del toque final.']
      ],
      paid: [
        ['Cobrador', 'Casi acaba el otoño. Todavía no me creo que no quede nada por cobrar.'],
        ['Lisette', 'Hmph. ¡Dé mi talento por demostrado!'],
        ['Cobrador', '…Sí. Como mercader, te lo reconozco.'],
        ['Lisette', '…¡Faltaría más!']
      ]
    }
  };

  const STORY_ACTORS_ES = {
    S01: 'Visitante Velado',
    S02: 'Coleccionista Enmascarado',
    S03: 'Contrabandista',
    S05: 'Subastador',
    S06: 'Cliente Encapuchado',
    D01: 'Cobrador',
    D02: 'Cobrador',
    D03: 'Cobrador'
  };

  root.STORY_ES = {
    CODEX_RARITY_LABELS_ES,
    CODEX_MANUSCRIPT_ES,
    GUIDE_PARTS_ES,
    OPENING_MEDIA_ES,
    OPENING_SCENES_ES,
    ENDING_SCRIPTS_ES,
    NORMAL_EVENTS_ES,
    SPECIAL_EVENTS_ES,
    DEBT_EVENT_DATA_ES,
    STORY_ACTORS_ES
  };
})(typeof window !== 'undefined' ? window : globalThis);
