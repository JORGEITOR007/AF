/**
 * ==============================================================================
 * AVENTURA FINANCIERA — CONSOLA DOCENTE (LÓGICA E INTERCONEXIÓN EN TIEMPO REAL)
 * ==============================================================================
 * Se comunica en vivo con Aventura_Financiera.exe mediante %LocalAppData%\AventuraFinanciera\Sync\
 * a través de la API local del lanzador C# (o localStorage en vista previa sin servidor).
 */

(function() {
  const DEFAULT_PIN = '7777';
  const LS_STORE_KEY = 'af_docentes_store_v1';
  const LS_CONFIG_KEY = 'af_docentes_config_v1';
  const LS_SYNC_KEY = 'af_docentes_sync_v1';

  const WORLD_LEVELS = {
    1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    2: [201, 202, 203, 204, 205, 206],
    3: [301, 302, 303, 304, 305, 306],
    4: [401, 402, 403, 404, 405, 406],
    5: [501, 502, 503, 504, 505, 506]
  };
  const TOTAL_LEVELS = 35;

  const WORLD_NAMES = {
    1: 'Mundo 1 · Prioridades y Ahorro',
    2: 'Mundo 2 · Comercio y Valor Real',
    3: 'Mundo 3 · Metas y Presupuesto',
    4: 'Mundo 4 · Emprendimiento y Costos',
    5: 'Mundo 5 · Estrategia Financiera'
  };

  const VIEW_META = {
    dashboard: {
      title: 'Tablero del Aula',
      subtitle: 'Seguimiento en vivo de perfiles locales y respaldos consolidados del laboratorio'
    },
    reports: {
      title: 'Reportes y Exportación a Excel',
      subtitle: 'Calificaciones listas para Excel (.CSV) y boleta formal imprimible en PDF'
    },
    controls: {
      title: 'Control del Aula y Modo Demo',
      subtitle: 'Activa Modo Demo para Jurado, Modo Rural, enfoque de examen, avisos y premios en vivo'
    },
    questions: {
      title: 'Preguntas del Maestro (Reto del Maestro)',
      subtitle: 'Crea preguntas personalizadas que aparecen automáticamente dentro de Aventura_Financiera.exe'
    },
    sep: {
      title: 'Alineación Pedagógica SEP / NEM · OCDE / PISA · ODS',
      subtitle: 'Campos formativos NEM, marco internacional OCDE/PISA, UNESCO, ODS 4 y ODS 10 listos para imprimir'
    },
    settings: {
      title: 'Configuración, Seguridad y Enlace',
      subtitle: 'Personaliza los datos escolares, cambia tu PIN de acceso y verifica la sincronización'
    }
  };

  const SAMPLE_QUESTIONS = [
    {
      id: 'sq1',
      topic: 'Necesidades vs Deseos',
      question: 'Recibes $120 de domingo y necesitas cuadernos escolares ($70), pero ves un juguete de $110. ¿Cuál es la mejor decisión financiera?',
      options: [
        'Comprar primero los cuadernos ($70) y ahorrar los $50 restantes para tu meta.',
        'Comprar el juguete hoy y esperar a ver si consigues cuadernos después.',
        'Gastar todo en dulces para no quedarte con monedas.'
      ],
      correctIdx: 0,
      explanation: 'Cubrir primero las necesidades escolares y ahorrar el resto construye hábitos financieros sanos.'
    },
    {
      id: 'sq2',
      topic: 'Comparación de Precios',
      question: 'En la tienda A, 2 litros de leche cuestan $48. En la tienda B, 1 litro cuesta $26. ¿Dónde conviene más comprar 2 litros?',
      options: [
        'En la tienda B porque el número 26 es más pequeño que 48.',
        'En la tienda A porque cada litro sale a $24 en lugar de $26.',
        'Da exactamente lo mismo en ambas tiendas.'
      ],
      correctIdx: 1,
      explanation: 'Al calcular el precio unitario ($48 / 2 = $24 por litro), ahorras $4 en la compra de 2 litros.'
    },
    {
      id: 'sq3',
      topic: 'Emprendimiento y Ganancia',
      question: 'Gastas $80 en limones, azúcar y vasos para vender limonada, y al final del día juntas $135 en ventas. ¿Cuál fue tu ganancia real?',
      options: [
        '$135 completos porque fue todo el dinero que entró.',
        '$80 porque es lo que costaron los ingredientes.',
        '$55, ya que primero debes restar los $80 de costos a los $135 vendidos.'
      ],
      correctIdx: 2,
      explanation: 'Ganancia = Ingresos ($135) - Costos ($80) = $55. Separar el costo permite volver a invertir.'
    }
  ];

  // Estado principal de la consola
  let unlocked = false;
  let pinBuffer = '';
  let currentView = 'dashboard';
  let searchFilter = '';
  let sourceFilter = 'all';
  let editingQuestionId = null;
  let pollHandle = null;
  let toastTimer = null;

  let store = {
    pin: DEFAULT_PIN,
    meta: {
      school: 'Escuela Primaria',
      teacher: 'Docente Titular',
      group: '5.° A'
    },
    importedStudents: []
  };

  let syncData = {
    updatedAt: null,
    activeSlot: 1,
    demoActive: false,
    slots: {}
  };

  let teacherConfig = {
    demoMode: false,
    diagnosticEnabled: false,
    ruralMode: 'auto',
    lockArcade: false,
    lockKart3d: false,
    lockRetro16Bit: false,
    notice: null,
    customQuestions: [],
    commands: []
  };

  const OECD_PILLARS = [
    { key: 'necesidades', label: 'Necesidades vs. Deseos', shortLabel: 'Prioridades', color: '#38bdf8', levels: [1, 3, 4, 8, 9] },
    { key: 'presupuesto', label: 'Presupuesto y Ahorro', shortLabel: 'Presupuesto', color: '#0ea5e9', levels: [2, 5, 7, 10, 301, 302, 303, 304, 305, 306] },
    { key: 'consumo', label: 'Consumo Inteligente', shortLabel: 'Consumo', color: '#fb923c', levels: [6, 201, 202, 203, 204, 205, 206] },
    { key: 'emprendimiento', label: 'Emprendimiento y Valor', shortLabel: 'Emprender', color: '#a78bfa', levels: [401, 402, 403, 404, 405, 406] },
    { key: 'inversion', label: 'Inversión y Futuro', shortLabel: 'Inversión', color: '#4ade80', levels: [11, 501, 502, 503, 504, 505, 506] },
    { key: 'seguridad', label: 'Seguridad Anti-Estafas', shortLabel: 'Seguridad', color: '#fb7185', levels: [9, 205, 304, 504] }
  ];

  function isLocalServer() {
    return window.location.protocol === 'http:' &&
      (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3400);
  }

  function formatDateShort(iso) {
    if (!iso) return 'Sin sincronizar';
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return 'Sin sincronizar';
      return d.toLocaleString('es-MX', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (_) {
      return 'Sin sincronizar';
    }
  }

  function todayIsoDate() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  // ============================================================================
  // CAPA DE API LOCAL / FALLBACK LOCALSTORAGE
  // ============================================================================
  async function apiGet(path, lsKey) {
    if (isLocalServer()) {
      try {
        const r = await fetch(path + '?_=' + Date.now(), { cache: 'no-store' });
        if (r.ok) {
          const text = await r.text();
          if (text && text.trim()) return JSON.parse(text);
        }
      } catch (_) {}
    }
    try {
      const raw = localStorage.getItem(lsKey);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  async function apiPost(path, payload, lsKey) {
    try { localStorage.setItem(lsKey, JSON.stringify(payload)); } catch (_) {}
    if (isLocalServer()) {
      try {
        await fetch(path, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        return true;
      } catch (_) {
        return false;
      }
    }
    return true;
  }

  async function loadAllData() {
    const [st, sy, cf] = await Promise.all([
      apiGet('/api/teacher-store', LS_STORE_KEY),
      apiGet('/api/classroom-sync', LS_SYNC_KEY),
      apiGet('/api/teacher-config', LS_CONFIG_KEY)
    ]);

    if (st && typeof st === 'object') {
      store = {
        pin: (typeof st.pin === 'string' && /^\d{4}$/.test(st.pin)) ? st.pin : DEFAULT_PIN,
        meta: {
          school: st.meta?.school || 'Escuela Primaria',
          teacher: st.meta?.teacher || 'Docente Titular',
          group: st.meta?.group || '5.° A'
        },
        importedStudents: Array.isArray(st.importedStudents) ? st.importedStudents : []
      };
    }

    if (sy && typeof sy === 'object') {
      syncData = {
        updatedAt: sy.updatedAt || null,
        activeSlot: Number(sy.activeSlot) || 1,
        demoActive: Boolean(sy.demoActive),
        slots: (sy.slots && typeof sy.slots === 'object') ? sy.slots : {}
      };
    }

    if (cf && typeof cf === 'object') {
      teacherConfig = {
        demoMode: Boolean(cf.demoMode),
        diagnosticEnabled: Boolean(cf.diagnosticEnabled),
        ruralMode: cf.ruralMode || 'auto',
        lockArcade: Boolean(cf.lockArcade),
        lockKart3d: Boolean(cf.lockKart3d),
        lockRetro16Bit: Boolean(cf.lockRetro16Bit),
        notice: cf.notice || null,
        customQuestions: Array.isArray(cf.customQuestions) ? cf.customQuestions : [],
        commands: Array.isArray(cf.commands) ? cf.commands.slice(-25) : []
      };
    }

    updateTopbarIndicators();
  }

  async function saveStore() {
    await apiPost('/api/teacher-store', store, LS_STORE_KEY);
  }

  async function saveConfig() {
    teacherConfig.updatedAt = new Date().toISOString();
    await apiPost('/api/teacher-config', teacherConfig, LS_CONFIG_KEY);
    updateTopbarIndicators();
  }

  async function enqueueGameCommand(cmd) {
    teacherConfig.commands = Array.isArray(teacherConfig.commands) ? teacherConfig.commands.slice(-20) : [];
    const nextId = Math.max(Date.now(), ...teacherConfig.commands.map(c => Number(c.id) || 0)) + 1;
    teacherConfig.commands.push({ ...cmd, id: nextId });
    await saveConfig();
  }

  function updateTopbarIndicators() {
    const demoPill = document.getElementById('demo-pill');
    const syncLabel = document.getElementById('sync-label');
    if (demoPill) {
      demoPill.classList.toggle('hidden', !teacherConfig.demoMode);
    }
    if (syncLabel) {
      if (syncData.updatedAt) {
        syncLabel.textContent = 'En vivo · ' + formatDateShort(syncData.updatedAt);
      } else {
        syncLabel.textContent = 'Esperando partida del juego';
      }
    }
  }

  // ============================================================================
  // CÁLCULO DE MÉTRICAS PEDAGÓGICAS POR ALUMNO Y POR GRUPO
  // ============================================================================
  function computeStudentMetrics(gs) {
    const state = (gs && typeof gs === 'object') ? gs : {};
    const completedSet = new Set(Array.isArray(state.completedLevels) ? state.completedLevels.map(Number) : []);
    const completedCount = completedSet.size;
    const progressPct = Math.min(100, Math.round((completedCount / TOTAL_LEVELS) * 100));

    const worldPcts = {};
    for (let w = 1; w <= 5; w++) {
      const lvls = WORLD_LEVELS[w];
      const done = lvls.filter(id => completedSet.has(id)).length;
      worldPcts[w] = Math.round((done / lvls.length) * 100);
    }

    const unlockedWorlds = Array.isArray(state.unlockedWorlds) ? state.unlockedWorlds.length : 1;
    const exams = (state.worldExams && typeof state.worldExams === 'object') ? state.worldExams : {};
    const examScores = [];
    let examsPassed = 0;
    for (let w = 1; w <= 5; w++) {
      const ex = exams[w] || exams[String(w)];
      if (ex && typeof ex === 'object') {
        if (ex.passed) examsPassed++;
        const total = Math.max(1, Number(ex.total) || 10);
        const best = Number(ex.bestScore ?? ex.score ?? 0);
        examScores.push((best / total) * 10);
      }
    }
    const examAvg = examScores.length > 0
      ? Number((examScores.reduce((a, b) => a + b, 0) / examScores.length).toFixed(1))
      : null;

    const firstTryArr = Array.isArray(state.stats?.firstTryWins) ? state.stats.firstTryWins : [];
    const firstTryPct = completedCount > 0
      ? Math.min(100, Math.round((firstTryArr.length / completedCount) * 100))
      : null;

    const coins = Number(state.coins) || 0;
    const bankBalance = Number(state.pigcoinBank?.balance) || 0;
    const xp = Number(state.xp) || 0;
    const bestStreak = Number(state.bestStreak) || 0;

    const inkGrades = (state.cupheadWorld?.grades && typeof state.cupheadWorld.grades === 'object')
      ? state.cupheadWorld.grades
      : {};
    const inkCleared = Object.keys(inkGrades).length;
    const inkSecret = Boolean(state.cupheadWorld?.secretCleared || inkGrades.secret);

    const kartTrophies = (state.kart3d?.trophies && typeof state.kart3d.trophies === 'object')
      ? state.kart3d.trophies
      : {};
    const kartTrophiesCount = Object.keys(kartTrophies).length;

    const tq = state.teacherQuizStats && typeof state.teacherQuizStats === 'object'
      ? state.teacherQuizStats
      : null;

    // Motor Pedagógico Adaptativo: 6 Pilares OCDE / PISA + Evidencia Pre-Test vs. Post-Test
    const adaptive = (state.adaptive && typeof state.adaptive === 'object') ? state.adaptive : {};
    const adPillars = (adaptive.pillars && typeof adaptive.pillars === 'object') ? adaptive.pillars : {};
    const firstTrySet = new Set(firstTryArr.map(Number));
    const oecdScores = {};
    OECD_PILLARS.forEach(p => {
      const stP = adPillars[p.key] || { correct: 0, errors: 0 };
      const doneLvls = p.levels.filter(id => completedSet.has(id));
      const lvlPct = p.levels.length > 0 ? Math.round((doneLvls.length / p.levels.length) * 100) : 0;
      const ftCount = doneLvls.filter(id => firstTrySet.has(id)).length;
      const totAtt = (Number(stP.correct) || 0) + (Number(stP.errors) || 0);
      let sc = 0;
      if (totAtt > 0) {
        const liveAcc = Math.round(((Number(stP.correct) || 0) / totAtt) * 100);
        sc = doneLvls.length > 0
          ? Math.round(liveAcc * 0.65 + Math.min(100, lvlPct + (ftCount > 0 ? 15 : 0)) * 0.35)
          : liveAcc;
      } else if (doneLvls.length > 0) {
        const ftRatio = Math.round((ftCount / doneLvls.length) * 100);
        sc = Math.round(lvlPct * 0.65 + ftRatio * 0.35);
      } else if (adaptive.postTest?.byPillar && typeof adaptive.postTest.byPillar[p.key] === 'number') {
        sc = adaptive.postTest.byPillar[p.key];
      } else if (adaptive.preTest?.byPillar && typeof adaptive.preTest.byPillar[p.key] === 'number') {
        sc = adaptive.preTest.byPillar[p.key];
      }
      oecdScores[p.key] = Math.max(0, Math.min(100, sc));
    });
    const weakestPillarObj = [...OECD_PILLARS].sort((a, b) => oecdScores[a.key] - oecdScores[b.key])[0];
    const preTestPct = adaptive.preTest && typeof adaptive.preTest.pct === 'number' ? adaptive.preTest.pct : null;
    const postTestPct = adaptive.postTest && typeof adaptive.postTest.pct === 'number' ? adaptive.postTest.pct : null;
    const gainPct = (preTestPct !== null && postTestPct !== null) ? (postTestPct - preTestPct) : null;

    // Calificación sugerida (0 a 10) combinando avance (45%), exámenes (35%) y precisión (20%)
    const examPart = examAvg !== null ? examAvg : (progressPct / 10);
    const accPart = firstTryPct !== null ? (firstTryPct / 10) : (progressPct / 10);
    const suggestedGrade = completedCount === 0 && examScores.length === 0
      ? null
      : Number(Math.min(10, Math.max(5, ((progressPct / 10) * 0.45) + (examPart * 0.35) + (accPart * 0.2))).toFixed(1));

    return {
      completedCount,
      progressPct,
      worldPcts,
      unlockedWorlds,
      examsPassed,
      examAvg,
      exams,
      firstTryPct,
      coins,
      bankBalance,
      xp,
      bestStreak,
      inkGrades,
      inkCleared,
      inkSecret,
      kartTrophies,
      kartTrophiesCount,
      tq,
      oecdScores,
      weakestPillar: weakestPillarObj ? weakestPillarObj.label : 'Necesidades vs. Deseos',
      preTestPct,
      postTestPct,
      gainPct,
      trainingsCompleted: Number(adaptive.trainingsCompleted) || 0,
      suggestedGrade,
      txCount: Array.isArray(state.transactionHistory) ? state.transactionHistory.length : 0
    };
  }

  function getUnifiedRoster() {
    const list = [];
    for (let s = 1; s <= 4; s++) {
      const slotObj = syncData.slots?.[String(s)];
      if (slotObj && slotObj.hasData) {
        list.push({
          id: `local-${s}`,
          source: 'local',
          sourceLabel: `Esta PC · Perfil ${s}`,
          slot: s,
          isActiveSlot: syncData.activeSlot === s,
          name: slotObj.playerName || `Alumno ${s}`,
          updatedAt: syncData.updatedAt,
          gameState: slotObj.gameState || {},
          metrics: computeStudentMetrics(slotObj.gameState)
        });
      }
    }

    (store.importedStudents || []).forEach(imp => {
      list.push({
        id: imp.id,
        source: 'import',
        sourceLabel: imp.sourceFile ? `Importado (${imp.sourceFile})` : 'Importado (.json)',
        slot: null,
        isActiveSlot: false,
        name: imp.name || 'Alumno importado',
        updatedAt: imp.importedAt || null,
        gameState: imp.gameState || {},
        metrics: computeStudentMetrics(imp.gameState)
      });
    });

    return list;
  }

  function computeClassroomSummary(roster) {
    const total = roster.length;
    const localCount = roster.filter(s => s.source === 'local').length;
    const importCount = roster.filter(s => s.source === 'import').length;

    const avgProgress = total > 0
      ? Math.round(roster.reduce((acc, s) => acc + s.metrics.progressPct, 0) / total)
      : 0;
    const avgLevels = total > 0
      ? (roster.reduce((acc, s) => acc + s.metrics.completedCount, 0) / total).toFixed(1)
      : '0.0';

    const withExams = roster.filter(s => s.metrics.examAvg !== null);
    const avgExam = withExams.length > 0
      ? (withExams.reduce((acc, s) => acc + s.metrics.examAvg, 0) / withExams.length).toFixed(1)
      : '—';
    const totalExamsPassed = roster.reduce((acc, s) => acc + s.metrics.examsPassed, 0);

    const withAcc = roster.filter(s => s.metrics.firstTryPct !== null);
    const avgAcc = withAcc.length > 0
      ? Math.round(withAcc.reduce((acc, s) => acc + s.metrics.firstTryPct, 0) / withAcc.length) + '%'
      : '—';

    const domains = [];
    for (let w = 1; w <= 5; w++) {
      const pct = total > 0
        ? Math.round(roster.reduce((acc, s) => acc + s.metrics.worldPcts[w], 0) / total)
        : 0;
      domains.push({ label: WORLD_NAMES[w], pct });
    }
    const examMasteryPct = total > 0
      ? Math.round(roster.reduce((acc, s) => acc + ((s.metrics.examsPassed / 5) * 100), 0) / total)
      : 0;
    domains.push({ label: 'Exámenes Finales Aprobados (5 Mundos)', pct: examMasteryPct });

    const oecdPillars = OECD_PILLARS.map(p => ({
      ...p,
      score: total > 0
        ? Math.round(roster.reduce((acc, s) => acc + (s.metrics.oecdScores?.[p.key] || 0), 0) / total)
        : 0
    }));
    const weakestClassPillar = [...oecdPillars].sort((a, b) => a.score - b.score)[0] || oecdPillars[0];

    const withPre = roster.filter(s => s.metrics.preTestPct !== null);
    const withPost = roster.filter(s => s.metrics.postTestPct !== null);
    const withGain = roster.filter(s => s.metrics.gainPct !== null);
    const avgPrePct = withPre.length > 0 ? Math.round(withPre.reduce((a, s) => a + s.metrics.preTestPct, 0) / withPre.length) : null;
    const avgPostPct = withPost.length > 0 ? Math.round(withPost.reduce((a, s) => a + s.metrics.postTestPct, 0) / withPost.length) : null;
    const avgGainPct = withGain.length > 0 ? Math.round(withGain.reduce((a, s) => a + s.metrics.gainPct, 0) / withGain.length) : null;

    return {
      total,
      localCount,
      importCount,
      avgProgress,
      avgLevels,
      avgExam,
      totalExamsPassed,
      avgAcc,
      domains,
      oecdPillars,
      weakestClassPillar,
      preCount: withPre.length,
      postCount: withPost.length,
      avgPrePct,
      avgPostPct,
      avgGainPct
    };
  }

  function buildOecdRadarSvg(pillars, size = 250) {
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.27;
    const n = pillars.length;
    const pt = (i, pct) => {
      const a = (-Math.PI / 2) + (i * Math.PI * 2 / n);
      const r = (Math.max(8, pct) / 100) * maxR;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    };
    const rings = [25, 50, 75, 100].map(lvl => {
      const pts = pillars.map((_, i) => pt(i, lvl).map(v => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="1"/>`;
    }).join('');
    const spokes = pillars.map((_, i) => {
      const [x, y] = pt(i, 100);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>`;
    }).join('');
    const dataPts = pillars.map((p, i) => pt(i, p.score).map(v => v.toFixed(1)).join(',')).join(' ');
    const dots = pillars.map((p, i) => {
      const [x, y] = pt(i, p.score);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${p.color}" stroke="#0f172a" stroke-width="1.5"/>`;
    }).join('');
    const labels = pillars.map((p, i) => {
      const a = (-Math.PI / 2) + (i * Math.PI * 2 / n);
      const lr = maxR + 16;
      const x = cx + Math.cos(a) * lr;
      const y = cy + Math.sin(a) * lr;
      const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
      const dy = Math.sin(a) < -0.5 ? -6 : (Math.sin(a) > 0.5 ? 9 : 0);
      return `<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}" fill="#e2e8f0" font-size="11" font-weight="700">${esc(p.shortLabel)}</text><text x="${x.toFixed(1)}" y="${(y + dy + 12).toFixed(1)}" text-anchor="${anchor}" fill="#38bdf8" font-size="10.5" font-weight="800">${p.score}%</text>`;
    }).join('');
    return `<svg viewBox="-46 -6 ${size + 92} ${size + 12}" width="${size}" height="${Math.round(size * 0.85)}" style="max-width:100%;height:auto;display:block;margin:0 auto;">${rings}${spokes}<polygon points="${dataPts}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.4"/>${dots}${labels}</svg>`;
  }

  // ============================================================================
  // PANTALLA DE PIN (7777 PREDETERMINADO)
  // ============================================================================
  function renderPinDots(isError = false) {
    const dots = document.querySelectorAll('#pin-dots .pin-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('is-filled', i < pinBuffer.length);
      d.classList.toggle('is-err', isError);
    });
  }

  function tryUnlockPin() {
    if (pinBuffer.length < 4) {
      document.getElementById('pin-msg').textContent = 'Ingresa los 4 dígitos de tu PIN.';
      return;
    }
    if (pinBuffer === store.pin) {
      unlocked = true;
      pinBuffer = '';
      document.getElementById('pin-msg').textContent = '';
      document.getElementById('pin-screen').classList.add('hidden');
      document.getElementById('app-shell').classList.remove('hidden');
      renderCurrentView();
      startLivePolling();
    } else {
      const card = document.getElementById('pin-card');
      renderPinDots(true);
      document.getElementById('pin-msg').textContent = 'PIN incorrecto. Intenta nuevamente.';
      card.classList.remove('is-shake');
      void card.offsetWidth;
      card.classList.add('is-shake');
      setTimeout(() => {
        pinBuffer = '';
        renderPinDots(false);
      }, 420);
    }
  }

  function pushPinDigit(digit) {
    if (unlocked) return;
    if (pinBuffer.length >= 4) return;
    pinBuffer += digit;
    document.getElementById('pin-msg').textContent = '';
    renderPinDots(false);
    if (pinBuffer.length === 4) {
      setTimeout(tryUnlockPin, 110);
    }
  }

  function lockConsole() {
    unlocked = false;
    pinBuffer = '';
    renderPinDots(false);
    document.getElementById('pin-msg').textContent = '';
    document.getElementById('app-shell').classList.add('hidden');
    document.getElementById('pin-screen').classList.remove('hidden');
    if (pollHandle) {
      clearInterval(pollHandle);
      pollHandle = null;
    }
  }

  function startLivePolling() {
    if (pollHandle) clearInterval(pollHandle);
    pollHandle = setInterval(async () => {
      if (!unlocked) return;
      const prevTs = syncData.updatedAt;
      const sy = await apiGet('/api/classroom-sync', LS_SYNC_KEY);
      if (sy && typeof sy === 'object') {
        syncData = {
          updatedAt: sy.updatedAt || null,
          activeSlot: Number(sy.activeSlot) || 1,
          demoActive: Boolean(sy.demoActive),
          slots: (sy.slots && typeof sy.slots === 'object') ? sy.slots : {}
        };
        updateTopbarIndicators();
        if (syncData.updatedAt !== prevTs && (currentView === 'dashboard' || currentView === 'reports')) {
          renderCurrentView();
        }
      }
    }, 4000);
  }

  // ============================================================================
  // IMPORTADOR MULTI-JSON DE RESPALDOS DE LABORATORIO
  // ============================================================================
  async function handleJsonFilesImport(fileList) {
    const files = Array.from(fileList || []).filter(f => f.name.toLowerCase().endsWith('.json'));
    if (files.length === 0) {
      showToast('Selecciona uno o más archivos .json exportados desde Aventura Financiera.');
      return;
    }

    let added = 0;
    let updated = 0;
    const nowIso = new Date().toISOString();

    for (const file of files) {
      try {
        const raw = (await file.text()).replace(/^\uFEFF/, '').trim();
        const data = JSON.parse(raw);
        const records = [];

        if (data.allSlots && typeof data.allSlots === 'object') {
          Object.entries(data.allSlots).forEach(([slotKey, slotVal]) => {
            if (slotVal && slotVal.gameState && typeof slotVal.gameState === 'object') {
              const nm = String(slotVal.playerName || `Alumno ${slotKey}`).trim();
              records.push({
                id: `imp_${file.name}_s${slotKey}_${nm.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
                name: nm,
                sourceFile: file.name,
                importedAt: nowIso,
                gameState: slotVal.gameState
              });
            }
          });
        }

        if (records.length === 0) {
          const gs = (data && data.gameState && typeof data.gameState === 'object')
            ? data.gameState
            : (data && typeof data.coins === 'number' ? data : null);
          if (gs) {
            const nm = String(data.playerName || gs.playerName || file.name.replace(/\.json$/i, '')).trim();
            records.push({
              id: `imp_${file.name}_${nm.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
              name: nm,
              sourceFile: file.name,
              importedAt: nowIso,
              gameState: gs
            });
          }
        }

        records.forEach(rec => {
          const idx = store.importedStudents.findIndex(x => x.id === rec.id);
          if (idx >= 0) {
            store.importedStudents[idx] = rec;
            updated++;
          } else {
            store.importedStudents.push(rec);
            added++;
          }
        });
      } catch (_) {}
    }

    await saveStore();
    renderCurrentView();
    showToast(`Importación completa: ${added} alumno(s) agregado(s), ${updated} actualizado(s).`);
  }

  // ============================================================================
  // EXPORTACIÓN A EXCEL (.CSV UTF-8 CON BOM)
  // ============================================================================
  function csvCell(val) {
    const s = String(val ?? '');
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportGradesCsv() {
    const roster = getUnifiedRoster();
    const headers = [
      'Escuela', 'Docente', 'Grupo', 'Alumno', 'Origen',
      'Islas Completadas (de 35)', 'Avance (%)', 'Mundos Desbloqueados',
      'Exámenes Aprobados (de 5)', 'Promedio Exámenes (0-10)',
      'Precisión 1er Intento (%)', 'Calificación Sugerida (0-10)',
      'Pre-Test (%)', 'Post-Test (%)', 'Mejora Pre->Post (%)', 'Pilar a Reforzar (OCDE)',
      'OCDE: Prioridades (%)', 'OCDE: Presupuesto (%)', 'OCDE: Consumo (%)',
      'OCDE: Emprendimiento (%)', 'OCDE: Inversión (%)', 'OCDE: Seguridad (%)',
      'Monedas', 'Banco Pigcoin', 'Isla Tinta (Niveles)', 'Kart 3D (Trofeos)',
      'Reto del Maestro'
    ];

    const rows = [headers.map(csvCell).join(',')];
    roster.forEach(s => {
      const m = s.metrics;
      const tqTxt = m.tq ? `${m.tq.lastScore}/${m.tq.lastTotal} (${m.tq.bestPct}%)` : 'Pendiente';
      rows.push([
        store.meta.school,
        store.meta.teacher,
        store.meta.group,
        s.name,
        s.sourceLabel,
        m.completedCount,
        m.progressPct,
        m.unlockedWorlds,
        m.examsPassed,
        m.examAvg ?? 'S/E',
        m.firstTryPct ?? 'S/E',
        m.suggestedGrade ?? 'S/E',
        m.preTestPct !== null ? m.preTestPct : 'Pendiente',
        m.postTestPct !== null ? m.postTestPct : 'Pendiente',
        m.gainPct !== null ? (m.gainPct >= 0 ? `+${m.gainPct}` : `${m.gainPct}`) : 'S/E',
        m.weakestPillar || '—',
        m.oecdScores?.necesidades ?? 0,
        m.oecdScores?.presupuesto ?? 0,
        m.oecdScores?.consumo ?? 0,
        m.oecdScores?.emprendimiento ?? 0,
        m.oecdScores?.inversion ?? 0,
        m.oecdScores?.seguridad ?? 0,
        m.coins,
        m.bankBalance,
        m.inkCleared,
        m.kartTrophiesCount,
        tqTxt
      ].map(csvCell).join(','));
    });

    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeGroup = (store.meta.group || 'Grupo').replace(/[^a-zA-Z0-9_-]/g, '_');
    a.href = url;
    a.download = `Calificaciones_Aventura_Financiera_${safeGroup}_${todayIsoDate()}.csv`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
    showToast('Archivo Excel (.CSV) descargado correctamente.');
  }

  // ============================================================================
  // MODAL DE EXPEDIENTE INDIVIDUAL DEL ALUMNO
  // ============================================================================
  function openStudentModal(studentId) {
    const roster = getUnifiedRoster();
    const st = roster.find(x => x.id === studentId);
    if (!st) return;
    const m = st.metrics;
    const modal = document.getElementById('student-modal');
    const box = document.getElementById('student-modal-box');

    const worldRows = [1, 2, 3, 4, 5].map(w => {
      const ex = m.exams[w] || m.exams[String(w)];
      const exLabel = ex
        ? `${ex.bestScore ?? ex.score ?? 0}/${ex.total ?? 10} (${ex.passed ? 'Aprobado' : 'En curso'})`
        : 'Sin presentar';
      return `
        <div class="domain-row">
          <div class="domain-top">
            <span>${esc(WORLD_NAMES[w])}</span>
            <strong>${m.worldPcts[w]}% · Examen: ${esc(exLabel)}</strong>
          </div>
          <div class="domain-track"><div class="domain-fill" style="width:${m.worldPcts[w]}%;"></div></div>
        </div>
      `;
    }).join('');

    box.innerHTML = `
      <div class="panel-head" style="margin-bottom:16px;">
        <div>
          <span class="tag-badge ${st.source === 'local' ? 'tag-local' : 'tag-import'}">${esc(st.sourceLabel)}</span>
          <h3 style="margin-top:6px;font-size:1.35rem;">Expediente de ${esc(st.name)}</h3>
          <small>Última actualización: ${esc(formatDateShort(st.updatedAt))}</small>
        </div>
        <button type="button" id="btn-close-modal" class="t-btn t-btn-ghost t-btn-sm">Cerrar</button>
      </div>

      <div class="kpi-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:16px;">
        <div class="kpi-card" style="padding:12px;">
          <div class="kpi-label">Avance</div>
          <div class="kpi-value" style="font-size:1.45rem;">${m.progressPct}%</div>
          <div class="kpi-sub">${m.completedCount} / ${TOTAL_LEVELS} islas</div>
        </div>
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#22c55e,#10b981);padding:12px;">
          <div class="kpi-label">Exámenes</div>
          <div class="kpi-value" style="font-size:1.45rem;">${m.examAvg ?? '—'}</div>
          <div class="kpi-sub">${m.examsPassed} de 5 aprobados</div>
        </div>
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#facc15,#f97316);padding:12px;">
          <div class="kpi-label">Economía</div>
          <div class="kpi-value" style="font-size:1.45rem;">$${m.coins}</div>
          <div class="kpi-sub">Banco: $${m.bankBalance} · XP: ${m.xp}</div>
        </div>
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#f97316,#ec4899);padding:12px;">
          <div class="kpi-label">Precisión</div>
          <div class="kpi-value" style="font-size:1.45rem;">${m.firstTryPct !== null ? m.firstTryPct + '%' : '—'}</div>
          <div class="kpi-sub">Mejor racha: ${m.bestStreak}</div>
        </div>
      </div>

      <h4 style="margin:0 0 10px;font-family:var(--t-font-display);letter-spacing:0.04em;color:#7dd3fc;">DOMINIO POR MUNDO Y EXAMEN FINAL</h4>
      <div class="domain-grid" style="grid-template-columns:1fr;gap:10px;margin-bottom:16px;">
        ${worldRows}
      </div>

      <div class="domain-grid" style="gap:10px;margin-bottom:16px;">
        <div class="domain-row">
          <div class="domain-top"><span>Evidencia Pre-Test vs. Post-Test</span><strong>${m.preTestPct !== null ? `${m.preTestPct}% → ${m.postTestPct !== null ? m.postTestPct + '%' : 'Pendiente'}` : 'Sin aplicar'}</strong></div>
          <small style="color:#94a3b8;">${m.gainPct !== null ? `Mejora demostrada: ${m.gainPct >= 0 ? '+' : ''}${m.gainPct}% · ` : ''}Pilar OCDE sugerido a reforzar: <strong style="color:#fb923c;">${esc(m.weakestPillar)}</strong></small>
        </div>
        <div class="domain-row">
          <div class="domain-top"><span>Isla Tinta &amp; Kart 3D &amp; Reto Maestro</span><strong>${m.inkCleared}/7 Tinta · ${m.kartTrophiesCount}/3 Kart</strong></div>
          <small style="color:#94a3b8;">Reto del Maestro: ${m.tq ? `${m.tq.lastScore}/${m.tq.lastTotal} (Mejor ${m.tq.bestPct}%)` : 'Sin presentar'} · Refuerzos IA: ${m.trainingsCompleted || 0}</small>
        </div>
      </div>

      ${st.source === 'local' ? `
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;border-top:1px solid rgba(148,163,184,0.18);padding-top:14px;">
          <button type="button" class="t-btn t-btn-gold t-btn-sm" id="modal-grant-50">Premiar +50 Monedas</button>
          <button type="button" class="t-btn t-btn-primary t-btn-sm" id="modal-rename-slot">Renombrar Alumno</button>
          <button type="button" class="t-btn t-btn-danger t-btn-sm" id="modal-reset-slot">Reiniciar Espacio ${st.slot}</button>
        </div>
      ` : ''}
    `;

    modal.classList.remove('hidden');
    box.querySelector('#btn-close-modal').onclick = () => modal.classList.add('hidden');
    modal.onclick = (e) => { if (e.target === modal) modal.classList.add('hidden'); };

    const gBtn = box.querySelector('#modal-grant-50');
    if (gBtn) {
      gBtn.onclick = async () => {
        await enqueueGameCommand({ type: 'grant_coins', slot: st.slot, amount: 50, reason: 'Premio del Maestro' });
        showToast(`Premio de +50 monedas enviado a ${st.name}. Se aplicará en segundos.`);
      };
    }

    const rBtn = box.querySelector('#modal-rename-slot');
    if (rBtn) {
      rBtn.onclick = async () => {
        const nextName = window.prompt('Nuevo nombre del alumno para este perfil:', st.name);
        if (nextName && nextName.trim()) {
          await enqueueGameCommand({ type: 'rename_slot', slot: st.slot, name: nextName.trim() });
          showToast(`Cambio de nombre a "${nextName.trim()}" enviado al juego.`);
          modal.classList.add('hidden');
        }
      };
    }

    const dBtn = box.querySelector('#modal-reset-slot');
    if (dBtn) {
      dBtn.onclick = async () => {
        if (window.confirm(`¿Seguro que deseas reiniciar el Perfil ${st.slot} (${st.name}) en Aventura_Financiera.exe? Esta acción limpiará su progreso actual.`)) {
          await enqueueGameCommand({ type: 'reset_slot', slot: st.slot });
          showToast(`Orden de reinicio enviada para el Perfil ${st.slot}.`);
          modal.classList.add('hidden');
        }
      };
    }
  }

  // ============================================================================
  // RENDERIZADO DE LAS 6 VISTAS PRINCIPALES
  // ============================================================================
  function renderDashboardView(container) {
    const roster = getUnifiedRoster();
    const summary = computeClassroomSummary(roster);
    const filtered = roster.filter(s => {
      if (sourceFilter !== 'all' && s.source !== sourceFilter) return false;
      if (searchFilter && !s.name.toLowerCase().includes(searchFilter.toLowerCase())) return false;
      return true;
    });

    const rowsHtml = filtered.length > 0
      ? filtered.map(s => {
          const m = s.metrics;
          const extras = [];
          if (m.inkCleared > 0) extras.push(`Tinta ${m.inkCleared}/7`);
          if (m.kartTrophiesCount > 0) extras.push(`Kart ${m.kartTrophiesCount}/3`);
          if (m.tq) extras.push(`Reto ${m.tq.lastScore}/${m.tq.lastTotal}`);
          return `
            <tr>
              <td>
                <strong>${esc(s.name)}</strong>
                ${s.isActiveSlot ? '<span class="tag-badge tag-green" style="margin-left:6px;">Activo</span>' : ''}
              </td>
              <td><span class="tag-badge ${s.source === 'local' ? 'tag-local' : 'tag-import'}">${esc(s.sourceLabel)}</span></td>
              <td>
                <span class="prog-bar-mini"><i style="width:${m.progressPct}%"></i></span>
                <strong>${m.progressPct}%</strong> <small style="color:#94a3b8;">(${m.completedCount}/35)</small>
              </td>
              <td>${m.examAvg !== null ? `<span class="tag-badge tag-gold">${m.examAvg} / 10</span>` : '<span style="color:#64748b;">Sin examen</span>'}</td>
              <td>${m.firstTryPct !== null ? `${m.firstTryPct}%` : '—'}</td>
              <td style="font-weight:800;color:#fef08a;">$${m.coins}</td>
              <td><small style="color:#cbd5e1;">${extras.length ? esc(extras.join(' · ')) : 'En curso'}</small></td>
              <td style="white-space:nowrap;">
                <div style="display:inline-flex;gap:6px;flex-wrap:nowrap;">
                  <button type="button" class="t-btn t-btn-primary t-btn-sm" data-open-student="${esc(s.id)}">Expediente</button>
                  ${s.source === 'local'
                    ? `<button type="button" class="t-btn t-btn-gold t-btn-sm" data-grant-slot="${s.slot}" data-grant-name="${esc(s.name)}">+50</button>`
                    : `<button type="button" class="t-btn t-btn-danger t-btn-sm" data-remove-imp="${esc(s.id)}">Quitar</button>`}
                </div>
              </td>
            </tr>
          `;
        }).join('')
      : `
        <tr>
          <td colspan="8" style="text-align:center;padding:28px;color:#94a3b8;">
            Aún no hay alumnos registrados con este filtro. Abre <strong>Aventura_Financiera.exe</strong> para sincronizar los 4 perfiles locales en tiempo real o arrastra respaldos <code>.json</code> abajo.
          </td>
        </tr>
      `;

    const domainsHtml = summary.domains.map(d => {
      const badgeClass = d.pct >= 80 ? 'tag-green' : (d.pct >= 45 ? 'tag-gold' : 'tag-import');
      const badgeTxt = d.pct >= 80 ? 'Dominado' : (d.pct >= 45 ? 'En progreso' : 'Reforzar');
      return `
        <div class="domain-row">
          <div class="domain-top">
            <span>${esc(d.label)}</span>
            <span><span class="tag-badge ${badgeClass}" style="margin-right:6px;">${badgeTxt}</span><strong>${d.pct}%</strong></span>
          </div>
          <div class="domain-track"><div class="domain-fill" style="width:${d.pct}%;"></div></div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#38bdf8,#2563eb);">
          <div class="kpi-label">Alumnos en Lista</div>
          <div class="kpi-value">${summary.total}</div>
          <div class="kpi-sub">${summary.localCount} locales en vivo · ${summary.importCount} importados</div>
        </div>
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#22c55e,#14b8a6);">
          <div class="kpi-label">Avance Promedio</div>
          <div class="kpi-value">${summary.avgProgress}%</div>
          <div class="kpi-sub">${summary.avgLevels} de 35 islas por alumno</div>
        </div>
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#facc15,#f97316);">
          <div class="kpi-label">Promedio Exámenes</div>
          <div class="kpi-value">${summary.avgExam}</div>
          <div class="kpi-sub">${summary.totalExamsPassed} exámenes finales aprobados</div>
        </div>
        <div class="kpi-card" style="--kc:linear-gradient(90deg,#f97316,#ef4444);">
          <div class="kpi-label">Precisión 1.er Intento</div>
          <div class="kpi-value">${summary.avgAcc}</div>
          <div class="kpi-sub">Respuestas correctas al primer intento</div>
        </div>
      </div>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Lista Unificada del Aula</h3>
            <small>${esc(store.meta.school)} · ${esc(store.meta.group)} · Docente: ${esc(store.meta.teacher)}</small>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="roster-search" type="search" placeholder="Buscar alumno..." value="${esc(searchFilter)}" style="padding:8px 12px;border-radius:10px;background:#050d1e;border:1.5px solid rgba(125,211,252,0.3);color:#fff;font-size:0.84rem;min-width:170px;">
            <select id="roster-source" style="padding:8px 10px;border-radius:10px;background:#050d1e;border:1.5px solid rgba(125,211,252,0.3);color:#fff;font-size:0.84rem;">
              <option value="all" ${sourceFilter === 'all' ? 'selected' : ''}>Todos los alumnos</option>
              <option value="local" ${sourceFilter === 'local' ? 'selected' : ''}>Esta PC (En vivo)</option>
              <option value="import" ${sourceFilter === 'import' ? 'selected' : ''}>Importados (.json)</option>
            </select>
            <button type="button" id="dash-export-csv" class="t-btn t-btn-green t-btn-sm">Exportar Excel</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="student-table">
            <thead>
              <tr>
                <th>Alumno</th>
                <th>Origen</th>
                <th>Avance (35 islas)</th>
                <th>Exámenes</th>
                <th>Precisión</th>
                <th>Monedas</th>
                <th>Retos Extra</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Evidencia Científica de Impacto (Pre-Test vs. Post-Test) &amp; Radar OCDE / PISA</h3>
            <small>Evaluación grupal en los 6 pilares OCDE/PISA y avance medible antes y después del juego</small>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag-badge ${teacherConfig.diagnosticEnabled ? 'tag-green' : 'tag-import'}">
              Diagnóstico en Menú: ${teacherConfig.diagnosticEnabled ? 'ACTIVO' : 'INACTIVO'}
            </span>
            <button type="button" id="dash-toggle-diag" class="t-btn ${teacherConfig.diagnosticEnabled ? 't-btn-ghost' : 't-btn-primary'} t-btn-sm">
              ${teacherConfig.diagnosticEnabled ? 'Ocultar del Menú' : 'Activar Diagnóstico en Menú'}
            </button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:minmax(230px,280px) 1fr;gap:18px;align-items:center;">
          <div style="background:rgba(5,13,30,0.65);border:1px solid rgba(56,189,248,0.28);border-radius:16px;padding:10px;">
            ${buildOecdRadarSvg(summary.oecdPillars, 250)}
          </div>
          <div>
            <div class="kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px;">
              <div class="kpi-card" style="padding:12px;">
                <div class="kpi-label">Pre-Test Grupal</div>
                <div class="kpi-value" style="font-size:1.5rem;">${summary.avgPrePct !== null ? summary.avgPrePct + '%' : '—'}</div>
                <div class="kpi-sub">${summary.preCount} alumno(s) evaluados</div>
              </div>
              <div class="kpi-card" style="--kc:linear-gradient(90deg,#38bdf8,#0284c7);padding:12px;">
                <div class="kpi-label">Post-Test Grupal</div>
                <div class="kpi-value" style="font-size:1.5rem;">${summary.avgPostPct !== null ? summary.avgPostPct + '%' : '—'}</div>
                <div class="kpi-sub">${summary.postCount} alumno(s) evaluados</div>
              </div>
              <div class="kpi-card" style="--kc:linear-gradient(90deg,#22c55e,#10b981);padding:12px;">
                <div class="kpi-label">Mejora Científica</div>
                <div class="kpi-value" style="font-size:1.5rem;color:#86efac;">${summary.avgGainPct !== null ? ((summary.avgGainPct >= 0 ? '+' : '') + summary.avgGainPct + '%') : '—'}</div>
                <div class="kpi-sub">Incremento neto Pre → Post</div>
              </div>
            </div>
            <div class="domain-row" style="border-color:rgba(251,146,60,0.45);background:rgba(249,115,22,0.08);">
              <div class="domain-top">
                <span>🎯 Alerta del Motor Adaptativo · Pilar a Reforzar en Clase</span>
                <strong style="color:#fdba74;">${esc(summary.weakestClassPillar.label)} (${summary.weakestClassPillar.score}%)</strong>
              </div>
              <small style="color:#cbd5e1;line-height:1.45;">
                Los alumnos pueden practicar este punto débil con 1 clic en su perfil (<em>Entrenamiento Adaptativo</em>), y tú puedes activar el Diagnóstico Pre/Post en el Menú del juego cuando desees medir su avance.
              </small>
            </div>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Dominio Grupal por Área Financiera</h3>
            <small>Identifica qué tema reforzar en la siguiente clase según el rendimiento del grupo</small>
          </div>
        </div>
        <div class="domain-grid">${domainsHtml}</div>
      </section>

      <section class="panel no-print">
        <div class="panel-head">
          <div>
            <h3>Consolidar Respaldos de Otras Computadoras (.json)</h3>
            <small>Reúne los archivos exportados desde las computadoras del laboratorio en una sola lista de calificaciones</small>
          </div>
        </div>
        <div id="json-dropzone" class="dropzone" tabindex="0">
          <strong style="display:block;font-family:var(--t-font-display);font-size:1rem;color:#fef08a;margin-bottom:4px;">Arrastra aquí uno o varios archivos .json o haz clic para seleccionarlos</strong>
          <small style="color:#cbd5e1;">Compatible con respaldos individuales y respaldos completos de 4 perfiles de Aventura_Financiera.exe</small>
          <input id="json-file-input" type="file" accept=".json" multiple class="hidden">
        </div>
      </section>
    `;

    container.querySelector('#roster-search').oninput = (e) => {
      const pos = e.target.selectionStart || e.target.value.length;
      searchFilter = e.target.value;
      renderDashboardView(container);
      const nextInput = container.querySelector('#roster-search');
      if (nextInput) {
        nextInput.focus();
        try { nextInput.setSelectionRange(pos, pos); } catch (_) {}
      }
    };
    container.querySelector('#roster-source').onchange = (e) => {
      sourceFilter = e.target.value;
      renderDashboardView(container);
    };
    container.querySelector('#dash-export-csv').onclick = exportGradesCsv;
    const dashToggleDiag = container.querySelector('#dash-toggle-diag');
    if (dashToggleDiag) {
      dashToggleDiag.onclick = async () => {
        teacherConfig.diagnosticEnabled = !teacherConfig.diagnosticEnabled;
        await saveConfig();
        renderDashboardView(container);
        showToast(teacherConfig.diagnosticEnabled
          ? 'Diagnóstico Pre/Post ACTIVADO en el Menú de Aventura_Financiera.exe.'
          : 'Diagnóstico Pre/Post ocultado del Menú del juego.');
      };
    }

    container.querySelectorAll('[data-open-student]').forEach(btn => {
      btn.onclick = () => openStudentModal(btn.dataset.openStudent);
    });
    container.querySelectorAll('[data-grant-slot]').forEach(btn => {
      btn.onclick = async () => {
        const slot = Number(btn.dataset.grantSlot);
        const name = btn.dataset.grantName;
        await enqueueGameCommand({ type: 'grant_coins', slot, amount: 50, reason: 'Premio del Maestro' });
        showToast(`+50 monedas enviadas a ${name} (Perfil ${slot}).`);
      };
    });
    container.querySelectorAll('[data-remove-imp]').forEach(btn => {
      btn.onclick = async () => {
        const id = btn.dataset.removeImp;
        store.importedStudents = store.importedStudents.filter(x => x.id !== id);
        await saveStore();
        renderDashboardView(container);
        showToast('Registro importado eliminado de la lista.');
      };
    });

    const dz = container.querySelector('#json-dropzone');
    const fi = container.querySelector('#json-file-input');
    dz.onclick = () => fi.click();
    fi.onchange = (e) => handleJsonFilesImport(e.target.files);
    dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('is-over'); };
    dz.ondragleave = () => dz.classList.remove('is-over');
    dz.ondrop = (e) => {
      e.preventDefault();
      dz.classList.remove('is-over');
      handleJsonFilesImport(e.dataTransfer.files);
    };
  }

  function renderReportsView(container) {
    const roster = getUnifiedRoster();
    const summary = computeClassroomSummary(roster);

    const tableRows = roster.length > 0
      ? roster.map((s, idx) => {
          const m = s.metrics;
          const diagCell = m.preTestPct !== null
            ? `${m.preTestPct}% → ${m.postTestPct !== null ? `${m.postTestPct}% (${m.gainPct >= 0 ? '+' : ''}${m.gainPct}%)` : 'Pend.'}`
            : 'Sin aplicar';
          return `
            <tr>
              <td>${idx + 1}</td>
              <td><strong>${esc(s.name)}</strong></td>
              <td>${m.completedCount} / 35 (${m.progressPct}%)</td>
              <td>${m.examsPassed} / 5 (${m.examAvg ?? 'S/E'})</td>
              <td>${m.firstTryPct !== null ? m.firstTryPct + '%' : 'S/E'}</td>
              <td>${diagCell}</td>
              <td>${m.tq ? `${m.tq.lastScore}/${m.tq.lastTotal}` : 'Pendiente'}</td>
              <td><strong>${m.suggestedGrade ?? '—'}</strong></td>
            </tr>
          `;
        }).join('')
      : `<tr><td colspan="8" style="text-align:center;padding:22px;color:#94a3b8;">No hay alumnos en la lista todavía.</td></tr>`;

    container.innerHTML = `
      <section class="panel no-print">
        <div class="panel-head">
          <div>
            <h3>Encabezado Oficial del Reporte</h3>
            <small>Estos datos aparecen en el archivo de Excel y en la boleta impresa en PDF</small>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" id="rep-export-csv" class="t-btn t-btn-green">Descargar Excel (.CSV)</button>
            <button type="button" id="rep-print-pdf" class="t-btn t-btn-gold">Imprimir / Guardar PDF</button>
          </div>
        </div>
        <div class="form-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">
          <div class="field">
            <label for="rep-school">Escuela / Institución</label>
            <input id="rep-school" type="text" value="${esc(store.meta.school)}">
          </div>
          <div class="field">
            <label for="rep-teacher">Docente Responsable</label>
            <input id="rep-teacher" type="text" value="${esc(store.meta.teacher)}">
          </div>
          <div class="field">
            <label for="rep-group">Grado y Grupo</label>
            <input id="rep-group" type="text" value="${esc(store.meta.group)}">
          </div>
        </div>
        <div style="margin-top:12px;text-align:right;">
          <button type="button" id="rep-save-meta" class="t-btn t-btn-primary t-btn-sm">Guardar Encabezado</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Boleta Grupal de Educación Financiera — Aventura Financiera</h3>
            <small>${esc(store.meta.school)} · Grupo: ${esc(store.meta.group)} · Docente: ${esc(store.meta.teacher)} · Fecha: ${esc(todayIsoDate())}</small>
          </div>
        </div>

        <div class="kpi-grid" style="margin-bottom:16px;">
          <div class="kpi-card">
            <div class="kpi-label">Total Alumnos</div>
            <div class="kpi-value">${summary.total}</div>
          </div>
          <div class="kpi-card" style="--kc:linear-gradient(90deg,#22c55e,#14b8a6);">
            <div class="kpi-label">Avance Grupal</div>
            <div class="kpi-value">${summary.avgProgress}%</div>
          </div>
          <div class="kpi-card" style="--kc:linear-gradient(90deg,#facc15,#f97316);">
            <div class="kpi-label">Promedio Exámenes</div>
            <div class="kpi-value">${summary.avgExam}</div>
          </div>
          <div class="kpi-card" style="--kc:linear-gradient(90deg,#f97316,#ef4444);">
            <div class="kpi-label">Precisión Media</div>
            <div class="kpi-value">${summary.avgAcc}</div>
          </div>
        </div>

        <div class="table-wrap">
          <table class="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre del Alumno</th>
                <th>Islas Completadas</th>
                <th>Exámenes Finales</th>
                <th>Precisión 1.er Intento</th>
                <th>Pre → Post (Mejora)</th>
                <th>Reto del Maestro</th>
                <th>Calif. Sugerida</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>

        <p style="margin:14px 0 0;font-size:0.78rem;color:#94a3b8;">
          Fórmula de calificación sugerida (escala 5.0 a 10.0): 45% avance en islas + 35% promedio en exámenes de mundo + 20% precisión al primer intento.
        </p>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-top:36px;padding-top:14px;">
          <div style="border-top:1px solid rgba(148,163,184,0.45);padding-top:6px;text-align:center;font-size:0.8rem;color:#cbd5e1;">
            Firma del Docente · ${esc(store.meta.teacher)}
          </div>
          <div style="border-top:1px solid rgba(148,163,184,0.45);padding-top:6px;text-align:center;font-size:0.8rem;color:#cbd5e1;">
            Vo. Bo. Dirección Escolar · ${esc(store.meta.school)}
          </div>
        </div>
      </section>
    `;

    container.querySelector('#rep-export-csv').onclick = exportGradesCsv;
    container.querySelector('#rep-print-pdf').onclick = () => window.print();
    container.querySelector('#rep-save-meta').onclick = async () => {
      store.meta.school = container.querySelector('#rep-school').value.trim() || 'Escuela Primaria';
      store.meta.teacher = container.querySelector('#rep-teacher').value.trim() || 'Docente Titular';
      store.meta.group = container.querySelector('#rep-group').value.trim() || '5.° A';
      await saveStore();
      renderReportsView(container);
      showToast('Datos del encabezado actualizados.');
    };
  }

  function renderControlsView(container) {
    container.innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Presentación ante Jurado y Supervisores</h3>
            <small>Desbloquea todo el contenido del juego en 1 clic sin tocar ni borrar el progreso real de tus alumnos</small>
          </div>
        </div>
        <div class="control-card is-highlight">
          <div>
            <h4>Modo Demo para Jurado</h4>
            <p>Al activarlo, <strong>Aventura_Financiera.exe</strong> guarda una copia protegida del avance actual y desbloquea los 5 Mundos (35 islas), 5 Diplomas, Isla Tinta completa (incluido el secreto), trofeos de Pigcoin Kart 3D y 2,500 monedas. Al desactivarlo, restaura el progreso real intacto.</p>
          </div>
          <button type="button" id="sw-demo" class="switch-btn is-gold ${teacherConfig.demoMode ? 'is-on' : ''}" role="switch" aria-checked="${teacherConfig.demoMode}">
            <span></span>
          </button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Modo de Enfoque y Entorno de Clase</h3>
            <small>Controla en tiempo real qué modos están disponibles dentro de Aventura_Financiera.exe</small>
          </div>
        </div>
        <div class="control-grid">
          <div class="control-card is-highlight" style="grid-column:1 / -1;">
            <div>
              <h4>Activar Diagnóstico Pre/Post-Test en el Menú del Juego</h4>
              <p>Cuando lo activas, aparece el botón <strong>"📊 Diagnóstico Pre/Post"</strong> exclusivamente dentro del <strong>Menú</strong> de <strong>Aventura_Financiera.exe</strong> (nunca al inicio del juego). La primera vez registra el <strong>Pre-Test</strong> y al finalizar la unidad registra el <strong>Post-Test</strong> para calcular el % exacto de mejora científica.</p>
            </div>
            <button type="button" id="sw-diagnostic" class="switch-btn ${teacherConfig.diagnosticEnabled ? 'is-on' : ''}" role="switch" aria-checked="${teacherConfig.diagnosticEnabled}">
              <span></span>
            </button>
          </div>

          <div class="control-card">
            <div>
              <h4>Modo Comunidades Rurales</h4>
              <p>Adapta ejemplos financieros a contexto agrícola, tianguis, ganado, cosecha y cooperativas locales.</p>
            </div>
            <select id="sel-rural" style="padding:8px 10px;border-radius:10px;background:#050d1e;border:1.5px solid rgba(125,211,252,0.35);color:#fff;font-size:0.84rem;">
              <option value="auto" ${teacherConfig.ruralMode === 'auto' ? 'selected' : ''}>Automático (alumno elige)</option>
              <option value="on" ${teacherConfig.ruralMode === 'on' ? 'selected' : ''}>Forzar Modo Rural</option>
              <option value="off" ${teacherConfig.ruralMode === 'off' ? 'selected' : ''}>Forzar Modo Estándar</option>
            </select>
          </div>

          <div class="control-card">
            <div>
              <h4>Bloquear Sala de Minijuegos (Arcade)</h4>
              <p>Pausa los minijuegos de la Sala Arcade para enfocar la sesión en las islas y exámenes curriculares.</p>
            </div>
            <button type="button" id="sw-lock-arcade" class="switch-btn ${teacherConfig.lockArcade ? 'is-on' : ''}" role="switch" aria-checked="${teacherConfig.lockArcade}"><span></span></button>
          </div>

          <div class="control-card">
            <div>
              <h4>Bloquear Pigcoin Kart 3D</h4>
              <p>Pausa temporalmente las carreras de Pigcoin Kart 3D durante tiempo de evaluación o lectura.</p>
            </div>
            <button type="button" id="sw-lock-kart" class="switch-btn ${teacherConfig.lockKart3d ? 'is-on' : ''}" role="switch" aria-checked="${teacherConfig.lockKart3d}"><span></span></button>
          </div>

          <div class="control-card">
            <div>
              <h4>Bloquear Mundos 16-Bit (Isla Tinta)</h4>
              <p>Reserva los niveles 16-Bit para los últimos minutos de la clase o como premio al terminar el mapa.</p>
            </div>
            <button type="button" id="sw-lock-retro" class="switch-btn ${teacherConfig.lockRetro16Bit ? 'is-on' : ''}" role="switch" aria-checked="${teacherConfig.lockRetro16Bit}"><span></span></button>
          </div>
        </div>
      </section>

      <div class="control-grid">
        <section class="panel" style="margin-bottom:0;">
          <div class="panel-head">
            <div>
              <h3>Enviar Aviso en Vivo al Juego</h3>
              <small>Aparece como banner instantáneo con Pigcoin dentro de Aventura_Financiera.exe</small>
            </div>
          </div>
          <div class="field" style="margin-bottom:10px;">
            <label for="notice-input">Mensaje para el grupo</label>
            <input id="notice-input" type="text" maxlength="160" placeholder="Ej. ¡Excelente trabajo! Abran el Reto del Maestro en el menú.">
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="t-btn t-btn-ghost t-btn-sm" data-preset="¡Excelente trabajo, grupo! Sigan avanzando en sus islas.">Motivación</button>
            <button type="button" class="t-btn t-btn-ghost t-btn-sm" data-preset="Quedan 10 minutos para concluir su isla y guardar avance.">Tiempo</button>
            <button type="button" class="t-btn t-btn-ghost t-btn-sm" data-preset="Abran el botón Reto del Maestro en el menú para responder las preguntas de hoy.">Reto del Maestro</button>
          </div>
          <button type="button" id="btn-send-notice" class="t-btn t-btn-primary">Enviar Aviso al Juego</button>
        </section>

        <section class="panel" style="margin-bottom:0;">
          <div class="panel-head">
            <div>
              <h3>Bonificación Grupal de Monedas</h3>
              <small>Premia en vivo la participación de los 4 perfiles locales de esta computadora</small>
            </div>
          </div>
          <p style="font-size:0.85rem;color:#cbd5e1;margin:0 0 16px;line-height:1.5;">
            Usa estas recompensas para incentivar la participación oral, el trabajo en equipo o la entrega puntual de actividades en clase.
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" id="btn-grant-all-50" class="t-btn t-btn-gold">+50 Monedas a Toda la Clase</button>
            <button type="button" id="btn-grant-all-100" class="t-btn t-btn-green">+100 Monedas a Toda la Clase</button>
          </div>
        </section>
      </div>
    `;

    container.querySelector('#sw-demo').onclick = async () => {
      teacherConfig.demoMode = !teacherConfig.demoMode;
      await saveConfig();
      renderControlsView(container);
      showToast(teacherConfig.demoMode
        ? 'Modo Demo para Jurado ACTIVADO. Se aplicará en Aventura_Financiera.exe en segundos.'
        : 'Modo Demo desactivado. El juego restaurará el progreso real de los alumnos.');
    };

    container.querySelector('#sw-diagnostic').onclick = async () => {
      teacherConfig.diagnosticEnabled = !teacherConfig.diagnosticEnabled;
      await saveConfig();
      renderControlsView(container);
      showToast(teacherConfig.diagnosticEnabled
        ? 'Diagnóstico Pre/Post ACTIVADO en el Menú de Aventura_Financiera.exe.'
        : 'Diagnóstico Pre/Post desactivado del Menú del juego.');
    };

    container.querySelector('#sel-rural').onchange = async (e) => {
      teacherConfig.ruralMode = e.target.value;
      await saveConfig();
      showToast('Configuración de Modo Comunidades Rurales sincronizada.');
    };

    container.querySelector('#sw-lock-arcade').onclick = async () => {
      teacherConfig.lockArcade = !teacherConfig.lockArcade;
      await saveConfig();
      renderControlsView(container);
      showToast(teacherConfig.lockArcade ? 'Sala de Minijuegos pausada para la clase.' : 'Sala de Minijuegos habilitada.');
    };

    container.querySelector('#sw-lock-kart').onclick = async () => {
      teacherConfig.lockKart3d = !teacherConfig.lockKart3d;
      await saveConfig();
      renderControlsView(container);
      showToast(teacherConfig.lockKart3d ? 'Pigcoin Kart 3D pausado para la clase.' : 'Pigcoin Kart 3D habilitado.');
    };

    container.querySelector('#sw-lock-retro').onclick = async () => {
      teacherConfig.lockRetro16Bit = !teacherConfig.lockRetro16Bit;
      await saveConfig();
      renderControlsView(container);
      showToast(teacherConfig.lockRetro16Bit ? 'Mundos 16-Bit pausados para la clase.' : 'Mundos 16-Bit habilitados.');
    };

    const noticeInput = container.querySelector('#notice-input');
    container.querySelectorAll('[data-preset]').forEach(btn => {
      btn.onclick = () => { noticeInput.value = btn.dataset.preset; };
    });
    container.querySelector('#btn-send-notice').onclick = async () => {
      const txt = noticeInput.value.trim();
      if (!txt) {
        showToast('Escribe primero un mensaje para enviar al juego.');
        return;
      }
      teacherConfig.notice = { id: Date.now(), text: txt };
      await saveConfig();
      noticeInput.value = '';
      showToast('Aviso enviado en vivo a Aventura_Financiera.exe.');
    };

    container.querySelector('#btn-grant-all-50').onclick = async () => {
      await enqueueGameCommand({ type: 'grant_all', amount: 50 });
      showToast('Bonificación grupal de +50 monedas enviada a los perfiles locales.');
    };
    container.querySelector('#btn-grant-all-100').onclick = async () => {
      await enqueueGameCommand({ type: 'grant_all', amount: 100 });
      showToast('Bonificación grupal de +100 monedas enviada a los perfiles locales.');
    };
  }

  function renderQuestionsView(container) {
    const qs = Array.isArray(teacherConfig.customQuestions) ? teacherConfig.customQuestions : [];
    const editing = editingQuestionId ? qs.find(x => x.id === editingQuestionId) : null;

    const listHtml = qs.length > 0
      ? qs.map((q, idx) => `
          <div class="q-item">
            <div style="min-width:0;flex:1;">
              <span class="tag-badge tag-local" style="margin-bottom:5px;">#${idx + 1} · ${esc(q.topic || 'Clase')}</span>
              <strong>${esc(q.question)}</strong>
              <small>A) ${esc(q.options?.[0] || '')} · B) ${esc(q.options?.[1] || '')} · C) ${esc(q.options?.[2] || '')}</small>
              <small style="color:#86efac;margin-top:3px;">Respuesta correcta: ${String.fromCharCode(65 + Number(q.correctIdx || 0))} — ${esc(q.explanation || 'Sin explicación')}</small>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button type="button" class="t-btn t-btn-ghost t-btn-sm" data-edit-q="${esc(q.id)}">Editar</button>
              <button type="button" class="t-btn t-btn-danger t-btn-sm" data-del-q="${esc(q.id)}">Eliminar</button>
            </div>
          </div>
        `).join('')
      : `<p style="color:#94a3b8;text-align:center;padding:18px;margin:0;">Aún no tienes preguntas personalizadas activas. Crea la primera arriba o carga los 3 ejemplos listos para usar.</p>`;

    container.innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>${editing ? 'Editar Pregunta del Reto del Maestro' : 'Crear Nueva Pregunta para el Juego'}</h3>
            <small>Al guardar al menos 1 pregunta, aparece automáticamente el botón "Reto del Maestro" en Aventura_Financiera.exe</small>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="q-load-samples" class="t-btn t-btn-gold t-btn-sm">Cargar 3 Ejemplos</button>
            <button type="button" id="q-export-bank" class="t-btn t-btn-ghost t-btn-sm">Exportar Banco</button>
            <button type="button" id="q-import-bank-btn" class="t-btn t-btn-ghost t-btn-sm">Importar Banco</button>
            <input id="q-import-bank" type="file" accept=".json" class="hidden">
          </div>
        </div>

        <form id="q-form" class="form-grid">
          <div class="field">
            <label for="qf-topic">Tema financiero</label>
            <input id="qf-topic" type="text" required placeholder="Ej. Ahorro, Presupuesto, Consumo Responsable" value="${esc(editing?.topic || '')}">
          </div>
          <div class="field">
            <label for="qf-correct">Opción correcta</label>
            <select id="qf-correct">
              <option value="0" ${Number(editing?.correctIdx) === 0 ? 'selected' : ''}>Opción A</option>
              <option value="1" ${Number(editing?.correctIdx) === 1 ? 'selected' : ''}>Opción B</option>
              <option value="2" ${Number(editing?.correctIdx) === 2 ? 'selected' : ''}>Opción C</option>
            </select>
          </div>
          <div class="field full">
            <label for="qf-question">Enunciado de la pregunta</label>
            <textarea id="qf-question" rows="2" required placeholder="Escribe una situación clara y cotidiana para tus alumnos...">${esc(editing?.question || '')}</textarea>
          </div>
          <div class="field full">
            <label for="qf-opt0">Opción A</label>
            <input id="qf-opt0" type="text" required placeholder="Primera opción de respuesta" value="${esc(editing?.options?.[0] || '')}">
          </div>
          <div class="field">
            <label for="qf-opt1">Opción B</label>
            <input id="qf-opt1" type="text" required placeholder="Segunda opción de respuesta" value="${esc(editing?.options?.[1] || '')}">
          </div>
          <div class="field">
            <label for="qf-opt2">Opción C</label>
            <input id="qf-opt2" type="text" required placeholder="Tercera opción de respuesta" value="${esc(editing?.options?.[2] || '')}">
          </div>
          <div class="field full">
            <label for="qf-exp">Explicación pedagógica (retroalimentación al alumno)</label>
            <input id="qf-exp" type="text" placeholder="Explica brevemente por qué esa respuesta es la más sabia..." value="${esc(editing?.explanation || '')}">
          </div>
          <div class="field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
            ${editing ? '<button type="button" id="qf-cancel-edit" class="t-btn t-btn-ghost">Cancelar Edición</button>' : ''}
            <button type="submit" class="t-btn t-btn-green">${editing ? 'Guardar Cambios' : 'Agregar al Reto del Maestro'}</button>
          </div>
        </form>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Preguntas Activas en Aventura_Financiera.exe (${qs.length})</h3>
            <small>Cada acierto otorga +25 monedas al alumno y envía su puntaje automáticamente al Tablero</small>
          </div>
          ${qs.length > 0 ? '<button type="button" id="q-clear-all" class="t-btn t-btn-danger t-btn-sm">Vaciar Reto</button>' : ''}
        </div>
        <div class="q-list">${listHtml}</div>
      </section>
    `;

    container.querySelector('#q-form').onsubmit = async (e) => {
      e.preventDefault();
      const item = {
        id: editing ? editing.id : ('tq_' + Date.now()),
        topic: container.querySelector('#qf-topic').value.trim() || 'Clase',
        question: container.querySelector('#qf-question').value.trim(),
        options: [
          container.querySelector('#qf-opt0').value.trim(),
          container.querySelector('#qf-opt1').value.trim(),
          container.querySelector('#qf-opt2').value.trim()
        ],
        correctIdx: Number(container.querySelector('#qf-correct').value) || 0,
        explanation: container.querySelector('#qf-exp').value.trim()
      };
      if (!item.question || item.options.some(o => !o)) return;

      if (editing) {
        teacherConfig.customQuestions = teacherConfig.customQuestions.map(q => q.id === editing.id ? item : q);
        editingQuestionId = null;
        showToast('Pregunta actualizada y sincronizada con el juego.');
      } else {
        teacherConfig.customQuestions.push(item);
        showToast('Pregunta agregada al Reto del Maestro en vivo.');
      }
      await saveConfig();
      renderQuestionsView(container);
    };

    const cancelEdit = container.querySelector('#qf-cancel-edit');
    if (cancelEdit) {
      cancelEdit.onclick = () => {
        editingQuestionId = null;
        renderQuestionsView(container);
      };
    }

    container.querySelector('#q-load-samples').onclick = async () => {
      const existingIds = new Set(teacherConfig.customQuestions.map(q => q.id));
      SAMPLE_QUESTIONS.forEach(sq => {
        if (!existingIds.has(sq.id)) teacherConfig.customQuestions.push({ ...sq, options: [...sq.options] });
      });
      await saveConfig();
      renderQuestionsView(container);
      showToast('Se cargaron 3 preguntas de ejemplo listas para jugar.');
    };

    container.querySelector('#q-export-bank').onclick = () => {
      const blob = new Blob([JSON.stringify({ app: 'AventuraFinancieraDocentes', questions: teacherConfig.customQuestions }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Banco_Preguntas_Aventura_Financiera_${todayIsoDate()}.json`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1200);
      showToast('Banco de preguntas exportado.');
    };

    const qImp = container.querySelector('#q-import-bank');
    container.querySelector('#q-import-bank-btn').onclick = () => qImp.click();
    qImp.onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.questions) ? parsed.questions : []);
        const valid = arr.filter(q => q && q.question && Array.isArray(q.options) && q.options.length >= 2);
        if (valid.length > 0) {
          teacherConfig.customQuestions = valid.map((q, i) => ({
            id: q.id || ('impq_' + Date.now() + '_' + i),
            topic: q.topic || 'Clase',
            question: String(q.question),
            options: q.options.slice(0, 3).map(String),
            correctIdx: Math.min(2, Math.max(0, Number(q.correctIdx) || 0)),
            explanation: String(q.explanation || '')
          }));
          await saveConfig();
          renderQuestionsView(container);
          showToast(`Se importaron ${valid.length} preguntas al Reto del Maestro.`);
        } else {
          showToast('El archivo no contiene preguntas válidas.');
        }
      } catch (_) {
        showToast('Error al leer el archivo de preguntas.');
      }
    };

    const clearAll = container.querySelector('#q-clear-all');
    if (clearAll) {
      clearAll.onclick = async () => {
        if (window.confirm('¿Deseas quitar todas las preguntas del Reto del Maestro?')) {
          teacherConfig.customQuestions = [];
          editingQuestionId = null;
          await saveConfig();
          renderQuestionsView(container);
          showToast('Reto del Maestro desactivado.');
        }
      };
    }

    container.querySelectorAll('[data-edit-q]').forEach(btn => {
      btn.onclick = () => {
        editingQuestionId = btn.dataset.editQ;
        renderQuestionsView(container);
      };
    });
    container.querySelectorAll('[data-del-q]').forEach(btn => {
      btn.onclick = async () => {
        teacherConfig.customQuestions = teacherConfig.customQuestions.filter(q => q.id !== btn.dataset.delQ);
        if (editingQuestionId === btn.dataset.delQ) editingQuestionId = null;
        await saveConfig();
        renderQuestionsView(container);
        showToast('Pregunta eliminada.');
      };
    });
  }

  function renderSepView(container) {
    container.innerHTML = `
      <section class="panel">
        <div class="panel-head">
          <div>
            <h3>Ficha de Alineación Pedagógica · SEP / Nueva Escuela Mexicana (NEM)</h3>
            <small>${esc(store.meta.school)} · Grupo: ${esc(store.meta.group)} · Docente: ${esc(store.meta.teacher)}</small>
          </div>
          <button type="button" id="sep-print-btn" class="t-btn t-btn-gold no-print">Imprimir / Guardar PDF</button>
        </div>

        <p style="font-size:0.88rem;line-height:1.55;color:#e2e8f0;margin:0 0 16px;">
          <strong>Aventura Financiera</strong> es un entorno gamificado 100% offline diseñado para estudiantes de 3.° a 6.° de primaria y 1.° de secundaria. Articula el pensamiento matemático, el consumo responsable, el emprendimiento comunitario y la diversidad lingüística de México con seguimiento evaluable en tiempo real.
        </p>

        <div class="table-wrap" style="margin-bottom:18px;">
          <table class="sep-table">
            <thead>
              <tr>
                <th>Campo Formativo NEM</th>
                <th>Procesos de Desarrollo de Aprendizaje (PDA)</th>
                <th>Mundos y Módulos en el Juego</th>
                <th>Evidencia Evaluable en Consola</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Saberes y Pensamiento Científico</strong></td>
                <td>Resuelve situaciones problemáticas vinculadas a suma, resta, multiplicación, proporciones, cálculo de cambio, precio unitario, porcentajes y margen de ganancia.</td>
                <td>Mundo 2 (Isla del Comercio), Mundo 4 (Puerto de las Oportunidades), Banco de Pigcoin (interés y ahorro) y Pigcoin Kart 3D (decisiones rápidas).</td>
                <td>Porcentaje de precisión al primer intento, calificaciones de exámenes de mundo y ahorro acumulado.</td>
              </tr>
              <tr>
                <td><strong>Ética, Naturaleza y Sociedades</strong></td>
                <td>Analiza la diferencia entre necesidades básicas y deseos, valora el consumo responsable, el cuidado del entorno y el comercio justo en comunidades urbanas y rurales.</td>
                <td>Mundo 1 (Archipiélago Original), Modo Comunidades Rurales (agricultura, tianguis, cooperativas) y Casos Éticos de Mentores.</td>
                <td>Islas completadas en Mundo 1, examen final del Mundo 1 y participación en retos comunitarios.</td>
              </tr>
              <tr>
                <td><strong>De lo Humano y lo Comunitario</strong></td>
                <td>Diseña metas de ahorro a corto y mediano plazo, elabora presupuestos familiares en sobres y toma decisiones ante imprevistos y proyectos de emprendimiento.</td>
                <td>Mundo 3 (Ciudad del Ahorro), Mundo 5 (Metrópolis Financiera), Planificador de Presupuesto y Reto Isla Tinta (16-Bit).</td>
                <td>Diplomas de los 5 Mundos, boleta grupal en Excel y expediente individual descargable.</td>
              </tr>
              <tr>
                <td><strong>Lenguajes e Inclusión Cultural</strong></td>
                <td>Reconoce y valora la diversidad lingüística global y originaria de México, fortaleciendo la comprensión lectora con accesibilidad WCAG AAA (dislexia, daltonismo, sin cronómetro y narrador de voz).</td>
                <td>4 idiomas internacionales (Español, English, Français, Português) con voz multilingüe + 7 Lenguas Originarias (Yokot'an, Ch'ol, Tseltal, Tsotsil, Zoque, Ayapaneco y Náhuatl) + Centro de Accesibilidad WCAG AAA.</td>
                <td>Vocabulario financiero dominado, resultados del Reto del Maestro y Diagnóstico Pre/Post-Test.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:18px 0 10px;font-family:var(--t-font-display);font-size:1.05rem;color:#38bdf8;letter-spacing:0.04em;">🌍 ALINEACIÓN INTERNACIONAL: MARCO OCDE / PISA · UNESCO · AGENDA 2030 (ODS 4 Y ODS 10)</h4>
        <div class="table-wrap" style="margin-bottom:18px;">
          <table class="sep-table">
            <thead>
              <tr>
                <th>Marco / Objetivo Global</th>
                <th>Competencia o Meta Internacional</th>
                <th>Implementación Verificable en Aventura Financiera</th>
                <th>Evidencia Científica Exportable</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>OCDE / PISA Financial Literacy</strong></td>
                <td>Dominio integral en 4 áreas PISA: <em>Dinero y Transacciones, Planificación y Gestión, Riesgo y Recompensa, y Panorama Financiero</em>.</td>
                <td>Motor Pedagógico Adaptativo 100% Offline que evalúa 6 pilares OCDE/PISA y genera refuerzos automáticos personalizados con mentores.</td>
                <td>Radar SVG de 6 Competencias OCDE/PISA en perfil, Boleta PDF y columnas individuales en Excel (.CSV).</td>
              </tr>
              <tr>
                <td><strong>ONU · ODS 4 (Educación de Calidad)</strong></td>
                <td>Meta 4.1 y 4.5: Garantizar una educación inclusiva, equitativa y de calidad para niños de cualquier ritmo de aprendizaje.</td>
                <td>Accesibilidad multinivel WCAG AAA (Dislexia + regla lectora, 3 filtros de Daltonismo + símbolos, Modo Sin Cronómetro y Narrador) + Diagnóstico Pre/Post.</td>
                <td>Porcentaje de mejora Pre-Test → Post-Test por estudiante y promedio del salón.</td>
              </tr>
              <tr>
                <td><strong>ONU · ODS 10 (Reducción de Desigualdades) &amp; UNESCO</strong></td>
                <td>Acortar la brecha digital, lingüística y rural llevando educación financiera de élite a escuelas sin conectividad.</td>
                <td>Ejecución 100% sin internet (Windows .EXE + PWA multiplataforma), Modo Comunidades Rurales y 11 idiomas (7 lenguas originarias + 4 internacionales).</td>
                <td>Consolidación offline multi-PC mediante respaldos .JSON sin requerir servidores en la nube.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:0 0 10px;font-family:var(--t-font-display);font-size:1.05rem;color:#fef08a;letter-spacing:0.04em;">GUÍA DE SESIÓN DIDÁCTICA SUGERIDA (45 MINUTOS)</h4>
        <div class="domain-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">
          <div class="domain-row">
            <div class="domain-top"><span>1. Apertura (10 min)</span><strong>Contextualización</strong></div>
            <small style="color:#cbd5e1;line-height:1.45;">Presenta el tema del día (ej. Necesidades vs. Deseos o Presupuesto). Activa en esta consola el Modo Rural o el Enfoque de Examen si aplica.</small>
          </div>
          <div class="domain-row">
            <div class="domain-top"><span>2. Desarrollo (25 min)</span><strong>Práctica en el Juego</strong></div>
            <small style="color:#cbd5e1;line-height:1.45;">Los alumnos avanzan 2 islas de su mundo asignado en Aventura_Financiera.exe y responden el "Reto del Maestro" creado por ti para la clase.</small>
          </div>
          <div class="domain-row">
            <div class="domain-top"><span>3. Cierre (10 min)</span><strong>Reflexión y Reporte</strong></div>
            <small style="color:#cbd5e1;line-height:1.45;">Revisa en el Tablero del Aula el área con menor dominio, felicita al grupo con +50 monedas y exporta la lista de calificaciones a Excel (.CSV).</small>
          </div>
        </div>
      </section>
    `;

    container.querySelector('#sep-print-btn').onclick = () => window.print();
  }

  function renderSettingsView(container) {
    container.innerHTML = `
      <div class="control-grid">
        <section class="panel" style="margin-bottom:0;">
          <div class="panel-head">
            <div>
              <h3>Datos de la Escuela y Docente</h3>
              <small>Se imprimen en todos los reportes PDF, Excel y Ficha SEP</small>
            </div>
          </div>
          <form id="meta-form" class="form-grid" style="grid-template-columns:1fr;">
            <div class="field">
              <label for="st-school">Nombre de la Escuela</label>
              <input id="st-school" type="text" value="${esc(store.meta.school)}">
            </div>
            <div class="field">
              <label for="st-teacher">Nombre del Maestro / Maestra</label>
              <input id="st-teacher" type="text" value="${esc(store.meta.teacher)}">
            </div>
            <div class="field">
              <label for="st-group">Grado y Grupo</label>
              <input id="st-group" type="text" value="${esc(store.meta.group)}">
            </div>
            <div>
              <button type="submit" class="t-btn t-btn-primary">Guardar Datos Escolares</button>
            </div>
          </form>
        </section>

        <section class="panel" style="margin-bottom:0;">
          <div class="panel-head">
            <div>
              <h3>Cambiar PIN de Acceso Docente</h3>
              <small>PIN predeterminado inicial: 7777 · Debe tener exactamente 4 dígitos</small>
            </div>
          </div>
          <form id="pin-form" class="form-grid" style="grid-template-columns:1fr;">
            <div class="field">
              <label for="pf-cur">PIN actual</label>
              <input id="pf-cur" type="password" inputmode="numeric" maxlength="4" placeholder="••••" required>
            </div>
            <div class="field">
              <label for="pf-new">Nuevo PIN (4 dígitos)</label>
              <input id="pf-new" type="password" inputmode="numeric" maxlength="4" placeholder="Ej. 2468" required>
            </div>
            <div class="field">
              <label for="pf-rep">Confirmar nuevo PIN</label>
              <input id="pf-rep" type="password" inputmode="numeric" maxlength="4" placeholder="Repite los 4 dígitos" required>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="submit" class="t-btn t-btn-gold">Actualizar PIN</button>
              <button type="button" id="btn-reset-pin-7777" class="t-btn t-btn-ghost">Restablecer a 7777</button>
            </div>
          </form>
        </section>
      </div>

      <section class="panel" style="margin-top:20px;">
        <div class="panel-head">
          <div>
            <h3>Estado de Enlace con Aventura_Financiera.exe</h3>
            <small>Ambas aplicaciones comparten sincronización local segura sin requerir internet</small>
          </div>
        </div>
        <div class="domain-grid">
          <div class="domain-row">
            <div class="domain-top"><span>Última sincronización del juego</span><strong>${esc(formatDateShort(syncData.updatedAt))}</strong></div>
            <small style="color:#94a3b8;">Canal local activo: ${isLocalServer() ? 'Conectado al servicio de escritorio (.exe)' : 'Modo vista previa local'}</small>
          </div>
          <div class="domain-row">
            <div class="domain-top"><span>Respaldos externos consolidados</span><strong>${store.importedStudents.length} alumnos</strong></div>
            <small style="color:#94a3b8;">Limpiar esta lista solo borra los archivos importados; nunca afecta los perfiles guardados en el juego.</small>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <button type="button" id="st-launch-game" class="t-btn t-btn-gold">Abrir Aventura_Financiera.exe</button>
          <button type="button" id="st-clear-imported" class="t-btn t-btn-danger">Limpiar Alumnos Importados (.json)</button>
        </div>
      </section>
    `;

    container.querySelector('#meta-form').onsubmit = async (e) => {
      e.preventDefault();
      store.meta.school = container.querySelector('#st-school').value.trim() || 'Escuela Primaria';
      store.meta.teacher = container.querySelector('#st-teacher').value.trim() || 'Docente Titular';
      store.meta.group = container.querySelector('#st-group').value.trim() || '5.° A';
      await saveStore();
      showToast('Datos de la escuela guardados correctamente.');
    };

    container.querySelector('#pin-form').onsubmit = async (e) => {
      e.preventDefault();
      const cur = container.querySelector('#pf-cur').value.trim();
      const nw = container.querySelector('#pf-new').value.trim();
      const rep = container.querySelector('#pf-rep').value.trim();
      if (cur !== store.pin) {
        showToast('El PIN actual no coincide.');
        return;
      }
      if (!/^\d{4}$/.test(nw)) {
        showToast('El nuevo PIN debe tener exactamente 4 números.');
        return;
      }
      if (nw !== rep) {
        showToast('La confirmación del nuevo PIN no coincide.');
        return;
      }
      store.pin = nw;
      await saveStore();
      container.querySelector('#pin-form').reset();
      showToast('PIN docente actualizado correctamente.');
    };

    container.querySelector('#btn-reset-pin-7777').onclick = async () => {
      const cur = window.prompt('Confirma tu PIN actual para restablecerlo a 7777:');
      if (cur === store.pin) {
        store.pin = DEFAULT_PIN;
        await saveStore();
        showToast('PIN restablecido a 7777.');
      } else if (cur !== null) {
        showToast('PIN actual incorrecto.');
      }
    };

    container.querySelector('#st-launch-game').onclick = launchGameExe;
    container.querySelector('#st-clear-imported').onclick = async () => {
      if (store.importedStudents.length === 0) {
        showToast('No hay registros importados por limpiar.');
        return;
      }
      if (window.confirm('¿Deseas quitar todos los alumnos importados desde archivos .json? Los 4 perfiles locales del juego permanecerán intactos.')) {
        store.importedStudents = [];
        await saveStore();
        renderSettingsView(container);
        showToast('Lista de alumnos importados limpiada.');
      }
    };
  }

  function renderCurrentView() {
    const meta = VIEW_META[currentView] || VIEW_META.dashboard;
    document.getElementById('view-title').textContent = meta.title;
    document.getElementById('view-subtitle').textContent = meta.subtitle;

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.view === currentView);
    });

    const container = document.getElementById('view-container');
    if (currentView === 'dashboard') renderDashboardView(container);
    else if (currentView === 'reports') renderReportsView(container);
    else if (currentView === 'controls') renderControlsView(container);
    else if (currentView === 'questions') renderQuestionsView(container);
    else if (currentView === 'sep') renderSepView(container);
    else if (currentView === 'settings') renderSettingsView(container);
  }

  async function launchGameExe() {
    if (!isLocalServer()) {
      showToast('Abre Aventura_Financiera.exe desde tu escritorio para jugar.');
      return;
    }
    try {
      const r = await fetch('/api/launch-game', { method: 'POST' });
      const data = await r.json();
      if (data && data.ok) {
        showToast('Abriendo Aventura_Financiera.exe...');
      } else {
        showToast(data?.error || 'No se encontró Aventura_Financiera.exe junto a este archivo ni en el Escritorio.');
      }
    } catch (_) {
      showToast('No fue posible iniciar Aventura_Financiera.exe automáticamente.');
    }
  }

  // ============================================================================
  // INICIALIZACIÓN Y EVENTOS GLOBALES
  // ============================================================================
  document.addEventListener('DOMContentLoaded', async () => {
    await loadAllData();

    // Teclado táctil / clic del PIN
    document.querySelectorAll('[data-pin]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.pin;
        if (val === 'del') {
          pinBuffer = pinBuffer.slice(0, -1);
          renderPinDots(false);
        } else if (val === 'ok') {
          tryUnlockPin();
        } else {
          pushPinDigit(val);
        }
      };
    });

    // Teclado físico para el PIN y Escape para cerrar modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('student-modal');
        if (modal && !modal.classList.contains('hidden')) {
          modal.classList.add('hidden');
          return;
        }
      }
      if (unlocked) return;
      if (/^[0-9]$/.test(e.key)) {
        pushPinDigit(e.key);
      } else if (e.key === 'Backspace') {
        pinBuffer = pinBuffer.slice(0, -1);
        renderPinDots(false);
      } else if (e.key === 'Enter') {
        tryUnlockPin();
      }
    });

    // Navegación del sidebar
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.onclick = () => {
        currentView = btn.dataset.view;
        renderCurrentView();
      };
    });

    document.getElementById('btn-lock-pin').onclick = lockConsole;
    document.getElementById('btn-launch-game').onclick = launchGameExe;
    document.getElementById('btn-refresh-sync').onclick = async () => {
      await loadAllData();
      renderCurrentView();
      showToast('Sincronización actualizada.');
    };
  });
})();
