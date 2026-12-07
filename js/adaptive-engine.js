/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MOTOR PEDAGÓGICO ADAPTATIVO (IA LOCAL 100% OFFLINE)
 * ==============================================================================
 * - Rastrea el desempeño real del estudiante en 6 pilares alineados al marco
 *   OCDE / PISA Financial Literacy (Necesidades, Presupuesto, Consumo,
 *   Emprendimiento, Inversión y Seguridad Anti-Estafas).
 * - Genera misiones automáticas de refuerzo personalizadas con el mentor
 *   experto en el punto débil del alumno (100% offline, sin APIs externas).
 * - Grafica el Radar SVG de 6 Competencias OCDE/PISA en Mi Perfil y Boleta PDF.
 * - Implementa el Diagnóstico Científico Pre-Test vs. Post-Test (6 preguntas),
 *   activado exclusivamente por el docente desde Aventura_Financiera_Docentes
 *   y accesible únicamente desde el Menú del juego (nunca al inicio).
 */

window.AF = window.AF || {};

(function() {
  const PILLARS = [
    {
      key: 'necesidades',
      label: 'Necesidades vs. Deseos',
      shortLabel: 'Prioridades',
      oecdRef: 'OCDE: Dinero y Transacciones',
      color: '#0284c7',
      mentorName: 'Pigcoin',
      mentorImg: 'assets/mascots/pig.svg',
      levels: [1, 3, 4, 8, 9]
    },
    {
      key: 'presupuesto',
      label: 'Presupuesto y Ahorro',
      shortLabel: 'Presupuesto',
      oecdRef: 'OCDE: Planificación y Gestión',
      color: '#0ea5e9',
      mentorName: 'Don Mateo',
      mentorImg: 'assets/characters/mateo-banker.svg',
      levels: [2, 5, 7, 10, 301, 302, 303, 304, 305, 306]
    },
    {
      key: 'consumo',
      label: 'Consumo Inteligente',
      shortLabel: 'Consumo',
      oecdRef: 'OCDE: Valor y Precios',
      color: '#f97316',
      mentorName: 'Doña Clara',
      mentorImg: 'assets/characters/clara-merchant.svg',
      levels: [6, 201, 202, 203, 204, 205, 206]
    },
    {
      key: 'emprendimiento',
      label: 'Emprendimiento y Valor',
      shortLabel: 'Emprender',
      oecdRef: 'OCDE: Producción y Ganancia',
      color: '#8b5cf6',
      mentorName: 'Jorge el Inventor',
      mentorImg: 'assets/characters/lucas-inventor.svg',
      levels: [401, 402, 403, 404, 405, 406]
    },
    {
      key: 'inversion',
      label: 'Inversión y Futuro',
      shortLabel: 'Inversión',
      oecdRef: 'OCDE: Riesgo y Largo Plazo',
      color: '#16a34a',
      mentorName: 'Licenciada María Paula',
      mentorImg: 'assets/characters/sofia-architect.svg',
      levels: [11, 501, 502, 503, 504, 505, 506]
    },
    {
      key: 'seguridad',
      label: 'Seguridad Anti-Estafas',
      shortLabel: 'Seguridad',
      oecdRef: 'OCDE: Protección Financiera',
      color: '#e11d48',
      mentorName: 'Pigcoin Inspector',
      mentorImg: 'assets/mascots/pig.svg',
      levels: [9, 205, 304, 504]
    }
  ];

  // Banco de preguntas adaptativas (3 preguntas por cada pilar, con soporte rural)
  const TRAINING_BANK = {
    necesidades: [
      {
        q: 'Tienes $35 monedas para la semana. ¿Qué debes asegurar primero antes de comprar un gusto?',
        qRural: 'Tienes $35 para la semana en la comunidad. ¿Qué debes asegurar primero?',
        options: ['Agua limpia y alimento para la escuela', 'Un juguete de moda brillante', 'Estampitas coleccionables'],
        correct: 0,
        tip: 'Las necesidades vitales (alimento, agua, salud y estudio) siempre van primero.'
      },
      {
        q: 'Ves una oferta flash de stickers que no planeabas comprar. ¿Qué acción demuestra autocontrol?',
        qRural: 'Ves dulces llamativos afuera de la tienda que no estaban en tu lista. ¿Qué conviene hacer?',
        options: ['Esperar 24 horas y revisar si realmente los necesitas', 'Comprarlo de inmediato antes de pensarlo', 'Usar el dinero de tu comida para comprarlo'],
        correct: 0,
        tip: 'La pausa de 24 horas evita compras impulsivas y protege tus metas.'
      },
      {
        q: '¿Cuál de estos ejemplos es un DESEO y no una necesidad básica?',
        qRural: '¿Cuál de estos ejemplos es un gusto opcional y no una necesidad básica?',
        options: ['Un llavero luminoso de moda', 'Zapatos resistentes para ir a la escuela', 'Medicina cuando tienes fiebre'],
        correct: 0,
        tip: 'Los deseos se disfrutan mejor cuando tus necesidades ya están cubiertas.'
      }
    ],
    presupuesto: [
      {
        q: 'Recibes $100 monedas. Según la regla 50/30/20 de Don Mateo, ¿cuánto destinas al sobre de Ahorro (20%)?',
        qRural: 'Juntas $100 en la semana. Con la regla 50/30/20, ¿cuánto guardas en tu alcancía de Ahorro (20%)?',
        options: ['$20 monedas', '$5 monedas', '$0 monedas'],
        correct: 0,
        tip: 'El 20% de $100 son $20. Separar tu ahorro al recibir el dinero se llama "págate primero".'
      },
      {
        q: 'Quieres comprar una mochila de $120 y ahorras $30 cada semana. ¿En cuántas semanas lograrás la meta?',
        qRural: 'Quieres comprar una mochila de $120 y guardas $30 cada semana. ¿En cuántas semanas la completas?',
        options: ['En 4 semanas exactas', 'En 2 semanas', 'En 10 semanas'],
        correct: 0,
        tip: 'Dividir el precio de tu meta ($120 ÷ $30) te muestra un plan claro y alcanzable.'
      },
      {
        q: '¿Para qué sirve un Fondo de Emergencia dentro de tu presupuesto familiar?',
        qRural: '¿Para qué sirve guardar un dinerito aparte para imprevistos en casa?',
        options: ['Para resolver gastos urgentes sin endeudarte', 'Para gastarlo todo en dulces el primer día', 'Para prestarlo sin saber si regresará'],
        correct: 0,
        tip: 'Un fondo de emergencia te protege cuando ocurre un imprevisto como una reparación o medicina.'
      }
    ],
    consumo: [
      {
        q: 'En la tienda A, 2 litros de leche cuestan $40. En la tienda B, 1 litro cuesta $24. ¿Dónde rinde más tu dinero?',
        qRural: 'En el puesto A, 2 kilos de frijol cuestan $40. En el puesto B, 1 kilo cuesta $24. ¿Dónde te conviene más?',
        options: ['En A, porque cada unidad sale en $20', 'En B, porque el número 24 se ve más corto', 'Cuestan exactamente lo mismo'],
        correct: 0,
        tip: 'Comparar el precio unitario (precio ÷ cantidad) revela siempre la mejor compra real.'
      },
      {
        q: 'Pagas un cuaderno de $27 con un billete de $50. ¿Cuánto cambio exacto debes recibir?',
        qRural: 'Pagas un kilo de tortillas de $27 con un billete de $50. ¿Cuánto cambio exacto te deben dar?',
        options: ['$23 monedas', '$33 monedas', '$17 monedas'],
        correct: 0,
        tip: 'Verificar tu cambio ($50 - $27 = $23) cuida tu dinero y evita errores en caja.'
      },
      {
        q: 'Compras un refresco de $15 todos los días sin anotarlo. ¿Cómo se llama este tipo de fuga silenciosa?',
        qRural: 'Gastas $15 diarios en golosinas pequeñas sin llevar cuenta. ¿Cómo se llama ese gasto?',
        options: ['Gasto hormiga', 'Interés compuesto', 'Fondo de inversión'],
        correct: 0,
        tip: 'Los gastos hormiga parecen pequeños hoy, pero en un mes suman cientos de monedas.'
      }
    ],
    emprendimiento: [
      {
        q: 'Jorge gasta $40 en limones y vasos para su puesto, y vende $95 en limonadas. ¿Cuál es su ganancia neta?',
        qRural: 'Gastas $40 en fruta y azúcar para preparar agua fresca, y vendes $95 en la plaza. ¿Cuál es tu ganancia real?',
        options: ['$55 monedas de ganancia neta', '$95 monedas de ganancia neta', '$135 monedas de ganancia neta'],
        correct: 0,
        tip: 'Ganancia neta = Ventas ($95) menos Costos de producción ($40) = $55.'
      },
      {
        q: 'Si vendes pulseras artesanales a $12 pero cada una te cuesta $15 en materiales, ¿qué sucede con tu negocio?',
        qRural: 'Si vendes canastas a $12 pero el material te costó $15 cada una, ¿qué pasa?',
        options: ['Pierdes $3 en cada venta', 'Ganas $27 en cada venta', 'No ganas ni pierdes'],
        correct: 0,
        tip: 'Antes de fijar un precio, suma siempre todos los costos de materiales y esfuerzo.'
      },
      {
        q: '¿Qué conviene hacer con una parte de las ganancias de tu pequeño emprendimiento?',
        qRural: '¿Qué es lo más inteligente al obtener ganancias en tu venta semanal?',
        options: ['Reinvertir una parte para mejorar insumos y crecer', 'Gastar el 100% sin dejar nada para volver a comprar material', 'Subir el precio al triple sin mejorar calidad'],
        correct: 0,
        tip: 'Reinvertir parte de tus ganancias mantiene vivo y creciente tu proyecto.'
      }
    ],
    inversion: [
      {
        q: '¿Qué significa el consejo de Licenciada María Paula "no poner todos los huevos en una sola canasta"?',
        qRural: '¿Por qué es más seguro sembrar dos cultivos distintos en lugar de depender de uno solo?',
        options: ['Diversificar tu dinero en varias metas seguras reduce riesgos', 'Gastar todo tu ahorro en un solo objeto caro', 'Guardar todo sin planear nunca'],
        correct: 0,
        tip: 'Diversificar protege tus ahorros si un proyecto tarda más o baja su rendimiento.'
      },
      {
        q: 'Cuando el interés ganado se suma a tu ahorro y en el siguiente mes genera aún más ganancias, ¿cómo se llama?',
        qRural: 'Cuando tus ganancias se reinvierten y hacen crecer tus ahorros cada vez más rápido, ¿cómo se llama?',
        options: ['Interés compuesto', 'Inflación acelerada', 'Gasto hormiga'],
        correct: 0,
        tip: 'El interés compuesto hace que el tiempo y la paciencia multipliquen tu dinero.'
      },
      {
        q: 'Si los precios suben cada año y un jugo de $10 ahora cuesta $12, ¿qué fenómeno económico ocurrió?',
        qRural: 'Si el kilo de maíz costaba $10 hace un año y hoy cuesta $12, ¿cómo se llama ese aumento general?',
        options: ['Inflación', 'Descuento escolar', 'Ganancia neta'],
        correct: 0,
        tip: 'La inflación reduce el poder de compra del dinero quieto; por eso conviene aprender a ahorrar e invertir.'
      }
    ],
    seguridad: [
      {
        q: 'Te llega un mensaje: "¡Ganaste 10,000 monedas gratis! Manda tu contraseña ahora". ¿Qué debes hacer?',
        qRural: 'Alguien desconocido te promete triplicar tu dinero hoy si le das tus ahorros y datos. ¿Qué debes hacer?',
        options: ['Ignorarlo, nunca compartir contraseñas y avisar a un adulto', 'Enviar tus datos rápido para no perder el premio', 'Reenviar el enlace a todos tus amigos'],
        correct: 0,
        tip: 'Las promesas de dinero mágico o urgencias sospechosas son señales clásicas de estafa.'
      },
      {
        q: 'En una tienda ves un letrero: "Antes $500, HOY $499 ¡ÚLTIMO MINUTO!". ¿Qué debe hacer un comprador crítico?',
        qRural: 'En el mercado alguien dice "Oferta única, solo por 10 segundos" sin dejarte revisar el producto. ¿Qué haces?',
        options: ['Analizar el precio real y la calidad sin dejarte presionar', 'Comprarlo corriendo por miedo a perder la oferta', 'Pedir prestado para llevar tres'],
        correct: 0,
        tip: 'La falsa urgencia busca que decidas sin pensar. Tómate calma para verificar si es un trato justo.'
      },
      {
        q: 'Un amigo te ofrece prestarte $50, pero te exige devolver $90 mañana. ¿Cómo clasificas esa deuda?',
        qRural: 'Te prestan $50 para un juguete pero te cobran $90 al día siguiente. ¿Qué tipo de deuda es?',
        options: ['Una deuda mala con interés abusivo que debes evitar', 'Una inversión inteligente', 'Un ahorro automático'],
        correct: 0,
        tip: 'Las deudas con intereses abusivos para compras innecesarias te atrapan. ¡Ahorra mejor!'
      }
    ]
  };

  // Diagnóstico Científico Pre-Test / Post-Test (6 preguntas estandarizadas, 1 por pilar OCDE/PISA)
  const DIAGNOSTIC_QUESTIONS = [
    {
      pillar: 'necesidades',
      tag: 'Pilar 1 · Prioridades',
      q: 'Recibes $40 para tu semana escolar. Todavía no compras tu lunch ni tu cuaderno, pero ves unos stickers de $38. ¿Qué es lo más responsable?',
      qRural: 'Tienes $40 para tu semana. Aún necesitas comprar tu cuaderno y alimento, pero ves dulces de $38. ¿Qué es lo más responsable?',
      options: ['Cubrir primero tus necesidades básicas y guardar el resto', 'Comprar los stickers de inmediato para aprovechar', 'Gastar todo hoy y pedir prestado mañana'],
      correct: 0
    },
    {
      pillar: 'presupuesto',
      tag: 'Pilar 2 · Presupuesto 50/30/20',
      q: 'Si aplicas la regla 50/30/20 con $100 monedas (50% necesidades, 30% gustos, 20% ahorro), ¿cuánto debes ahorrar?',
      qRural: 'Si aplicas la regla 50/30/20 con $100 (50% necesidades, 30% gustos, 20% ahorro), ¿cuánto guardas para tus metas?',
      options: ['$20 monedas', '$5 monedas', '$50 monedas'],
      correct: 0
    },
    {
      pillar: 'consumo',
      tag: 'Pilar 3 · Consumo Inteligente',
      q: 'Una bolsa de 4 manzanas cuesta $20 y una manzana suelta cuesta $7. ¿Cuál tiene mejor precio unitario?',
      qRural: 'Una bolsa de 4 naranjas cuesta $20 y una naranja suelta cuesta $7. ¿Cuál te conviene más por pieza?',
      options: ['La bolsa de 4 ($5 por pieza)', 'La pieza suelta ($7 por pieza)', 'Ambas cuestan igual por pieza'],
      correct: 0
    },
    {
      pillar: 'emprendimiento',
      tag: 'Pilar 4 · Emprendimiento',
      q: 'Preparas agua de limón gastando $30 en ingredientes y vendes $75 en vasos. ¿Cuál fue tu ganancia neta real?',
      qRural: 'Preparas agua fresca gastando $30 en fruta y azúcar, y vendes $75 en la comunidad. ¿Cuál fue tu ganancia neta?',
      options: ['$45 monedas', '$75 monedas', '$105 monedas'],
      correct: 0
    },
    {
      pillar: 'inversion',
      tag: 'Pilar 5 · Inversión y Futuro',
      q: '¿Por qué diversificar tus ahorros e invertir con paciencia suele dar mejores resultados a largo plazo?',
      qRural: '¿Por qué cuidar tus ahorros con paciencia y tener más de una fuente de ingreso protege mejor tu futuro?',
      options: ['Reduce riesgos y permite que tus rendimientos crezcan con el tiempo', 'Porque te obliga a gastar todo cada semana', 'Porque elimina la necesidad de ahorrar'],
      correct: 0
    },
    {
      pillar: 'seguridad',
      tag: 'Pilar 6 · Seguridad Financiera',
      q: 'Recibes un mensaje diciendo que ganaste un premio gigante, pero te piden tu clave secreta y $20 por adelantado. ¿Qué haces?',
      qRural: 'Un desconocido promete regalarte un premio enorme si le entregas tus ahorros y datos de tu familia ahora mismo. ¿Qué haces?',
      options: ['Rechazarlo porque es una señal de estafa y avisar a un adulto', 'Entregar los datos antes de que termine el tiempo', 'Pedir dinero prestado para pagarlo'],
      correct: 0
    }
  ];

  function ensureAdaptiveState(state) {
    const gs = state || window.AF.gameState;
    if (!gs) return null;
    if (!gs.adaptive || typeof gs.adaptive !== 'object') {
      gs.adaptive = {
        pillars: {},
        preTest: null,
        postTest: null,
        trainingsCompleted: 0,
        lastWeakPillar: null
      };
    }
    if (!gs.adaptive.pillars || typeof gs.adaptive.pillars !== 'object') {
      gs.adaptive.pillars = {};
    }
    PILLARS.forEach(p => {
      if (!gs.adaptive.pillars[p.key]) {
        gs.adaptive.pillars[p.key] = { correct: 0, errors: 0 };
      }
    });
    return gs.adaptive;
  }

  function findPillarsForLevel(levelId) {
    const num = Number(levelId);
    const matched = PILLARS.filter(p => p.levels.includes(num)).map(p => p.key);
    return matched.length ? matched : ['necesidades'];
  }

  function recordAttempt(levelId, isCorrect) {
    const ad = ensureAdaptiveState();
    if (!ad) return;
    const keys = findPillarsForLevel(levelId);
    keys.forEach(k => {
      if (isCorrect) ad.pillars[k].correct = (ad.pillars[k].correct || 0) + 1;
      else ad.pillars[k].errors = (ad.pillars[k].errors || 0) + 1;
    });
    const summary = computePillarScores();
    ad.lastWeakPillar = summary.weakest?.key || null;
  }

  function recordPillarEvent(pillarKey, isCorrect) {
    const ad = ensureAdaptiveState();
    if (!ad || !ad.pillars[pillarKey]) return;
    if (isCorrect) ad.pillars[pillarKey].correct = (ad.pillars[pillarKey].correct || 0) + 1;
    else ad.pillars[pillarKey].errors = (ad.pillars[pillarKey].errors || 0) + 1;
    const summary = computePillarScores();
    ad.lastWeakPillar = summary.weakest?.key || null;
    if (window.AF.saveSystem?.saveState) window.AF.saveSystem.saveState();
    if (window.AF.teacherBridge?.schedulePush) window.AF.teacherBridge.schedulePush();
  }

  function computePillarScores(state) {
    const gs = state || window.AF.gameState || {};
    const ad = ensureAdaptiveState(gs) || { pillars: {}, preTest: null, postTest: null };
    const completed = Array.isArray(gs.completedLevels) ? gs.completedLevels : [];
    const firstTry = Array.isArray(gs.stats?.firstTryWins) ? gs.stats.firstTryWins : [];

    const items = PILLARS.map(p => {
      const stats = ad.pillars[p.key] || { correct: 0, errors: 0 };
      const doneLvls = p.levels.filter(l => completed.includes(l));
      const levelProgressPct = p.levels.length > 0 ? Math.round((doneLvls.length / p.levels.length) * 100) : 0;
      const ftCount = doneLvls.filter(l => firstTry.includes(l)).length;

      const totalAttempts = (stats.correct || 0) + (stats.errors || 0);
      let masteryPct = 0;

      if (totalAttempts > 0) {
        const liveAcc = Math.round(((stats.correct || 0) / totalAttempts) * 100);
        // Mezcla precisión real (65%) + avance de niveles (35%) o 100% si aún no hace niveles del pilar
        masteryPct = doneLvls.length > 0
          ? Math.round(liveAcc * 0.65 + Math.min(100, levelProgressPct + (ftCount > 0 ? 15 : 0)) * 0.35)
          : liveAcc;
      } else if (doneLvls.length > 0) {
        const ftRatio = Math.round((ftCount / doneLvls.length) * 100);
        masteryPct = Math.round(levelProgressPct * 0.65 + ftRatio * 0.35);
      } else if (ad.postTest?.byPillar && typeof ad.postTest.byPillar[p.key] === 'number') {
        masteryPct = ad.postTest.byPillar[p.key];
      } else if (ad.preTest?.byPillar && typeof ad.preTest.byPillar[p.key] === 'number') {
        masteryPct = ad.preTest.byPillar[p.key];
      }

      // Bonus suave si completó Post-Test bien en este pilar
      if (ad.postTest?.byPillar?.[p.key] === 100 && masteryPct < 85 && totalAttempts === 0) {
        masteryPct = Math.max(masteryPct, 85);
      }

      masteryPct = Math.max(0, Math.min(100, masteryPct));
      return {
        ...p,
        correct: stats.correct || 0,
        errors: stats.errors || 0,
        doneCount: doneLvls.length,
        totalLevels: p.levels.length,
        score: masteryPct
      };
    });

    // Ordenar para identificar fortaleza y punto de mejora real
    const sorted = [...items].sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      return b.errors - a.errors;
    });
    const weakest = sorted[0];
    const strongest = sorted[sorted.length - 1];
    const avgPct = Math.round(items.reduce((acc, it) => acc + it.score, 0) / items.length);

    const prePct = ad.preTest ? Number(ad.preTest.pct || 0) : null;
    const postPct = ad.postTest ? Number(ad.postTest.pct || 0) : null;
    const gainPct = (prePct !== null && postPct !== null) ? (postPct - prePct) : null;

    return {
      items,
      weakest,
      strongest,
      avgPct,
      preTest: ad.preTest || null,
      postTest: ad.postTest || null,
      gainPct,
      trainingsCompleted: ad.trainingsCompleted || 0
    };
  }

  function buildRadarSvg(summary, options = {}) {
    const size = options.size || 290;
    const dark = Boolean(options.dark);
    const items = summary?.items || computePillarScores().items;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.27;
    const count = items.length;

    const getPt = (idx, pct) => {
      const angle = (-Math.PI / 2) + (idx * (Math.PI * 2) / count);
      const r = (Math.max(8, pct) / 100) * maxR;
      return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
    };

    const gridColor = dark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.14)';
    const labelColor = dark ? '#e2e8f0' : '#0f172a';
    const pctColor = dark ? '#38bdf8' : '#0284c7';

    // Anillos concéntricos hexagonales (25%, 50%, 75%, 100%)
    const rings = [25, 50, 75, 100].map(lvl => {
      const pts = items.map((_, i) => getPt(i, lvl).map(v => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="${lvl === 100 ? (dark ? 'rgba(14,165,233,0.06)' : 'rgba(2,132,199,0.04)') : 'none'}" stroke="${gridColor}" stroke-width="${lvl === 100 ? 1.5 : 1}"/>`;
    }).join('');

    // Ejes radiales
    const spokes = items.map((_, i) => {
      const [x, y] = getPt(i, 100);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${gridColor}" stroke-width="1"/>`;
    }).join('');

    // Polígono Pre-Test (si existe comparación)
    let prePoly = '';
    if (summary?.preTest?.byPillar) {
      const prePts = items.map((it, i) => {
        const val = Number(summary.preTest.byPillar[it.key] || 0);
        return getPt(i, Math.max(10, val)).map(v => v.toFixed(1)).join(',');
      }).join(' ');
      prePoly = `<polygon points="${prePts}" fill="rgba(249,115,22,0.14)" stroke="#f97316" stroke-width="2" stroke-dasharray="5 3"/>`;
    }

    // Polígono principal actual
    const dataPts = items.map((it, i) => getPt(i, it.score).map(v => v.toFixed(1)).join(',')).join(' ');
    const dots = items.map((it, i) => {
      const [x, y] = getPt(i, it.score);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${it.color}" stroke="#ffffff" stroke-width="2"/>`;
    }).join('');

    // Etiquetas externas limpias (sin recortes laterales)
    const labels = items.map((it, i) => {
      const angle = (-Math.PI / 2) + (i * (Math.PI * 2) / count);
      const lr = maxR + 18;
      const x = cx + Math.cos(angle) * lr;
      const y = cy + Math.sin(angle) * lr;
      const anchor = Math.abs(Math.cos(angle)) < 0.2 ? 'middle' : (Math.cos(angle) > 0 ? 'start' : 'end');
      const dy = Math.sin(angle) < -0.5 ? -6 : (Math.sin(angle) > 0.5 ? 10 : 0);
      return `
        <text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}" fill="${labelColor}" font-family="Segoe UI, system-ui, sans-serif" font-size="11" font-weight="800">${it.shortLabel}</text>
        <text x="${x.toFixed(1)}" y="${(y + dy + 13).toFixed(1)}" text-anchor="${anchor}" fill="${pctColor}" font-family="Segoe UI, system-ui, sans-serif" font-size="10.5" font-weight="900">${it.score}%</text>
      `;
    }).join('');

    return `
      <svg viewBox="-46 -6 ${size + 92} ${size + 12}" width="${size}" height="${Math.round(size * 0.86)}" role="img" aria-label="Radar de 6 Competencias OCDE PISA" style="max-width:100%;height:auto;display:block;margin:0 auto;">
        <defs>
          <linearGradient id="afRadarFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="#0284c7" stop-opacity="0.28"/>
          </linearGradient>
        </defs>
        ${rings}
        ${spokes}
        ${prePoly}
        <polygon points="${dataPts}" fill="url(#afRadarFill)" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function renderProfileAdaptiveBlock() {
    const summary = computePillarScores();
    const isDark = document.body.classList.contains('dark-theme');
    const weak = summary.weakest;
    const hasDiagnostic = Boolean(summary.preTest);

    const diagHtml = hasDiagnostic ? `
      <div class="af-adaptive-impact-strip">
        <div>
          <small>Diagnóstico Pre-Test</small>
          <strong>${summary.preTest.pct}% (${summary.preTest.score}/${summary.preTest.total})</strong>
        </div>
        <div>
          <small>Evaluación Post-Test</small>
          <strong>${summary.postTest ? `${summary.postTest.pct}% (${summary.postTest.score}/${summary.postTest.total})` : 'Pendiente'}</strong>
        </div>
        <div>
          <small>Mejora Demostrada</small>
          <strong style="color:${summary.gainPct !== null && summary.gainPct >= 0 ? '#16a34a' : '#f97316'};">
            ${summary.gainPct !== null ? `${summary.gainPct >= 0 ? '+' : ''}${summary.gainPct}%` : 'Completa el Post-Test'}
          </strong>
        </div>
      </div>
    ` : '';

    return `
      <div class="af-adaptive-card">
        <div class="af-adaptive-head">
          <div>
            <span class="af-adaptive-eyebrow">MOTOR PEDAGÓGICO ADAPTATIVO · MARCO OCDE / PISA</span>
            <h4>Radar de Competencias OCDE / PISA</h4>
          </div>
          <span class="af-adaptive-avg-pill">Dominio Global: ${summary.avgPct}%</span>
        </div>

        <div class="af-adaptive-grid">
          <div class="af-adaptive-radar-box">
            ${buildRadarSvg(summary, { size: 300, dark: isDark })}
            <div class="af-adaptive-legend">
              <span><i style="background:#0284c7;"></i> Dominio Actual</span>
              ${summary.preTest ? '<span><i style="background:#f97316;"></i> Pre-Test Base</span>' : ''}
            </div>
          </div>

          <div class="af-adaptive-coach-box">
            <div class="af-adaptive-mentor-row">
              <img src="${weak.mentorImg}" alt="${weak.mentorName}" width="54" height="54">
              <div>
                <span class="af-adaptive-tag">Misión de Refuerzo Sugerida</span>
                <strong>${weak.label} (${weak.score}%)</strong>
                <small>${weak.oecdRef} · Mentor: ${weak.mentorName}</small>
              </div>
            </div>
            <p class="af-adaptive-coach-text">
              Nuestro motor local 100% offline analizó tus partidas y detectó que reforzar <strong>${weak.label}</strong> elevará más rápido tu puntaje global.
            </p>
            <div class="af-adaptive-bars">
              ${summary.items.map(it => `
                <button type="button" class="af-adaptive-pillar-chip" onclick="window.AF.adaptive.openAdaptiveTrainingModal('${it.key}')" title="Reforzar ${it.label}">
                  <span>${it.shortLabel}</span>
                  <strong style="color:${it.color};">${it.score}%</strong>
                </button>
              `).join('')}
            </div>
            <div class="af-adaptive-actions">
              <button type="button" class="btn pulse-anim" onclick="window.AF.adaptive.openAdaptiveTrainingModal('${weak.key}')" style="background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;width:100%;">
                🧠 Entrenamiento Adaptativo: ${weak.shortLabel} (+30 🪙)
              </button>
            </div>
            ${summary.trainingsCompleted > 0 ? `<small class="af-adaptive-done-note">✅ Refuerzos adaptativos completados: ${summary.trainingsCompleted}</small>` : ''}
          </div>
        </div>
        ${diagHtml}
      </div>
    `;
  }

  function renderPrintableAdaptiveSection() {
    const summary = computePillarScores();
    const preText = summary.preTest ? `${summary.preTest.pct}% (${summary.preTest.score}/${summary.preTest.total})` : 'No aplicado';
    const postText = summary.postTest ? `${summary.postTest.pct}% (${summary.postTest.score}/${summary.postTest.total})` : 'No aplicado';
    const gainText = summary.gainPct !== null ? `${summary.gainPct >= 0 ? '+' : ''}${summary.gainPct}%` : '—';

    return `
      <h3 style="font-size:0.98rem;font-weight:800;color:#0B2545;margin:14px 0 8px;text-transform:uppercase;letter-spacing:0.03em;">
        🧭 3. Radar de 6 Competencias OCDE / PISA &amp; Evidencia de Impacto (ODS 4 / ODS 10)
      </h3>
      <div style="display:grid;grid-template-columns:240px 1fr;gap:14px;align-items:center;background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:12px;padding:12px 14px;margin-bottom:14px;">
        <div>${buildRadarSvg(summary, { size: 230, dark: false })}</div>
        <div style="font-size:0.82rem;color:#334155;">
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px;">
            ${summary.items.map(it => `
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:8px;padding:6px 8px;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-weight:700;color:#0F172A;">${it.shortLabel}</span>
                <strong style="color:${it.color};">${it.score}%</strong>
              </div>
            `).join('')}
          </div>
          <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;padding:8px 10px;margin-bottom:8px;">
            <strong style="color:#1E3A8A;display:block;margin-bottom:3px;">📈 Evidencia Pre-Test vs. Post-Test:</strong>
            <span>Pre-Test: <strong>${preText}</strong> · Post-Test: <strong>${postText}</strong> · Mejora: <strong style="color:#15803D;">${gainText}</strong></span>
          </div>
          <div style="font-size:0.74rem;color:#475569;line-height:1.4;">
            <strong>Alineación Internacional:</strong> Marco OCDE / PISA Financial Literacy · UNESCO Educación Financiera · <strong>ODS 4</strong> (Educación de Calidad) y <strong>ODS 10</strong> (Reducción de Desigualdades mediante acceso 100% offline y bilingüe).
          </div>
        </div>
      </div>
    `;
  }

  function openAdaptiveTrainingModal(pillarKey) {
    const summary = computePillarScores();
    const targetPillar = PILLARS.find(p => p.key === pillarKey) || summary.weakest || PILLARS[0];
    const bank = TRAINING_BANK[targetPillar.key] || TRAINING_BANK.necesidades;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());

    document.getElementById('af-adaptive-modal')?.remove();
    const overlay = document.createElement('div');
    overlay.id = 'af-adaptive-modal';
    overlay.className = 'af-adaptive-overlay';

    let idx = 0;
    let score = 0;
    let locked = false;

    function renderStep() {
      if (idx >= bank.length) {
        const ad = ensureAdaptiveState();
        if (ad) ad.trainingsCompleted = (ad.trainingsCompleted || 0) + 1;
        const reward = score >= 2 ? 30 : 15;
        if (window.AF.gameState) {
          window.AF.gameState.coins = (window.AF.gameState.coins || 0) + reward;
          window.AF.gameState.totalCoinsEarned = (window.AF.gameState.totalCoinsEarned || 0) + reward;
          window.AF.gameState.xp = (window.AF.gameState.xp || 0) + 25;
          window.AF.economy?.recordTransaction?.('earned', reward, `Entrenamiento Adaptativo: ${targetPillar.shortLabel}`);
          window.AF.saveSystem?.saveState?.();
        }
        if (typeof window.updateUI === 'function') window.updateUI();
        if (window.AF.teacherBridge?.schedulePush) window.AF.teacherBridge.schedulePush();
        if (window.AF.audio?.playSuccess) window.AF.audio.playSuccess();

        const updated = computePillarScores();
        const updatedP = updated.items.find(p => p.key === targetPillar.key);

        overlay.innerHTML = `
          <div class="af-adaptive-dialog">
            <div class="af-adaptive-modal-top">
              <img src="${targetPillar.mentorImg}" alt="${targetPillar.mentorName}" width="64" height="64">
              <div>
                <span class="af-adaptive-eyebrow">ENTRENAMIENTO ADAPTATIVO COMPLETADO</span>
                <h3>¡Excelente esfuerzo en ${targetPillar.label}!</h3>
              </div>
            </div>
            <div class="af-adaptive-result-box">
              <div><span>Aciertos</span><strong>${score} / ${bank.length}</strong></div>
              <div><span>Nuevo dominio</span><strong style="color:${targetPillar.color};">${updatedP ? updatedP.score : 100}%</strong></div>
              <div><span>Recompensa</span><strong style="color:#f97316;">+${reward} 🪙</strong></div>
            </div>
            <p class="af-adaptive-finish-msg">Tu Radar OCDE/PISA se actualizó automáticamente y se sincronizó con tu perfil.</p>
            <div class="af-adaptive-modal-foot">
              <button type="button" class="btn large" id="af-ad-finish-btn">Guardar y Cerrar ✓</button>
            </div>
          </div>
        `;
        overlay.querySelector('#af-ad-finish-btn').onclick = () => overlay.remove();
        return;
      }

      locked = false;
      const item = bank[idx];
      const questionText = (isRural && item.qRural) ? item.qRural : item.q;
      // Barajar opciones manteniendo cuál es correcta
      const indexed = item.options.map((text, origIdx) => ({ text, isRight: origIdx === item.correct }));
      for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
      }

      overlay.innerHTML = `
        <div class="af-adaptive-dialog">
          <div class="af-adaptive-modal-top">
            <img src="${targetPillar.mentorImg}" alt="${targetPillar.mentorName}" width="56" height="56">
            <div style="flex:1;">
              <span class="af-adaptive-eyebrow">REFUERZO ADAPTATIVO · ${targetPillar.label.toUpperCase()}</span>
              <h3>${targetPillar.mentorName} te reta (${idx + 1}/${bank.length})</h3>
            </div>
            <button type="button" class="af-acc-close" id="af-ad-close" aria-label="Cerrar">✕</button>
          </div>
          <p class="af-adaptive-q-text">${questionText}</p>
          <div class="af-adaptive-opts" id="af-ad-opts">
            ${indexed.map((opt, oi) => `
              <button type="button" class="af-adaptive-opt-btn" data-right="${opt.isRight ? '1' : '0'}">
                <span class="af-adaptive-opt-letter">${String.fromCharCode(65 + oi)}</span>
                <span>${opt.text}</span>
              </button>
            `).join('')}
          </div>
          <div id="af-ad-fb" class="af-adaptive-fb"></div>
          <div class="af-adaptive-modal-foot">
            <button type="button" class="btn small" id="af-ad-cancel" style="background:var(--surface-subtle);color:var(--text-main);">Salir</button>
            <button type="button" class="btn" id="af-ad-next" style="display:none;background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;">Siguiente ➔</button>
          </div>
        </div>
      `;

      overlay.querySelector('#af-ad-close').onclick = () => overlay.remove();
      overlay.querySelector('#af-ad-cancel').onclick = () => overlay.remove();
      const nextBtn = overlay.querySelector('#af-ad-next');
      nextBtn.onclick = () => { idx++; renderStep(); };

      overlay.querySelectorAll('.af-adaptive-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          const ok = btn.dataset.right === '1';
          if (ok) score++;
          recordPillarEvent(targetPillar.key, ok);
          btn.classList.add(ok ? 'is-correct' : 'is-wrong');
          if (!ok) {
            overlay.querySelector('.af-adaptive-opt-btn[data-right="1"]')?.classList.add('is-correct');
          }
          const fb = overlay.querySelector('#af-ad-fb');
          fb.innerHTML = `<strong style="color:${ok ? '#16a34a' : '#dc2626'};">${ok ? '✅ ¡Correcto!' : '💡 Buen intento:'}</strong> ${item.tip}`;
          if (window.AF.audio) {
            if (ok && window.AF.audio.playSuccess) window.AF.audio.playSuccess();
            else if (!ok && window.AF.audio.playError) window.AF.audio.playError();
          }
          nextBtn.style.display = 'inline-flex';
        };
      });
    }

    renderStep();
    document.body.appendChild(overlay);
  }

  // Diagnóstico Científico Pre-Test / Post-Test (Solo desde el Menú cuando el maestro lo activa)
  function openDiagnosticModal() {
    const ad = ensureAdaptiveState();
    const isPost = Boolean(ad && ad.preTest);
    const modeTitle = isPost ? 'Evaluación Post-Test (Progreso Final)' : 'Diagnóstico Inicial (Pre-Test)';
    const modeSub = isPost
      ? 'Compara cuánto mejoraste en los 6 pilares OCDE/PISA desde tu diagnóstico inicial.'
      : '6 preguntas rápidas para medir tu punto de partida en los 6 pilares financieros. ¡No cuenta como examen reprobatorio!';
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());

    document.getElementById('af-diagnostic-modal')?.remove();
    const overlay = document.createElement('div');
    overlay.id = 'af-diagnostic-modal';
    overlay.className = 'af-adaptive-overlay';

    let idx = 0;
    let score = 0;
    let locked = false;
    const byPillar = {};

    function renderDiag() {
      if (idx >= DIAGNOSTIC_QUESTIONS.length) {
        const total = DIAGNOSTIC_QUESTIONS.length;
        const pct = Math.round((score / total) * 100);
        const record = { score, total, pct, byPillar, date: new Date().toISOString() };

        if (ad) {
          if (!ad.preTest) ad.preTest = record;
          else ad.postTest = record;
        }
        const reward = 40;
        if (window.AF.gameState) {
          window.AF.gameState.coins = (window.AF.gameState.coins || 0) + reward;
          window.AF.gameState.totalCoinsEarned = (window.AF.gameState.totalCoinsEarned || 0) + reward;
          window.AF.economy?.recordTransaction?.('earned', reward, isPost ? 'Evaluación Post-Test completada' : 'Diagnóstico Pre-Test completado');
          window.AF.saveSystem?.saveState?.();
        }
        if (typeof window.updateUI === 'function') window.updateUI();
        if (window.AF.teacherBridge?.pushSyncNow) window.AF.teacherBridge.pushSyncNow();
        if (window.AF.audio?.playSuccess) window.AF.audio.playSuccess();

        const prePct = ad?.preTest ? ad.preTest.pct : pct;
        const gain = isPost ? (pct - prePct) : null;

        overlay.innerHTML = `
          <div class="af-adaptive-dialog">
            <div class="af-adaptive-modal-top">
              <img src="assets/mascots/pig.svg" alt="Pigcoin" width="62" height="62">
              <div>
                <span class="af-adaptive-eyebrow">${isPost ? 'EVIDENCIA CIENTÍFICA DE IMPACTO' : 'PRE-TEST REGISTRADO'}</span>
                <h3>${isPost ? '¡Comparación Pre-Test vs. Post-Test!' : '¡Diagnóstico Inicial Completado!'}</h3>
              </div>
            </div>
            <div class="af-adaptive-result-box">
              <div><span>Pre-Test</span><strong>${prePct}%</strong></div>
              <div><span>${isPost ? 'Post-Test' : 'Puntaje'}</span><strong style="color:#0284c7;">${pct}% (${score}/${total})</strong></div>
              <div><span>${isPost ? 'Mejora' : 'Premio'}</span><strong style="color:${isPost ? (gain >= 0 ? '#16a34a' : '#f97316') : '#f97316'};">${isPost ? `${gain >= 0 ? '+' : ''}${gain}%` : `+${reward} 🪙`}</strong></div>
            </div>
            <p class="af-adaptive-finish-msg">
              ${isPost
                ? '¡Tus resultados de impacto ya se enviaron al Panel Docente y aparecen en tu Radar OCDE/PISA de Mi Perfil!'
                : 'Tu punto de partida ya se guardó y envió al Panel Docente. Cuando avances en los mundos podrás hacer tu Post-Test para medir tu mejora.'}
            </p>
            <div class="af-adaptive-modal-foot">
              <button type="button" class="btn large" id="af-diag-done">Finalizar (+${reward} 🪙)</button>
            </div>
          </div>
        `;
        overlay.querySelector('#af-diag-done').onclick = () => overlay.remove();
        return;
      }

      locked = false;
      const item = DIAGNOSTIC_QUESTIONS[idx];
      const qText = (isRural && item.qRural) ? item.qRural : item.q;
      const indexed = item.options.map((text, origIdx) => ({ text, isRight: origIdx === item.correct }));
      for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
      }

      overlay.innerHTML = `
        <div class="af-adaptive-dialog">
          <div class="af-adaptive-modal-top">
            <img src="assets/mascots/pig.svg" alt="Pigcoin" width="52" height="52">
            <div style="flex:1;">
              <span class="af-adaptive-eyebrow">${modeTitle.toUpperCase()} · ${item.tag.toUpperCase()}</span>
              <h3>Pregunta ${idx + 1} de ${DIAGNOSTIC_QUESTIONS.length}</h3>
              <small style="color:var(--text-muted);">${modeSub}</small>
            </div>
            <button type="button" class="af-acc-close" id="af-diag-close" aria-label="Cerrar">✕</button>
          </div>
          <div class="af-diag-progress"><span style="width:${Math.round(((idx) / DIAGNOSTIC_QUESTIONS.length) * 100)}%;"></span></div>
          <p class="af-adaptive-q-text">${qText}</p>
          <div class="af-adaptive-opts">
            ${indexed.map((opt, oi) => `
              <button type="button" class="af-adaptive-opt-btn" data-right="${opt.isRight ? '1' : '0'}">
                <span class="af-adaptive-opt-letter">${String.fromCharCode(65 + oi)}</span>
                <span>${opt.text}</span>
              </button>
            `).join('')}
          </div>
          <div id="af-diag-fb" class="af-adaptive-fb"></div>
          <div class="af-adaptive-modal-foot">
            <button type="button" class="btn small" id="af-diag-cancel" style="background:var(--surface-subtle);color:var(--text-main);">Salir</button>
            <button type="button" class="btn" id="af-diag-next" style="display:none;background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;">
              ${idx + 1 === DIAGNOSTIC_QUESTIONS.length ? 'Ver Resultado 📊' : 'Siguiente ➔'}
            </button>
          </div>
        </div>
      `;

      overlay.querySelector('#af-diag-close').onclick = () => overlay.remove();
      overlay.querySelector('#af-diag-cancel').onclick = () => overlay.remove();
      const nextBtn = overlay.querySelector('#af-diag-next');
      nextBtn.onclick = () => { idx++; renderDiag(); };

      overlay.querySelectorAll('.af-adaptive-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          const ok = btn.dataset.right === '1';
          if (ok) score++;
          byPillar[item.pillar] = ok ? 100 : 0;
          recordPillarEvent(item.pillar, ok);
          btn.classList.add(ok ? 'is-correct' : 'is-wrong');
          if (!ok) {
            overlay.querySelector('.af-adaptive-opt-btn[data-right="1"]')?.classList.add('is-correct');
          }
          const fb = overlay.querySelector('#af-diag-fb');
          fb.innerHTML = `<strong style="color:${ok ? '#16a34a' : '#f97316'};">${ok ? '✅ Respuesta registrada correctamente.' : '📝 Respuesta registrada. ¡Seguirás dominando este pilar en el juego!'}</strong>`;
          nextBtn.style.display = 'inline-flex';
        };
      });
    }

    renderDiag();
    document.body.appendChild(overlay);
  }

  window.AF.adaptive = {
    PILLARS,
    ensureAdaptiveState,
    recordAttempt,
    recordPillarEvent,
    computePillarScores,
    buildRadarSvg,
    renderProfileAdaptiveBlock,
    renderPrintableAdaptiveSection,
    openAdaptiveTrainingModal,
    openDiagnosticModal
  };
})();
