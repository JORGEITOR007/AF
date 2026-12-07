/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MAIN ORCHESTRATOR & APPLICATION ROUTER
 * ==============================================================================
 * Conecta los 5 mundos, 35 niveles, la tienda expandida, inventario,
 * misiones, colecciones y el sistema de guardado sin dependencias externas.
 */

window.AF = window.AF || {};

(function() {
  // Variables globales de ejecución
  window.currentLevel = 1;
  window.currentSublevel = 1;
  window.maxSublevels = 3;
  window.winPending = false;
  window.runErrors = 0;
  window.speedChallengesEnabled = false;

  // --- DICCIONARIO COMPLETO DE LECCIONES (35 NIVELES) ---
  const allLessons = {
    // MUNDO 1: ARCHIPIÉLAGO ORIGINAL (11 ISLAS)
    1: {
      title: 'Isla 1: ¿Necesidad o Deseo?',
      emoji: '🍎 vs 🎮',
      text: 'Aprender a diferenciar una necesidad vital de un gusto pasajero es el primer paso para proteger tu dinero. Las necesidades cubren tu supervivencia y desarrollo; los deseos son placeres que pueden esperar.',
      tips: [
        'Alimentación, salud, vivienda y educación siempre son prioridad uno.',
        'Un juguete nuevo o una golosina son gustos opcionales.',
        'Pregúntate siempre antes de comprar: "¿Qué pasa si espero una semana?"'
      ]
    },
    2: {
      title: 'Isla 2: Mi Presupuesto Equilibrado',
      emoji: '⚖️',
      text: 'Un presupuesto no te quita libertad, ¡te da control! La regla de oro consiste en no gastar jamás más de lo que ingresa y equilibrar tus compras para no contraer deudas.',
      tips: [
        'Nunca gastes más de lo que ingresas.',
        'Anota tus ingresos y tus salidas con honestidad.',
        'Aparta el ahorro al inicio del periodo, no lo que "sobre".'
      ]
    },
    3: {
      title: 'Isla 3: Decidir con Calma',
      emoji: '🧠',
      text: 'Las compras por impulso son el mayor enemigo del ahorro. Cuando recibes dinero inesperado, distribuirlo entre una recompensa justa y tu meta futura es la decisión más sabia.',
      tips: [
        'Divide los ingresos extraordinarios: una parte para ahorrar y otra para disfrutar.',
        'Plantear metas de mediano plazo (ej. 3 semanas) entrena tu disciplina.',
        'Pensar a futuro te permite comprar bienes de mayor valor y utilidad.'
      ]
    },
    4: {
      title: 'Isla 4: Monedas en Acción y Riesgo',
      emoji: '🪙',
      text: 'El dinero debe cuidarse. Mientras que una alcancía protege tus ahorros de forma segura, toda inversión o negocio conlleva riesgos que deben analizarse cuidadosamente.',
      tips: [
        'Cada moneda cuenta para construir tu fondo.',
        'No pongas todos los huevos en la misma canasta.',
        'Comienza siempre con un fondo de seguridad antes de arriesgar.'
      ]
    },
    5: {
      title: 'Isla 5: Ahorrar para una Meta',
      emoji: '🎯',
      text: 'Las metas grandes se logran con pequeños pasos semanales. Cumplir un objetivo programado produce una satisfacción duradera que supera cualquier antojo momentáneo.',
      tips: [
        'Establece una cantidad fija semanal (ej. $20 semanales para reunir $60).',
        'No toques los ahorros de tu meta para antojos de última hora.',
        'Celebra cada paso que te acerca a la cima.'
      ]
    },
    6: {
      title: 'Isla 6: Comparar Precios y Ofertas',
      emoji: '🛍️',
      text: 'El precio más bajo no siempre es la mejor compra, y lo más caro no siempre es lo mejor. Aprender a calcular el costo por kilogramo o unidad revela la verdadera economía.',
      tips: [
        'Calcula el precio unitario: divide el precio total entre la cantidad.',
        'Evalúa la calidad: si un producto barato se rompe rápido, gastarás el doble.',
        'Compra a granel solo si realmente vas a consumir el producto antes de que venza.'
      ]
    },
    7: {
      title: 'Isla 7: El Plan de 30 Días',
      emoji: '📅',
      text: 'La constancia vence al talento cuando se trata de finanzas. Un plan mensual dividido en semanas te permite sortear gastos imprevistos sin abandonar tus sueños.',
      tips: [
        'Divide tu meta mensual en 4 pagos semanales sencillos.',
        'Revisa tu avance cada fin de semana.',
        'Si surge un dinero extra, resérvalo para amortiguar emergencias.'
      ]
    },
    8: {
      title: 'Isla 8: Compras Inteligentes',
      emoji: '🛡️',
      text: 'Los comercios usan promociones para acelerar tus decisiones. Un verdadero comprador inteligente calcula los porcentajes reales y nunca compra algo solo porque "está en rebaja".',
      tips: [
        'Un 50% de descuento en algo que no necesitas sigue siendo un gasto del 100%.',
        'Compara opciones antes de pasar por caja.',
        'Verifica que la suma total se ajuste a lo que tienes en el bolsillo.'
      ]
    },
    9: {
      title: 'Isla 9: Inversión, Futuro y Paciencia',
      emoji: '🌱',
      text: 'Invertir en tu educación y en proyectos productivos hace que tu esfuerzo crezca. Sin embargo, no existen ganancias mágicas: la paciencia y el estudio son indispensables.',
      tips: [
        'Aprender un oficio o habilidad es la inversión más rentable.',
        'Desconfía de ofertas que prometen dinero fácil o duplicar sin esfuerzo.',
        'El tiempo premia a quienes empiezan a ahorrar temprano.'
      ]
    },
    10: {
      title: 'Isla 10: Memoria del Ahorro',
      emoji: '🧠',
      text: 'Nuestros hábitos determinan nuestro destino financiero. Emparejar decisiones sabias fortalece tu cerebro para actuar con rapidez y sensatez en el día a día.',
      tips: [
        'Planear, comparar, ahorrar y reflexionar son hábitos de por vida.',
        'Equivocarse es normal: lo importante es reajustar el rumbo sin rendirse.',
        'La memoria financiera se ejercita con la práctica constante.'
      ]
    },
    11: {
      title: 'Isla 11: Cumbre de Maestría Financiera',
      emoji: '🏆',
      text: 'Has recorrido las 11 islas del archipiélago y demostrado que tienes las herramientas para administrar tus recursos con criterio, responsabilidad y visión de futuro.',
      tips: [
        'Aplica lo aprendido en tus decisiones personales y familiares.',
        'Reclama tu Diploma Oficial de Graduado del Archipiélago.',
        '¡Nuevas rutas marítimas hacia la Isla del Comercio te esperan!'
      ]
    },

    // MUNDO 2: ISLA DEL COMERCIO (201-206)
    201: {
      title: 'Gran Mercado',
      emoji: '🌾 vs 🌾🌾',
      text: 'Aprende con Doña Clara a calcular el costo por kilogramo o litro. Comprar paquetes más grandes suele ser más barato por kilo, pero solo si realmente lo vas a aprovechar sin desperdiciar.',
      tips: [
        'Divide el precio total entre los kilos para conocer el costo unitario.',
        'Compara siempre dos marcas o presentaciones antes de pagar.',
        'No compres en exceso cosas perecederas que se echan a perder.'
      ]
    },
    202: {
      title: 'Plaza de los Comerciantes',
      emoji: '📋 vs 🎈',
      text: 'Los mercados están llenos de luces y ofertas diseñadas para atrapar tu atención. Mantenerte fiel a tu lista de compras planificadas te protege de gastar tu dinero en compras por impulso.',
      tips: [
        'Haz una lista antes de salir de casa y apégate a ella.',
        'Si ves algo atractivo fuera de lista, espera 24 horas antes de comprarlo.',
        'La satisfacción de cumplir tus metas dura mucho más que un gusto momentáneo.'
      ]
    },
    203: {
      title: 'Tienda de los Inventos',
      emoji: '💵🪙',
      text: 'El cálculo del cambio es una habilidad diaria indispensable. Resta primero las decenas y luego las unidades para verificar que te entreguen el vuelto exacto.',
      tips: [
        'Cuenta siempre tu dinero en el mostrador antes de retirarte.',
        'Cambio a recibir = Dinero que entregaste - Precio del producto.',
        'Si notas un error, coméntalo con amabilidad y respeto.'
      ]
    },
    204: {
      title: 'Puerto Mercantil',
      emoji: '🚢📦',
      text: 'Administrar un puesto requiere llevar cuentas de entradas y salidas. El dinero que entra por las ventas no es todo ganancia: primero se pagan los costos de mercadería e inventario.',
      tips: [
        'Ingresos = Cantidad vendida × Precio unitario.',
        'Lleva inventario diario para saber qué productos se agotan.',
        'Ganancia = Ingresos totales - Costos de la mercadería.'
      ]
    },
    205: {
      title: 'Calle de las Ofertas',
      emoji: '🏷️⚠️',
      text: 'No todo lo que tiene un cartel rojo es una oferta real. Algunas tiendas inflan los precios antes de anunciar una supuesta rebaja. El comprador inteligente calcula el 50% real.',
      tips: [
        'El 50% de descuento siempre es la mitad exacta del precio original.',
        'Desconfía de precios inflados artificialmente.',
        'Comprar algo que no necesitas solo porque está en oferta es tirar el dinero.'
      ]
    },
    206: {
      title: 'Centro de Intercambio',
      emoji: '🧭⭐',
      text: 'El gran reto del comercio: armar una canasta de expedición que cubra las 3 necesidades esenciales sumando exactamente $100 sin pasarte ni un solo centavo.',
      tips: [
        'Prioriza siempre alimentos, salud y agua antes de artículos de diversión.',
        'Suma continuamente tus gastos para verificar el balance.',
        '¡Al completar este desafío desbloquearás la Ciudad del Ahorro!'
      ]
    },

    // MUNDO 3: CIUDAD DEL AHORRO (301-306)
    301: {
      title: 'Banco de las Metas',
      emoji: '⏳🎯',
      text: 'Don Mateo te enseña que no todas las metas requieren el mismo tiempo. Clasificar tus sueños en Corto Plazo (días), Mediano Plazo (meses) y Largo Plazo (años) te permite planificar tu ritmo.',
      tips: [
        'Corto plazo: útil para compras de la semana como materiales escolares.',
        'Mediano plazo: requiere constancia mensual para objetos como bicicletas.',
        'Largo plazo: visión de futuro para estudios o proyectos de vida.'
      ]
    },
    302: {
      title: 'Plaza del Ahorro',
      emoji: '🐷🔒',
      text: '"Págate a ti mismo primero": Si esperas a ver qué te sobra al final del mes, casi nunca sobrará nada. Aparta tu porcentaje de ahorro inmediatamente al recibir un ingreso.',
      tips: [
        'El ahorro es un compromiso prioritario contigo mismo.',
        'Cuida los gastos hormiga: monedas pequeñas diarias que se vuelven cientos al mes.',
        'Mantén tu alcancía en un lugar protegido.'
      ]
    },
    303: {
      title: 'Torre del Presupuesto',
      emoji: '✉️✉️✉️',
      text: 'La técnica de sobres 50/30/20 divide tu ingreso en tres cajones claros: 50% para Necesidades vitales, 30% para Gustos y pasatiempos, y 20% intocable para Ahorro del futuro.',
      tips: [
        '50% Necesidades: comida, transporte, techo y salud.',
        '30% Deseos: salidas, juegos y gustos personales planeados.',
        '20% Ahorro: tu escudo protector ante contingencias.'
      ]
    },
    304: {
      title: 'Casa de las Alcancías',
      emoji: '🛡️🔧',
      text: 'Los imprevistos ocurren siempre: una llanta rota, una medicina veterinaria o un tubo averiado. Tener un Fondo de Emergencia evita que tengas que endeudarte con prestamistas caros.',
      tips: [
        'El fondo de emergencia solo se usa para verdaderas urgencias familiares.',
        'Evita las deudas con altos intereses que encadenan tus ingresos.',
        'Cuando uses una parte de tu fondo, reponlo poco a poco en las semanas siguientes.'
      ]
    },
    305: {
      title: 'Parque de los Sueños',
      emoji: '🏆✨',
      text: 'La Gratificación Postergada es el superpoder de quienes logran grandes cosas. Resistir una recompensa pequeña hoy para obtener un logro diez veces mayor mañana te llena de orgullo propio.',
      tips: [
        'Los bienes duraderos y de calidad superan por mucho a las compras efímeras.',
        'La constancia diaria de $5 acumula $150 al mes.',
        'Sentir que compras algo con tu propio esfuerzo fortalece tu autoestima.'
      ]
    },
    306: {
      title: 'Centro de Planificación',
      emoji: '📋🏛️',
      text: 'El desafío maestro con Don Mateo: equilibrar un Presupuesto Familiar Mensual de $400 repartido de forma armoniosa entre Vivienda, Alimentación, Educación y Fondo de Reserva.',
      tips: [
        'Todos los ingresos deben tener un destino claro asignado.',
        'Vivienda $150, Alimentos $130, Educación $60, Reserva $60.',
        '¡Al completar este reto desbloquearás el Puerto de las Oportunidades!'
      ]
    },

    // MUNDO 4: PUERTO DE LAS OPORTUNIDADES (401-406)
    401: {
      title: 'Puerto de los Inventores',
      emoji: '💡🌱',
      text: 'Jorge el Inventor te enseña que un verdadero emprendimiento no nace de querer ganar dinero rápido, sino de resolver un problema real de tu comunidad creando valor y bienestar.',
      tips: [
        'Observa qué necesitan tus vecinos o compañeros de escuela.',
        'Aporta valor agregado con diseño útil, calidad y respeto ecológico.',
        'El emprendimiento ético mejora el entorno de todos.'
      ]
    },
    402: {
      title: 'Taller de Ideas',
      emoji: '📓📐',
      text: 'Todo producto tiene un Costo Unitario de Producción (suma de todos sus materiales y trabajo). Vender por encima del costo genera ganancia; vender por debajo causa pérdidas inmediatas.',
      tips: [
        'Costo Unitario = Insumos + Mano de obra + Empaque.',
        'Precio de venta = Costo Unitario + Margen de Ganancia justo.',
        'Nunca vendas por debajo del costo o tu proyecto quebrará.'
      ]
    },
    403: {
      title: 'Feria de Emprendedores',
      emoji: '🧵⚖️',
      text: 'Ingresos Totales vs Ganancia Neta: No te gastes todo el dinero cobrado en la caja. Primero se reponen los costos de los insumos consumidos para seguir produciendo mañana.',
      tips: [
        'Ganancia Neta = Ingresos por ventas - Costos totales de producción.',
        'Repón siempre la caja de insumos para no paralizar el taller.',
        'Reinvertir una parte de las ganancias hace que tu negocio crezca.'
      ]
    },
    404: {
      title: 'Plaza de los Negocios',
      emoji: '🤝📊',
      text: 'El éxito de un proyecto radica en el trabajo en equipo. Asignar roles según habilidades (producción, finanzas y atención al cliente) y mantener cuentas transparentes genera confianza.',
      tips: [
        'Las finanzas exigen honestidad, precisión y libros contables claros.',
        'Los desacuerdos se resuelven con diálogo y análisis de datos.',
        'La transparencia fortalece los lazos entre socios.'
      ]
    },
    405: {
      title: 'Fábrica de Inventos',
      emoji: '🍋🥤',
      text: 'Simulador completo de negocio: invierte tu capital inicial en limones y vasos, fija un precio competitivo y atractivo, atiende a los clientes y calcula tu saldo final en caja.',
      tips: [
        'Fija un precio justo: ni tan barato que pierdas, ni tan caro que nadie compre.',
        'Cuida la higiene y la atención cordial al cliente.',
        'Calcula tu ganancia final restando el capital inicial invertido.'
      ]
    },
    406: {
      title: 'Mercado de Creadores',
      emoji: '🥕🌟',
      text: 'Lanzamiento del Proyecto de Huerta Escolar con Jorge: integra costos, volumen de cosecha, precio accesible a la comunidad y donación para la biblioteca escolar.',
      tips: [
        'Calcula el precio dividiendo los ingresos proyectados entre las canastas producidas.',
        'Demuestra que un proyecto sustentable genera prosperidad colectiva.',
        '¡Al completar este reto desbloquearás la Metrópolis Financiera!'
      ]
    },

    // MUNDO 5: METRÓPOLIS FINANCIERA (501-506)
    501: {
      title: 'Centro Financiero',
      emoji: '🏛️🧺',
      text: 'La Licenciada María Paula te enseña la diferencia entre Ahorro (seguridad para emergencias) e Inversión (hacer trabajar un excedente productivo asumiendo riesgos medidos). Diversificar es la clave.',
      tips: [
        'Solo se invierte dinero que no comprometa tu comida ni tu techo.',
        'Diversifica: no pongas todos tus recursos en un solo proyecto.',
        'El tiempo y la reinversión de beneficios crean crecimiento exponencial.'
      ]
    },
    502: {
      title: 'Torre de las Decisiones',
      emoji: '⏳💳',
      text: 'Toda elección financiera de hoy tiene repercusiones a 12 meses o 5 años. Evitar deudas innecesarias, hacer mantenimiento preventivo e invertir en educación transforma tu futuro.',
      tips: [
        'Los intereses de deudas de consumo duplican el costo real de los productos.',
        'Aprender habilidades nuevas es el activo que nadie te puede quitar.',
        'La prevención temprana ahorra enormes costos imprevistos.'
      ]
    },
    503: {
      title: 'Museo del Dinero',
      emoji: '🌍📺',
      text: 'El consumo responsable evalúa la huella ambiental y social. Preferir bienes duraderos y reutilizables sobre plástico desechable ahorra miles de monedas y protege la Tierra.',
      tips: [
        'El dinero es una herramienta social de intercambio, no un fin en sí mismo.',
        'Mantén pensamiento crítico ante los mensajes publicitarios agresivos.',
        'Comprar menos pero de mejor calidad es la verdadera riqueza.'
      ]
    },
    504: {
      title: 'Centro de Innovación',
      emoji: '🤝🧮',
      text: 'Construir redes de seguridad colectivas: un Fondo Solidario Escolar protege a la comunidad ante desastres naturales. La transparencia y los comités abiertos garantizan la honestidad.',
      tips: [
        'La solidaridad comunitaria multiplica la fuerza de cada familia.',
        'Los fondos se resguardan para emergencias reales comprobadas.',
        'La rendición de cuentas pública es el corazón de la confianza ciudadana.'
      ]
    },
    505: {
      title: 'Gran Presupuesto de la Feria',
      emoji: '🔬🏅',
      text: 'Coordinar un presupuesto complejo de $600 para la Gran Feria de Ciencias: asigna los recursos con exactitud en Materiales, Premios, Refrigerios y Fondo de Contingencias.',
      tips: [
        'Equilibra los departamentos sin dejar déficit ni partidas en blanco.',
        'Todo gran evento debe contar con un colchón de contingencia del 15-20%.',
        '¡Estás a un paso del Gran Examen Supremo de Titán Financiero!'
      ]
    },
    506: {
      title: 'Academia Financiera — Reto Supremo',
      emoji: '👑📜🏆',
      text: 'El estrado supremo de los 5 mundos. Responde con sabiduría a los 4 pilares fundamentales y reclama tu Gran Título y Diploma Oficial de Titán Financiero.',
      tips: [
        'Pilar 1: Prioridades y autocontrol.',
        'Pilar 2: Págate a ti mismo primero con la regla 50/30/20.',
        'Pilar 3: Ganancia = Ingresos - Costos.',
        'Pilar 4: Tu mayor inversión es tu educación y tus valores humanos.'
      ]
    }
  };

  // --- CONCLUSIONES PEDAGÓGICAS BREVES POR NIVEL (PARA NIÑOS Y ADOLESCENTES) ---
  const levelConclusions = {
    1: 'Aprendiste que cubrir tus necesidades básicas (alimento, salud y escuela) va siempre antes que los gustos o deseos.',
    2: 'Aprendiste a cuidar tu presupuesto comprobando que tus compras nunca superen las monedas que tienes disponibles.',
    3: 'Aprendiste que respirar, repartir tus monedas y guardarlas en un lugar seguro evita que las gastes por impulso.',
    4: 'Aprendiste que cada moneda cuenta y que nunca debes arriesgar todo tu dinero en juegos de suerte.',
    5: 'Aprendiste que dividir una meta grande en pequeños ahorros semanales te permite lograr lo que te propongas.',
    6: 'Aprendiste a comparar el precio por kilo y la calidad real para que tu dinero rinda mucho más.',
    7: 'Aprendiste que un plan mensual con objetivos claros y constancia semanal convierte tus metas en realidad.',
    8: 'Aprendiste a calcular descuentos reales del 50% y a revisar tus cuentas antes de pagar en caja.',
    9: 'Aprendiste que estudiar y desarrollar nuevas habilidades es la inversión más segura y valiosa para tu futuro.',
    10: 'Aprendiste a recordar y conectar los hábitos financieros saludables que protegen tu alcancía día a día.',
    11: '¡Te graduaste del Archipiélago Original dominando las bases del ahorro, el presupuesto y el consumo inteligente!',
    201: 'Aprendiste a dividir el precio total entre los kilos o litros para descubrir qué producto es realmente más económico.',
    202: 'Aprendiste que llevar una lista de compras al mercado es tu mejor escudo contra los gastos impulsivos.',
    203: 'Aprendiste a restar el precio del billete entregado para verificar siempre que te den el cambio exacto.',
    204: 'Aprendiste que en un puesto comercial la ganancia real es lo que queda después de restar el costo de la mercadería.',
    205: 'Aprendiste a detectar falsas ofertas y a comprobar que un 50% de descuento sea la mitad exacta del precio.',
    206: '¡Dominaste el comercio inteligente armando un presupuesto completo que prioriza la salud, el agua y los alimentos!',
    301: 'Aprendiste a organizar tus sueños en corto, mediano y largo plazo según el tiempo que toma ahorrar para ellos.',
    302: 'Aprendiste el hábito de pagarte a ti mismo primero y evitar que los gastos hormiga vacíen tu alcancía.',
    303: 'Aprendiste a usar la regla 50/30/20: 50% para necesidades, 30% para gustos y 20% directo a tu ahorro.',
    304: 'Aprendiste que un fondo de emergencia protege a tu familia ante imprevistos sin tener que pedir préstamos caros.',
    305: 'Aprendiste que tener paciencia hoy te permite alcanzar recompensas mucho más grandes y duraderas mañana.',
    306: '¡Dominaste la planificación familiar asignando cada moneda del mes a vivienda, comida, educación y reserva!',
    401: 'Aprendiste que los mejores emprendimientos nacen de resolver necesidades reales cuidando a tu comunidad y al planeta.',
    402: 'Aprendiste a sumar todos los materiales para conocer el costo de producción y fijar un precio que no cause pérdidas.',
    403: 'Aprendiste que antes de gastar el dinero de la caja debes apartar lo necesario para reponer materiales y seguir produciendo.',
    404: 'Aprendiste que el trabajo en equipo, el diálogo respetuoso y las cuentas claras hacen triunfar cualquier proyecto.',
    405: 'Aprendiste a administrar un negocio completo: invertir capital en insumos, elegir un precio competitivo y calcular tu ganancia neta.',
    406: '¡Te convertiste en un emprendedor sustentable creando un proyecto que recupera su inversión y beneficia a la escuela!',
    501: 'Aprendiste que el ahorro guarda dinero seguro para emergencias, mientras que la inversión busca hacer crecer un excedente diversificando el riesgo.',
    502: 'Aprendiste a pensar a largo plazo: evitar deudas caras, reparar a tiempo e invertir en tu educación protege tu futuro.',
    503: 'Aprendiste que elegir productos reutilizables y no dejarte llevar por comerciales engañosos cuida tu bolsillo y la naturaleza.',
    504: 'Aprendiste que un fondo solidario con cuentas transparentes fortalece y protege a toda una comunidad ante emergencias.',
    505: 'Aprendiste a coordinar el presupuesto de un gran evento equilibrando materiales, premios, refrigerios y fondo de contingencia.',
    506: '¡Alcanzaste la cumbre como Titán Financiero integrando prioridades, ahorro, comercio, emprendimiento y visión de futuro!'
  };

  // --- DISTRIBUCIÓN ALEATORIA DE RESPUESTAS (FISHER-YATES) ---
  function getRandomInt(max) {
    if (max <= 1) return 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = getRandomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function shuffleOptions(root) {
    const container = root || document.getElementById('game-area');
    if (!container) return;

    const optionGroups = container.querySelectorAll('.options-row, .market-comparison-grid');
    optionGroups.forEach(group => {
      if (group.dataset.noShuffle === 'true') return;
      const children = Array.from(group.children);
      if (children.length < 2) return;

      // Evitar opciones duplicadas si por error hubiera textos idénticos
      const seenTexts = new Set();
      const uniqueChildren = [];
      children.forEach(child => {
        const txt = (child.innerText || child.textContent || '').trim();
        if (txt && seenTexts.has(txt)) {
          child.remove();
        } else {
          if (txt) seenTexts.add(txt);
          uniqueChildren.push(child);
        }
      });

      const shuffled = shuffleArray(uniqueChildren);
      shuffled.forEach(child => group.appendChild(child));
    });
  }

  window.AF.shuffleArray = shuffleArray;
  window.AF.shuffleOptions = shuffleOptions;
  window.AF.levelConclusions = levelConclusions;

  let lessonTypeTimer = null;
  function stopLessonTypewriter() {
    if (lessonTypeTimer) {
      clearInterval(lessonTypeTimer);
      lessonTypeTimer = null;
    }
  }

  // --- NAVEGACIÓN Y ENRUTADOR DE PANTALLAS ---
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(scr => {
      scr.classList.remove('active');
      scr.classList.add('hidden');
      scr.setAttribute('aria-hidden', 'true');
    });

    const target = document.getElementById(id);
    if (!target) return;

    target.classList.remove('hidden');
    target.classList.add('active');
    target.setAttribute('aria-hidden', 'false');

    // Transición tipo caricatura Iris de Pigcoin entre pantallas clave
    if (window.AF.visualPolish && window.AF.visualPolish.playCartoonIris) {
      window.AF.visualPolish.playCartoonIris(id);
    }

    // Si salimos de la Sala de Minijuegos, detener cualquier bucle, pantalla completa o teclado activo de minijuegos
    if (id !== 'screen-arcade' && window.AF.arcade) {
      if (window.AF.arcade.cleanupArcadeListeners) window.AF.arcade.cleanupArcadeListeners();
      if (window.AF.arcade.exitFullscreen) window.AF.arcade.exitFullscreen();
      if (window.AF.extraFeatures && window.AF.extraFeatures.clearBizTimers) window.AF.extraFeatures.clearBizTimers();
    }

    // Si salimos del Laboratorio del Tiempo, detener la película automática
    if (id !== 'screen-timelab' && window.AF.timeLab && window.AF.timeLab.stopTimeMovie) {
      window.AF.timeLab.stopTimeMovie();
    }

    // Si salimos de la pantalla de Lección, detener la animación de texto
    if (id !== 'screen-lesson') {
      stopLessonTypewriter();
    }

    // Si salimos de la Torre de Jefes 16-Bit, pausar animación de cielo pixelado
    if (id !== 'screen-boss-tower' && window.AF.pixelBoss && window.AF.pixelBoss.stopTowerSkyAnim) {
      window.AF.pixelBoss.stopTowerSkyAnim();
    }

    // Si salimos de la Isla Arcade 16-Bit estilo Cuphead, detener bucle y música
    if (id !== 'screen-cuphead-world' && window.AF.cupheadWorld && window.AF.cupheadWorld.stopCupheadWorld) {
      window.AF.cupheadWorld.stopCupheadWorld(false);
    }

    // Si salimos de Pigcoin Kart 3D, detener motor 3D y audio de carreras
    if (id !== 'screen-kart-3d' && window.AF.kart3d && window.AF.kart3d.stopKartEngine) {
      window.AF.kart3d.stopKartEngine(false);
    }

    // Cerrar menú móvil
    const menuPanel = document.getElementById('header-menu-panel');
    const menuBtn = document.getElementById('btn-menu');
    if (menuPanel) menuPanel.classList.add('hidden');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');

    // Header HUD (ocultar en portada y en mundos especiales a pantalla completa)
    const header = document.getElementById('game-header');
    if (header) {
      if (id === 'screen-home' || id === 'screen-boss-tower' || id === 'screen-cuphead-world' || id === 'screen-kart-3d') header.classList.add('hidden');
      else header.classList.remove('hidden');
    }
    document.body.classList.toggle('ptower-fullscreen-active', id === 'screen-boss-tower' || id === 'screen-cuphead-world' || id === 'screen-kart-3d');

    // Botón volver
    const backBtn = document.getElementById('btn-back-map');
    if (backBtn) {
      if (id === 'screen-game' || id === 'screen-lesson') backBtn.classList.remove('hidden');
      else backBtn.classList.add('hidden');
    }

    // Actualizaciones por pantalla
    if (id === 'screen-map') {
      window.winPending = false;
      updateUI();
      if (window.AF.extraFeatures && window.AF.extraFeatures.refreshDailyButtonBadge) {
        window.AF.extraFeatures.refreshDailyButtonBadge();
      }
      if (window.AF.mapManager && window.AF.mapManager.renderCurrentWorldMap) {
        window.AF.mapManager.renderCurrentWorldMap();
      }
      const activeW = window.AF.gameState?.activeWorld || 1;
      if (window.AF.storyMode && !window.AF.gameState?.storyIntroSeen && !window.AF.teacherBridge?.isDemoActive?.()) {
        setTimeout(() => {
          window.AF.storyMode.playIntroCinematic(() => {
            if (window.AF.characters?.showWorldWelcome) {
              window.AF.characters.showWorldWelcome(activeW, false);
            }
          }, false);
        }, 280);
      } else if (window.AF.characters && window.AF.characters.showWorldWelcome) {
        setTimeout(() => {
          window.AF.characters.showWorldWelcome(activeW, false);
        }, 350);
      }
    } else if (id === 'screen-worlds') {
      updateUI();
      if (window.AF.mapManager && window.AF.mapManager.renderWorldHub) {
        window.AF.mapManager.renderWorldHub();
      }
    } else if (id === 'screen-store') {
      updateUI();
      if (window.AF.shop && window.AF.shop.renderStore) {
        window.AF.shop.renderStore();
      }
    } else if (id === 'screen-inventory') {
      updateUI();
      if (window.AF.inventory && window.AF.inventory.renderInventory) {
        window.AF.inventory.renderInventory();
      }
    } else if (id === 'screen-missions') {
      updateUI();
      if (window.AF.missions && window.AF.missions.renderMissionsScreen) {
        window.AF.missions.renderMissionsScreen();
      }
    } else if (id === 'screen-cards') {
      updateUI();
      if (window.AF.collections && window.AF.collections.renderCardAlbum) {
        window.AF.collections.renderCardAlbum();
      }
    } else if (id === 'screen-pet') {
      updateUI();
      if (typeof window.updatePetUI === 'function') window.updatePetUI();
      if (window.AF.visualPolish && window.AF.visualPolish.renderPetRoom) {
        window.AF.visualPolish.renderPetRoom();
      }
    } else if (id === 'screen-arcade') {
      updateUI();
      if (window.AF.arcade && window.AF.arcade.renderArcadeHub) {
        window.AF.arcade.renderArcadeHub();
      }
    } else if (id === 'screen-timelab') {
      updateUI();
      if (window.AF.timeLab && window.AF.timeLab.renderTimeLab) {
        window.AF.timeLab.renderTimeLab();
      }
    } else if (id === 'screen-budget') {
      updateUI();
      if (typeof window.updateBudgetUI === 'function') window.updateBudgetUI();
    } else if (id === 'screen-boss-tower') {
      updateUI();
      if (window.AF.pixelBoss && window.AF.pixelBoss.renderBossTowerScreen) {
        window.AF.pixelBoss.renderBossTowerScreen();
      }
    } else if (id === 'screen-cuphead-world') {
      updateUI();
      if (window.AF.cupheadWorld && window.AF.cupheadWorld.renderCupheadWorldScreen) {
        window.AF.cupheadWorld.renderCupheadWorldScreen();
      }
    } else if (id === 'screen-kart-3d') {
      updateUI();
      if (window.AF.kart3d && window.AF.kart3d.renderKartLobby) {
        window.AF.kart3d.renderKartLobby();
      }
    } else if (id === 'screen-music') {
      updateUI();
      if (typeof window.updateMusicUI === 'function') window.updateMusicUI();
      if (window.AF.dynamicAudio && window.AF.dynamicAudio.updateAdaptiveBadgeUI) {
        window.AF.dynamicAudio.updateAdaptiveBadgeUI();
      }
    } else if (id === 'screen-intro') {
      if (window.AF.screenVisuals && window.AF.screenVisuals.renderIntroHarbor) {
        window.AF.screenVisuals.renderIntroHarbor();
      }
    } else if (id === 'screen-vocabulary') {
      updateUI();
      if (window.AF.screenVisuals && window.AF.screenVisuals.renderVocabFlashcards) {
        window.AF.screenVisuals.renderVocabFlashcards();
      }
    } else if (id === 'screen-profile') {
      updateUI();
      if (typeof window.updateProfileUI === 'function') window.updateProfileUI();
      if (window.AF.collections && window.AF.collections.renderProfileDiplomas) {
        window.AF.collections.renderProfileDiplomas();
      }
      if (window.AF.screenVisuals && window.AF.screenVisuals.renderProfilePassport) {
        window.AF.screenVisuals.renderProfilePassport();
      }
    } else if (id === 'screen-diploma' || id === 'screen-summary') {
      const targetWorld = (window.AF.collections && window.AF.collections.selectedDiplomaWorld)
        ? window.AF.collections.selectedDiplomaWorld
        : (window.AF.gameState?.activeWorld || 1);
      if (window.AF.collections && window.AF.collections.populateDiploma) {
        window.AF.collections.populateDiploma(targetWorld);
      } else if (window.AF.collections && window.AF.collections.showDiploma) {
        window.AF.collections.showDiploma(targetWorld, false);
      } else {
        renderDiplomaScreen();
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Si el Modo Accesible está activo, narrar automáticamente de qué trata esta pantalla / sección
    if (window.AF.accessibility && window.AF.accessibility.announceCurrentScreen) {
      window.AF.accessibility.announceCurrentScreen(id);
    }
  }

  // --- MOSTRAR LECCIÓN ---
  function showLesson(levelId) {
    stopLessonTypewriter();
    const baseLesson = allLessons[levelId];
    if (!baseLesson) return startGame(levelId);

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const ruralLessonOverrides = {
      1: {
        emoji: '🍎 vs 🪀',
        tips: [
          'Alimentación, salud, vivienda y educación siempre son prioridad uno.',
          'Un yoyo de la feria, un juguete nuevo o golosinas son gustos opcionales.',
          'Pregúntate siempre antes de comprar: "¿Qué pasa si espero una semana?"'
        ]
      },
      203: {
        title: 'Tiendita del Pueblo',
        emoji: '🪙🧮'
      },
      304: {
        text: 'Los imprevistos ocurren siempre: una llanta ponchada, medicina para un animalito de casa o una lámina o llave de agua dañada. Tener un Fondo de Emergencia evita endeudarte con intereses caros.'
      },
      502: {
        emoji: '⏳💸'
      },
      505: {
        title: 'Gran Presupuesto de la Feria Comunitaria',
        emoji: '🌱🏅',
        text: 'Coordinar un presupuesto complejo de $600 para la Gran Feria Comunitaria Escolar: asigna los recursos con exactitud en Semillas y Talleres, Premios, Alimentos y Fondo para Imprevistos.'
      }
    };
    const lesson = (isRural && ruralLessonOverrides[levelId])
      ? { ...baseLesson, ...ruralLessonOverrides[levelId] }
      : baseLesson;

    const wm = window.AF.worldManager;
    const info = wm?.allLevelsData?.[levelId];
    const worldId = info?.worldId || (levelId <= 11 ? 1 : Math.floor(levelId / 100));
    const worldObj = wm?.worldsData?.[worldId];
    const mentorObj = window.AF.characters?.getMentorForWorld ? window.AF.characters.getMentorForWorld(worldId) : { name: 'Pigcoin', avatar: 'assets/mascots/pig.svg' };

    const bannerEl = document.getElementById('ef-lesson-world-banner');
    const worldPillEl = document.getElementById('ef-lesson-world-pill');
    const mentorImgEl = document.getElementById('ef-lesson-mentor-img');
    const mentorTagEl = document.getElementById('ef-lesson-mentor-tag');
    const speakBtnEl = document.getElementById('btn-lesson-speak');

    if (bannerEl) {
      bannerEl.className = `ef-lesson-world-banner w-${worldId}`;
      bannerEl.querySelectorAll('.ef-lesson-banner-spark').forEach(el => el.remove());
      const sparks = [
        { l: '8%', t: '14%', d: '0s', s: '✦' },
        { l: '48%', t: '10%', d: '0.8s', s: '✨' },
        { l: '74%', t: '72%', d: '1.4s', s: '⭐' }
      ];
      sparks.forEach(sp => {
        const el = document.createElement('span');
        el.className = 'ef-lesson-banner-spark';
        el.textContent = sp.s;
        el.style.left = sp.l;
        el.style.top = sp.t;
        el.style.animationDelay = sp.d;
        bannerEl.appendChild(el);
      });
    }
    if (worldPillEl) {
      worldPillEl.innerText = `🏝️ Mundo ${worldId}: ${worldObj?.title || 'Archipiélago'} • Reto ${info?.num || levelId}`;
    }
    if (mentorImgEl) {
      mentorImgEl.src = mentorObj.avatar || 'assets/mascots/pig.svg';
      mentorImgEl.alt = mentorObj.name || 'Pigcoin';
    }
    if (mentorTagEl) {
      mentorTagEl.innerText = `💬 ${mentorObj.name || 'Pigcoin'} te presenta la misión:`;
    }

    const titleEl = document.getElementById('lesson-title');
    const emojiEl = document.getElementById('lesson-emoji');
    const textEl = document.getElementById('lesson-text');
    const tipList = document.getElementById('lesson-tips');
    const mentorAvatarBox = mentorImgEl ? mentorImgEl.closest('.ef-lesson-mentor-avatar') : null;
    const mentorRow = mentorImgEl ? mentorImgEl.closest('.ef-lesson-mentor-row') : null;

    if (titleEl) titleEl.innerText = lesson.title;
    if (emojiEl) {
      if (info && info.icon) {
        emojiEl.innerHTML = `<img src="${info.icon}" alt="${lesson.title}" width="82" height="68">`;
      } else {
        emojiEl.innerText = lesson.emoji;
      }
    }

    // Animación viva de máquina de escribir para la lección del Mentor (clic para ver completo al instante)
    if (textEl) {
      const fullTxt = String(lesson.text || '');
      let charPos = 0;
      const cursorEl = document.createElement('span');
      cursorEl.className = 'ef-rpg-cursor';
      if (mentorAvatarBox) mentorAvatarBox.classList.add('is-talking');
      textEl.textContent = '';
      textEl.appendChild(cursorEl);

      lessonTypeTimer = setInterval(() => {
        charPos += 3;
        if (charPos >= fullTxt.length) {
          stopLessonTypewriter();
          textEl.textContent = fullTxt;
          if (mentorAvatarBox) mentorAvatarBox.classList.remove('is-talking');
          return;
        }
        textEl.textContent = fullTxt.slice(0, charPos);
        textEl.appendChild(cursorEl);
      }, 22);

      if (mentorRow) {
        mentorRow.onclick = (ev) => {
          if (ev.target.closest('button')) return;
          if (lessonTypeTimer) {
            stopLessonTypewriter();
            textEl.textContent = fullTxt;
            if (mentorAvatarBox) mentorAvatarBox.classList.remove('is-talking');
          }
        };
      }
    }

    // 3 Tarjetitas numeradas interactivas (tocarlas las palomea con sonido y efecto pop)
    if (tipList) {
      tipList.innerHTML = (lesson.tips || []).map((t, idx) => `
        <li class="ef-lesson-tip-card" style="--tip-delay:${(0.12 + idx * 0.14).toFixed(2)}s;" data-tip-idx="${idx + 1}" tabindex="0">
          <span class="ef-tip-num-badge">${idx + 1}</span>
          <span class="ef-tip-copy">${t}</span>
          <span class="ef-tip-tap-hint">👆 Toca al leerlo</span>
        </li>
      `).join('');

      const allCards = Array.from(tipList.querySelectorAll('.ef-lesson-tip-card'));
      allCards.forEach(card => {
        const toggleCheck = () => {
          const checked = card.classList.toggle('is-checked');
          const badge = card.querySelector('.ef-tip-num-badge');
          const hint = card.querySelector('.ef-tip-tap-hint');
          if (badge) badge.textContent = checked ? '✓' : card.dataset.tipIdx;
          if (hint) hint.textContent = checked ? '✅ ¡Clave aprendida!' : '👆 Toca al leerlo';
          const allDone = allCards.length > 0 && allCards.every(c => c.classList.contains('is-checked'));
          if (allDone && checked) {
            window.AF.audio?.playTone?.(784, 90, 'triangle', 0.15);
            setTimeout(() => window.AF.audio?.playTone?.(1046.5, 160, 'triangle', 0.16), 95);
            const launchBtn = document.getElementById('btn-start-lesson');
            if (launchBtn) launchBtn.innerText = '✨ ¡Todo listo! Comenzar Reto ➔';
          } else {
            window.AF.audio?.playTone?.(checked ? 760 : 520, 65, 'sine', 0.12);
          }
        };
        card.onclick = toggleCheck;
        card.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCheck(); } };
      });
    }

    if (speakBtnEl) {
      speakBtnEl.onclick = (ev) => {
        ev.stopPropagation();
        if (window.AF.audio?.speakText) {
          window.AF.audio.speakText(`${lesson.title}. ${lesson.text}`);
        }
      };
    }

    const startBtn = document.getElementById('btn-start-lesson');
    if (startBtn) {
      startBtn.innerText = '🚀 ¡Comenzar Reto Ahora! ➔';
      startBtn.onclick = () => {
        stopLessonTypewriter();
        if (window.AF.audio && window.AF.audio.speakText) {
          window.AF.audio.speakText(`Iniciando ${lesson.title}. ¡Mucho éxito!`);
        }
        startGame(levelId);
      };
    }

    showScreen('screen-lesson');
  }

  // --- INICIAR NIVEL ---
  function startGame(levelId) {
    window.currentLevel = levelId;
    window.winPending = false;
    window.runErrors = 0;
    window.petShieldUsedThisLevel = false;

    const state = window.AF.gameState;
    const wm = window.AF.worldManager;
    const info = wm?.allLevelsData?.[levelId];
    if (info && info.worldId && state.activeWorld !== info.worldId) {
      state.activeWorld = info.worldId;
    }

    const isCompleted = state.completedLevels.includes(levelId);
    window.currentSublevel = isCompleted ? 1 : (state.levelProgress?.[levelId] || 1);

    const tag = document.getElementById('level-indicator-tag');
    if (tag) {
      const maxSubs = info ? info.sublevels : 3;
      window.maxSublevels = maxSubs;
      const stagePrefix = info ? (info.worldId === 1 ? `Isla ${info.num}` : `Etapa ${info.num}`) : `Isla ${levelId}`;
      tag.innerText = `${stagePrefix} • ${info ? info.title : ''} (${window.currentSublevel}/${maxSubs})`;
    }

    updateUI();
    showScreen('screen-game');
    loadLevel();
  }

  // --- CARGAR MINIJUEGO ACTIVO ---
  let feedbackHideTimer = null;
  let errorReloadTimer = null;

  function loadLevel() {
    window.winPending = false;
    if (errorReloadTimer) {
      clearTimeout(errorReloadTimer);
      errorReloadTimer = null;
    }

    const fb = document.getElementById('game-feedback');
    if (fb) fb.classList.add('hidden');

    const area = document.getElementById('game-area');
    if (!area) return;
    area.classList.remove('w1-clean-host');
    const gameScreenEl = document.getElementById('screen-game');
    if (gameScreenEl) gameScreenEl.classList.remove('w1-clean-screen');
    area.innerHTML = '';

    const lvl = window.currentLevel;
    const wm = window.AF.worldManager;
    const info = wm?.allLevelsData?.[lvl];
    const worldId = info ? info.worldId : (lvl <= 11 ? 1 : Math.floor(lvl / 100));

    const tag = document.getElementById('level-indicator-tag');
    if (tag && info) {
      const stagePrefix = info.worldId === 1 ? `Isla ${info.num}` : `Mundo ${info.worldId} • Etapa ${info.num}`;
      tag.innerText = `${stagePrefix}: ${info.title} (${window.currentSublevel}/${info.sublevels})`;
    }

    if (window.AF.motion && window.AF.motion.updateGameTopCompanion) {
      window.AF.motion.updateGameTopCompanion('idle');
    }

    // Buscar juego registrado
    const worldGames = window.AF.games?.[worldId];
    if (worldGames && typeof worldGames[lvl] === 'function') {
      worldGames[lvl](area);
    } else if (typeof window['game' + lvl] === 'function') {
      window['game' + lvl](area);
    } else {
      area.innerHTML = `
        <div style="text-align:center;padding:40px;">
          <h3>Cargando ${info ? info.title : 'Desafío'}...</h3>
          <p>Preparando desafío educativo.</p>
          <button class="btn large" onclick="window.win(${lvl}, 50)">Completar Desafío 🌟</button>
        </div>
      `;
    }

    // Distribuir aleatoriamente las opciones del ejercicio cargado
    shuffleOptions(area);
  }

  // --- PROCESO DE VICTORIA DE NIVEL ---
  function win(levelId, baseCoins) {
    if (window.winPending) return;
    window.winPending = true;

    const state = window.AF.gameState;
    const wm = window.AF.worldManager;
    const info = wm?.allLevelsData?.[levelId];
    const maxSubs = info ? info.sublevels : 3;

    // Aumentar racha en cada actividad / subnivel superado + audio adaptativo ascendente
    if (window.AF.adaptive?.recordAttempt) window.AF.adaptive.recordAttempt(levelId, true);
    state.streak = (state.streak || 0) + 1;
    state.bestStreak = Math.max(state.bestStreak || 0, state.streak);
    if (window.AF.dynamicAudio) {
      window.AF.dynamicAudio.playStreakEscalationCorrect();
      window.AF.dynamicAudio.syncDynamicMusic();
    }

    // Animar cápsula de racha en el menú superior
    const streakPill = document.querySelector('.streak-pill');
    if (streakPill) {
      streakPill.classList.remove('pulse-anim');
      void streakPill.offsetWidth;
      streakPill.classList.add('pulse-anim');
    }

    // Festejo del mentor cuando se alcanza un múltiplo de 5 en la racha
    if (state.streak >= 5 && state.streak % 5 === 0) {
      showMotivationalMentor('streak');
    }

    // Verificar si quedan subniveles
    if (window.currentSublevel < maxSubs) {
      const completedSub = window.currentSublevel;
      window.currentSublevel++;
      state.levelProgress[levelId] = window.currentSublevel;
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      updateUI();

      // Mantener la tarjetita flotante verde de acierto durante 3 segundos antes de avanzar
      const fb = document.getElementById('game-feedback');
      if (!fb || fb.classList.contains('hidden')) {
        showFeedback('success', `¡Paso ${completedSub} de ${maxSubs} completado con éxito!`);
      }
      setTimeout(() => {
        window.winPending = false;
        loadLevel();
      }, 3000);
      return;
    }

    // Completó todos los subniveles del nivel
    const firstTime = !state.completedLevels.includes(levelId);
    if (firstTime) {
      state.completedLevels.push(levelId);
      state.completedLevels.sort((a, b) => a - b);

      // Programar animación cinemática del Barquito y el Candado (🔒 ➔ 🔓) hacia la siguiente isla en el mapa
      const wId = info ? info.worldId : (levelId <= 11 ? 1 : Math.floor(levelId / 100));
      const wLevels = wm?.worldsData?.[wId]?.levels || [];
      const curIdx = wLevels.indexOf(levelId);
      if (curIdx >= 0 && curIdx + 1 < wLevels.length) {
        window.AF.pendingMapUnlockAnim = {
          worldId: wId,
          fromLevel: levelId,
          toLevel: wLevels[curIdx + 1]
        };
      }
    }

    // Registrar si superó el nivel sin errores al primer intento (para el Reporte Pedagógico)
    state.stats = state.stats || { firstTryWins: [] };
    state.stats.firstTryWins = Array.isArray(state.stats.firstTryWins) ? state.stats.firstTryWins : [];
    if (window.runErrors === 0 && !state.stats.firstTryWins.includes(levelId)) {
      state.stats.firstTryWins.push(levelId);
    }

    state.levelProgress[levelId] = maxSubs;
    state.islandsCompleted = state.completedLevels.filter(id => id >= 1 && id <= 11).length;
    while (state.unlockedLevel < 11 && state.completedLevels.includes(state.unlockedLevel)) {
      state.unlockedLevel++;
    }
    if (state.completedLevels.length >= 3) state.achievements.complete3 = true;

    // Crecimiento de Mascota Activa
    const curPet = state.pet.activePet;
    const curGrowth = state.pet.growthByPet?.[curPet] || 0;
    state.pet.growthByPet[curPet] = Math.min(25, curGrowth + 1);
    state.pet.growthXp = state.pet.growthByPet[curPet];

    // Cálculo de monedas y bonos
    let earnedCoins = baseCoins || 50;
    const streakBonus = Math.max(0, (state.streak - 1) * 5);
    earnedCoins += streakBonus;

    // 1. Habilidad Pasiva de Mascota Activa + Decoraciones Equipadas en Mascota
    let petBonusCoins = 0;
    let xpMultiplier = 1;
    const petInfo = window.AF.inventory?.getActivePetInfo ? window.AF.inventory.getActivePetInfo() : null;
    const levelWorldId = info ? info.worldId : (levelId <= 11 ? 1 : Math.floor(levelId / 100));
    if (petInfo) {
      if (petInfo.bonusFlatCoins) petBonusCoins += petInfo.bonusFlatCoins;
      if (petInfo.perfectRunBonus && window.runErrors === 0) petBonusCoins += petInfo.perfectRunBonus;
      if (petInfo.worldBonus === levelWorldId && petInfo.worldPct) {
        petBonusCoins += Math.round(earnedCoins * petInfo.worldPct);
      }
      if (petInfo.globalCoinPct) {
        petBonusCoins += Math.round(earnedCoins * petInfo.globalCoinPct);
      }
      if (petInfo.xpMultiplier) {
        xpMultiplier = petInfo.xpMultiplier;
      }
    }

    // Bono por Decoraciones / Accesorios equipados en tu mascota
    const accBonus = window.AF.inventory?.getEquippedAccessoriesBonus
      ? window.AF.inventory.getEquippedAccessoriesBonus(earnedCoins)
      : { extraCoins: 0, extraXpPct: 0 };
    petBonusCoins += accBonus.extraCoins;
    xpMultiplier += accBonus.extraXpPct;

    // Bono por Plan de Presupuesto 50/30/20 Activo (+10% monedas)
    const budgetBonusCoins = state.budgetPlan?.activeBonus ? Math.max(2, Math.round(earnedCoins * 0.10)) : 0;
    petBonusCoins += budgetBonusCoins;

    // Bono por Mascota Feliz (>= 80% de Felicidad otorga +5 monedas por entusiasmo)
    if (typeof state.pet.happiness !== 'number') state.pet.happiness = 80;
    const happyPetBonus = state.pet.happiness >= 80 ? 5 : 0;
    petBonusCoins += happyPetBonus;
    // Leve desgaste natural de energía al completar isla para invitar a cuidarla y jugar con ella
    state.pet.happiness = Math.max(20, state.pet.happiness - 6);

    // 2. Bono de Sinergia del Álbum de Cartas (+1% por carta desbloqueada)
    const cardsCount = state.cards?.owned?.length || 0;
    const cardBonusCoins = cardsCount > 0 ? Math.max(1, Math.round(earnedCoins * (cardsCount / 100))) : 0;

    // 3. Ingreso Pasivo de Mi Plaza
    const plazaPassiveCoins = window.AF.inventory?.getPlazaPassiveYield ? window.AF.inventory.getPlazaPassiveYield() : 0;

    // 4. Interés Compuesto del Banco de Pigcoin (+10% por nivel completado, hasta +40)
    state.pigcoinBank = state.pigcoinBank || { balance: 0, totalInterestEarned: 0 };
    const bankInterest = state.pigcoinBank.balance > 0 ? Math.min(40, Math.max(1, Math.floor(state.pigcoinBank.balance * 0.10))) : 0;
    if (bankInterest > 0) {
      state.pigcoinBank.balance += bankInterest;
      state.pigcoinBank.totalInterestEarned = (state.pigcoinBank.totalInterestEarned || 0) + bankInterest;
      if (window.AF.economy) {
        window.AF.economy.recordTransaction('earned', bankInterest, 'Interés compuesto (+10%) en Banco de Pigcoin');
      }
    }

    earnedCoins += petBonusCoins + cardBonusCoins + plazaPassiveCoins;

    if (state.inventory?.coinboost > 0) {
      earnedCoins = Math.round(earnedCoins * 1.5);
      state.inventory.coinboost--;
    }
    if (state.inventory?.glow) {
      earnedCoins = Math.round(earnedCoins * 1.2);
    }

    let challengeReward = 0;
    const dailyChallenge = window.AF.dailyChallenge;
    if (dailyChallenge?.active && dailyChallenge.level === levelId && dailyChallenge.errors <= dailyChallenge.maxErrors) {
      challengeReward = dailyChallenge.reward;
      dailyChallenge.active = false;
      dailyChallenge.completed = true;
      window.AF.economy.recordTransaction('earned', challengeReward, 'Premio Desafío Diario');
    }

    let questReward = 0;
    const activeQuest = window.AF.currentQuest;
    const quest = state.dailyMissions?.[activeQuest];
    if ((activeQuest === 'neighbor' || activeQuest === 'teacher')
      && quest?.targetLevel === levelId
      && window.runErrors === 0
      && !state.missions[activeQuest]) {
      questReward = quest.reward;
      state.missions[activeQuest] = true;
      window.AF.currentQuest = null;
      window.AF.economy.recordTransaction('earned', questReward, `Misión del ${activeQuest === 'neighbor' ? 'Vecino' : 'Maestro'} cumplida`);
    }

    state.coins += earnedCoins + challengeReward + questReward;
    state.totalCoinsEarned += earnedCoins + challengeReward + questReward + bankInterest;
    state.xp = (state.xp || 0) + Math.round(earnedCoins * 0.8 * xpMultiplier);
    if (state.totalCoinsEarned >= 500) state.achievements.save500 = true;
    if (state.islandsCompleted === 11) state.achievements.master11 = true;
    if (window.AF.economy) {
      const cleanTitle = info ? info.title : `Isla ${levelId}`;
      window.AF.economy.recordTransaction('earned', earnedCoins, `${cleanTitle} completado`);
    }
    if (window.AF.syncLegacySession) window.AF.syncLegacySession();

    // Sonidos y confeti
    if (window.AF.audio) {
      window.AF.audio.playCorrect();
      window.AF.economy.launchCoinEffect(document.getElementById('game-area') || document.body, 12);
    }

    // Actualizar misiones
    if (window.AF.missions && window.AF.missions.recordLevelCompleted) {
      window.AF.missions.recordLevelCompleted(levelId);
    }

    // Guardar estado
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    updateUI();

    const bonusBreakdown = {
      petBonusCoins,
      petName: petInfo?.name || 'Pigcoin',
      cardBonusCoins,
      plazaPassiveCoins,
      bankInterest
    };

    // Mostrar la tarjetita flotante verde durante 3 segundos antes de pasar a la pantalla de nivel completado
    const fb = document.getElementById('game-feedback');
    const delayBeforeModal = (fb && !fb.classList.contains('hidden')) ? 3000 : 350;

    setTimeout(() => {
      if (fb) fb.classList.add('hidden');
      showLevelCompleteModal(levelId, earnedCoins, firstTime, bonusBreakdown);

      // Verificar desencadenadores de mundos nuevos
      setTimeout(() => {
        if (wm && wm.checkWorldUnlockTriggers) {
          wm.checkWorldUnlockTriggers(levelId);
        }
      }, 1500);
    }, delayBeforeModal);
  }

  // --- BANCO DE MINI EXÁMENES DE FIN DE MUNDO Y CALIFICACIÓN FINAL DEL ESTUDIANTE ---
  const worldExamBank = {
    1: {
      title: 'Mini Examen Final — Mundo 1: El Archipiélago Original',
      mentor: 'Pigcoin',
      avatar: 'assets/mascots/pig.svg',
      questions: [
        {
          q: '1. ¿Cuál es la diferencia principal entre una Necesidad y un Deseo?',
          options: [
            'Las necesidades (alimento, salud, escuela) son indispensables para vivir; los deseos son gustos que pueden esperar',
            'Los deseos son más urgentes que comer o ir al médico',
            'No existe ninguna diferencia entre necesidad y deseo'
          ],
          correct: 0,
          explanation: '¡Exacto! Primero cubrimos siempre las necesidades vitales antes que los gustos pasajeros.'
        },
        {
          q: '2. ¿Cuál es la regla principal para que tu presupuesto jamás caiga en deudas?',
          options: [
            'Comprobar que la suma de tus compras nunca supere las monedas que tienes disponibles',
            'Gastar más dinero del que tienes pidiendo prestado para antojos',
            'Comprar sin mirar los precios'
          ],
          correct: 0,
          explanation: '¡Correcto! Vivir dentro de las posibilidades de tu bolsillo te da tranquilidad.'
        },
        {
          q: '3. Si quieres reunir $60 en 3 semanas para tus útiles escolares, ¿qué hábito te asegura lograrlo?',
          options: [
            'Apartar $20 cada semana con constancia y resistir la tentación de gastarlos en golosinas',
            'Gastar todo en dulces y esperar que el dinero aparezca solo el último día',
            'Romper la alcancía en la primera semana por impulso'
          ],
          correct: 0,
          explanation: '¡Muy bien! Dividir una meta en pasos semanales constantes hace posible cualquier objetivo.'
        },
        {
          q: '4. Un artículo escolar cuesta $80 y tiene un descuento real del 50%. ¿Cuánto debes pagar en caja?',
          options: [
            '$40 (la mitad exacta del precio original)',
            '$75',
            '$80'
          ],
          correct: 0,
          explanation: '¡Excelente cálculo! El 50% de descuento siempre es la mitad exacta del precio.'
        }
      ]
    },
    2: {
      title: 'Mini Examen Final — Mundo 2: Isla del Comercio',
      mentor: 'Doña Clara',
      avatar: 'assets/characters/clara-merchant.svg',
      questions: [
        {
          q: '1. ¿Cómo se calcula el Precio Unitario por kilogramo para saber qué paquete conviene más?',
          options: [
            'Dividiendo el precio total del paquete entre la cantidad de kilogramos',
            'Eligiendo siempre la bolsa con los colores más llamativos',
            'Comprando el paquete más caro sin hacer cuentas'
          ],
          correct: 0,
          explanation: '¡Así se hace! Dividir Precio ÷ Kilos revela cuál opción rinde más por cada moneda.'
        },
        {
          q: '2. ¿Cuál es tu mejor escudo en el mercado para evitar compras impulsivas de pasillo?',
          options: [
            'Llevar una lista de compras planeada y esperar 24 horas antes de comprar un capricho',
            'Ir al mercado sin lista y echar al carrito todo lo que brille',
            'Gastar el dinero de la comida en juguetes de moda'
          ],
          correct: 0,
          explanation: '¡Exacto! La lista de compras y la regla de las 24 horas protegen tu presupuesto.'
        },
        {
          q: '3. Compras materiales por $65 y pagas con un billete de $100. ¿Cuánto cambio exacto debes recibir?',
          options: [
            '$35 de cambio (100 - 65 = 35)',
            '$45 de cambio',
            '$25 de cambio'
          ],
          correct: 0,
          explanation: '¡Cálculo impecable! Siempre verifica tu cambio en el mostrador restando el precio al billete entregado.'
        },
        {
          q: '4. En un puesto del puerto vendiste $90 en frutas, pero comprar esa mercadería te costó $50. ¿Cuál es tu ganancia real?',
          options: [
            '$40 de ganancia real (después de apartar los $50 para reponer la mercadería)',
            '$90 libres para gastar en dulces',
            '$140 de ganancia'
          ],
          correct: 0,
          explanation: '¡Brillante! Primero se separa el costo de la mercadería para mantener vivo el puesto.'
        }
      ]
    },
    3: {
      title: 'Mini Examen Final — Mundo 3: Ciudad del Ahorro',
      mentor: 'Don Mateo',
      avatar: 'assets/characters/mateo-banker.svg',
      questions: [
        {
          q: '1. ¿En qué consiste el principio de oro "Págate a ti mismo primero"?',
          options: [
            'Apartar tu porcentaje de ahorro en la alcancía apenas recibes un ingreso, antes de gastar',
            'Gastar toda la semana y ver si el domingo sobra alguna moneda suelta',
            'Pedir prestado para comprar dulces'
          ],
          correct: 0,
          explanation: '¡Fundamental! El ahorro es tu prioridad número uno al recibir cualquier ingreso.'
        },
        {
          q: '2. Según la regla de los 3 sobres 50/30/20, ¿cómo se reparte un ingreso de $200?',
          options: [
            '$100 (50%) para Necesidades, $60 (30%) para Gustos y $40 (20%) para Ahorro',
            '$180 para Gustos y $20 para Necesidades',
            '$200 enteros para videojuegos'
          ],
          correct: 0,
          explanation: '¡Dominio total del método 50/30/20! Equilibra tu presente y asegura tu futuro.'
        },
        {
          q: '3. ¿Qué son los "gastos hormiga" que advierte Don Mateo?',
          options: [
            'Pequeños gastos diarios no planeados (dulces, refrescos) que al sumarse al mes vacían tu ahorro',
            'El pago mensual de la vivienda familiar',
            'El dinero guardado en el banco'
          ],
          correct: 0,
          explanation: '¡Muy bien! Controlar los pequeños gastos diarios libera cientos de monedas al mes.'
        },
        {
          q: '4. ¿Para qué sirve tener un Fondo de Reserva para Emergencias en casa?',
          options: [
            'Para cubrir imprevistos urgentes (salud o reparaciones) sin tener que endeudarse con préstamos caros',
            'Para gastarlo en fiestas de fin de semana',
            'Para no volver a hacer presupuesto nunca'
          ],
          correct: 0,
          explanation: '¡Exacto! El fondo de emergencia da paz mental y protege a la familia ante urgencias.'
        }
      ]
    },
    4: {
      title: 'Mini Examen Final — Mundo 4: Puerto de las Oportunidades',
      mentor: 'Jorge el Inventor',
      avatar: 'assets/characters/lucas-inventor.svg',
      questions: [
        {
          q: '1. ¿De dónde nace un emprendimiento ético y exitoso según Jorge el Inventor?',
          options: [
            'De identificar y resolver una necesidad o problema real aportando valor a la comunidad',
            'De subir los precios sin ofrecer calidad',
            'De engañar a los clientes con productos defectuosos'
          ],
          correct: 0,
          explanation: '¡Así piensa un gran creador! Resolver problemas reales con calidad genera confianza duradera.'
        },
        {
          q: '2. Si fabricar una libreta ecológica cuesta $10 en materiales, ¿qué ocurre si la vendes a $8?',
          options: [
            'Pierdes $2 por cada libreta vendida porque el precio es menor que tu Costo de Producción',
            'Ganas $8 por cada libreta',
            'El negocio se vuelve millonario'
          ],
          correct: 0,
          explanation: '¡Exacto! El precio de venta siempre debe cubrir el Costo de Producción más un margen justo.'
        },
        {
          q: '3. ¿Cuál es la fórmula para conocer la Ganancia Neta de tu emprendimiento?',
          options: [
            'Ganancia Neta = Ingresos totales por ventas menos Costos totales de insumos y producción',
            'Ganancia Neta = Todo el dinero de la caja sin descontar lo que costaron los materiales',
            'Ganancia Neta = Costos más deudas'
          ],
          correct: 0,
          explanation: '¡Impecable! Solo después de restar todos los costos conocemos la ganancia real.'
        },
        {
          q: '4. En una cooperativa o equipo de emprendimiento, ¿por qué es indispensable llevar un libro de cuentas transparente?',
          options: [
            'Porque genera confianza entre los socios y permite saber con exactitud cuánto se invirtió y ganó',
            'Para ocultar en qué se gastó el dinero',
            'No hace falta anotar nada en un negocio'
          ],
          correct: 0,
          explanation: '¡Cuentas claras conservan amistades y hacen prosperar cualquier proyecto en equipo!'
        }
      ]
    },
    5: {
      title: 'Mini Examen Final — Mundo 5: Metrópolis Financiera',
      mentor: 'Licenciada María Paula',
      avatar: 'assets/characters/sofia-architect.svg',
      questions: [
        {
          q: '1. ¿Cuál es la diferencia entre el Ahorro y la Inversión Productiva?',
          options: [
            'El ahorro resguarda dinero seguro para metas y emergencias; la inversión pone a trabajar un excedente buscando rendimiento con riesgo medido',
            'Invertir significa apostar el dinero de la comida familiar en juegos de azar',
            'Son exactamente lo mismo'
          ],
          correct: 0,
          explanation: '¡Claridad de estratega! Primero aseguras tu fondo de ahorro y luego inviertes tu excedente.'
        },
        {
          q: '2. ¿Qué significa "Diversificar" al invertir un capital?',
          options: [
            'Distribuir los recursos en distintos proyectos o canastas para no arriesgar todo en un solo lugar',
            'Poner el 100% de tu dinero en una sola promesa desconocida',
            'Gastar todo en un solo día'
          ],
          correct: 0,
          explanation: '¡Regla sabia! Diversificar protege tu patrimonio si uno de los proyectos enfrenta dificultades.'
        },
        {
          q: '3. ¿Por qué el consumo responsable (como usar una botella reutilizable en vez de cientos desechables) es una decisión financiera inteligente?',
          options: [
            'Porque ahorra cientos de monedas a largo plazo y reduce la contaminación ambiental',
            'Porque gastar todos los días en plástico desechable es más barato',
            'Porque las cosas desechables duran para siempre'
          ],
          correct: 0,
          explanation: '¡Visión sostenible! Elegir calidad duradera cuida tu bolsillo y protege el planeta.'
        },
        {
          q: '4. ¿Cuál es la inversión más valiosa y rentable que una persona puede hacer a largo plazo?',
          options: [
            'Invertir en su educación, habilidades, salud y valores éticos',
            'Endeudarse a 2 años con intereses altos por comprar lujos de moda',
            'Ignorar las reparaciones del hogar hasta que cuesten diez veces más'
          ],
          correct: 0,
          explanation: '¡Sabiduría de Titán Financiero! Lo que aprendes y construyes en ti mismo multiplica tu futuro.'
        }
      ]
    }
  };

  function calculateGradeFromScore(correctCount, total = 4) {
    const gradesMap = { 4: 10.0, 3: 8.5, 2: 7.0, 1: 6.0, 0: 5.0 };
    const grade = gradesMap[correctCount] !== undefined ? gradesMap[correctCount] : Math.round((correctCount / total) * 100) / 10;
    const pct = Math.round(grade * 10);
    let levelLabel = 'Sobresaliente 🌟';
    if (grade >= 9.5) levelLabel = 'Excelencia Financiera 🌟';
    else if (grade >= 8.0) levelLabel = 'Estratega Avanzado 🏅';
    else if (grade >= 7.0) levelLabel = 'Ahorrador Competente 👍';
    else if (grade >= 6.0) levelLabel = 'Aprendiz en Desarrollo 🌱';
    else levelLabel = 'Nivel Inicial (Repaso) 📚';

    return { correct: correctCount, total, grade, pct, levelLabel };
  }

  function getFinalStudentEvaluation() {
    const exams = window.AF.gameState?.worldExams || {};
    const takenIds = [1, 2, 3, 4, 5].filter(id => exams[id] && typeof exams[id].grade === 'number');
    if (takenIds.length === 0) {
      return { examsCount: 0, avgGrade: 0, avgPct: 0, studentLevel: 'Sin evaluar aún', exams };
    }
    const sumGrade = takenIds.reduce((acc, id) => acc + exams[id].grade, 0);
    const avgGrade = Math.round((sumGrade / takenIds.length) * 10) / 10;
    const avgPct = Math.round(avgGrade * 10);

    let studentLevel = 'Titán Sobresaliente 👑';
    if (avgGrade >= 9.5) studentLevel = 'Titán Financiero de Excelencia 👑';
    else if (avgGrade >= 8.5) studentLevel = 'Maestro Estratega Avanzado 🏅';
    else if (avgGrade >= 7.5) studentLevel = 'Planificador Competente ⭐';
    else if (avgGrade >= 6.5) studentLevel = 'Aventurero en Progreso 🌱';
    else studentLevel = 'Explorador Inicial 📚';

    return {
      examsCount: takenIds.length,
      avgGrade,
      avgPct,
      studentLevel,
      exams
    };
  }

  function runWorldFinalExam(worldId, levelId, baseCoins, area) {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const baseExamData = worldExamBank[worldId] || worldExamBank[1];
    const examData = isRural
      ? {
          ...baseExamData,
          questions: baseExamData.questions.map(qItem => ({
            ...qItem,
            options: qItem.options.map(opt =>
              opt === '$200 enteros para videojuegos'
                ? '$200 enteros para dulces y juguetes de la feria'
                : opt
            )
          }))
        }
      : baseExamData;
    const titleEl = document.getElementById('game-title');
    const instEl = document.getElementById('game-instructions');
    if (titleEl) titleEl.innerText = examData.title;
    if (instEl) instEl.innerText = `Demuestra lo aprendido en el Mundo ${worldId} con ${examData.mentor} antes de recibir tu Diploma Oficial.`;

    let qIdx = 0;
    let firstTryMistakeOnCurrent = false;
    let firstAttemptCorrectCount = 0;

    function renderQuestion() {
      if (qIdx < examData.questions.length) {
        const item = examData.questions[qIdx];
        const rawOpts = item.options.map((text, idx) => ({
          text,
          isCorrect: idx === item.correct
        }));
        const shuffledOpts = shuffleArray(rawOpts);

        area.innerHTML = `
          <div style="background:var(--surface-card);border:3px solid var(--border-highlight);border-radius:22px;padding:20px;max-width:580px;width:100%;margin:0 auto;text-align:center;box-shadow:var(--shadow-md);">
            <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:8px;">
              <img src="${examData.avatar}" alt="${examData.mentor}" width="44" height="44" style="object-fit:contain;">
              <span class="badge-pill">📝 Mini Examen del Mundo ${worldId} • Pregunta ${qIdx + 1} de ${examData.questions.length}</span>
            </div>
            <h3 style="margin:10px 0 14px;font-size:1.15rem;color:var(--text-main);line-height:1.4;">${item.q}</h3>
            <div class="options-row" data-no-shuffle="true" style="flex-direction:column;align-items:stretch;gap:10px;">
              ${shuffledOpts.map((optObj, i) => `
                <button class="btn large" type="button" id="btn-wexam-${i}" style="max-width:100%;width:100%;font-size:1rem;padding:14px 18px;">
                  ${optObj.text}
                </button>
              `).join('')}
            </div>
          </div>
        `;

        shuffledOpts.forEach((optObj, i) => {
          const btn = document.getElementById(`btn-wexam-${i}`);
          if (!btn) return;
          btn.onclick = () => {
            if (optObj.isCorrect) {
              // Deshabilitar botones mientras se muestra la tarjeta flotante de 3 segundos
              area.querySelectorAll('button').forEach(b => b.disabled = true);
              if (!firstTryMistakeOnCurrent) {
                firstAttemptCorrectCount++;
              }
              showFeedback('success', item.explanation);
              qIdx++;
              firstTryMistakeOnCurrent = false;
              setTimeout(renderQuestion, 3000);
            } else {
              firstTryMistakeOnCurrent = true;
              window.runErrors = (window.runErrors || 0) + 1;
              btn.disabled = true;
              btn.style.opacity = '0.5';
              const hadStreak = resetStreakOnError();
              const streakNote = hadStreak ? ' (💔 Tu racha se reinició a 0)' : '';
              showFeedback('error', 'Esa opción no es la adecuada. Recuerda lo aprendido en este mundo e intenta con otra respuesta.' + streakNote);
            }
          };
        });
      } else {
        // Guardar calificación del mundo
        const result = calculateGradeFromScore(firstAttemptCorrectCount, examData.questions.length);
        const state = window.AF.gameState;
        state.worldExams = state.worldExams || {};
        const prevBest = state.worldExams[worldId];
        if (!prevBest || result.grade >= prevBest.grade) {
          state.worldExams[worldId] = result;
        } else {
          state.worldExams[worldId] = result;
        }
        if (window.AF.saveSystem) window.AF.saveSystem.saveState();

        const finalEval = getFinalStudentEvaluation();
        const isFinalWorldOrAllDone = (worldId === 5 || finalEval.examsCount === 5);

        area.innerHTML = `
          <div style="background:var(--surface-card);border:3.5px solid var(--gold-primary);border-radius:24px;padding:24px;max-width:600px;width:100%;margin:0 auto;text-align:center;box-shadow:var(--shadow-lg);">
            <div style="font-size:2.8rem;margin-bottom:4px;">🎓📜</div>
            <span class="badge-pill" style="margin-bottom:8px;">Evaluación Completada • Mundo ${worldId}</span>
            <h3 style="font-family:var(--font-game);color:var(--navy-dark);font-size:1.55rem;margin-bottom:6px;">
              Resultado de tu Mini Examen
            </h3>
            <p style="color:var(--text-muted);font-size:0.95rem;margin-bottom:14px;">
              Aciertos al primer intento: <strong>${result.correct} de ${result.total}</strong>
            </p>

            <div style="background:var(--surface-subtle);border:2px solid #0284c7;border-radius:18px;padding:14px;margin-bottom:16px;">
              <div style="font-size:0.88rem;color:var(--text-muted);font-weight:700;">CALIFICACIÓN DEL MUNDO ${worldId}</div>
              <div style="font-size:2rem;font-weight:900;color:#0284c7;font-family:var(--font-game);margin:4px 0;">
                ${result.grade.toFixed(1)} / 10 <span style="font-size:1.15rem;">(${result.pct}%)</span>
              </div>
              <div style="font-size:1.05rem;font-weight:800;color:var(--green-dark);">
                Nivel Alcanzado: ${result.levelLabel}
              </div>
            </div>

            ${isFinalWorldOrAllDone ? `
              <div style="background:linear-gradient(135deg,#FEF3C7,#FDE68A);border:2.5px solid #F59E0B;border-radius:18px;padding:16px;margin-bottom:16px;color:#78350F;">
                <div style="font-size:0.9rem;font-weight:900;letter-spacing:0.03em;">👑 EVALUACIÓN FINAL GLOBAL DEL ESTUDIANTE (${finalEval.examsCount}/5 MUNDOS)</div>
                <div style="font-size:2.1rem;font-weight:900;font-family:var(--font-game);color:#B45309;margin:4px 0;">
                  Promedio Final: ${finalEval.avgGrade.toFixed(1)} / 10 (${finalEval.avgPct}%)
                </div>
                <div style="font-size:1.1rem;font-weight:900;color:#065F46;margin-bottom:10px;">
                  Nivel General del Estudiante: ${finalEval.studentLevel}
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:6px;font-size:0.8rem;background:rgba(255,255,255,0.75);padding:8px;border-radius:12px;">
                  ${[1, 2, 3, 4, 5].map(w => {
                    const ex = finalEval.exams[w];
                    return `<div><strong>Mundo ${w}:</strong><br>${ex ? `${ex.grade.toFixed(1)}/10` : 'Pendiente'}</div>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            <button class="btn large pulse-anim" type="button" id="btn-claim-world-diploma" style="width:100%;">
              📜 Reclamar Diploma Oficial del Mundo ${worldId}
            </button>
            ${worldId === 5 ? `
              <button class="btn large" type="button" id="btn-rey-deuda-final-battle" style="width:100%;margin-top:10px;background:linear-gradient(135deg,#be123c,#6d28d9);color:#fef08a;border:2.5px solid #fde047;box-shadow:0 8px 22px rgba(190,18,60,0.4);">
                👑 ¡BATALLA FINAL! Enfrentar al Rey Deuda en Persona (+350 🪙)
              </button>
            ` : ''}
            <button class="btn large pxboss-exam-offer-btn" type="button" id="btn-optional-pixel-boss" style="width:100%;margin-top:10px;">
              ⚔️ [MINIJUEGO OPCIONAL] Retar al Jefe Pixel-Art del Mundo ${worldId} 👾 (+120 🪙)
            </button>
            ${isFinalWorldOrAllDone ? `
              <button class="btn large" type="button" onclick="window.AF.openPrintableStudentReport?.()" style="width:100%;margin-top:10px;background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
                🖨️ Imprimir Boleta Oficial Final del Estudiante (PDF)
              </button>
            ` : ''}
          </div>
        `;

        const rdFinalBtn = document.getElementById('btn-rey-deuda-final-battle');
        if (rdFinalBtn) {
          rdFinalBtn.onclick = () => {
            if (window.AF.reyDeudaBoss?.startFinalBattle) {
              window.AF.reyDeudaBoss.startFinalBattle(null, true);
            }
          };
        }

        const bossBtn = document.getElementById('btn-optional-pixel-boss');
        if (bossBtn) {
          bossBtn.onclick = () => {
            if (window.AF.pixelBoss && window.AF.pixelBoss.startBossBattle) {
              window.AF.pixelBoss.startBossBattle(worldId);
            }
          };
        }

        const claimBtn = document.getElementById('btn-claim-world-diploma');
        if (claimBtn) {
          claimBtn.onclick = () => {
            claimBtn.disabled = true;
            window.win(levelId, baseCoins);
          };
        }
      }
    }

    renderQuestion();
  }

  window.AF.worldExamBank = worldExamBank;
  window.AF.getFinalStudentEvaluation = getFinalStudentEvaluation;
  window.AF.runWorldFinalExam = runWorldFinalExam;

  // --- MODAL DE VICTORIA ---
  function showLevelCompleteModal(levelId, earnedCoins, firstTime, bonusBreakdown) {
    const wm = window.AF.worldManager;
    const info = wm?.allLevelsData?.[levelId];
    const compScr = document.getElementById('screen-complete');
    if (!compScr) return;

    const coinsDisplay = document.getElementById('complete-coins-earned');
    const titleDisplay = document.getElementById('complete-level-title');
    const msgDisplay = document.getElementById('complete-message');
    const conclusionBox = document.getElementById('complete-conclusion-box');

    if (coinsDisplay) {
      let extraPills = [];
      if (bonusBreakdown) {
        if (bonusBreakdown.petBonusCoins > 0) extraPills.push(`🐾 ${bonusBreakdown.petName}: +${bonusBreakdown.petBonusCoins}`);
        if (bonusBreakdown.plazaPassiveCoins > 0) extraPills.push(`🏛️ Mi Plaza: +${bonusBreakdown.plazaPassiveCoins}`);
        if (bonusBreakdown.cardBonusCoins > 0) extraPills.push(`🃏 Álbum: +${bonusBreakdown.cardBonusCoins}`);
        if (bonusBreakdown.bankInterest > 0) extraPills.push(`🏦 Interés Banco: +${bonusBreakdown.bankInterest}`);
      }
      coinsDisplay.innerHTML = `
        <div>+${earnedCoins} Monedas de Oro</div>
        ${extraPills.length > 0 ? `<div style="font-size:0.85rem;color:var(--green-dark);margin-top:6px;font-weight:700;">Incluye bonos pasivos: ${extraPills.join(' • ')}</div>` : ''}
      `;
    }
    if (titleDisplay) titleDisplay.innerText = info ? `¡${info.title} Superado!` : `¡Reto Superado!`;
    if (msgDisplay) {
      msgDisplay.innerText = firstTime
        ? '¡Has completado este reto por primera vez! Tu sabiduría financiera crece.'
        : '¡Excelente repaso! La repetición perfecciona tus buenos hábitos económicos.';
    }

    if (conclusionBox) {
      const conclusionText = levelConclusions[levelId] || (info ? info.learn : 'Cada decisión inteligente fortalece tu futuro financiero.');
      conclusionBox.innerHTML = `
        <div class="conclusion-card-title">💡 Conclusión: ¿Qué aprendiste hoy?</div>
        <p class="conclusion-card-text">${conclusionText}</p>
      `;
    }

    const nextBtn = document.getElementById('btn-complete-next');
    const worldCompletionIds = { 11: 1, 206: 2, 306: 3, 406: 4, 506: 5 };
    const completedWorldId = worldCompletionIds[levelId];

    // Recompensa de Sobres Holográficos 3D al superar islas o mundos por primera vez
    if (firstTime && window.AF.collections?.grantPack) {
      const doneCount = window.AF.gameState?.completedLevels?.length || 0;
      if (completedWorldId) {
        window.AF.collections.grantPack(completedWorldId === 5 ? 'gold' : 'premium', 1);
      } else if (doneCount > 0 && doneCount % 2 === 0) {
        window.AF.collections.grantPack('basic', 1);
      }
    }

    if (completedWorldId) {
      const worldExam = window.AF.gameState?.worldExams?.[completedWorldId];
      const finalEval = getFinalStudentEvaluation();
      if (titleDisplay) titleDisplay.innerText = `🏆 ¡MUNDO ${completedWorldId} COMPLETADO!`;
      if (msgDisplay) {
        let gradeLine = '';
        if (worldExam) {
          gradeLine += `<br><strong style="color:#0284c7;">📝 Calificación Examen Mundo ${completedWorldId}: ${worldExam.grade.toFixed(1)} / 10 (${worldExam.pct}%) — ${worldExam.levelLabel}</strong>`;
        }
        if (completedWorldId === 5 || finalEval.examsCount === 5) {
          gradeLine += `<br><strong style="color:#15803d;">🎓 Calificación Final Global: ${finalEval.avgGrade.toFixed(1)} / 10 (${finalEval.avgPct}%) — Nivel del Estudiante: ${finalEval.studentLevel}</strong>`;
          gradeLine += `<div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="btn small" type="button" onclick="window.AF.reyDeudaBoss?.startFinalBattle()" style="background:linear-gradient(135deg,#be123c,#6d28d9);color:#fef08a;border-color:#fde047;">👑 ¡Batalla Final vs. Rey Deuda!</button>
            <button class="btn small" type="button" onclick="window.AF.openSecretCreditsModal()" style="background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fef08a;border-color:#fde047;">🎬 Ver Créditos Finales del Juego</button>
          </div>`;
        }
        msgDisplay.innerHTML = `¡Felicitaciones! Has conquistado todos los niveles de esta región y has obtenido tu <strong>Diploma Oficial de Graduación</strong>.${gradeLine}`;
      }
      if (nextBtn) {
        const needsReyDeuda = completedWorldId === 5 && !window.AF.gameState?.reyDeudaDefeated && window.AF.reyDeudaBoss?.startFinalBattle;
        nextBtn.innerHTML = needsReyDeuda
          ? '👑 ¡Enfrentar al Rey Deuda (Batalla Final)!'
          : (completedWorldId === 5 ? '¡Ver Mi Gran Diploma & Créditos! 📜' : '¡Ver Mi Nuevo Diploma Oficial! 📜');
        nextBtn.onclick = () => {
          if (needsReyDeuda) {
            window.AF.reyDeudaBoss.startFinalBattle();
            return;
          }
          if (completedWorldId === 5) {
            openSecretCreditsModal();
            return;
          }
          if (window.AF.collections && window.AF.collections.showDiploma) {
            window.AF.collections.showDiploma(completedWorldId);
          } else {
            showScreen('screen-summary');
          }
        };
      }
    } else {
      if (nextBtn) {
        nextBtn.innerHTML = 'Volver al mapa 🗺️';
        nextBtn.onclick = () => {
          showScreen('screen-map');
        };
      }
    }

    showScreen('screen-complete');
    if (window.AF.visualPolish && window.AF.visualPolish.playVictoryShowcase) {
      window.AF.visualPolish.playVictoryShowcase(levelId, earnedCoins, firstTime);
    }
  }

  // --- DIPLOMA / CERTIFICACIÓN ---
  function renderDiplomaScreen() {
    const state = window.AF.gameState;
    const nameInput = document.getElementById('diploma-player-name') || document.getElementById('summary-player-name');
    const dateSpan = document.getElementById('diploma-date') || document.getElementById('summary-date');
    const titleEl = document.getElementById('summary-title');

    const hasTitan = state.completedLevels.includes(506);
    const hasArchipelago = state.completedLevels.includes(11);

    if (titleEl) {
      if (hasTitan) {
        titleEl.innerText = '📜 Gran Diploma Oficial: Titán Financiero Supremo 👑';
      } else if (hasArchipelago) {
        titleEl.innerText = '📜 Diploma Oficial: Graduado del Archipiélago Original ⭐';
      }
    }

    if (nameInput) {
      nameInput.value = window.AF.playerName || state.playerName || 'Aventurero Sabio';
      nameInput.oninput = (e) => {
        state.playerName = e.target.value;
        window.AF.playerName = e.target.value;
        window.playerName = e.target.value;
        if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      };
    }

    if (dateSpan) {
      dateSpan.innerText = new Date().toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }

    const printBtn = document.getElementById('btn-print-diploma');
    if (printBtn) {
      printBtn.onclick = () => window.print();
    }
  }

  // --- FEEDBACK Y ERRORES (TARJETA FLOTANTE CENTRADA EN PANTALLA DE 3 SEGUNDOS) ---
  function showFeedback(type, text) {
    const fb = document.getElementById('game-feedback');
    const area = document.getElementById('game-area');
    if (!fb) return;

    // Asegurar que la tarjeta flotante viva directamente en document.body para centrarse en la pantalla visible sin scrollear
    if (fb.parentElement !== document.body) {
      document.body.appendChild(fb);
    }

    if (feedbackHideTimer) {
      clearTimeout(feedbackHideTimer);
      feedbackHideTimer = null;
    }

    const lvl = window.currentLevel || 1;
    const conclusion = levelConclusions[lvl] || '';

    fb.className = type === 'success' ? 'feedback-success' : 'feedback-error';

    if (type === 'success') {
      const showConclusion = conclusion && !text.includes('Gasto registrado') && !text.includes('Moneda guardada');
      fb.innerHTML = `
        <div class="feedback-badge-header">✅ ¡RESPUESTA CORRECTA!</div>
        <div class="feedback-main-text">${text}</div>
        ${showConclusion ? `<div class="feedback-conclusion-note">💡 <strong>Conclusión:</strong> ${conclusion}</div>` : ''}
      `;
    } else {
      fb.innerHTML = `
        <div class="feedback-badge-header">❌ ¡REVISA TU DECISIÓN!</div>
        <div class="feedback-main-text">${text}</div>
        <div class="feedback-conclusion-note">💡 <strong>Consejo:</strong> Lee la pista con calma para intentarlo de nuevo.</div>
      `;
    }

    fb.classList.remove('hidden');

    if (area) {
      area.classList.remove('highlight-success', 'highlight-error');
      area.classList.add(type === 'success' ? 'highlight-success' : 'highlight-error');
      setTimeout(() => area.classList.remove('highlight-success', 'highlight-error'), 3000);
    }

    if (type === 'success') {
      if (window.AF.audio) window.AF.audio.playCorrect();
      if (window.AF.motion?.triggerGameAreaReaction) window.AF.motion.triggerGameAreaReaction('success');
      if (window.AF.accessibility && window.AF.accessibility.isAccessibleOn()) {
        const conclusionSpeak = conclusion && !text.includes('Gasto registrado') && !text.includes('Moneda guardada') ? ` Conclusión: ${conclusion}` : '';
        window.AF.accessibility.speakAccessible(`¡Respuesta correcta! ${text}${conclusionSpeak}`, true);
      }
    } else {
      if (window.AF.audio) window.AF.audio.playWrong();
      if (window.AF.motion?.triggerGameAreaReaction) window.AF.motion.triggerGameAreaReaction('error');
      if (window.AF.accessibility && window.AF.accessibility.isAccessibleOn()) {
        window.AF.accessibility.speakAccessible(`Revisa tu decisión. ${text}. Inténtalo de nuevo.`, true);
      }
    }

    // Duración de 3 segundos (3000 ms) para la tarjeta flotante en pantalla
    const duration = 3000;
    feedbackHideTimer = setTimeout(() => fb.classList.add('hidden'), duration);
  }

  function resetStreakOnError() {
    const state = window.AF.gameState;
    if (!state) return false;
    const hadStreak = (Number(state.streak) || 0) > 0;
    state.streak = 0;
    if (window.AF.syncLegacySession) window.AF.syncLegacySession();
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    updateUI();
    if (window.AF.extraFeatures && window.AF.extraFeatures.updateGameStreakFire) {
      window.AF.extraFeatures.updateGameStreakFire();
    }
    if (window.AF.dynamicAudio && window.AF.dynamicAudio.syncDynamicMusic) {
      window.AF.dynamicAudio.syncDynamicMusic();
    }
    return hadStreak;
  }

  function handleIncorrect(message) {
    window.runErrors = (window.runErrors || 0) + 1;
    if (window.AF.adaptive?.recordAttempt) window.AF.adaptive.recordAttempt(window.currentLevel, false);
    const state = window.AF.gameState;
    const hadStreak = resetStreakOnError();
    const streakResetMsg = hadStreak ? ' (💔 Tu racha se reinició a 0)' : '';

    let challengeFailed = false;
    const dailyChallenge = window.AF.dailyChallenge;
    if (dailyChallenge?.active && dailyChallenge.level === window.currentLevel) {
      dailyChallenge.errors = (dailyChallenge.errors || 0) + 1;
      if (dailyChallenge.errors > dailyChallenge.maxErrors) {
        dailyChallenge.active = false;
        dailyChallenge.failed = true;
        challengeFailed = true;
      }
    }
    const activeQuest = window.AF.currentQuest;
    if ((activeQuest === 'neighbor' || activeQuest === 'teacher')
      && state.dailyMissions?.[activeQuest]?.targetLevel === window.currentLevel) {
      state.missions[`${activeQuest}Failed`] = true;
    }
    if (window.AF.syncLegacySession) window.AF.syncLegacySession();
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    updateUI();

    showFeedback('error', message + streakResetMsg);
    showMotivationalMentor('error');

    if (challengeFailed) {
      showFeedback('error', 'Desafío diario pausado por límite de errores. Puedes reintentarlo más tarde.');
      return;
    }

    if (errorReloadTimer) clearTimeout(errorReloadTimer);
    errorReloadTimer = setTimeout(loadLevel, 3100);
  }

  let mentorHideTimer = null;
  function showMotivationalMentor(mode = 'error') {
    const char = document.getElementById('motivational-character');
    const msg = document.querySelector('.char-message');
    if (!char || !msg) return;

    if (mentorHideTimer) clearTimeout(mentorHideTimer);

    const activeW = Number(window.AF.gameState?.activeWorld) || 1;
    const mentor = window.AF.characters?.getMentorForWorld
      ? window.AF.characters.getMentorForWorld(activeW)
      : null;

    const charImg = char.querySelector('.char-bubble img');
    if (charImg && mentor && mentor.avatar) {
      charImg.src = mentor.avatar;
      charImg.alt = mentor.name;
    }

    let q = '';
    if (mode === 'streak' && mentor && mentor.streakQuote) {
      q = `🔥 ¡Racha de ${window.AF.gameState?.streak || 5} aciertos! ${mentor.name}: "${mentor.streakQuote}"`;
    } else if (mentor && Array.isArray(mentor.tips) && mentor.tips.length > 0) {
      const tip = mentor.tips[Math.floor(Math.random() * mentor.tips.length)];
      q = `💬 ${mentor.name}: "${tip}"`;
    } else {
      const quotes = [
        '¡Tómate tu tiempo! Lee el consejo rojo con calma para descubrir la mejor decisión.',
        'Cada error enseña una valiosa lección financiera. ¡Analiza la pista y vuelve a intentarlo!',
        'Recuerda: primero cubrimos lo necesario y cuidamos que la suma no supere nuestro presupuesto.',
        '¡No te desanimes! Pigcoin confía en ti: lee la explicación y verás qué fácil es.'
      ];
      q = quotes[Math.floor(Math.random() * quotes.length)];
    }

    msg.innerText = q;
    char.classList.remove('hidden');

    if (window.AF.audio && window.AF.audio.speakText) {
      window.AF.audio.speakText(q);
    }

    mentorHideTimer = setTimeout(() => char.classList.add('hidden'), 6800);
  }

  // --- ACTUALIZACIÓN DE HUD Y ELEMENTOS GLOBALES ---
  function updateUI() {
    const state = window.AF.gameState;
    if (!state) return;

    // Monedas con animación de conteo fluido
    const coinEl = document.getElementById('coin-count');
    if (coinEl) {
      if (window.AF.motion && window.AF.motion.animateCoinsCounter) {
        window.AF.motion.animateCoinsCounter(state.coins);
      } else {
        coinEl.innerText = state.coins;
      }
    }

    // Racha
    const streakEl = document.getElementById('streak-count');
    if (streakEl) streakEl.innerText = state.streak || 0;
    const bestStreakEl = document.getElementById('best-streak-count');
    if (bestStreakEl) bestStreakEl.innerText = state.bestStreak || 0;
    if (window.AF.extraFeatures && window.AF.extraFeatures.updateGameStreakFire) {
      window.AF.extraFeatures.updateGameStreakFire();
    }

    const rankEl = document.getElementById('player-rank-badge');
    if (rankEl && window.AF.economy) {
      rankEl.innerText = window.AF.economy.getPlayerLevelInfo(state.xp).title;
    }

    const nameEl = document.getElementById('player-name-chip');
    if (nameEl) nameEl.innerText = window.AF.playerName || 'amigo';

    // Progreso dinámico según el mundo / archipiélago activo
    const activeW = Number(state.activeWorld) || 1;
    const wm = window.AF.worldManager;
    const worldObj = wm?.worldsData?.[activeW];
    const worldLevels = worldObj?.levels || (
      activeW === 1 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] :
      activeW === 2 ? [201, 202, 203, 204, 205, 206] :
      activeW === 3 ? [301, 302, 303, 304, 305, 306] :
      activeW === 4 ? [401, 402, 403, 404, 405, 406] :
      [501, 502, 503, 504, 505, 506]
    );
    const worldTotal = worldLevels.length;
    const worldCompleted = worldLevels.filter(lvlId => state.completedLevels.includes(lvlId)).length;

    const worldLabelEl = document.getElementById('header-world-label');
    if (worldLabelEl) {
      worldLabelEl.innerText = `Mundo ${activeW} • Islas:`;
    }
    const islandsRatio = document.getElementById('header-islands-ratio');
    if (islandsRatio) {
      islandsRatio.innerText = `${worldCompleted}/${worldTotal}`;
    }
    const progressPercent = worldTotal > 0 ? Math.round((worldCompleted / worldTotal) * 100) : 0;
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) progressBar.style.width = `${progressPercent}%`;
    const progressContainer = document.querySelector('.progress-container');
    if (progressContainer) progressContainer.setAttribute('aria-valuenow', String(progressPercent));

    const storeCoins = document.getElementById('store-coins-display');
    if (storeCoins) storeCoins.innerText = state.coins;
    const continueButton = document.getElementById('btn-continue-game');
    if (continueButton) {
      if (state.completedLevels.length > 0 || state.coins !== 100) {
        continueButton.classList.remove('hidden');
        continueButton.innerText = `🗺️ Continuar (Mundo ${activeW})`;
      } else {
        continueButton.classList.add('hidden');
      }
    }

    // Avatar de mascota en HUD
    const petIcon = document.getElementById('mascot-img');
    if (petIcon) {
      const petSvgs = {
        pig: 'assets/mascots/pig.svg',
        dog: 'assets/mascots/dog.svg',
        rabbit: 'assets/mascots/rabbit.svg',
        fox: 'assets/mascots/fox.svg',
        cat: 'assets/mascots/cat.svg',
        turtle: 'assets/mascots/turtle.svg',
        raccoon: 'assets/mascots/raccoon.svg',
        axolotl: 'assets/mascots/axolotl.svg',
        panda: 'assets/mascots/panda.svg',
        penguin: 'assets/mascots/penguin.svg',
        capybara: 'assets/mascots/capybara.svg'
      };
      petIcon.src = petSvgs[state.pet.activePet] || 'assets/mascots/pig.svg';
    }

    // Indicador de Mundo activo en Header
    const worldBadge = document.getElementById('header-active-world-badge');
    if (worldBadge) {
      worldBadge.innerText = `Mundo ${activeW}`;
    }

    // Mostrar botón de Batalla Final vs. Rey Deuda en el menú únicamente al completar los 5 mundos (o en Modo Demo Docente)
    const reyDeudaMenuBtn = document.getElementById('btn-rey-deuda-menu');
    if (reyDeudaMenuBtn) {
      const unlockedFinal = Boolean(window.AF.reyDeudaBoss?.isFinalBattleUnlocked?.());
      reyDeudaMenuBtn.classList.toggle('hidden', !unlockedFinal);
    }

    // Sincronizar vistas secundarias del menú superior
    if (typeof window.updateProfileUI === 'function') window.updateProfileUI();
    if (typeof window.updatePetUI === 'function') window.updatePetUI();
    if (window.AF.visualPolish && window.AF.visualPolish.renderPetRoom) {
      const petScr = document.getElementById('screen-pet');
      if (petScr && petScr.classList.contains('active')) {
        window.AF.visualPolish.renderPetRoom();
      }
    }
    if (typeof window.updateMusicUI === 'function') window.updateMusicUI();
    if (typeof window.updateBudgetUI === 'function') window.updateBudgetUI();
    if (typeof window.updateMissionButtons === 'function') window.updateMissionButtons();
    renderProfileSlotsUI();
    renderPedagogicalRadar();
  }

  // --- SELECTOR MULTIUSUARIO / MODO ESCUELA (4 PERFILES) ---
  function renderProfileSlotsUI() {
    const saveSys = window.AF.saveSystem;
    if (!saveSys || !saveSys.getProfilesSummary) return;

    const profiles = saveSys.getProfilesSummary();
    const activeSlot = saveSys.getActiveSlot ? saveSys.getActiveSlot() : 1;

    const slotBadge = document.getElementById('profile-active-slot-badge');
    if (slotBadge) {
      slotBadge.innerText = `Perfil Activo: #${activeSlot} (${window.AF.playerName || 'amigo'})`;
    }

    const renderBar = (containerId) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = profiles.map(p => `
        <button type="button"
                class="btn small ${p.isActive ? '' : 'btn-outline'}"
                style="display:flex;flex-direction:column;align-items:center;padding:8px 10px;border:2px solid ${p.isActive ? 'var(--orange-accent)' : 'var(--border-subtle)'};background:${p.isActive ? 'linear-gradient(135deg,#FF8E3B,#FF6500)' : 'var(--surface-subtle)'};color:${p.isActive ? '#fff' : 'var(--text-main)'};border-radius:14px;"
                onclick="window.AF.saveSystem.switchProfileSlot(${p.slot})">
          <strong style="font-size:0.86rem;">${p.isActive ? '✅ ' : '👤 '}Perfil ${p.slot}: ${p.name}</strong>
          <small style="font-size:0.74rem;opacity:0.9;">${p.hasData ? `${p.completedCount}/35 niveles • 🪙 ${p.coins}` : '🌱 Partida Nueva'}</small>
        </button>
      `).join('');
    };

    renderBar('home-profile-slots-bar');
    renderBar('profile-slots-bar');
  }

  // --- REPORTE PEDAGÓGICO Y RADAR FINANCIERO (PADRES Y DOCENTES) ---
  function renderPedagogicalRadar() {
    const radarEl = document.getElementById('profile-pedagogical-radar');
    if (!radarEl) return;

    const state = window.AF.gameState;
    if (!state) return;

    const completed = state.completedLevels || [];
    const firstTry = state.stats?.firstTryWins || [];

    const pillars = [
      { id: 1, name: '1. Prioridades y Ahorro Básico (Mundo 1)', levels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], color: '#0284c7' },
      { id: 2, name: '2. Comercio y Precios Unitarios (Mundo 2)', levels: [201, 202, 203, 204, 205, 206], color: '#d97706' },
      { id: 3, name: '3. Presupuesto 50/30/20 y Reserva (Mundo 3)', levels: [301, 302, 303, 304, 305, 306], color: '#16a34a' },
      { id: 4, name: '4. Emprendimiento, Costos y Ganancia (Mundo 4)', levels: [401, 402, 403, 404, 405, 406], color: '#9333ea' },
      { id: 5, name: '5. Inversión y Visión a Largo Plazo (Mundo 5)', levels: [501, 502, 503, 504, 505, 506], color: '#e11d48' }
    ];

    const totalDone = completed.length;
    const firstTryCount = firstTry.filter(id => completed.includes(id)).length;
    const accuracyPct = totalDone > 0 ? Math.round((firstTryCount / totalDone) * 100) : 100;
    const bank = state.pigcoinBank || { balance: 0, totalInterestEarned: 0 };
    const plazaYield = window.AF.inventory?.getPlazaPassiveYield ? window.AF.inventory.getPlazaPassiveYield() : 0;
    const finalEval = getFinalStudentEvaluation();
    const completedWorldsCount = [11, 206, 306, 406, 506].filter(id => completed.includes(id)).length;
    const all5WorldsCompleted = completedWorldsCount === 5;

    const adaptiveBlockHtml = window.AF.adaptive?.renderProfileAdaptiveBlock
      ? window.AF.adaptive.renderProfileAdaptiveBlock()
      : '';

    radarEl.innerHTML = `
      ${adaptiveBlockHtml}
      <div style="background:linear-gradient(135deg,#FEF3C7,#FDE68A);border:2.5px solid #F59E0B;border-radius:18px;padding:14px 16px;margin-bottom:14px;color:#78350F;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <strong style="font-size:1.05rem;display:block;">🎓 Boleta de Mini Exámenes por Mundo y Calificación Final</strong>
            <small style="color:#92400E;">Exámenes de graduación aprobados: ${finalEval.examsCount} de 5 mundos</small>
          </div>
          <div style="text-align:right;">
            <strong style="font-size:1.3rem;color:#B45309;font-family:var(--font-game);">
              ${finalEval.examsCount > 0 ? `Promedio: ${finalEval.avgGrade.toFixed(1)} / 10 (${finalEval.avgPct}%)` : 'Sin examen aún'}
            </strong>
            <div style="font-size:0.86rem;font-weight:800;color:#065F46;">Nivel del Estudiante: ${finalEval.studentLevel}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-bottom:12px;">
          ${[1, 2, 3, 4, 5].map(w => {
            const ex = finalEval.exams[w];
            return `
              <div style="background:rgba(255,255,255,0.85);border-radius:12px;padding:8px;text-align:center;">
                <small style="font-weight:800;color:#92400E;display:block;">Mundo ${w}</small>
                <strong style="font-size:1.05rem;color:${ex ? '#0284c7' : '#94a3b8'};">${ex ? `${ex.grade.toFixed(1)} / 10` : 'Pendiente'}</strong>
                <small style="display:block;font-size:0.72rem;color:#475569;">${ex ? ex.levelLabel : 'Isla final'}</small>
              </div>
            `;
          }).join('')}
        </div>

        <div style="text-align:center;padding-top:10px;border-top:1.5px dashed rgba(180,83,9,0.28);display:flex;flex-direction:column;gap:8px;">
          ${all5WorldsCompleted ? `
            <button class="btn pulse-anim" type="button" onclick="window.AF.openPrintableStudentReport()" style="width:100%;background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
              🖨️ Imprimir Boleta / Reporte Oficial del Estudiante (PDF para Maestros y Padres)
            </button>
            <button class="btn small" type="button" onclick="window.AF.openSecretCreditsModal()" style="width:100%;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fef08a;border-color:#fde047;">
              🎬 Ver Créditos Finales Desbloqueados
            </button>
          ` : `
            <button class="btn" type="button" disabled style="width:100%;opacity:0.75;">
              🔒 Imprimir Boleta Oficial en PDF (Se desbloquea al completar los 5 Mundos • Avance: ${completedWorldsCount}/5 mundos)
            </button>
          `}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(175px, 1fr));gap:10px;margin-bottom:14px;">
        <div style="background:var(--surface-subtle);border-radius:14px;padding:10px 12px;text-align:center;">
          <small style="color:var(--text-muted);display:block;">Precisión al 1.er Intento</small>
          <strong style="font-size:1.25rem;color:#16a34a;">${accuracyPct}% (${firstTryCount}/${totalDone || 0})</strong>
        </div>
        <div style="background:var(--surface-subtle);border-radius:14px;padding:10px 12px;text-align:center;">
          <small style="color:var(--text-muted);display:block;">Interés Ganado en Banco</small>
          <strong style="font-size:1.25rem;color:var(--orange-accent);">+${bank.totalInterestEarned || 0} 🪙</strong>
        </div>
        <div style="background:var(--surface-subtle);border-radius:14px;padding:10px 12px;text-align:center;">
          <small style="color:var(--text-muted);display:block;">Ingreso Pasivo Mi Plaza</small>
          <strong style="font-size:1.25rem;color:#0284c7;">+${plazaYield} 🪙 / nivel</strong>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        ${pillars.map(p => {
          const done = p.levels.filter(l => completed.includes(l)).length;
          const pct = Math.round((done / p.levels.length) * 100);
          return `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.88rem;font-weight:700;margin-bottom:4px;">
                <span>${p.name}</span>
                <span style="color:${p.color};">${done}/${p.levels.length} (${pct}%)</span>
              </div>
              <div style="height:10px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
                <div style="height:100%;width:${pct}%;background:${p.color};transition:width 0.4s;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function openPrintableStudentReport() {
    const state = window.AF.gameState;
    if (!state) return;

    const completed = state.completedLevels || [];
    const completedWorldsCount = [11, 206, 306, 406, 506].filter(id => completed.includes(id)).length;
    if (completedWorldsCount < 5) {
      alert(`La Boleta Oficial Imprimible del Estudiante se desbloquea al completar el final de los 5 Mundos (Avance actual: ${completedWorldsCount} de 5 mundos).`);
      return;
    }

    document.querySelectorAll('#student-report-print-overlay').forEach(el => el.remove());

    const finalEval = getFinalStudentEvaluation();
    const firstTry = state.stats?.firstTryWins || [];
    const totalDone = completed.length;
    const firstTryCount = firstTry.filter(id => completed.includes(id)).length;
    const accuracyPct = totalDone > 0 ? Math.round((firstTryCount / totalDone) * 100) : 100;
    const studentName = window.AF.playerName || state.playerName || 'Estudiante Graduado';
    const dateStr = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    const rankTitle = window.AF.economy?.getPlayerLevelInfo ? window.AF.economy.getPlayerLevelInfo(state.xp).title : 'Titán de la Sabiduría';
    const bank = state.pigcoinBank || { balance: 0, totalInterestEarned: 0 };
    const plazaYield = window.AF.inventory?.getPlazaPassiveYield ? window.AF.inventory.getPlazaPassiveYield() : 0;

    const worldRows = [
      { id: 1, title: 'Mundo 1: El Archipiélago Original', mentor: 'Pigcoin', topic: 'Necesidades vs Deseos, Ahorro en Pasos y Presupuesto Básico', levels: [1,2,3,4,5,6,7,8,9,10,11] },
      { id: 2, title: 'Mundo 2: Isla del Comercio', mentor: 'Doña Clara', topic: 'Precio Unitario por Kilo, Cambio Exacto y Ofertas Reales', levels: [201,202,203,204,205,206] },
      { id: 3, title: 'Mundo 3: Ciudad del Ahorro', mentor: 'Don Mateo', topic: 'Págate Primero, Regla de Sobres 50/30/20 y Fondo de Emergencia', levels: [301,302,303,304,305,306] },
      { id: 4, title: 'Mundo 4: Puerto de las Oportunidades', mentor: 'Jorge el Inventor', topic: 'Emprendimiento Ético, Costos de Producción y Ganancia Neta', levels: [401,402,403,404,405,406] },
      { id: 5, title: 'Mundo 5: Metrópolis Financiera', mentor: 'Licenciada María Paula', topic: 'Inversión, Diversificación, Consumo Sostenible y Largo Plazo', levels: [501,502,503,504,505,506] }
    ];

    const overlay = document.createElement('div');
    overlay.id = 'student-report-print-overlay';
    overlay.className = 'modal-backdrop';
    overlay.innerHTML = `
      <div class="student-report-sheet" id="student-report-printable-area" style="background:#FFFFFF;color:#0F172A;border:4px double #0284C7;border-radius:20px;max-width:860px;width:100%;padding:28px 32px;box-shadow:0 24px 60px rgba(0,0,0,0.45);text-align:left;font-family:var(--font-body);">
        <!-- Encabezado Institucional -->
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #0284C7;padding-bottom:14px;margin-bottom:16px;gap:14px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="assets/mascots/pig.svg" alt="Pigcoin" width="60" height="60" style="object-fit:contain;">
            <div>
              <div style="font-size:0.76rem;font-weight:800;color:#0284C7;letter-spacing:0.08em;text-transform:uppercase;">
                ACADEMIA NACIONAL DE EDUCACIÓN ECONÓMICA • AVENTURA FINANCIERA
              </div>
              <h2 style="font-family:var(--font-game);font-size:1.55rem;color:#0B2545;margin:2px 0;">
                BOLETA OFICIAL DE EVALUACIÓN Y REPORTE DEL ESTUDIANTE
              </h2>
              <div style="font-size:0.84rem;color:#475569;">Documento de Evidencia Académica para Docentes y Padres de Familia${(window.AF.isRuralMode && window.AF.isRuralMode()) ? ' • Modalidad Comunidades Rurales' : ''}</div>
            </div>
          </div>
          <div style="text-align:right;background:#F0F9FF;border:2px solid #BAE6FD;border-radius:14px;padding:8px 14px;">
            <div style="font-size:0.75rem;color:#0369A1;font-weight:800;">CALIFICACIÓN FINAL GLOBAL</div>
            <div style="font-size:1.85rem;font-weight:900;color:#0284C7;font-family:var(--font-game);line-height:1.1;">
              ${finalEval.avgGrade.toFixed(1)} / 10 <span style="font-size:1rem;">(${finalEval.avgPct}%)</span>
            </div>
            <div style="font-size:0.8rem;font-weight:800;color:#047857;">${finalEval.studentLevel}</div>
          </div>
        </div>

        <!-- Datos del Alumno -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:14px;padding:12px 16px;margin-bottom:16px;font-size:0.88rem;">
          <div>
            <span style="color:#64748B;display:block;font-size:0.76rem;">NOMBRE DEL ESTUDIANTE:</span>
            <strong style="font-size:1.05rem;color:#0F172A;">${studentName}</strong>
          </div>
          <div>
            <span style="color:#64748B;display:block;font-size:0.76rem;">RANGO Y GRADUACIÓN:</span>
            <strong style="color:#0284C7;">${rankTitle} (5/5 Mundos)</strong>
          </div>
          <div>
            <span style="color:#64748B;display:block;font-size:0.76rem;">PRECISIÓN AL 1.er INTENTO:</span>
            <strong style="color:#15803D;">${accuracyPct}% (${firstTryCount}/${totalDone} niveles)</strong>
          </div>
          <div>
            <span style="color:#64748B;display:block;font-size:0.76rem;">FECHA DE EMISIÓN:</span>
            <strong>${dateStr}</strong>
          </div>
        </div>

        <!-- Tabla de Calificaciones por Mundo (5 Mini Exámenes Finales) -->
        <h3 style="font-size:0.98rem;font-weight:800;color:#0B2545;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.03em;">
          📊 1. Resultados en los Mini Exámenes de Certificación por Mundo
        </h3>
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:0.85rem;">
          <thead>
            <tr style="background:#0284C7;color:#FFFFFF;text-align:left;">
              <th style="padding:8px 10px;border-radius:8px 0 0 0;">Mundo y Mentor</th>
              <th style="padding:8px 10px;">Competencias Evaluadas</th>
              <th style="padding:8px 10px;text-align:center;">Aciertos</th>
              <th style="padding:8px 10px;text-align:center;">Calificación</th>
              <th style="padding:8px 10px;border-radius:0 8px 0 0;text-align:center;">Nivel de Dominio</th>
            </tr>
          </thead>
          <tbody>
            ${worldRows.map((w, idx) => {
              const ex = finalEval.exams[w.id] || { correct: 4, total: 4, grade: 10.0, pct: 100, levelLabel: 'Acreditado ⭐' };
              const bg = idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC';
              return `
                <tr style="background:${bg};border-bottom:1px solid #E2E8F0;">
                  <td style="padding:8px 10px;font-weight:700;color:#0F172A;">
                    ${w.title}<br><small style="color:#64748B;font-weight:600;">Mentor: ${w.mentor}</small>
                  </td>
                  <td style="padding:8px 10px;color:#334155;">${w.topic}</td>
                  <td style="padding:8px 10px;text-align:center;font-weight:700;">${ex.correct} / ${ex.total}</td>
                  <td style="padding:8px 10px;text-align:center;font-weight:900;color:#0284C7;font-size:0.98rem;">${ex.grade.toFixed(1)} / 10 (${ex.pct}%)</td>
                  <td style="padding:8px 10px;text-align:center;font-weight:700;color:#047857;">${ex.levelLabel}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>

        <!-- Dominio Práctico y Hábitos Demostrados -->
        <h3 style="font-size:0.98rem;font-weight:800;color:#0B2545;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.03em;">
          🎯 2. Indicadores Prácticos de Hábitos Financieros en Simulación
        </h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:18px;font-size:0.84rem;">
          <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:10px;padding:10px;">
            <strong style="color:#166534;display:block;">✅ Retos Educativos Superados</strong>
            <span>${totalDone} de 35 niveles completados (100% de los 5 mundos)</span>
          </div>
          <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:10px;">
            <strong style="color:#92400E;display:block;">🏦 Interés Compuesto (Banco)</strong>
            <span>+${bank.totalInterestEarned || 0} monedas ganadas por ahorro en Banco de Pigcoin</span>
          </div>
          <div style="background:#F0F9FF;border:1px solid #BAE6FD;border-radius:10px;padding:10px;">
            <strong style="color:#075985;display:block;">🏛️ Activos e Ingreso Pasivo</strong>
            <span>+${plazaYield} monedas/nivel generadas en Mi Plaza Personal</span>
          </div>
          <div style="background:#FAF5FF;border:1px solid #E9D5FF;border-radius:10px;padding:10px;">
            <strong style="color:#6B21A8;display:block;">🔥 Constancia y Colección</strong>
            <span>Mejor racha: ${state.bestStreak || 0} aciertos • ${state.cards?.owned?.length || 0}/42 Cartas</span>
          </div>
        </div>

        ${window.AF.adaptive?.renderPrintableAdaptiveSection ? window.AF.adaptive.renderPrintableAdaptiveSection() : ''}

        <!-- Firmas de Validación Escolar y Familiar -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:22px;padding-top:14px;border-top:2px dashed #CBD5E1;text-align:center;font-size:0.82rem;">
          <div>
            <div style="height:36px;display:flex;align-items:center;justify-content:center;font-family:var(--font-game);color:#0284C7;font-weight:800;">
              🐷 Pigcoin & Consejo de Mentores
            </div>
            <div style="border-top:1.5px solid #475569;padding-top:4px;font-weight:700;color:#334155;">
              Acreditación Aventura Financiera
            </div>
          </div>
          <div>
            <div style="height:36px;"></div>
            <div style="border-top:1.5px solid #475569;padding-top:4px;font-weight:700;color:#334155;">
              Firma del Docente / Maestro(a)
            </div>
          </div>
          <div>
            <div style="height:36px;"></div>
            <div style="border-top:1.5px solid #475569;padding-top:4px;font-weight:700;color:#334155;">
              Firma del Padre, Madre o Tutor
            </div>
          </div>
        </div>

        <!-- Botones de Impresión (Ocultos al Imprimir en PDF) -->
        <div class="no-print" style="display:flex;justify-content:center;gap:12px;margin-top:22px;flex-wrap:wrap;">
          <button class="btn large pulse-anim" type="button" onclick="window.AF.printStudentReportLetter()" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
            🖨️ Imprimir / Guardar Boleta en PDF (Tamaño Carta)
          </button>
          <button class="btn large" type="button" onclick="document.getElementById('student-report-print-overlay')?.remove()">
            Cerrar Boleta ✕
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  function printStudentReportLetter() {
    const area = document.getElementById('student-report-printable-area');
    if (!area) {
      window.print();
      return;
    }

    // Clonar contenido sin los botones no-print
    const clone = area.cloneNode(true);
    clone.querySelectorAll('.no-print').forEach(el => el.remove());

    // Resolver la ruta absoluta de las imágenes para el documento de impresión
    clone.querySelectorAll('img').forEach(img => {
      if (img.src) img.setAttribute('src', img.src);
    });

    // Crear un iframe limpio dedicado a Tamaño Carta Vertical (Letter Portrait) para que no se corte nada
    let iframe = document.getElementById('letter-print-iframe');
    if (iframe) iframe.remove();
    iframe = document.createElement('iframe');
    iframe.id = 'letter-print-iframe';
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`<!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Boleta Oficial — Aventura Financiera</title>
        <style>
          @page {
            size: letter portrait;
            margin: 10mm 12mm;
          }
          * {
            box-sizing: border-box;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            background: #FFFFFF;
            color: #0F172A;
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            font-size: 12px;
          }
          .letter-sheet {
            width: 100%;
            max-width: 192mm;
            margin: 0 auto;
            border: 3px double #0284C7;
            border-radius: 14px;
            padding: 16px 20px;
            background: #FFFFFF;
            page-break-inside: avoid;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            padding: 6px 8px !important;
            font-size: 11px !important;
          }
          h2 {
            font-size: 17px !important;
            margin: 2px 0 !important;
          }
          h3 {
            font-size: 12.5px !important;
            margin: 10px 0 6px !important;
          }
        </style>
      </head>
      <body>
        <div class="letter-sheet">
          ${clone.innerHTML}
        </div>
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }, 250);
  }

  // --- CENTRO MAESTRO DE PRESUPUESTO & METAS 50/30/20 (DISEÑO PROFESIONAL E INTERACTIVO) ---
  const savingsProjects = [
    { id: 'bike', name: 'Bicicleta Todoterreno', icon: '🚲', target: 80, rewardCoins: 110, bonusProfit: 30, rewardXp: 60, desc: 'Transporte ecológico para llegar rápido a la escuela.' },
    { id: 'telescope', name: 'Telescopio Estelar', icon: '🔭', target: 140, rewardCoins: 190, bonusProfit: 50, rewardXp: 100, desc: 'Instrumento científico para explorar planetas y estrellas.' },
    { id: 'robotics', name: 'Laboratorio de Robótica Solar', icon: '🤖', target: 200, rewardCoins: 275, bonusProfit: 75, rewardXp: 150, desc: 'Kit completo de ingeniería para construir inventos.' }
  ];

  const ruralSavingsProjects = [
    { id: 'bike', name: 'Bicicleta para ir a la Escuela', icon: '🚲', target: 80, rewardCoins: 110, bonusProfit: 30, rewardXp: 60, desc: 'Transporte resistente para recorrer caminos y llegar a clase.' },
    { id: 'telescope', name: 'Gallinero Familiar Productivo', icon: '🐔', target: 140, rewardCoins: 190, bonusProfit: 50, rewardXp: 100, desc: 'Criadero familiar que da huevos frescos para casa y venta en el mercado.' },
    { id: 'robotics', name: 'Huerto Familiar de Maíz y Cacao', icon: '🌽', target: 200, rewardCoins: 275, bonusProfit: 75, rewardXp: 150, desc: 'Semillas, herramientas y riego para cosechar y vender productos frescos.' }
  ];

  const realLifeCases = [
    {
      id: 'change',
      icon: '💵',
      title: '1. Cambio en Caja',
      q: 'Compras útiles por $65 y pagas con un billete de $100. El cajero te devuelve $25. ¿Qué haces?',
      opts: [
        { text: 'Le explico con amabilidad que 100 - 65 = $35, por lo que faltan $10 de cambio', ok: true },
        { text: 'Me voy sin contar el dinero', ok: false }
      ],
      exp: '¡Siempre cuenta tu cambio en el mostrador! 100 - 65 = $35.'
    },
    {
      id: 'unit',
      icon: '⚖️',
      title: '2. Precio por Kilo',
      q: 'Un paquete de 1 kg de frijoles cuesta $48 y el costal de 2 kg de la misma marca cuesta $80. ¿Cuál conviene más?',
      opts: [
        { text: 'El costal de 2 kg por $80, porque cada kilo sale a $40 (ahorras $8 por kilo)', ok: true },
        { text: 'Dos bolsas de 1 kg pagando $96 en total', ok: false }
      ],
      exp: '¡Exacto! 80 ÷ 2 = $40 por kilo. Calcular el precio unitario cuida el dinero familiar.'
    },
    {
      id: 'emergency',
      icon: '🔧',
      title: '3. Gasto Imprevisto',
      q: 'Se rompe una llave de agua en casa ($40) el mismo día que pensabas ir al cine ($40). ¿Qué priorizas?',
      opts: [
        { text: 'Usar el Fondo de Reserva o posponer el cine para reparar primero la llave de agua', ok: true },
        { text: 'Ir al cine y dejar que la casa se inunde', ok: false }
      ],
      exp: '¡Gran madurez! La seguridad del hogar y las necesidades van siempre antes que el entretenimiento.'
    },
    {
      id: 'ingame',
      icon: '🎮',
      title: '4. Compras en Videojuegos',
      q: 'Un juego en línea te ofrece un sombrero virtual de $90 con el mensaje "¡Oferta por 5 minutos!". ¿Qué decides?',
      opts: [
        { text: 'Aplico el escudo de las 24 horas: no gasto dinero real por presión de un reloj falso', ok: true },
        { text: 'Gasto todos mis ahorros escolares en 10 segundos por impulso', ok: false }
      ],
      exp: '¡Mente fría! Los cronómetros de urgencia buscan que compres sin pensar.'
    },
    {
      id: 'phishing',
      icon: '🛡️',
      title: '5. Seguridad Digital',
      q: 'Recibes un mensaje de un desconocido: "¡Ganaste 1,000 monedas gratis, escribe aquí tu contraseña y dirección!".',
      opts: [
        { text: 'Nunca comparto contraseñas ni datos personales; cierro el mensaje y aviso a un adulto', ok: true },
        { text: 'Le entrego mi contraseña inmediatamente', ok: false }
      ],
      exp: '¡Seguridad financiera! Jamás entregues contraseñas ni datos personales a promesas de premios mágicos.'
    },
    {
      id: 'weather',
      icon: '🧥',
      title: '6. Clima y Prioridades',
      q: 'Llega el invierno con mucho frío y tu chamarra ya no te cierra. Tienes $120 ahorrados. ¿Qué es una necesidad real?',
      opts: [
        { text: 'Comprar una chamarra abrigadora para cuidar mi salud y no enfermarme', ok: true },
        { text: 'Gastar los $120 en dulces y pasar frío todo el invierno', ok: false }
      ],
      exp: '¡Exacto! El abrigo adecuado al clima protege tu salud y es una necesidad indispensable.'
    }
  ];

  const ruralRealLifeCases = [
    {
      ...realLifeCases[0],
      icon: '🪙',
      title: '1. Cambio en la Tienda',
      q: 'Compras útiles escolares por $65 y pagas con un billete de $100. El vendedor te devuelve $25. ¿Qué haces?'
    },
    realLifeCases[1],
    {
      id: 'emergency',
      icon: '🔧',
      title: '3. Gasto Imprevisto',
      q: 'Se rompe la llave del agua en casa ($40) el mismo día que pensabas ir a los juegos de la feria ($40). ¿Qué priorizas?',
      opts: [
        { text: 'Usar el Fondo de Reserva o posponer la feria para reparar primero la llave del agua', ok: true },
        { text: 'Ir a la feria y dejar que el agua se desperdicie en casa', ok: false }
      ],
      exp: '¡Gran madurez! El cuidado del hogar y el agua van siempre antes que el entretenimiento.'
    },
    {
      id: 'ingame',
      icon: '🎡',
      title: '4. Prisa en la Feria',
      q: 'En la feria del pueblo un vendedor te ofrece un juguete llamativo de $90 diciendo "¡Solo queda uno, cómpralo en 5 minutos!". ¿Qué decides?',
      opts: [
        { text: 'Aplico el escudo de la calma: no gasto mis ahorros escolares por presión de comprar deprisa', ok: true },
        { text: 'Gasto todos mis ahorros en 10 segundos por impulso', ok: false }
      ],
      exp: '¡Mente fría! Meter prisa es un truco para que compres sin pensar en tu presupuesto.'
    },
    {
      id: 'phishing',
      icon: '🛡️',
      title: '5. Cuidado con Engaños',
      q: 'Un desconocido te ofrece un trato mágico: "Dame tus $100 ahorrados hoy y mañana te devuelvo $1,000 sin hacer nada". ¿Qué haces?',
      opts: [
        { text: 'Nunca entrego mis ahorros ni datos familiares a desconocidos; digo no y aviso a un adulto', ok: true },
        { text: 'Le entrego todo mi ahorro esperando hacerme rico por magia', ok: false }
      ],
      exp: '¡Seguridad financiera! Jamás entregues tu dinero ni datos familiares a promesas mágicas.'
    },
    realLifeCases[5]
  ];

  function getActiveSavingsProjects() {
    return (window.AF.isRuralMode && window.AF.isRuralMode()) ? ruralSavingsProjects : savingsProjects;
  }

  function getActiveRealLifeCases() {
    return (window.AF.isRuralMode && window.AF.isRuralMode()) ? ruralRealLifeCases : realLifeCases;
  }

  let activeCaseId = 'change';

  function renderBudgetLab() {
    const container = document.getElementById('budget-pro-container');
    if (!container) return;

    const state = window.AF.gameState;
    if (!state) return;

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const activeProjects = getActiveSavingsProjects();
    const activeCases = getActiveRealLifeCases();

    state.budgetPlan = state.budgetPlan || { spending: 50, saving: 30, goal: 20, activeBonus: false, firstRewardClaimed: false };
    state.savingsGoal = state.savingsGoal || { projectId: 'bike', target: 80, progress: 0, completedProjects: [] };
    if (!state.savingsGoal.projectId) {
      state.savingsGoal.projectId = 'bike';
      state.savingsGoal.target = 80;
    }
    state.savingsGoal.completedProjects = Array.isArray(state.savingsGoal.completedProjects) ? state.savingsGoal.completedProjects : [];
    state.solvedCases = Array.isArray(state.solvedCases) ? state.solvedCases : [];

    const s = Number(state.budgetPlan.spending) || 0;
    const g = Number(state.budgetPlan.saving) || 0; // 30% Gustos planeados
    const a = Number(state.budgetPlan.goal) || 0;   // 20% Ahorro intocable
    const total = s + g + a;
    const remain = 100 - total;
    const isBalanced = (total === 100 && a >= 20 && s >= 40 && s <= 65);

    const circumference = 2 * Math.PI * 38;
    const sLen = (Math.min(100, s) / 100) * circumference;
    const gLen = (Math.min(100 - Math.min(100, s), g) / 100) * circumference;
    const aLen = (Math.min(100 - Math.min(100, s + g), a) / 100) * circumference;

    const curProj = activeProjects.find(p => p.id === state.savingsGoal.projectId) || activeProjects[0];
    const projProgress = Math.min(curProj.target, Number(state.savingsGoal.progress) || 0);
    const projPct = Math.round((projProgress / curProj.target) * 100);

    const curCase = activeCases.find(c => c.id === activeCaseId) || activeCases[0];
    const isCaseSolved = state.solvedCases.includes(curCase.id);

    container.innerHTML = `
      <!-- 1. PLANIFICADOR VISUAL 50/30/20 CON BONO ACTIVO EN EL JUEGO -->
      <div style="background:var(--surface-card);border:3px solid var(--border-highlight);border-radius:26px;padding:22px;margin-bottom:22px;box-shadow:var(--shadow-md);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <span class="badge-pill">Paso 1 • Regla de Oro 50 / 30 / 20</span>
            <h3 style="font-family:var(--font-game);font-size:1.45rem;color:var(--navy-dark);margin-top:4px;">
              📊 Simulador Interactivo de Presupuesto (Base: 100 Monedas)
            </h3>
          </div>
          <div style="padding:8px 14px;border-radius:999px;font-weight:800;font-size:0.88rem;background:${state.budgetPlan.activeBonus ? '#D1FAE5' : '#FEF3C7'};color:${state.budgetPlan.activeBonus ? '#065F46' : '#92400E'};border:2px solid ${state.budgetPlan.activeBonus ? '#10B981' : '#F59E0B'};">
            ${state.budgetPlan.activeBonus ? '⚡ BONO ACTIVO: +10% Monedas en todas las Islas' : '💡 Equilibra tu plan al 100% (mín. 20% Ahorro) para activar +10% Monedas'}
          </div>
        </div>

        <!-- Botones Rápidos de Estrategia -->
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
          <button class="btn small" type="button" id="btn-preset-503020">✨ Regla de Oro (50% / 30% / 20%)</button>
          <button class="btn small" type="button" id="btn-preset-502030">🚀 Super Ahorrador (50% / 20% / 30%)</button>
          <button class="btn small" type="button" id="btn-preset-602020">🏡 Prioridad Familiar (60% / 20% / 20%)</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px;align-items:center;">
          <!-- Gráfica Donut SVG Interactiva -->
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <div class="donut-chart-wrap" style="position:relative;width:190px;height:190px;">
              <svg viewBox="0 0 100 100" class="donut-svg" style="width:100%;height:100%;transform:rotate(-90deg);">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" stroke-width="16"/>
                <circle cx="50" cy="50" r="38" fill="none" stroke="#0284C7" stroke-width="16" stroke-dasharray="${sLen} ${circumference}" stroke-dashoffset="0"/>
                <circle cx="50" cy="50" r="38" fill="none" stroke="#F59E0B" stroke-width="16" stroke-dasharray="${gLen} ${circumference}" stroke-dashoffset="-${sLen}"/>
                <circle cx="50" cy="50" r="38" fill="none" stroke="#10B981" stroke-width="16" stroke-dasharray="${aLen} ${circumference}" stroke-dashoffset="-${sLen + gLen}"/>
              </svg>
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
                <span style="font-size:0.75rem;font-weight:800;color:var(--text-muted);">ASIGNADO</span>
                <strong style="font-size:1.65rem;font-family:var(--font-game);color:${total === 100 ? '#10B981' : (total > 100 ? '#EF4444' : '#0284C7')};">${total}%</strong>
                <small style="font-size:0.72rem;font-weight:700;color:var(--text-muted);">${remain === 0 ? '¡Exacto!' : (remain > 0 ? `Faltan ${remain}%` : `Exceso ${Math.abs(remain)}%`)}</small>
              </div>
            </div>
          </div>

          <!-- Deslizadores de los 3 Sobres -->
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="background:var(--surface-subtle);border-left:5px solid #0284C7;border-radius:12px;padding:10px 14px;">
              <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.95rem;">
                <span>🏠 Sobre 1: Necesidades Vitales (Recomendado 50%)</span>
                <strong style="color:#0284C7;">${s}% ($${s})</strong>
              </div>
              <input type="range" id="slider-b-nec" min="0" max="100" step="5" value="${s}" style="width:100%;margin-top:6px;accent-color:#0284C7;cursor:pointer;">
            </div>

            <div style="background:var(--surface-subtle);border-left:5px solid #F59E0B;border-radius:12px;padding:10px 14px;">
              <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.95rem;">
                <span>${isRural ? '🪁' : '🎮'} Sobre 2: Gustos y Recreación (Recomendado 30%)</span>
                <strong style="color:#D97706;">${g}% ($${g})</strong>
              </div>
              <input type="range" id="slider-b-gus" min="0" max="100" step="5" value="${g}" style="width:100%;margin-top:6px;accent-color:#F59E0B;cursor:pointer;">
            </div>

            <div style="background:var(--surface-subtle);border-left:5px solid #10B981;border-radius:12px;padding:10px 14px;">
              <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.95rem;">
                <span>🐷 Sobre 3: Ahorro y Futuro (Mínimo 20%)</span>
                <strong style="color:#10B981;">${a}% ($${a})</strong>
              </div>
              <input type="range" id="slider-b-aho" min="0" max="100" step="5" value="${a}" style="width:100%;margin-top:6px;accent-color:#10B981;cursor:pointer;">
            </div>
          </div>
        </div>

        ${window.AF.screenVisuals?.buildBudgetJarsHtml ? window.AF.screenVisuals.buildBudgetJarsHtml(s, g, a, total, isRural) : ''}

        <div style="margin-top:16px;text-align:center;">
          <button class="btn large ${isBalanced ? 'pulse-anim' : ''}" type="button" id="btn-activate-budget-plan">
            ${state.budgetPlan.activeBonus ? '✅ Plan 50/30/20 Guardado y Bono +10% Activo' : '⚡ Guardar Plan y Activar Bono (+10% Monedas en Niveles)'}
          </button>
        </div>
      </div>

      <!-- 2. ALCANCÍA DE PROYECTOS CON GANANCIA REAL (+35% DE RENDIMIENTO AL CUMPLIR META) -->
      <div style="background:var(--surface-card);border:3px solid var(--green-success);border-radius:26px;padding:22px;margin-bottom:22px;box-shadow:var(--shadow-md);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <span class="badge-pill">Paso 2 • Ahorro con Propósito y Premio Real</span>
            <h3 style="font-family:var(--font-game);font-size:1.45rem;color:var(--navy-dark);margin-top:4px;">
              🎯 Financia tu Proyecto de Ahorro (¡Recuperas tu ahorro + Bono Extra!)
            </h3>
          </div>
          <div style="font-weight:800;color:var(--orange-accent);font-size:1.05rem;">
            Tu Billetera Actual: 🪙 ${state.coins} monedas
          </div>
        </div>

        <!-- Selector de 3 Proyectos -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:16px;">
          ${activeProjects.map(p => {
            const isSel = p.id === curProj.id;
            const isDone = state.savingsGoal.completedProjects.includes(p.id);
            return `
              <div onclick="window.AF.selectSavingsProject('${p.id}')"
                   style="cursor:pointer;background:${isSel ? 'var(--surface-subtle)' : 'var(--surface-card)'};border:2.5px solid ${isSel ? 'var(--orange-accent)' : 'var(--border-subtle)'};border-radius:18px;padding:12px;text-align:center;transition:transform 0.2s;">
                <div style="font-size:2.2rem;">${p.icon}</div>
                <strong style="display:block;font-size:1rem;">${p.name} ${isDone ? '🏆' : ''}</strong>
                <small style="color:var(--text-muted);display:block;margin:4px 0;">Meta: <strong>${p.target} 🪙</strong></small>
                <span class="badge-pill" style="font-size:0.74rem;background:#D1FAE5;color:#065F46;">
                  Premio al lograrla: ${p.rewardCoins} 🪙 (+${p.bonusProfit} ganancia)
                </span>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Barra de Progreso del Proyecto Activo -->
        <div style="background:var(--surface-subtle);border:2px solid var(--border-subtle);border-radius:18px;padding:16px;text-align:center;">
          <div style="font-size:1.1rem;font-weight:800;margin-bottom:6px;">
            ${curProj.icon} Proyecto Activo: <span style="color:var(--orange-accent);">${curProj.name}</span> — Ahorrado: <span style="color:#10B981;">${projProgress} / ${curProj.target} 🪙 (${projPct}%)</span>
          </div>
          <div style="height:16px;background:#E2E8F0;border-radius:999px;overflow:hidden;margin:10px auto;max-width:560px;">
            <div style="height:100%;width:${projPct}%;background:linear-gradient(90deg,#10B981,#059669);transition:width 0.35s;"></div>
          </div>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">
            Al llegar a ${curProj.target} 🪙, completas el proyecto y recibes de vuelta <strong>${curProj.rewardCoins} 🪙 (+${curProj.bonusProfit} 🪙 de premio neto) y +${curProj.rewardXp} XP</strong>.
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn small" type="button" id="btn-proj-dep-10">+ Depositar 10 🪙</button>
            <button class="btn small" type="button" id="btn-proj-dep-25">+ Depositar 25 🪙</button>
            <button class="btn small" type="button" id="btn-proj-dep-max">⚡ Depositar lo que falta (${Math.max(0, curProj.target - projProgress)} 🪙)</button>
          </div>
        </div>
      </div>

      <!-- 3. SIMULADOR INTERACTIVO DE CASOS DE LA VIDA REAL (+15 MONEDAS POR CASO) -->
      <div style="background:var(--surface-card);border:3px solid #0284C7;border-radius:26px;padding:22px;box-shadow:var(--shadow-md);">
        <span class="badge-pill">Paso 3 • Decisiones Inteligentes de la Vida Real</span>
        <h3 style="font-family:var(--font-game);font-size:1.45rem;color:var(--navy-dark);margin:4px 0 12px;">
          🧠 Simulador de Casos Cotidianos (${state.solvedCases.length}/6 Resueltos • +15 🪙 por caso)
        </h3>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:16px;">
          ${activeCases.map(c => {
            const solved = state.solvedCases.includes(c.id);
            const active = c.id === curCase.id;
            return `
              <button type="button" class="btn small"
                      onclick="window.AF.selectRealLifeCase('${c.id}')"
                      style="background:${active ? 'linear-gradient(135deg,#0284C7,#0369A1)' : (solved ? '#D1FAE5' : 'var(--surface-subtle)')};color:${active ? '#FFFFFF' : (solved ? '#065F46' : 'var(--text-main)')};border:2px solid ${active ? '#38BDF8' : (solved ? '#10B981' : 'var(--border-subtle)')};padding:8px 10px;font-size:0.82rem;">
                ${c.icon} ${c.title} ${solved ? '✅' : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div style="background:var(--surface-subtle);border:2px dashed #0284C7;border-radius:18px;padding:18px;text-align:center;">
          <div style="font-size:2.4rem;margin-bottom:4px;">${curCase.icon}</div>
          <h4 style="font-size:1.15rem;color:var(--navy-dark);margin-bottom:8px;">
            ${curCase.title} ${isCaseSolved ? '<span class="badge-pill" style="background:#D1FAE5;color:#065F46;">✅ Caso Dominado</span>' : '<span class="badge-pill">+15 🪙 al resolver</span>'}
          </h4>
          <p style="font-size:1.02rem;font-weight:700;color:var(--text-main);max-width:600px;margin:0 auto 14px;">${curCase.q}</p>
          <div style="display:flex;flex-direction:column;gap:10px;max-width:560px;margin:0 auto;">
            ${curCase.opts.map((o, idx) => `
              <button class="btn large" type="button" data-case-ok="${o.ok}" style="width:100%;font-size:0.98rem;padding:12px 18px;">
                ${o.text}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Bindings de Presets y Sliders
    const setPreset = (nec, gus, aho) => {
      state.budgetPlan.spending = nec;
      state.budgetPlan.saving = gus;
      state.budgetPlan.goal = aho;
      if (window.AF.audio?.playTone) window.AF.audio.playTone(620, 60);
      renderBudgetLab();
    };

    document.getElementById('btn-preset-503020').onclick = () => setPreset(50, 30, 20);
    document.getElementById('btn-preset-502030').onclick = () => setPreset(50, 20, 30);
    document.getElementById('btn-preset-602020').onclick = () => setPreset(60, 20, 20);

    document.getElementById('slider-b-nec').oninput = (e) => { state.budgetPlan.spending = Number(e.target.value); renderBudgetLab(); };
    document.getElementById('slider-b-gus').oninput = (e) => { state.budgetPlan.saving = Number(e.target.value); renderBudgetLab(); };
    document.getElementById('slider-b-aho').oninput = (e) => { state.budgetPlan.goal = Number(e.target.value); renderBudgetLab(); };

    document.getElementById('btn-activate-budget-plan').onclick = () => {
      if (total !== 100) {
        showFeedback('error', `Tu presupuesto suma ${total}%. Ajusta las 3 barras o usa el botón "Regla de Oro (50/30/20)" para que sume exactamente 100%.`);
        return;
      }
      if (a < 20) {
        showFeedback('error', `Destinaste solo ${a}% al ahorro. Recuerda reservar al menos el 20% para tu futuro y emergencias.`);
        return;
      }
      state.budgetPlan.activeBonus = true;
      let extraMsg = '¡Plan 50/30/20 activado! Ahora ganas +10% de monedas extra en todas las islas.';
      if (!state.budgetPlan.firstRewardClaimed) {
        state.budgetPlan.firstRewardClaimed = true;
        state.coins += 25;
        state.totalCoinsEarned += 25;
        if (window.AF.economy) window.AF.economy.recordTransaction('earned', 25, 'Premio por activar Plan 50/30/20');
        extraMsg += ' ¡Además recibiste +25 monedas por equilibrar tu primer presupuesto!';
      }
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      updateUI();
      showFeedback('success', extraMsg);
      renderBudgetLab();
    };

    // Bindings de Depósito en Proyecto de Ahorro
    const depositToProject = (amt) => {
      const needed = Math.max(0, curProj.target - projProgress);
      const actual = Math.min(amt, needed, state.coins);
      if (actual <= 0) {
        showFeedback('error', state.coins <= 0 ? 'No tienes monedas disponibles en tu billetera. ¡Supera niveles o casos para ganar más!' : '¡Este proyecto ya está al 100%!');
        return;
      }
      state.coins -= actual;
      state.savingsGoal.progress = projProgress + actual;
      if (window.AF.audio?.playCoinSound) window.AF.audio.playCoinSound();

      if (state.savingsGoal.progress >= curProj.target) {
        // ¡Meta Completada! Entregar capital + bono de ganancia + XP
        state.savingsGoal.progress = 0;
        if (!state.savingsGoal.completedProjects.includes(curProj.id)) {
          state.savingsGoal.completedProjects.push(curProj.id);
        }
        state.coins += curProj.rewardCoins;
        state.totalCoinsEarned += curProj.bonusProfit;
        state.xp = (state.xp || 0) + curProj.rewardXp;
        if (window.AF.economy) {
          window.AF.economy.recordTransaction('earned', curProj.bonusProfit, `Meta cumplida: ${curProj.name} (+${curProj.bonusProfit} ganancia)`);
          if (window.AF.economy.launchConfetti) window.AF.economy.launchConfetti(60);
        }
        showFeedback('success', `🎉 ¡Completaste "${curProj.name}"! Recuperaste tus ${curProj.target} 🪙 ahorradas MÁS +${curProj.bonusProfit} 🪙 de premio (${curProj.rewardCoins} 🪙 en total) y +${curProj.rewardXp} XP.`);
      } else {
        showFeedback('success', `Depositaste +${actual} 🪙 en tu proyecto "${curProj.name}". ¡Te faltan ${curProj.target - state.savingsGoal.progress} 🪙 para reclamar el gran premio!`);
      }

      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      updateUI();
      renderBudgetLab();
    };

    document.getElementById('btn-proj-dep-10').onclick = () => depositToProject(10);
    document.getElementById('btn-proj-dep-25').onclick = () => depositToProject(25);
    document.getElementById('btn-proj-dep-max').onclick = () => depositToProject(curProj.target - projProgress);

    // Bindings del Simulador de Casos Reales
    container.querySelectorAll('button[data-case-ok]').forEach(btn => {
      btn.onclick = () => {
        const isOk = btn.dataset.caseOk === 'true';
        if (isOk) {
          let rewardText = curCase.exp;
          if (!state.solvedCases.includes(curCase.id)) {
            state.solvedCases.push(curCase.id);
            state.coins += 15;
            state.totalCoinsEarned += 15;
            if (window.AF.economy) window.AF.economy.recordTransaction('earned', 15, `Caso cotidiano resuelto: ${curCase.title}`);
            rewardText += ' ¡Ganaste +15 monedas por tu sabia decisión!';
          }
          if (window.AF.saveSystem) window.AF.saveSystem.saveState();
          updateUI();
          showFeedback('success', rewardText);
          renderBudgetLab();
        } else {
          const hadStreak = resetStreakOnError();
          const streakNote = hadStreak ? ' (💔 Tu racha se reinició a 0)' : '';
          showFeedback('error', `Revisa tu decisión: ${curCase.exp}${streakNote}`);
        }
      };
    });
  }

  window.AF.selectSavingsProject = function(projId) {
    const proj = getActiveSavingsProjects().find(p => p.id === projId);
    if (!proj) return;
    const state = window.AF.gameState;
    // Si tenía monedas depositadas en otro proyecto sin terminar, devolverlas a su billetera al cambiar de meta
    const prevProgress = Number(state.savingsGoal?.progress) || 0;
    if (prevProgress > 0 && state.savingsGoal.projectId !== projId) {
      state.coins += prevProgress;
    }
    state.savingsGoal = {
      ...(state.savingsGoal || {}),
      projectId: proj.id,
      target: proj.target,
      progress: state.savingsGoal?.projectId === projId ? prevProgress : 0
    };
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    updateUI();
    renderBudgetLab();
  };

  window.AF.selectRealLifeCase = function(caseId) {
    activeCaseId = caseId;
    if (window.AF.audio?.playTone) window.AF.audio.playTone(580, 50);
    renderBudgetLab();
  };

  window.renderProfileSlotsUI = renderProfileSlotsUI;
  window.renderPedagogicalRadar = renderPedagogicalRadar;
  window.AF.openPrintableStudentReport = openPrintableStudentReport;
  window.AF.printStudentReportLetter = printStudentReportLetter;
  window.openPrintableStudentReport = openPrintableStudentReport;
  window.AF.renderBudgetLab = renderBudgetLab;
  window.updateBudgetUI = renderBudgetLab;
  window.renderBudgetScreen = renderBudgetLab;

  // --- INICIALIZACIÓN GENERAL ---
  function initGame() {
    if (window.AF.saveSystem) {
      window.AF.saveSystem.loadState();
    }

    updateUI();

    // Bindings de Navegación del Header y Menú
    const bindBtn = (id, screen) => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => showScreen(screen);
    };

    bindBtn('btn-nav-map', 'screen-map');
    bindBtn('btn-nav-worlds', 'screen-worlds');
    bindBtn('btn-nav-shop', 'screen-store');
    bindBtn('btn-nav-inventory', 'screen-inventory');
    bindBtn('btn-nav-missions', 'screen-missions');
    bindBtn('btn-nav-cards', 'screen-cards');
    bindBtn('btn-nav-diploma', 'screen-summary');
    bindBtn('btn-nav-vocabulary', 'screen-vocabulary');
    bindBtn('btn-nav-profile', 'screen-profile');
    bindBtn('btn-nav-info', 'screen-info');

    // Menú hamburguesa móvil
    const menuBtn = document.getElementById('btn-menu');
    const menuPanel = document.getElementById('header-menu-panel');
    if (menuBtn && menuPanel) {
      menuBtn.onclick = () => {
        const isHidden = menuPanel.classList.contains('hidden');
        if (isHidden) {
          menuPanel.classList.remove('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
        } else {
          menuPanel.classList.add('hidden');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      };
    }

    // Botones de pantalla Home
    const btnPlayHome = document.getElementById('btn-play-now');
    if (btnPlayHome) {
      btnPlayHome.onclick = () => showScreen('screen-map');
    }
    const btnWorldsHome = document.getElementById('btn-home-worlds');
    if (btnWorldsHome) {
      btnWorldsHome.onclick = () => showScreen('screen-worlds');
    }

    // Configuración de audio y música
    const soundToggle = document.getElementById('btn-toggle-sound');
    if (soundToggle) {
      soundToggle.onclick = () => {
        const st = window.AF.gameState.settings;
        st.sfx = !st.sfx;
        soundToggle.innerText = st.sfx ? '🔊 Sonido' : '🔇 Mudo';
        if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      };
    }

    // Tecla ESC para cerrar modales
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => m.classList.add('hidden'));
      }
    });

    // Registro de PWA (Service Worker solo en HTTPS; nunca en 127.0.0.1 del ejecutable .exe)
    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    } else if ('serviceWorker' in navigator && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')) {
      navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())).catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window._deferredInstallPrompt = e;
    });

    console.log('✨ Aventura Financiera cargada exitosamente con 5 mundos y 35 niveles.');
  }

  function openSecretCreditsModal() {
    document.querySelectorAll('#secret-credits-modal').forEach(el => el.remove());

    const modal = document.createElement('div');
    modal.id = 'secret-credits-modal';
    modal.className = 'modal-backdrop';
    modal.style.background = 'rgba(7, 15, 34, 0.92)';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:580px;text-align:center;background:linear-gradient(180deg,#071936 0%,#0f294a 55%,#1e3a8a 100%);color:#f8fafc;border:3px solid #fde047;box-shadow:0 24px 60px rgba(0,0,0,0.65),0 0 36px rgba(253,224,71,0.3);">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <div style="margin:6px auto 12px;">
          <img src="assets/mascots/pig.svg" alt="Pigcoin" width="82" height="82" style="filter:drop-shadow(0 8px 18px rgba(253,224,71,0.45));animation:floatSoft 3s ease-in-out infinite;">
        </div>
        <div style="font-size:0.78rem;letter-spacing:0.18em;color:#fde047;font-weight:900;text-transform:uppercase;margin-bottom:4px;">
          ★ CRÉDITOS FINALES ★
        </div>
        <h2 style="font-family:var(--font-game);font-size:1.9rem;margin:0 0 6px;background:linear-gradient(180deg,#ffffff,#fef08a,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
          Aventura Financiera
        </h2>
        <p style="font-size:0.92rem;color:#cbd5e1;margin:0 0 18px;">
          ¡Felicidades por conquistar los 5 Mundos y graduarte como Titán Financiero!
        </p>

        <div style="background:rgba(255,255,255,0.08);border:1.5px solid rgba(253,224,71,0.45);border-radius:18px;padding:16px 18px;margin-bottom:14px;">
          <div style="font-size:0.76rem;letter-spacing:0.14em;color:#93c5fd;font-weight:800;text-transform:uppercase;margin-bottom:4px;">
            Institución Educativa
          </div>
          <div style="font-family:var(--font-game);font-size:1.3rem;font-weight:900;color:#ffffff;">
            Escuela Activa Jean Piaget
          </div>
        </div>

        <div style="background:rgba(255,255,255,0.08);border:1.5px solid rgba(125,211,252,0.4);border-radius:18px;padding:16px 18px;margin-bottom:18px;">
          <div style="font-size:0.76rem;letter-spacing:0.14em;color:#fde047;font-weight:800;text-transform:uppercase;margin-bottom:8px;">
            Creadores del Videojuego
          </div>
          <div style="font-family:var(--font-game);font-size:1.18rem;font-weight:800;color:#fef9c3;line-height:1.6;">
            María Paula Rosique del Río<br>
            Jorge Ignacio Islas Miranda
          </div>
        </div>

        <p style="font-size:0.84rem;color:#94a3b8;margin:0 0 16px;">
          Gracias por jugar, aprender y construir un mejor futuro financiero. 🐷✨
        </p>

        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn" type="button" onclick="this.closest('.modal-backdrop').remove(); if (window.AF.collections?.showDiploma) window.AF.collections.showDiploma(5); else showScreen('screen-summary');">
            📜 Ver Mi Gran Diploma
          </button>
          <button class="btn small" type="button" onclick="this.closest('.modal-backdrop').remove()">Cerrar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    if (window.AF.economy?.launchConfetti) window.AF.economy.launchConfetti(80);
    if (window.AF.audio?.playFanfare) window.AF.audio.playFanfare();
  }

  window.AF.openSecretCreditsModal = openSecretCreditsModal;

  function openOfflineDownloadModal() {
    document.querySelectorAll('#offline-download-modal').forEach(el => el.remove());

    const modal = document.createElement('div');
    modal.id = 'offline-download-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:520px;text-align:center;">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <div style="font-size:3rem;margin-bottom:6px;">📦🐷</div>
        <h3 style="font-family:var(--font-game);color:var(--navy-dark);font-size:1.45rem;margin-bottom:6px;">
          Descargar Aventura Financiera (.ZIP)
        </h3>
        <p style="font-size:0.95rem;color:var(--text-muted);margin-bottom:16px;">
          Descarga la carpeta comprimida con los archivos esenciales del videojuego y su ejecutable para jugarlo sin conexión en cualquier computadora:
        </p>

        <div style="background:var(--surface-subtle);border:2.5px solid #0284c7;border-radius:16px;padding:16px;text-align:left;">
          <strong style="color:#0284c7;display:block;font-size:1.05rem;margin-bottom:6px;">📦 Instalador Portátil Protegido (.ZIP)</strong>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;">
            Al descargarlo, abre el archivo <code>.zip</code> y haz doble clic en <strong>Aventura_Financiera.exe</strong> para jugar sin internet. Todo el juego viene empaquetado y protegido dentro del ejecutable.
          </p>
          <a href="Aventura_Financiera_Completo.zip" download="Aventura_Financiera_Completo.zip" class="btn large pulse-anim" style="width:100%;display:inline-block;text-align:center;text-decoration:none;box-sizing:border-box;background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
            📥 Descargar Aventura_Financiera_Completo.zip
          </a>
        </div>

        <div style="margin-top:14px;">
          <button class="btn small" type="button" onclick="this.closest('.modal-backdrop').remove()">Cerrar ventana</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // Exposición pública global
  window.AF.main = {
    initGame,
    showScreen,
    showLesson,
    startGame,
    loadLevel,
    win,
    showFeedback,
    handleIncorrect,
    updateUI,
    openOfflineDownloadModal
  };

  window.openOfflineDownloadModal = openOfflineDownloadModal;

  window.showScreen = showScreen;
  window.showLesson = showLesson;
  window.startGame = startGame;
  window.loadLevel = loadLevel;
  window.win = win;
  window.showFeedback = showFeedback;
  window.handleIncorrect = handleIncorrect;
  window.updateUI = updateUI;

  // Iniciar al cargar el DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }
})();
