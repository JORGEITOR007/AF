/**
 * ==============================================================================
 * AVENTURA FINANCIERA — WORLD MANAGER (GESTIÓN DE LOS 5 MUNDOS Y DESBLOQUEO)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const worldsData = {
    1: {
      id: 1,
      title: 'El Archipiélago Original',
      subtitle: 'Fundamentos del Ahorro y Decisiones Básicas',
      difficulty: 'Principiante (10 años)',
      banner: 'assets/worlds/world-1.svg',
      themeClass: 'region-theme-m1',
      hostChar: 'pig',
      levelsCount: 11,
      levels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      unlockRequirement: 'Disponible desde el inicio',
      description: 'El archipiélago clásico donde todo aventurero financiero inicia su viaje aprendiendo prioridades, alcancías y constancia.',
      unlockSpeech: '¡Bienvenido al Archipiélago Original! Aquí forjarás los cimientos de tu sabiduría financiera.'
    },
    2: {
      id: 2,
      title: 'Isla del Comercio',
      subtitle: 'Comercio, Compras Inteligentes y Valor Real',
      difficulty: 'Básica-Intermedia',
      banner: 'assets/worlds/world-2.svg',
      themeClass: 'region-theme-m2',
      hostChar: 'clara',
      levelsCount: 6,
      levels: [201, 202, 203, 204, 205, 206],
      unlockRequirement: 'Completar la Isla 11 del Mundo 1',
      description: 'Un animado puerto mercantil y calles de mercado donde aprenderás a comparar precios unitarios, calcular cambios y detectar ofertas reales.',
      unlockSpeech: '¡Una nueva aventura está por comenzar! El mapa todavía guarda muchos secretos. ¡Prepárate para descubrir la Isla del Comercio!'
    },
    3: {
      id: 3,
      title: 'Ciudad del Ahorro',
      subtitle: 'Metas, Presupuesto y Organización Financiera',
      difficulty: 'Intermedia',
      banner: 'assets/worlds/world-3.svg',
      themeClass: 'region-theme-m3',
      hostChar: 'mateo',
      levelsCount: 6,
      levels: [301, 302, 303, 304, 305, 306],
      unlockRequirement: 'Completar el Centro de Intercambio del Mundo 2',
      description: 'Una elegante ciudad de parques y alcancías donde Don Mateo enseña el arte de repartir ingresos, presupuestar en sobres y blindarse ante imprevistos.',
      unlockSpeech: '¡Felicidades! Has desbloqueado la Ciudad del Ahorro. Don Mateo te espera en el Banco de las Metas.'
    },
    4: {
      id: 4,
      title: 'Puerto de las Oportunidades',
      subtitle: 'Emprendimiento, Costos y Nuevos Negocios',
      difficulty: 'Intermedia-Avanzada',
      banner: 'assets/worlds/world-4.svg',
      themeClass: 'region-theme-m4',
      hostChar: 'lucas',
      levelsCount: 6,
      levels: [401, 402, 403, 404, 405, 406],
      unlockRequirement: 'Completar el Centro de Planificación del Mundo 3',
      description: 'Un muelle rebosante de inventores y creadores. Aprenderás qué es un costo de producción, margen de ganancia y trabajo en equipo para emprender.',
      unlockSpeech: '¡El viento sopla a tu favor! Has descubierto el Puerto de las Oportunidades junto a Jorge el Inventor.'
    },
    5: {
      id: 5,
      title: 'Metrópolis Financiera',
      subtitle: 'Integración, Estrategia Económica y Futuro',
      difficulty: 'Avanzada para niños de 10 años',
      banner: 'assets/worlds/world-5.svg',
      themeClass: 'region-theme-m5',
      hostChar: 'sofia',
      levelsCount: 6,
      levels: [501, 502, 503, 504, 505, 506],
      unlockRequirement: 'Completar el Mercado de Creadores del Mundo 4',
      description: 'La gran cumbre económica donde la Licenciada María Paula te guiará para integrar todos los conceptos, resolver presupuestos complejos y obtener tu Título de Titán.',
      unlockSpeech: '¡Magno logro! Has llegado a la Metrópolis Financiera, el reto definitivo de tu viaje educativo.'
    }
  };

  // Detalle Completo de los 35 Niveles del Videojuego
  const allLevelsData = {
    // === MUNDO 1: ARCHIPIÉLAGO ORIGINAL (11 ISLAS) ===
    1: {
      worldId: 1,
      num: 1,
      title: '¿Necesidad o Deseo?',
      theme: 'Educación Básica y Prioridades',
      desc: 'Clasifica los gastos diarios entre necesidades indispensables (alimento, salud, educación) y deseos opcionales.',
      learn: 'Diferenciar entre lo vital para vivir y los gustos que pueden aplazarse sin riesgo.',
      reward: '70 monedas + 40 XP',
      sublevels: 3,
      icon: 'assets/islands/island-1.svg'
    },
    2: {
      worldId: 1,
      num: 2,
      title: 'Mi Presupuesto',
      theme: 'Distribución Equilibrada y Límites',
      desc: 'Aprende a no gastar más de lo que ingresa y a repartir una suma entre necesidades y ahorros sin déficit.',
      learn: 'Ajustar los gastos dentro de un límite estricto para no contraer deudas.',
      reward: '70 monedas + 50 XP',
      sublevels: 3,
      icon: 'assets/islands/island-2.svg'
    },
    3: {
      worldId: 1,
      num: 3,
      title: 'Decidir con Calma',
      theme: 'Paciencia y Metas a Plazo',
      desc: 'Supera la gratificación instantánea y divide ingresos extraordinarios pensando en metas futuras.',
      learn: 'Controlar las compras por impulso y planificar a 3 semanas.',
      reward: '80 monedas + 50 XP',
      sublevels: 3,
      icon: 'assets/islands/island-3.svg'
    },
    4: {
      worldId: 1,
      num: 4,
      title: 'Monedas en Acción',
      theme: 'Flujo de Dinero y Riesgo',
      desc: 'Recolecta monedas rápidas y comprende la seguridad de una alcancía frente a riesgos innecesarios.',
      learn: 'Reconocer el valor de proteger el dinero y diversificar.',
      reward: '110 monedas + 60 XP',
      sublevels: 3,
      icon: 'assets/islands/island-4.svg'
    },
    5: {
      worldId: 1,
      num: 5,
      title: 'Ahorrar para una Meta',
      theme: 'Ahorro Sistemático en Pasos',
      desc: 'Reúne el dinero para un objetivo escolar aportando montos semanales fijos con constancia.',
      learn: 'Dividir metas grandes en pequeños pasos alcanzables y resistir tentaciones intermedias.',
      reward: '100 monedas + 60 XP',
      sublevels: 3,
      icon: 'assets/islands/island-5.svg'
    },
    6: {
      worldId: 1,
      num: 6,
      title: 'Comparar Precios',
      theme: 'Precio Unitario y Valor Real',
      desc: 'Calcula el costo por kilo o unidad para identificar ofertas genuinas frente a trampas comerciales.',
      learn: 'Calcular el precio unitario y evaluar durabilidad.',
      reward: '80 monedas + 65 XP',
      sublevels: 3,
      icon: 'assets/islands/island-6.svg'
    },
    7: {
      worldId: 1,
      num: 7,
      title: 'Plan de 30 Días',
      theme: 'Constancia y Planificación Mensual',
      desc: 'Divide una meta mensual en 4 semanas y administra fondos de reserva para imprevistos.',
      learn: 'Crear planes a mediano plazo y mantener disciplina cada semana.',
      reward: '90 monedas + 70 XP',
      sublevels: 3,
      icon: 'assets/islands/island-7.svg'
    },
    8: {
      worldId: 1,
      num: 8,
      title: 'Compras Inteligentes',
      theme: 'Descuentos, Calidad y Presupuesto',
      desc: 'Calcula promociones del 50%, compara durabilidad y mantén tus gastos dentro de tu presupuesto.',
      learn: 'Calcular descuentos reales y sumar antes de pasar a la caja.',
      reward: '90 monedas + 75 XP',
      sublevels: 3,
      icon: 'assets/islands/island-8.svg'
    },
    9: {
      worldId: 1,
      num: 9,
      title: 'Elegir lo Mejor',
      theme: 'Inversión en Educación y Paciencia',
      desc: 'Comprende que aprender nuevas habilidades es la mejor inversión y que el tiempo premia la paciencia.',
      learn: 'Invertir en formación y desconfiar de promesas de dinero fácil.',
      reward: '120 monedas + 85 XP',
      sublevels: 3,
      icon: 'assets/islands/island-9.svg'
    },
    10: {
      worldId: 1,
      num: 10,
      title: 'Memoria del Ahorro',
      theme: 'Consolidación de Hábitos Financieros',
      desc: 'Empareja los símbolos del hábito financiero saludable en un memorama interactivo.',
      learn: 'Fijar en la memoria los conceptos clave aprendidos en el archipiélago.',
      reward: '170 monedas + 100 XP',
      sublevels: 1,
      icon: 'assets/islands/island-10.svg'
    },
    11: {
      worldId: 1,
      num: 11,
      title: 'Resumen Maestro',
      theme: 'Graduación y Certificación Oficial',
      desc: 'Revisa tus logros del primer mundo, genera tu diploma oficial y prepárate para los nuevos mares.',
      learn: 'Reconocer el progreso alcanzado y desbloquear la navegación hacia nuevas regiones.',
      reward: 'Diploma Oficial + Desbloqueo de Mundo 2',
      sublevels: 1,
      icon: 'assets/islands/island-11.svg'
    },

    // === MUNDO 2: ISLA DEL COMERCIO (6 NIVELES: 201 A 206) ===
    201: {
      worldId: 2,
      num: 1,
      title: 'Gran Mercado',
      theme: 'Comparación Inteligente de Productos',
      desc: 'Visita los puestos de frutas y cereales con Doña Clara y compara dos productos por peso y calidad.',
      learn: 'Elegir la compra más conveniente comparando precio y contenido.',
      reward: '85 monedas + 50 XP',
      sublevels: 3,
      icon: 'assets/locations/m2-1-mercado.svg'
    },
    202: {
      worldId: 2,
      num: 2,
      title: 'Plaza de los Comerciantes',
      theme: 'Necesidades vs Deseos en el Mercado',
      desc: 'En medio de cientos de atracciones, ayuda a los habitantes a separar sus compras indispensables de caprichos.',
      learn: 'Reconocer compras impulsivas antes de gastar.',
      reward: '90 monedas + 55 XP',
      sublevels: 3,
      icon: 'assets/locations/m2-2-plaza.svg'
    },
    203: {
      worldId: 2,
      num: 3,
      title: 'Tienda de los Inventos',
      theme: 'Cálculo del Cambio y Vuelto Exacto',
      desc: 'Atiende el mostrador de inventos y entrega el cambio exacto usando monedas y billetes sencillos.',
      learn: 'Calcular vueltos y verificar el dinero recibido.',
      reward: '95 monedas + 60 XP',
      sublevels: 3,
      icon: 'assets/locations/m2-3-tienda.svg'
    },
    204: {
      worldId: 2,
      num: 4,
      title: 'Puerto Mercantil',
      theme: 'Administrar un Pequeño Puesto',
      desc: 'Gestiona un puesto de frutas en el puerto: registra las ventas del día y mantén el inventario surtido.',
      learn: 'Llevar registro de entradas de dinero y mercadería.',
      reward: '100 monedas + 65 XP',
      sublevels: 3,
      icon: 'assets/locations/m2-4-puerto.svg'
    },
    205: {
      worldId: 2,
      num: 5,
      title: 'Calle de las Ofertas',
      theme: 'Detectar Descuentos Reales vs Ficticios',
      desc: 'Analiza carteles de rebajas en la calle comercial y descubre cuáles son ofertas verdaderas del 50%.',
      learn: 'Identificar promociones engañosas y calcular descuentos reales.',
      reward: '105 monedas + 70 XP',
      sublevels: 3,
      icon: 'assets/locations/m2-5-calle.svg'
    },
    206: {
      worldId: 2,
      num: 6,
      title: 'Centro de Intercambio',
      theme: 'Desafío Maestro del Comercio',
      desc: 'Completa la lista de compras del gremio dentro de un presupuesto fijo de $100 sin excederte ni un centavo.',
      learn: 'Tomar decisiones integradas de consumo responsable bajo presupuesto.',
      reward: '150 monedas + Medalla del Comerciante + Desbloqueo Mundo 3',
      sublevels: 1,
      icon: 'assets/locations/m2-6-intercambio.svg'
    },

    // === MUNDO 3: CIUDAD DEL AHORRO (6 NIVELES: 301 A 306) ===
    301: {
      worldId: 3,
      num: 1,
      title: 'Banco de las Metas',
      theme: 'Metas a Corto, Mediano y Largo Plazo',
      desc: 'Conoce a Don Mateo y clasifica diferentes sueños según el tiempo y esfuerzo requeridos para reunirlos.',
      learn: 'Establecer metas con plazos realistas y medibles.',
      reward: '95 monedas + 60 XP',
      sublevels: 3,
      icon: 'assets/locations/m3-1-banco.svg'
    },
    302: {
      worldId: 3,
      num: 2,
      title: 'Plaza del Ahorro',
      theme: 'El Hábito del Ahorro Previo',
      desc: 'Aprende la regla de oro: aparta el ahorro antes de gastar, no lo que te sobre al final del mes.',
      learn: 'Priorizar el ahorro como un compromiso firme consigo mismo.',
      reward: '100 monedas + 65 XP',
      sublevels: 3,
      icon: 'assets/locations/m3-2-plaza.svg'
    },
    303: {
      worldId: 3,
      num: 3,
      title: 'Torre del Presupuesto',
      theme: 'Presupuesto en Sobres 50/30/20',
      desc: 'Distribuye un ingreso semanal en tres sobres: 50% necesidades, 30% gustos y 20% ahorro intocable.',
      learn: 'Estructurar un presupuesto equilibrado en categorías claras.',
      reward: '105 monedas + 70 XP',
      sublevels: 3,
      icon: 'assets/locations/m3-3-torre.svg'
    },
    304: {
      worldId: 3,
      num: 4,
      title: 'Casa de las Alcancías',
      theme: 'Fondo para Gastos Inesperados',
      desc: 'Enfrenta situaciones imprevistas (una llanta ponchada, un libro perdido) usando el fondo de reserva.',
      learn: 'Prepararse para emergencias sin recurrir a deudas.',
      reward: '110 monedas + 75 XP',
      sublevels: 3,
      icon: 'assets/locations/m3-4-alcancias.svg'
    },
    305: {
      worldId: 3,
      num: 5,
      title: 'Parque de los Sueños',
      theme: 'Gratificación Postergada y Constancia',
      desc: 'Decide entre una pequeña recompensa hoy o esperar 30 días para un objetivo diez veces mayor.',
      learn: 'Dominar la impaciencia y valorar las metas a largo plazo.',
      reward: '115 monedas + 80 XP',
      sublevels: 3,
      icon: 'assets/locations/m3-5-parque.svg'
    },
    306: {
      worldId: 3,
      num: 6,
      title: 'Centro de Planificación',
      theme: 'Gran Presupuesto Familiar Mensual',
      desc: 'Ayuda a Don Mateo a organizar un presupuesto mensual familiar completo de $400 monedas.',
      learn: 'Gestionar un presupuesto integral con gastos fijos, variables y reservas.',
      reward: '180 monedas + Medalla del Ahorrador + Desbloqueo Mundo 4',
      sublevels: 1,
      icon: 'assets/locations/m3-6-planificacion.svg'
    },

    // === MUNDO 4: PUERTO DE LAS OPORTUNIDADES (6 NIVELES: 401 A 406) ===
    401: {
      worldId: 4,
      num: 1,
      title: 'Puerto de los Inventores',
      theme: '¿Qué es un Emprendimiento?',
      desc: 'Conoce a Jorge y descubre cómo una idea que resuelve un problema real puede convertirse en negocio.',
      learn: 'Identificar una necesidad de la comunidad y proponer una solución creativa.',
      reward: '110 monedas + 70 XP',
      sublevels: 3,
      icon: 'assets/locations/m4-1-inventores.svg'
    },
    402: {
      worldId: 4,
      num: 2,
      title: 'Taller de Ideas',
      theme: 'Costo de Producción vs Precio de Venta',
      desc: 'Calcula cuánto cuesta fabricar pulseras ecológicas sumando hilos, dijes y tiempo de trabajo.',
      learn: 'Sumar costos de materiales para saber el costo unitario de un producto.',
      reward: '115 monedas + 75 XP',
      sublevels: 3,
      icon: 'assets/locations/m4-2-taller.svg'
    },
    403: {
      worldId: 4,
      num: 3,
      title: 'Feria de Emprendedores',
      theme: 'Ingresos vs Ganancia Neta',
      desc: 'Aprende que el dinero total de las ventas (ingresos) no es todo ganancia; primero se pagan los costos.',
      learn: 'Restar costos de producción para calcular la ganancia real.',
      reward: '120 monedas + 80 XP',
      sublevels: 3,
      icon: 'assets/locations/m4-3-feria.svg'
    },
    404: {
      worldId: 4,
      num: 4,
      title: 'Plaza de los Negocios',
      theme: 'Trabajo en Equipo y Organización',
      desc: 'Forma un equipo de trabajo para una cooperativa escolar asignando roles según talentos.',
      learn: 'Coordinar recursos humanos y materiales en un proyecto.',
      reward: '125 monedas + 85 XP',
      sublevels: 3,
      icon: 'assets/locations/m4-4-plaza.svg'
    },
    405: {
      worldId: 4,
      num: 5,
      title: 'Fábrica de Inventos',
      theme: 'Simulador de Puesto de Jugos y Limonada',
      desc: 'Compra limones, vasos y azúcar, fija un precio justo, atiende a los clientes y calcula tu ganancia final.',
      learn: 'Gestionar una simulación completa de negocio paso a paso.',
      reward: '130 monedas + 90 XP',
      sublevels: 3,
      icon: 'assets/locations/m4-5-fabrica.svg'
    },
    406: {
      worldId: 4,
      num: 6,
      title: 'Mercado de Creadores',
      theme: 'Lanzamiento de un Proyecto Sustentable',
      desc: 'Lanza tu propio proyecto ecológico con Jorge y demuestra que un negocio puede generar bienestar.',
      learn: 'Integrar costos, precios, mercadotecnia y responsabilidad social.',
      reward: '200 monedas + Medalla del Emprendedor + Desbloqueo Mundo 5',
      sublevels: 1,
      icon: 'assets/locations/m4-6-creadores.svg'
    },

    // === MUNDO 5: METRÓPOLIS FINANCIERA (6 NIVELES: 501 A 506) ===
    501: {
      worldId: 5,
      num: 1,
      title: 'Centro Financiero',
      theme: 'Inversión vs Ahorro Responsable',
      desc: 'Aprende con la Licenciada María Paula la diferencia entre guardar dinero seguro y destinar un excedente a proyectos productivos.',
      learn: 'Comprender que la inversión busca rendimientos asumiendo riesgos medidos.',
      reward: '130 monedas + 85 XP',
      sublevels: 3,
      icon: 'assets/locations/m5-1-centro.svg'
    },
    502: {
      worldId: 5,
      num: 2,
      title: 'Torre de las Decisiones',
      theme: 'Consecuencias Económicas a Largo Plazo',
      desc: 'Evalúa casos reales donde una decisión tomada hoy tiene impactos en los próximos 12 meses.',
      learn: 'Pensar estratégicamente anticipando las consecuencias de las elecciones.',
      reward: '135 monedas + 90 XP',
      sublevels: 3,
      icon: 'assets/locations/m5-2-torre.svg'
    },
    503: {
      worldId: 5,
      num: 3,
      title: 'Museo del Dinero',
      theme: 'Consumo Responsable y Sostenibilidad',
      desc: 'Descubre la historia del intercambio y la importancia de preferir productos éticos y duraderos.',
      learn: 'Valorar la huella económica y ambiental del consumo.',
      reward: '140 monedas + 95 XP',
      sublevels: 3,
      icon: 'assets/locations/m5-3-museo.svg'
    },
    504: {
      worldId: 5,
      num: 4,
      title: 'Centro de Innovación',
      theme: 'Fondo de Emergencia Comunitario',
      desc: 'Diseña una reserva para proteger a una escuela ante desastres naturales o imprevistos de gran escala.',
      learn: 'Construir redes de seguridad financiera colectivas.',
      reward: '145 monedas + 100 XP',
      sublevels: 3,
      icon: 'assets/locations/m5-4-innovacion.svg'
    },
    505: {
      worldId: 5,
      num: 5,
      title: 'Plaza de los Grandes Proyectos',
      theme: 'Presupuesto de una Feria de Ciencias',
      desc: 'Administra un presupuesto de $600 con múltiples departamentos (materiales, stands, imprevistos).',
      learn: 'Coordinar presupuestos complejos sin generar sobrecostos.',
      reward: '150 monedas + 110 XP',
      sublevels: 1,
      icon: 'assets/locations/m5-5-plaza.svg'
    },
    506: {
      worldId: 5,
      num: 6,
      title: 'Academia Financiera',
      theme: 'Gran Examen Maestro y Graduación de Titán',
      desc: 'El desafío supremo con la Licenciada María Paula: resuelve un caso integral que une los conceptos de los 5 mundos.',
      learn: 'Demostrar maestría total y graduarse con el Título Oficial de Titán Financiero.',
      reward: '300 monedas + Gran Diploma de Titán + Medalla Suprema',
      sublevels: 1,
      icon: 'assets/locations/m5-6-academia.svg'
    }
  };

  function isWorldUnlocked(worldId) {
    return window.AF.gameState.unlockedWorlds.includes(worldId);
  }

  function canPlayLevel(levelId) {
    const lvl = allLevelsData[levelId];
    if (!lvl) return false;
    if (!isWorldUnlocked(lvl.worldId)) return false;

    // Primer nivel de cada mundo
    const worldLevels = worldsData[lvl.worldId].levels;
    const idx = worldLevels.indexOf(levelId);
    if (idx === 0) return true;

    // Niveles posteriores requieren el anterior completado
    const prevLevelId = worldLevels[idx - 1];
    return window.AF.gameState.completedLevels.includes(prevLevelId);
  }

  function checkWorldUnlockTriggers(completedLevelId) {
    const state = window.AF.gameState;

    // Si completó Isla 11 del Mundo 1 y no tiene Mundo 2
    if (completedLevelId === 11 && !state.unlockedWorlds.includes(2)) {
      state.unlockedWorlds.push(2);
      state.unlockedWorlds.sort((a, b) => a - b);
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      showWorldUnlockModal(2);
      return;
    }

    // Si completó Nivel 206 del Mundo 2 y no tiene Mundo 3
    if (completedLevelId === 206 && !state.unlockedWorlds.includes(3)) {
      state.unlockedWorlds.push(3);
      state.unlockedWorlds.sort((a, b) => a - b);
      state.achievements.world2Complete = true;
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      showWorldUnlockModal(3);
      return;
    }

    // Si completó Nivel 306 del Mundo 3 y no tiene Mundo 4
    if (completedLevelId === 306 && !state.unlockedWorlds.includes(4)) {
      state.unlockedWorlds.push(4);
      state.unlockedWorlds.sort((a, b) => a - b);
      state.achievements.world3Complete = true;
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      showWorldUnlockModal(4);
      return;
    }

    // Si completó Nivel 406 del Mundo 4 y no tiene Mundo 5
    if (completedLevelId === 406 && !state.unlockedWorlds.includes(5)) {
      state.unlockedWorlds.push(5);
      state.unlockedWorlds.sort((a, b) => a - b);
      state.achievements.world4Complete = true;
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      showWorldUnlockModal(5);
      return;
    }

    // Si completó Nivel 506 del Mundo 5 (Juego completado al 100%)
    if (completedLevelId === 506) {
      state.achievements.world5Complete = true;
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    }
  }

  function showWorldUnlockModal(worldId) {
    const world = worldsData[worldId];
    if (!world) return;

    // Al pasar al siguiente mundo, reproducir automáticamente la cinemática sin preguntar
    const existingModal = document.getElementById('world-unlock-modal');
    if (existingModal) existingModal.remove();

    const arrive = () => {
      window.AF.worldManager.setActiveWorld(worldId);
      if (typeof window.showScreen === 'function') window.showScreen('screen-map');
    };

    if (window.AF.audio && window.AF.audio.speakText) {
      window.AF.audio.speakText(`¡Felicitaciones! Zarpamos hacia ${world.title}. ${world.unlockSpeech}`);
    }

    if (window.AF.extraFeatures && typeof window.AF.extraFeatures.playWorldVoyageCinematic === 'function') {
      window.AF.extraFeatures.playWorldVoyageCinematic(worldId, arrive);
    } else {
      if (window.AF.audio && window.AF.audio.playFanfare) window.AF.audio.playFanfare();
      if (window.AF.economy && window.AF.economy.launchConfetti) window.AF.economy.launchConfetti(80);
      arrive();
    }
  }

  function setActiveWorld(worldId) {
    if (!isWorldUnlocked(worldId)) return;
    window.AF.gameState.activeWorld = worldId;
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (window.AF.mapManager) window.AF.mapManager.renderCurrentWorldMap();
    if (typeof window.updateUI === 'function') window.updateUI();
    if (window.AF.storyMode && worldId >= 2 && !(window.AF.gameState.seenWorldStories || []).includes(worldId)) {
      window.AF.storyMode.playWorldStoryScene(worldId, () => {
        if (window.AF.characters && window.AF.characters.showWorldWelcome) {
          window.AF.characters.showWorldWelcome(worldId, false);
        }
      }, false);
    } else if (window.AF.characters && window.AF.characters.showWorldWelcome) {
      window.AF.characters.showWorldWelcome(worldId, false);
    }
  }

  window.AF.worldManager = {
    worldsData,
    allLevelsData,
    isWorldUnlocked,
    canPlayLevel,
    checkWorldUnlockTriggers,
    showWorldUnlockModal,
    setActiveWorld
  };

  // Globales para compatibilidad
  window.worldsData = worldsData;
  window.allLevelsData = allLevelsData;
  window.isWorldUnlocked = isWorldUnlocked;
  window.setActiveWorld = setActiveWorld;
})();
