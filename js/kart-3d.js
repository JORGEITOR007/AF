/**
 * ==============================================================================
 * AVENTURA FINANCIERA — PIGCOIN KART 3D: AUTOPISTA FINANCIERA (MOTOR 3D PRO)
 * ==============================================================================
 * Carreras 3D estilo Mario Kart 8 / Horizon Chase Turbo, 100% offline a 60 FPS:
 *  - Cámara 3D dinámica con inclinación en curvas (banking), zoom FOV en Turbo,
 *    paneo cinemático de salida y fondo 3D en vivo en el Lobby.
 *  - Carreteras 3D con guardarraíles/cables continuos, bordillos biselados,
 *    reflejos sobre asfalto, niebla atmosférica y edificios/props volumétricos 3D.
 *  - Velocidad vibrante estilo arcade + Arcos Dobles Financieros con etiquetas
 *    cortas de lectura instantánea (2-3 palabras) y barra anticipada de ~3.8s.
 *  - Cajas de Poder 3D (?): Turbo Dorado, Escudo de Ahorro, Imán de Monedas y
 *    Rayo Anti-Deuda [E / F / Botón X].
 *  - Parrilla viva de 8 Karts metálicos articulados (1P o 2P Pantalla Dividida
 *    + 6 o 7 Bots IA), Taller con Monedas reales, Pausa [ESC] y Gamepad P1/P2.
 */

window.AF = window.AF || {};

(function() {
  // ============================================================================
  // 1. ICONOS SVG LIMPIOS (CERO EMOJIS)
  // ============================================================================
  const ICO = {
    back: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    flag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    coin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#facc15" stroke="#713f12" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1 1.1-1.6 2.5-1.6s2.5.6 2.5 1.6-1 1.5-2.5 1.8-2.5.8-2.5 1.9 1.1 1.7 2.5 1.7 2.5-.6 2.5-1.7" fill="none" stroke="#854d0e" stroke-width="1.8" stroke-linecap="round"/></svg>',
    wrench: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    trophy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#facc15" stroke="#713f12" stroke-width="1.9"><path d="M6 4h12v5a6 6 0 0 1-12 0V4z"/><path d="M6 6H3v3a3 3 0 0 0 3 3" fill="none" stroke="#facc15" stroke-width="2"/><path d="M18 6h3v3a3 3 0 0 1-3 3" fill="none" stroke="#facc15" stroke-width="2"/><line x1="12" y1="15" x2="12" y2="20" stroke="#facc15" stroke-width="2.2"/><line x1="8" y1="20" x2="16" y2="20" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/></svg>',
    bolt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#fde047" stroke="#713f12" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>',
    split: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="12" y1="4" x2="12" y2="20"/><circle cx="7.5" cy="12" r="1.5" fill="currentColor"/><circle cx="16.5" cy="12" r="1.5" fill="currentColor"/></svg>',
    pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>',
    play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg>',
    restart: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',
    wheel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/><line x1="12" y1="3" x2="12" y2="9.4"/><line x1="4.4" y1="16.4" x2="9.8" y2="13.3"/><line x1="19.6" y1="16.4" x2="14.2" y2="13.3"/></svg>',
    engine: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="12" height="10" rx="2"/><path d="M8 8V5h6v3M17 11h3v4h-3M5 13H2M9 13h4"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    gauge: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.4 17A9 9 0 1 0 4.6 17"/><line x1="12" y1="13" x2="16.5" y2="8.5"/><circle cx="12" cy="13" r="1.8" fill="currentColor"/></svg>'
  };

  // ============================================================================
  // 2. CORREDORES, PINTURAS, CAJAS DE PODER Y CLASES DE VELOCIDAD VIBRANTES
  // ============================================================================
  const RACERS = [
    { id: 'pig',   num: '01', name: 'Pigcoin',    kartName: 'Alcancía GT',     body: '#e11d48', hi: '#fb7185', dark: '#881337', trim: '#facc15', accent: '#fda4af', stats: { spd: 4, acc: 4, hnd: 4 }, desc: 'Equilibrio total en velocidad, derrape y turbo.' },
    { id: 'michi', num: '02', name: 'Michimoney', kartName: 'Neko-Turbo',      body: '#0284c7', hi: '#38bdf8', dark: '#0c4a6e', trim: '#fde047', accent: '#fb923c', stats: { spd: 4, acc: 5, hnd: 5 }, desc: 'Salida explosiva y curvas ultra ágiles.' },
    { id: 'guau',  num: '03', name: 'Guaucoin',   kartName: 'Can-Racer V8',    body: '#ea580c', hi: '#fb923c', dark: '#7c2d12', trim: '#fef08a', accent: '#78350f', stats: { spd: 5, acc: 4, hnd: 4 }, desc: 'Potencia pura en rectas y chasis pesado.' },
    { id: 'sofia', num: '04', name: 'Lic. María Paula', kartName: 'Metro-Aero',      body: '#0284c7', hi: '#38bdf8', dark: '#0c4a6e', trim: '#f97316', accent: '#bae6fd', stats: { spd: 4, acc: 4, hnd: 5 }, desc: 'Agarre quirúrgico en curvas rápidas y puentes.' },
    { id: 'lucas', num: '05', name: 'Jorge',            kartName: 'Biplano-RS',      body: '#f97316', hi: '#fb923c', dark: '#9a3412', trim: '#38bdf8', accent: '#fde047', stats: { spd: 5, acc: 4, hnd: 4 }, desc: 'Turbos prolongados y aerodinámica veloz.' }
  ];

  const EXTRA_BOTS = [
    { id: 'king',  num: '99', name: 'Rey Deuda',  kartName: 'Trono Turbo',     body: '#7e22ce', hi: '#c084fc', dark: '#3b0764', trim: '#facc15', accent: '#ef4444', stats: { spd: 5, acc: 5, hnd: 4 } },
    { id: 'clara', num: '06', name: 'Doña Clara', kartName: 'Mercado Express', body: '#dc2626', hi: '#f87171', dark: '#7f1d1d', trim: '#fffbeb', accent: '#22c55e', stats: { spd: 4, acc: 4, hnd: 4 } },
    { id: 'mateo', num: '07', name: 'Don Mateo',  kartName: 'Bóveda Oro',      body: '#1d4ed8', hi: '#60a5fa', dark: '#172554', trim: '#facc15', accent: '#e2e8f0', stats: { spd: 4, acc: 5, hnd: 4 } },
    { id: 'capi',  num: '08', name: 'Capibanco',  kartName: 'Zen-Cruiser',     body: '#6d28d9', hi: '#a78bfa', dark: '#2e1065', trim: '#fb923c', accent: '#b45309', stats: { spd: 4, acc: 4, hnd: 5 } }
  ];

  const PAINTS = {
    classic: { id: 'classic', name: 'Original Escudería', price: 0,   overrideBody: null,      overrideHi: null,      overrideDark: null,      overrideTrim: null,      badge: '#94a3b8', desc: 'Colores oficiales de cada piloto.' },
    gold:    { id: 'gold',    name: 'Oro Campeón',        price: 120, overrideBody: '#eab308', overrideHi: '#fef08a', overrideDark: '#854d0e', overrideTrim: '#ffffff', badge: '#facc15', desc: 'Acabado metálico dorado de campeón.' },
    neon:    { id: 'neon',    name: 'Carbono Neón',       price: 110, overrideBody: '#0f172a', overrideHi: '#334155', overrideDark: '#020617', overrideTrim: '#22d3ee', badge: '#38bdf8', desc: 'Fibra de carbono oscura con neón cian.' },
    ink:     { id: 'ink',     name: 'Carmesí Vintage',    price: 95,  overrideBody: '#b91c1c', overrideHi: '#f87171', overrideDark: '#450a0a', overrideTrim: '#fef3c7', badge: '#f87171', desc: 'Rojo clásico de carreras con marfil.' }
  };

  const POWER_ITEMS = {
    turbo:  { id: 'turbo',  name: 'TURBO COHETE',        short: 'TURBO',    color: '#facc15', desc: 'Acelerón explosivo 3.2s con llamas de plasma' },
    coins:  { id: 'coins',  name: 'LLUVIA +8 MONEDAS',   short: '+8 MONEDAS', color: '#fbbf24', desc: 'Gana +8 monedas al instante + impulso extra' },
    shield: { id: 'shield', name: 'ESCUDO DE AHORRO',    short: 'ESCUDO',   color: '#38bdf8', desc: '+1 Escudo protector contra trampas y choques' },
    magnet: { id: 'magnet', name: 'IMÁN DORADO',         short: 'IMÁN',     color: '#4ade80', desc: 'Atrae automáticamente todas las monedas (8s)' },
    zap:    { id: 'zap',    name: 'RAYO ANTI-DEUDA',     short: 'RAYO',     color: '#f472b6', desc: 'Electrifica y frena a todos los rivales (3.8s)' },
    star:   { id: 'star',   name: 'ESTRELLA INVENCIBLE', short: 'ESTRELLA', color: '#c084fc', desc: 'Velocidad arcoíris e inmunidad total (5.5s)' }
  };

  const UPGRADE_COSTS = {
    engine:   [0, 50, 85, 125, 175],
    turbo:    [0, 50, 85, 125, 175],
    handling: [0, 45, 80, 120, 165],
    shield:   [0, 65, 115, 170]
  };

  // Ritmo equilibrado y legible: tiempo real para trazar curvas, agarrar Cajas (?) y leer arcos sin agobio
  const SPEED_CLASSES = {
    cc100: { id: 'cc100', label: '100cc (NORMAL)',   baseSpeed: 5600, kmhMax: 120, aiScale: 0.90, gateSlow: 0.78, rewardMult: 1.0,  desc: 'Ritmo cómodo y fluido: tiempo de sobra para curvas, cajas (?) y arcos.' },
    cc150: { id: 'cc150', label: '150cc (DIFÍCIL)',  baseSpeed: 7000, kmhMax: 165, aiScale: 0.98, gateSlow: 0.83, rewardMult: 1.4,  desc: 'Ritmo Grand Prix equilibrado con 7 rivales muy competitivos.' },
    cc200: { id: 'cc200', label: '200cc (EXPERTO)',  baseSpeed: 8400, kmhMax: 210, aiScale: 1.05, gateSlow: 0.88, rewardMult: 1.85, desc: 'Alta velocidad profesional: domina derrapes y poderes para ganar.' }
  };

  function ensureKartState() {
    const state = window.AF.gameState;
    if (!state) {
      return {
        p1Racer: 'pig', p2Racer: 'michi', splitScreen: false, cc: 'cc100', autoAccel: true, smartSteer: true,
        selectedCircuit: 'costa_mercado',
        upgrades: { engine: 1, turbo: 1, handling: 1, shield: 1 },
        paint: 'classic', ownedPaints: ['classic'],
        trophies: {}, bestTimes: {}, totalSmartGates: 0
      };
    }
    if (!state.kart3d || typeof state.kart3d !== 'object') state.kart3d = {};
    const k = state.kart3d;
    if (!RACERS.some(r => r.id === k.p1Racer)) k.p1Racer = 'pig';
    if (!RACERS.some(r => r.id === k.p2Racer)) k.p2Racer = 'michi';
    if (typeof k.splitScreen !== 'boolean') k.splitScreen = false;
    if (!SPEED_CLASSES[k.cc]) k.cc = 'cc100';
    if (typeof k.autoAccel !== 'boolean') k.autoAccel = true;
    if (typeof k.smartSteer !== 'boolean') k.smartSteer = true;
    if (!k.selectedCircuit) k.selectedCircuit = 'costa_mercado';
    if (!k.upgrades || typeof k.upgrades !== 'object') k.upgrades = { engine: 1, turbo: 1, handling: 1, shield: 1 };
    k.upgrades.engine = Math.max(1, Math.min(5, Number(k.upgrades.engine) || 1));
    k.upgrades.turbo = Math.max(1, Math.min(5, Number(k.upgrades.turbo) || 1));
    k.upgrades.handling = Math.max(1, Math.min(5, Number(k.upgrades.handling) || 1));
    k.upgrades.shield = Math.max(1, Math.min(4, Number(k.upgrades.shield) || 1));
    if (!Array.isArray(k.ownedPaints)) k.ownedPaints = ['classic'];
    if (!k.ownedPaints.includes('classic')) k.ownedPaints.unshift('classic');
    if (!PAINTS[k.paint]) k.paint = 'classic';
    if (!k.trophies || typeof k.trophies !== 'object') k.trophies = {};
    if (!k.bestTimes || typeof k.bestTimes !== 'object') k.bestTimes = {};
    if (typeof k.totalSmartGates !== 'number') k.totalSmartGates = 0;
    return k;
  }

  // ============================================================================
  // 3. LOS 3 CIRCUITOS 3D (ATMOSFERAS DISTINTAS + ARCOS DE LECTURA INSTANTÁNEA)
  // ============================================================================
  const CIRCUITS = [
    {
      id: 'costa_mercado',
      name: 'Costa Mercado',
      subtitle: 'Ahorro, Necesidades y Precio Unitario',
      badge: 'CIRCUITO 1 · BAHÍA TROPICAL',
      accent: '#0ea5e9',
      skyTop: '#0369a1', skyMid: '#38bdf8', skyBot: '#fef3c7',
      fogCol: 'rgba(254, 243, 199, ',
      sunCol: '#fef08a', sunY: 0.21, isNight: false,
      hillFar: '#0284c7', hillNear: '#16a34a',
      roadLight: '#334155', roadDark: '#2a3648',
      grassLight: '#f6d58e', grassDark: '#e6b85c',
      rumbleLight: '#ef4444', rumbleDark: '#ffffff',
      railTop: '#f8fafc', railSide: '#dc2626',
      laneCol: '#fef08a',
      musicTempo: 138,
      musicNotes: [523, 659, 784, 659, 880, 784, 659, 587],
      propSet: 'coast',
      layout: [
        { type: 'straight', len: 115 },
        { type: 'curve',    len: 120, curve: 1.8, hill: 18 },
        { type: 'straight', len: 95,  hill: -12 },
        { type: 'curve',    len: 125, curve: -2.1, hill: 22 },
        { type: 'straight', len: 90,  hill: -18 },
        { type: 'curve',    len: 115, curve: 2.3, hill: 14 },
        { type: 'curve',    len: 105, curve: -1.9, hill: -16 },
        { type: 'straight', len: 105, hill: 16 },
        { type: 'curve',    len: 120, curve: 2.2, hill: 20 },
        { type: 'straight', len: 95,  hill: -22 },
        { type: 'curve',    len: 115, curve: -2.4, hill: 14 },
        { type: 'curve',    len: 110, curve: 2.0, hill: -18 },
        { type: 'straight', len: 100, hill: 12 },
        { type: 'curve',    len: 125, curve: -1.8, hill: -12 },
        { type: 'straight', len: 120 }
      ],
      gates: [
        { topic: 'TU MESADA',        good: 'AHORRAR 20%',    bad: 'GASTAR TODO',    tip: 'Separar 20% de ahorro primero asegura tus metas.' },
        { topic: 'EN EL MERCADO',    good: 'PRECIO / KILO',  bad: 'SIN COMPARAR',   tip: 'Comparar precio unitario evita pagar de más.' },
        { topic: 'TENTACIÓN DIARIA', good: 'SEGUIR LISTA',   bad: 'GASTO HORMIGA',  tip: 'Los gastos hormiga diarios drenan tu presupuesto.' },
        { topic: 'AL PAGAR',         good: 'CONTAR CAMBIO',  bad: 'NO REVISAR',     tip: 'Contar siempre el cambio cuida tu dinero.' },
        { topic: 'OFERTA "50%"',     good: 'VER PRECIO REAL',bad: 'FALSA REBAJA',   tip: 'Verifica que el descuento no venga de un precio inflado.' },
        { topic: 'PRIORIDAD HOY',    good: 'NECESIDADES',    bad: 'IMPULSO VIRAL',  tip: 'Cubre necesidades antes que gustos pasajeros.' }
      ]
    },
    {
      id: 'puente_banco',
      name: 'Puente del Banco',
      subtitle: 'Interés Compuesto, Presupuesto 50/30/20 y Emergencias',
      badge: 'CIRCUITO 2 · PUENTE COLGANTE DORADO',
      accent: '#f59e0b',
      skyTop: '#1e1b4b', skyMid: '#c2410c', skyBot: '#fde68a',
      fogCol: 'rgba(253, 210, 118, ',
      sunCol: '#fb923c', sunY: 0.28, isNight: false,
      hillFar: '#4c1d95', hillNear: '#1e3a8a',
      roadLight: '#293548', roadDark: '#1f293b',
      grassLight: '#0369a1', grassDark: '#075985',
      rumbleLight: '#facc15', rumbleDark: '#0f172a',
      railTop: '#facc15', railSide: '#78350f',
      laneCol: '#fde047',
      musicTempo: 146,
      musicNotes: [587, 740, 880, 988, 880, 740, 659, 740],
      propSet: 'bridge',
      layout: [
        { type: 'straight', len: 105, hill: 26 },
        { type: 'curve',    len: 125, curve: 2.3, hill: 20 },
        { type: 'straight', len: 95,  hill: -28 },
        { type: 'curve',    len: 120, curve: -2.5, hill: 22 },
        { type: 'curve',    len: 110, curve: 2.1, hill: -20 },
        { type: 'straight', len: 105, hill: 28 },
        { type: 'curve',    len: 128, curve: -2.6, hill: -24 },
        { type: 'straight', len: 95,  hill: 18 },
        { type: 'curve',    len: 118, curve: 2.4, hill: -22 },
        { type: 'curve',    len: 115, curve: -2.2, hill: 24 },
        { type: 'straight', len: 100, hill: -26 },
        { type: 'curve',    len: 122, curve: 2.5, hill: 16 },
        { type: 'curve',    len: 112, curve: -2.0, hill: -18 },
        { type: 'straight', len: 120 }
      ],
      gates: [
        { topic: 'REGLA 50/30/20',  good: '20% AL AHORRO',   bad: '0% FUTURO',      tip: 'La regla 50/30/20 equilibra necesidades, gustos y ahorro.' },
        { topic: 'EN EL BANCO',     good: 'INT. COMPUESTO',  bad: 'SIN CRECER',     tip: 'El interés compuesto genera ganancias sobre ganancias.' },
        { topic: 'IMPREVISTO',      good: 'FONDO EMERG.',    bad: 'DEUDA 50% INT.', tip: 'Un fondo de emergencia evita préstamos caros.' },
        { topic: 'TU META',         good: 'PLAN SEMANAL',    bad: 'CRÉDITO CARO',   tip: 'Planear tu ahorro compra sin pagar intereses.' },
        { topic: 'TARJETA',         good: 'PAGAR TOTAL',     bad: 'SOLO MÍNIMO',    tip: 'Pagar el total a tiempo evita intereses acumulables.' },
        { topic: 'BONO EXTRA',      good: 'SUMAR A META',    bad: 'DERROCHAR TODO', tip: 'Ahorrar parte de un ingreso extra acelera tus metas.' }
      ]
    },
    {
      id: 'metropolis_noche',
      name: 'Metrópolis Nocturna',
      subtitle: 'Inflación, Inversión, Emprendimiento y Anti-Estafas',
      badge: 'CIRCUITO 3 · AUTOPISTA NEÓN',
      accent: '#ec4899',
      skyTop: '#020617', skyMid: '#1e1b4b', skyBot: '#86198f',
      fogCol: 'rgba(134, 25, 143, ',
      sunCol: '#e0f2fe', sunY: 0.19, isNight: true,
      hillFar: '#0f172a', hillNear: '#1e1b4b',
      roadLight: '#172033', roadDark: '#101829',
      grassLight: '#0b1120', grassDark: '#131d36',
      rumbleLight: '#ec4899', rumbleDark: '#22d3ee',
      railTop: '#22d3ee', railSide: '#ec4899',
      laneCol: '#38bdf8',
      musicTempo: 154,
      musicNotes: [659, 784, 988, 1175, 988, 880, 784, 659],
      propSet: 'neon',
      layout: [
        { type: 'straight', len: 105, hill: 22 },
        { type: 'curve',    len: 118, curve: -2.7, hill: -18 },
        { type: 'curve',    len: 118, curve: 2.6, hill: 24 },
        { type: 'straight', len: 95,  hill: -24 },
        { type: 'curve',    len: 126, curve: -2.5, hill: 20 },
        { type: 'curve',    len: 120, curve: 2.8, hill: -22 },
        { type: 'straight', len: 100, hill: 24 },
        { type: 'curve',    len: 122, curve: -2.7, hill: -20 },
        { type: 'curve',    len: 116, curve: 2.5, hill: 18 },
        { type: 'straight', len: 96,  hill: -22 },
        { type: 'curve',    len: 124, curve: -2.6, hill: 22 },
        { type: 'curve',    len: 118, curve: 2.4, hill: -20 },
        { type: 'straight', len: 100, hill: 14 },
        { type: 'curve',    len: 115, curve: -2.3, hill: -16 },
        { type: 'straight', len: 115 }
      ],
      gates: [
        { topic: 'CORREO "PREMIO"', good: 'IGNORAR ESTAFA', bad: 'DEPOSITAR $50',   tip: 'Ningún premio legítimo pide dinero para enviarse.' },
        { topic: 'INFLACIÓN',       good: 'INVERTIR BIEN',  bad: 'DINERO QUIETO',   tip: 'Invertir con prudencia protege tu poder de compra.' },
        { topic: 'TU NEGOCIO',      good: 'RESTAR COSTOS',  bad: 'GASTAR VENTAS',   tip: 'Ganancia neta = Ingresos totales menos Costos.' },
        { topic: 'INVERSIÓN',       good: 'DIVERSIFICAR',   bad: '1 SOLA APUESTA',  tip: 'Diversificar reduce riesgos y protege tu ahorro.' },
        { topic: 'SEGURIDAD',       good: 'CUIDAR TU NIP',  bad: 'DAR TU CLAVE',    tip: 'Nunca compartas NIP ni contraseñas con extraños.' },
        { topic: '"DUPLICA HOY"',   good: 'EVITAR FRAUDE',  bad: 'CAER EN TRAMPA',  tip: 'Desconfía siempre de ganancias mágicas sin riesgo.' }
      ]
    }
  ];

  // ============================================================================
  // 4. AUDIO MOTORSPORT SINTETIZADO (WEBAUDIO — 100% OFFLINE)
  // ============================================================================
  const KartAudio = (() => {
    let ctx = null;
    let musicTimer = null;
    let engineOsc = null;
    let engineSub = null;
    let engineGain = null;
    let noteStep = 0;

    function isMuted() {
      return Boolean(window.AF.gameState?.muted || window.AF.gameState?.soundEnabled === false);
    }

    function getCtx() {
      if (isMuted()) return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, durMs, type = 'square', vol = 0.08, slideTo = null) {
      const c = getCtx();
      if (!c) return;
      try {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), c.currentTime + durMs / 1000);
        g.gain.setValueAtTime(vol, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + durMs / 1000);
        osc.connect(g); g.connect(c.destination);
        osc.start(); osc.stop(c.currentTime + durMs / 1000 + 0.02);
      } catch (_) {}
    }

    function startEngine() {
      stopEngine();
      const c = getCtx();
      if (!c) return;
      try {
        engineOsc = c.createOscillator();
        engineSub = c.createOscillator();
        engineGain = c.createGain();
        engineOsc.type = 'sawtooth';
        engineSub.type = 'triangle';
        engineOsc.frequency.value = 68;
        engineSub.frequency.value = 34;
        engineGain.gain.value = 0.015;
        const filt = c.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.value = 280;
        engineOsc.connect(filt);
        engineSub.connect(filt);
        filt.connect(engineGain);
        engineGain.connect(c.destination);
        engineOsc.start();
        engineSub.start();
      } catch (_) {}
    }

    function updateEngine(speedRatio, boosting, paused) {
      if (!engineOsc || !engineGain || isMuted()) return;
      try {
        const f = paused ? 48 : (62 + speedRatio * 135 + (boosting ? 42 : 0));
        engineOsc.frequency.setTargetAtTime(f, ctx.currentTime, 0.05);
        if (engineSub) engineSub.frequency.setTargetAtTime(f * 0.5, ctx.currentTime, 0.05);
        engineGain.gain.setTargetAtTime(paused ? 0.002 : (0.014 + speedRatio * 0.018), ctx.currentTime, 0.07);
      } catch (_) {}
    }

    function stopEngine() {
      try { if (engineOsc) { engineOsc.stop(); engineOsc.disconnect(); } } catch (_) {}
      try { if (engineSub) { engineSub.stop(); engineSub.disconnect(); } } catch (_) {}
      try { if (engineGain) engineGain.disconnect(); } catch (_) {}
      engineOsc = null; engineSub = null; engineGain = null;
    }

    function startMusic(circuit, finalLap = false) {
      stopMusic();
      if (isMuted()) return;
      const notes = circuit.musicNotes || [523, 659, 784, 659];
      const tempo = Math.round((circuit.musicTempo || 140) * (finalLap ? 1.14 : 1));
      const stepMs = Math.round(60000 / tempo / 2);
      noteStep = 0;
      musicTimer = setInterval(() => {
        if (isMuted()) return;
        const n = notes[noteStep % notes.length];
        tone(n, stepMs * 0.68, 'triangle', 0.038);
        if (noteStep % 2 === 0) tone(n / 4, stepMs * 0.82, 'sawtooth', 0.018);
        if (noteStep % 4 === 2) tone(n * 1.5, stepMs * 0.35, 'sine', 0.02);
        noteStep++;
      }, stepMs);
    }

    function stopMusic() {
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    }

    return {
      startEngine, updateEngine, stopEngine, startMusic, stopMusic,
      stopAll() { stopEngine(); stopMusic(); },
      countdown(go) { tone(go ? 1046 : 440, go ? 380 : 150, 'square', 0.09); },
      coin() { tone(988, 55, 'sine', 0.085, 1568); },
      itemBox() { tone(660, 70, 'triangle', 0.08, 1320); },
      itemTick(step) { tone(520 + (step % 6) * 85, 42, 'triangle', 0.055); },
      itemReady() { tone(784, 90, 'triangle', 0.09); setTimeout(() => tone(1175, 160, 'triangle', 0.095), 75); },
      itemUse() { tone(440, 180, 'sawtooth', 0.08, 1180); },
      zap() { tone(920, 110, 'sawtooth', 0.095, 220); setTimeout(() => tone(1240, 220, 'square', 0.08, 180), 90); },
      star() { [659, 784, 988, 1318].forEach((f, i) => setTimeout(() => tone(f, 110, 'triangle', 0.085), i * 65)); },
      turbo() { tone(300, 280, 'sawtooth', 0.075, 980); },
      driftSpark(lvl) { tone(540 + lvl * 200, 85, 'triangle', 0.07); },
      goodGate() { tone(587, 85, 'triangle', 0.095); setTimeout(() => tone(880, 120, 'triangle', 0.095), 75); setTimeout(() => tone(1175, 200, 'triangle', 0.095), 150); },
      badGate() { tone(230, 220, 'sawtooth', 0.08, 105); },
      shield() { tone(640, 175, 'sine', 0.09, 1020); },
      bump() { tone(150, 85, 'square', 0.055, 90); },
      lap(finalLap) {
        tone(659, 95, 'square', 0.08);
        setTimeout(() => tone(880, 115, 'square', 0.08), 105);
        if (finalLap) setTimeout(() => tone(1175, 260, 'square', 0.09), 220);
      },
      victory() {
        [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, 180, 'triangle', 0.095), i * 110));
      }
    };
  })();

  // ============================================================================
  // 5. CONSTRUCCIÓN DE PISTA 3D + GUARDARRAÍLES + CAJAS DE PODER + MINI-MAPA
  // ============================================================================
  const SEG_LEN = 200;
  const ROAD_W = 2150;
  const BASE_CAM_H = 1040;
  const BASE_CAM_DEPTH = 0.86;
  const DRAW_DIST = 175;
  const TOTAL_LAPS = 3;

  function easeInOut(a, b, pct) {
    return a + (b - a) * ((-Math.cos(pct * Math.PI) / 2) + 0.5);
  }

  function buildTrack(circuit) {
    const segments = [];
    let lastY = 0;

    function addSeg(curve, y) {
      const idx = segments.length;
      const dark = Math.floor(idx / 3) % 2 === 1;
      segments.push({
        index: idx,
        p1: { world: { x: 0, y: lastY, z: idx * SEG_LEN }, camera: {}, screen: {} },
        p2: { world: { x: 0, y: y,     z: (idx + 1) * SEG_LEN }, camera: {}, screen: {} },
        curve,
        color: {
          road:   dark ? circuit.roadDark : circuit.roadLight,
          grass:  dark ? circuit.grassDark : circuit.grassLight,
          rumble: dark ? circuit.rumbleDark : circuit.rumbleLight,
          lane:   dark ? null : circuit.laneCol
        },
        sprites: [],
        coins: [],
        itemBoxes: [],
        boostPad: null,
        gate: null
      });
      lastY = y;
    }

    function addRoadChunk(enter, hold, leave, curve, hillDelta) {
      const startY = lastY;
      const endY = startY + hillDelta * SEG_LEN;
      const total = enter + hold + leave;
      for (let n = 0; n < enter; n++) addSeg(easeInOut(0, curve, n / enter), easeInOut(startY, endY, n / total));
      for (let n = 0; n < hold; n++)  addSeg(curve, easeInOut(startY, endY, (enter + n) / total));
      for (let n = 0; n < leave; n++) addSeg(easeInOut(curve, 0, n / leave), easeInOut(startY, endY, (enter + hold + n) / total));
    }

    circuit.layout.forEach(part => {
      const e = Math.round(part.len * 0.25);
      const h = Math.round(part.len * 0.5);
      const l = part.len - e - h;
      addRoadChunk(e, h, l, part.curve || 0, part.hill || 0);
    });

    if (Math.abs(lastY) > 10) addRoadChunk(16, 26, 16, 0, -lastY / SEG_LEN);

    const N = segments.length;

    // Arquitectura y naturaleza 3D volumétrica en AMBOS lados (palmeras, faros, torres puente, rascacielos y neones!)
    for (let i = 6; i < N; i += 6) {
      const side = (i % 12 === 0) ? -1 : 1;
      if (circuit.propSet === 'coast') {
        segments[i].sprites.push({ kind: i % 24 === 0 ? 'lighthouse' : i % 18 === 0 ? 'stall' : 'palm', offset: side * (1.36 + (i % 3) * 0.12) });
        if (i % 12 === 0) segments[i].sprites.push({ kind: 'palm', offset: -side * 1.46 });
      } else if (circuit.propSet === 'bridge') {
        if (i % 18 === 0) {
          segments[i].sprites.push({ kind: 'bridge_tower', offset: -1.32 });
          segments[i].sprites.push({ kind: 'bridge_tower', offset: 1.32 });
        } else {
          segments[i].sprites.push({ kind: 'arch_lamp', offset: -1.28 });
          segments[i].sprites.push({ kind: 'arch_lamp', offset: 1.28 });
        }
      } else {
        segments[i].sprites.push({ kind: i % 18 === 0 ? 'billboard' : i % 12 === 0 ? 'skyscraper' : 'neon_lamp', offset: -1.42 });
        segments[i].sprites.push({ kind: i % 12 === 0 ? 'skyscraper' : 'neon_lamp', offset: 1.42 });
      }
    }

    // 5 Arcos Dobles Financieros muy bien espaciados (~300 segs entre cada uno para correr y leer con calma!)
    const gatesPerLap = 5;
    const gateStep = Math.floor((N - 220) / gatesPerLap);
    for (let gi = 0; gi < gatesPerLap; gi++) {
      const gData = circuit.gates[gi % circuit.gates.length];
      const segIdx = Math.min(N - 70, 180 + gi * gateStep);
      const goodLeft = Math.random() < 0.5;
      segments[segIdx].gate = {
        id: gi,
        poolIdx: gi,
        topic: gData.topic,
        leftText: goodLeft ? gData.good : gData.bad,
        rightText: goodLeft ? gData.bad : gData.good,
        goodSide: goodLeft ? 'left' : 'right',
        tip: gData.tip
      };
    }

    // 8 Filas de Cajas Misteriosas 3D (?) por vuelta (primera fila justo adelante de la salida!)
    for (let i = 38; i < N - 65; i += 205) {
      if (!segments[i].gate) {
        [-0.58, 0, 0.58].forEach(off => {
          segments[i].itemBoxes.push({ offset: off, takenUntil: 0 });
        });
      }
    }

    // Turbo Pads y líneas generosas de Monedas 3D en curvas y rectas
    for (let i = 72; i < N - 45; i += 118) {
      if (!segments[i].gate && segments[i].itemBoxes.length === 0) {
        segments[i].boostPad = { offset: ((Math.floor(i / 118)) % 2 === 0) ? -0.44 : 0.44 };
      }
    }
    for (let i = 18; i < N - 30; i += 52) {
      const lane = segments[i].curve > 0.4 ? -0.50 : segments[i].curve < -0.4 ? 0.50 : (((Math.floor(i / 52)) % 2 === 0) ? -0.44 : 0.44);
      for (let c = 0; c < 4; c++) {
        const s = segments[(i + c * 3) % N];
        if (!s.gate && s.itemBoxes.length === 0) s.coins.push({ offset: lane, takenBy: {} });
      }
    }

    // Mini-Mapa 2D cerrado estilo Grand Prix (silueta única y centrada para cada circuito)
    const rawMap = [];
    let smoothC = 0;
    for (let i = 0; i < N; i++) {
      smoothC = smoothC * 0.94 + segments[i].curve * 0.06;
      const t = (i / N) * Math.PI * 2;
      let rx = 1.0, ry = 0.68;
      if (circuit.propSet === 'coast') {
        const r = 1 + 0.24 * Math.sin(t * 2 + 0.5) + 0.12 * Math.cos(t * 3) + smoothC * 0.045;
        rawMap.push({ x: Math.cos(t) * r * 1.15, y: Math.sin(t) * r * 0.72 });
      } else if (circuit.propSet === 'bridge') {
        const r = 1 + 0.22 * Math.cos(t * 2) - 0.14 * Math.sin(t * 3) + smoothC * 0.045;
        rawMap.push({ x: Math.cos(t) * r * 1.24, y: Math.sin(t) * r * 0.66 + 0.18 * Math.sin(t * 2) });
      } else {
        const r = 1 + 0.26 * Math.sin(t * 3 - 0.4) + 0.16 * Math.cos(t * 2) + smoothC * 0.05;
        rawMap.push({ x: Math.cos(t) * r * 1.12, y: Math.sin(t) * r * 0.76 + 0.14 * Math.cos(t * 3) });
      }
    }
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < N; i++) {
      if (rawMap[i].x < minX) minX = rawMap[i].x;
      if (rawMap[i].x > maxX) maxX = rawMap[i].x;
      if (rawMap[i].y < minY) minY = rawMap[i].y;
      if (rawMap[i].y > maxY) maxY = rawMap[i].y;
    }
    const wSpan = Math.max(0.01, maxX - minX);
    const hSpan = Math.max(0.01, maxY - minY);
    const span = Math.max(wSpan, hSpan);
    const ox = (span - wSpan) * 0.5;
    const oy = (span - hSpan) * 0.5;
    const normMap = rawMap.map(p => ({
      x: 0.06 + ((p.x - minX + ox) / span) * 0.88,
      y: 0.06 + ((p.y - minY + oy) / span) * 0.88
    }));

    return { segments, length: N * SEG_LEN, mapPts: normMap };
  }

  // ============================================================================
  // 6. RENDERIZADOR 3D DE ALTA GAMA (SHADING VOLUMÉTRICO, BLOOM, SKIDS Y KARTS)
  // ============================================================================
  function drawPoly(ctx, x1, y1, x2, y2, x3, y3, x4, y4, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.lineTo(x4, y4);
    ctx.closePath(); ctx.fill();
  }

  function pathRoundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r) {
    pathRoundRect(ctx, x, y, w, h, r);
    ctx.fill();
  }

  function strokeRoundRect(ctx, x, y, w, h, r) {
    pathRoundRect(ctx, x, y, w, h, r);
    ctx.stroke();
  }

  function drawStartFinishArch3D(ctx, p1) {
    const w = p1.screen.w;
    if (w < 20 || w > 2800) return;
    const cx = p1.screen.x, baseY = p1.screen.y;
    const pillarW = Math.max(5, w * 0.115);
    const h = w * 1.06;
    const topY = baseY - h;
    const lx = cx - w * 1.1, rx = cx + w * 1.1;

    // Sombra de contacto en base de pilares
    ctx.fillStyle = 'rgba(2, 6, 23, 0.42)';
    ctx.beginPath(); ctx.ellipse(lx, baseY, pillarW * 0.8, pillarW * 0.24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(rx, baseY, pillarW * 0.8, pillarW * 0.24, 0, 0, Math.PI * 2); ctx.fill();

    // Pilares metálicos 3D biselados (cara frontal cromada + lateral sombreado + base reforzada)
    [lx, rx].forEach((px, side) => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - pillarW * 0.55, topY, pillarW * 1.1, h);
      const pg = ctx.createLinearGradient(px - pillarW * 0.5, 0, px + pillarW * 0.5, 0);
      pg.addColorStop(0, side === 0 ? '#f8fafc' : '#475569');
      pg.addColorStop(0.5, '#cbd5e1');
      pg.addColorStop(1, side === 0 ? '#334155' : '#f8fafc');
      ctx.fillStyle = pg;
      ctx.fillRect(px - pillarW * 0.42, topY, pillarW * 0.84, h);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(px - pillarW * 0.5, baseY - h * 0.18, pillarW, h * 0.18);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(px - pillarW * 0.5, baseY - h * 0.21, pillarW, h * 0.035);
    });

    // Travesaño Grand Prix con profundidad 3D y bandera a cuadros
    const bh = Math.max(16, h * 0.27);
    const spanW = (rx - lx) + pillarW * 1.1;
    ctx.fillStyle = '#020617';
    fillRoundRect(ctx, lx - pillarW * 0.55, topY - bh * 0.2, spanW, bh * 1.26, Math.max(3, bh * 0.16));
    const cols = 16;
    const bw = (rx - lx) / cols;
    for (let i = 0; i < cols; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#0f172a';
      ctx.fillRect(lx + i * bw, topY, bw + 0.6, bh * 0.48);
      ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#ffffff';
      ctx.fillRect(lx + i * bw, topY + bh * 0.48, bw + 0.6, bh * 0.48);
    }
    if (w > 95) {
      const signW = w * 1.02, signH = bh * 0.82;
      const sg = ctx.createLinearGradient(0, topY, 0, topY + signH);
      sg.addColorStop(0, '#0f172a');
      sg.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = sg;
      fillRoundRect(ctx, cx - signW / 2, topY + bh * 0.08, signW, signH, Math.max(4, signH * 0.2));
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(1.6, w * 0.015);
      strokeRoundRect(ctx, cx - signW / 2, topY + bh * 0.08, signW, signH, Math.max(4, signH * 0.2));
      ctx.fillStyle = '#fef08a';
      ctx.font = `900 italic ${Math.max(10, Math.min(24, Math.round(w * 0.062)))}px "Bahnschrift", "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('PIGCOIN KART 3D · META', cx, topY + bh * 0.65);
      ctx.textAlign = 'left';
    }
  }

  // Caja de Poder 3D Cristalina Facetada (?) estilo Mario Kart 8
  function drawItemBox3D(ctx, sx, sy, roadW, tick) {
    const s = roadW * 0.155;
    if (s < 4.5 || s > 155) return;
    const bob = Math.sin(tick * 0.1 + sx * 0.02) * s * 0.16;
    const cy = sy - s * 1.18 + bob;
    const hue = (tick * 4 + sx) % 360;

    ctx.save();
    ctx.translate(sx, cy);
    // Sombra suave y reflejo iridiscente sobre el asfalto
    ctx.fillStyle = 'rgba(2, 6, 23, 0.36)';
    ctx.beginPath(); ctx.ellipse(0, s * 1.08 - bob, s * 0.56, s * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `hsla(${hue}, 95%, 65%, 0.22)`;
    ctx.beginPath(); ctx.ellipse(0, s * 1.05 - bob, s * 0.44, s * 0.13, 0, 0, Math.PI * 2); ctx.fill();

    // Halo exterior luminoso
    const glow = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s * 0.92);
    glow.addColorStop(0, `hsla(${hue}, 95%, 72%, 0.35)`);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, s * 0.92, 0, Math.PI * 2); ctx.fill();

    // Prisma 3D isométrico de 3 caras sombreadas
    ctx.rotate(Math.sin(tick * 0.065) * 0.22);
    const r = s * 0.68;
    // Cara superior luminosa
    ctx.fillStyle = `hsla(${(hue + 25) % 360}, 95%, 74%, 0.9)`;
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.86, -r * 0.34); ctx.lineTo(0, r * 0.18); ctx.lineTo(-r * 0.86, -r * 0.34);
    ctx.closePath(); ctx.fill();
    // Cara izquierda iridiscente
    ctx.fillStyle = `hsla(${hue}, 92%, 56%, 0.86)`;
    ctx.beginPath();
    ctx.moveTo(-r * 0.86, -r * 0.34); ctx.lineTo(0, r * 0.18); ctx.lineTo(0, r); ctx.lineTo(-r * 0.86, r * 0.42);
    ctx.closePath(); ctx.fill();
    // Cara derecha más profunda
    ctx.fillStyle = `hsla(${(hue + 55) % 360}, 88%, 44%, 0.88)`;
    ctx.beginPath();
    ctx.moveTo(r * 0.86, -r * 0.34); ctx.lineTo(0, r * 0.18); ctx.lineTo(0, r); ctx.lineTo(r * 0.86, r * 0.42);
    ctx.closePath(); ctx.fill();

    // Aristas cristalinas blancas
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = Math.max(1.3, s * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.86, -r * 0.34); ctx.lineTo(r * 0.86, r * 0.42); ctx.lineTo(0, r);
    ctx.lineTo(-r * 0.86, r * 0.42); ctx.lineTo(-r * 0.86, -r * 0.34); ctx.closePath();
    ctx.stroke();

    if (s > 12) {
      ctx.font = `900 ${Math.round(s * 0.72)}px "Bahnschrift", "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = Math.max(2, s * 0.1);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.strokeText('?', 0, s * 0.28);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('?', 0, s * 0.28);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  function drawKart3D(ctx, cx, cy, scale, racer, paintObj, opts = {}) {
    const steer = opts.steer || 0;
    const driftDir = opts.driftDir || 0;
    const driftLvl = opts.driftLvl || 0;
    const boostTimer = opts.boostTimer || 0;
    const braking = Boolean(opts.braking);
    const shields = opts.shields || 0;
    const magnetOn = Boolean(opts.magnetOn);
    const starOn = Boolean(opts.starOn);
    const zapped = Boolean(opts.zapped);
    const celebrate = Boolean(opts.celebrate);
    const bounce = opts.bounce || 0;
    const tick = opts.tick || 0;

    const bodyCol = (paintObj && paintObj.overrideBody) || racer.body;
    const hiCol   = (paintObj && paintObj.overrideHi)   || racer.hi || bodyCol;
    const darkCol = (paintObj && paintObj.overrideDark) || racer.dark || '#1e293b';
    const trimCol = (paintObj && paintObj.overrideTrim) || racer.trim;

    ctx.save();
    ctx.translate(cx, cy + bounce);
    ctx.scale(scale, scale);

    // Sombra realista con oclusión ambiental suave bajo el kart + neón underglow en Turbo/Derrape
    const shGrad = ctx.createRadialGradient(0, 14, 10, 0, 14, 68);
    shGrad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
    shGrad.addColorStop(0.65, 'rgba(2, 6, 23, 0.36)');
    shGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath(); ctx.ellipse(0, 14, 68, 21, 0, 0, Math.PI * 2); ctx.fill();

    if (boostTimer > 0 || driftLvl > 0) {
      const ugCol = boostTimer > 0 ? 'rgba(34, 211, 238, 0.38)' : driftLvl >= 3 ? 'rgba(244, 114, 182, 0.38)' : 'rgba(250, 204, 21, 0.32)';
      ctx.fillStyle = ugCol;
      ctx.beginPath(); ctx.ellipse(0, 12, 54, 13, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Halo arcoíris de Estrella Invencible
    if (starOn) {
      const shue = (tick * 16) % 360;
      const starGrad = ctx.createRadialGradient(0, -18, 12, 0, -18, 76);
      starGrad.addColorStop(0, `hsla(${shue}, 95%, 70%, 0.12)`);
      starGrad.addColorStop(0.7, `hsla(${(shue + 90) % 360}, 95%, 64%, 0.32)`);
      starGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = starGrad;
      ctx.beginPath(); ctx.ellipse(0, -18, 76, 56, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `hsla(${(shue + 45) % 360}, 98%, 74%, 0.85)`;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(0, -18, 64, 48, 0, 0, Math.PI * 2); ctx.stroke();
    }

    // Halo verde magnético si está activo el Imán de Monedas
    if (magnetOn) {
      ctx.strokeStyle = `rgba(74, 222, 128, ${0.46 + Math.sin(tick * 0.3) * 0.28})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 4, 68 + (tick % 10), 23, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 4, 82 - (tick % 10), 28, 0, 0, Math.PI * 2); ctx.stroke();
    }

    // Chispas eléctricas si un bot fue electrocutado por el Rayo Anti-Deuda
    if (zapped) {
      ctx.strokeStyle = (tick % 4 < 2) ? '#fef08a' : '#f472b6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-8, -115); ctx.lineTo(12, -82); ctx.lineTo(-10, -56); ctx.lineTo(8, -28); ctx.lineTo(-4, 0);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, -18, 56, 42, 0, 0, Math.PI * 2); ctx.stroke();
    }

    // Marcas de derrape oscuras + humo volumétrico detrás de las llantas
    if (driftDir !== 0) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
      ctx.fillRect(-44 - driftDir * 14, 12, 14, 12);
      ctx.fillRect(30 - driftDir * 14, 12, 14, 12);
      for (let m = 0; m < 4; m++) {
        const smx = -driftDir * (16 + m * 14) + Math.sin(tick * 0.55 + m) * 5;
        const smy = 9 - m * 4;
        ctx.fillStyle = `rgba(241, 245, 249, ${0.34 - m * 0.07})`;
        ctx.beginPath(); ctx.arc(smx - 28, smy, 7 + m * 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(smx + 28, smy, 7 + m * 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    const lean = steer * 0.1 + driftDir * 0.16;
    ctx.rotate(lean);

    // Chispas de derrape de 3 niveles con núcleo incandescente
    if (driftDir !== 0 && driftLvl > 0) {
      const sparkCol = driftLvl >= 3 ? '#f472b6' : driftLvl === 2 ? '#fb923c' : '#38bdf8';
      const sparkCore = driftLvl >= 3 ? '#fef08a' : '#ffffff';
      [-40, 40].forEach(wx => {
        for (let s = 0; s < 6; s++) {
          const ang = ((tick * 0.55 + s * 1.1) % 3.14) - 0.35;
          const dist = 10 + ((tick * 3.2 + s * 7) % 20);
          const sx = wx - driftDir * dist * 0.72 + Math.cos(ang) * 8;
          const sy = 5 - Math.abs(Math.sin(ang)) * (12 + driftLvl * 6);
          ctx.fillStyle = sparkCol;
          ctx.beginPath(); ctx.arc(sx, sy, 4 + driftLvl * 1.15, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = sparkCore;
          ctx.beginPath(); ctx.arc(sx, sy, 2, 0, Math.PI * 2); ctx.fill();
        }
      });
    }

    // Llantas delanteras pivotando al doblar
    if (Math.abs(steer) > 0.14) {
      const fx = steer > 0 ? 37 : -49;
      ctx.fillStyle = '#020617';
      fillRoundRect(ctx, fx, -25, 13, 19, 4);
      ctx.fillStyle = '#334155';
      ctx.fillRect(fx + 2, -21, 9, 4);
    }

    // Suspensión metálica y eje trasero con brillo cromado
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-40, -6, 80, 7);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(-38, -5, 76, 2.5);

    // Llantas traseras anchas 3D con volumen cilíndrico, banda giratoria y rines metálicos
    const tread = (Math.floor(tick * 0.7) % 2) * 5;
    [-50, 29].forEach((tx, side) => {
      const tg = ctx.createLinearGradient(tx, -17, tx + 21, 15);
      tg.addColorStop(0, '#334155');
      tg.addColorStop(0.35, '#1e293b');
      tg.addColorStop(1, '#020617');
      ctx.fillStyle = '#020617';
      fillRoundRect(ctx, tx - 1, -18, 23, 34, 6);
      ctx.fillStyle = tg;
      fillRoundRect(ctx, tx + 1, -16, 19, 30, 5);
      // Ranuras deportivas giratorias
      ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.fillRect(tx + 3, -12 + tread, 15, 3.5);
      ctx.fillRect(tx + 3, 1 + tread, 15, 3.5);
      // Rim metálico brillante exterior
      ctx.fillStyle = trimCol;
      fillRoundRect(ctx, tx + (side === 0 ? 0.5 : 17.5), -10, 3, 19, 1.5);
    });

    // Tubos de escape cromados dobles + Llamas de Plasma Turbo
    [-20, 11].forEach(ex => {
      const exG = ctx.createLinearGradient(ex, 0, ex + 9, 0);
      exG.addColorStop(0, '#475569'); exG.addColorStop(0.45, '#f8fafc'); exG.addColorStop(1, '#1e293b');
      ctx.fillStyle = exG;
      fillRoundRect(ctx, ex, -18, 9, 16, 3);
      ctx.fillStyle = '#020617';
      fillRoundRect(ctx, ex + 1, -5, 7, 4, 2);
      if (boostTimer > 0) {
        const flH = 24 + (tick % 3) * 12;
        const flCol = boostTimer > 1.05 ? '#22d3ee' : '#f97316';
        ctx.fillStyle = boostTimer > 1.05 ? 'rgba(34,211,238,0.44)' : 'rgba(249,115,22,0.44)';
        ctx.beginPath(); ctx.ellipse(ex + 4.5, flH * 0.42, 12, flH * 0.72, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = flCol;
        ctx.beginPath(); ctx.moveTo(ex - 2.5, -2); ctx.lineTo(ex + 11.5, -2); ctx.lineTo(ex + 4.5, flH); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath(); ctx.moveTo(ex + 1, -2); ctx.lineTo(ex + 8, -2); ctx.lineTo(ex + 4.5, flH * 0.66); ctx.closePath(); ctx.fill();
      }
    });

    // Difusor de fibra de carbono inferior + aletas aerodinámicas
    ctx.fillStyle = '#020617';
    fillRoundRect(ctx, -39, -33, 78, 39, 13);
    ctx.fillStyle = '#1e293b';
    for (let v = -24; v <= 24; v += 12) {
      ctx.fillRect(v - 1.5, -2, 3, 7);
    }

    // Carrocería metálica 3D esculpida con barniz especular
    const chassisGrad = ctx.createLinearGradient(0, -32, 0, 4);
    chassisGrad.addColorStop(0, hiCol);
    chassisGrad.addColorStop(0.38, bodyCol);
    chassisGrad.addColorStop(0.84, darkCol);
    chassisGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = chassisGrad;
    fillRoundRect(ctx, -36, -30, 72, 32, 11);

    // Sidepods aerodinámicos laterales con bisel
    ctx.fillStyle = darkCol;
    fillRoundRect(ctx, -38, -20, 11, 19, 4);
    fillRoundRect(ctx, 27, -20, 11, 19, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(-36, -19, 8, 2.5);
    ctx.fillRect(28, -19, 8, 2.5);

    // Franja racing central doble + reflejo cristalino de carrocería
    ctx.fillStyle = trimCol;
    ctx.fillRect(-13, -30, 26, 32);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.fillRect(-4, -30, 8, 32);
    const glossG = ctx.createLinearGradient(0, -30, 0, -18);
    glossG.addColorStop(0, 'rgba(255,255,255,0.52)');
    glossG.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glossG;
    fillRoundRect(ctx, -32, -29, 64, 11, 5);

    // Placa numérica metálica biselada
    ctx.fillStyle = '#090f24';
    fillRoundRect(ctx, -11, -21, 22, 15, 4);
    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 1.2;
    strokeRoundRect(ctx, -11, -21, 22, 15, 4);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 10px "Bahnschrift", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(racer.num || '01', 0, -10.5);
    ctx.textAlign = 'left';

    // Luces traseras LED deportivas con bloom al frenar
    if (braking) {
      ctx.fillStyle = 'rgba(255, 42, 85, 0.5)';
      ctx.beginPath(); ctx.arc(-27, -9, 11, 0, Math.PI * 2); ctx.arc(27, -9, 11, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = braking ? '#ff2a55' : '#ef4444';
    fillRoundRect(ctx, -33, -12, 12, 5, 2);
    fillRoundRect(ctx, 21, -12, 12, 5, 2);
    ctx.fillStyle = '#fecaca';
    ctx.fillRect(-31, -11, 8, 1.8);
    ctx.fillRect(23, -11, 8, 1.8);

    // Alerón trasero 3D multi-plano con soportes y placas laterales
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-23, -34, 5, 8);
    ctx.fillRect(18, -34, 5, 8);
    ctx.fillStyle = '#020617';
    fillRoundRect(ctx, -39, -44, 78, 12, 4);
    const wingG = ctx.createLinearGradient(0, -43, 0, -34);
    wingG.addColorStop(0, '#ffffff');
    wingG.addColorStop(0.32, trimCol);
    wingG.addColorStop(1, bodyCol);
    ctx.fillStyle = wingG;
    fillRoundRect(ctx, -34, -42, 68, 7, 2.5);
    ctx.fillStyle = bodyCol;
    fillRoundRect(ctx, -40, -46, 7, 16, 2.5);
    fillRoundRect(ctx, 33, -46, 7, 16, 2.5);

    if (opts.smartSteerOn) {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(27, -61, 2.6, 18);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.beginPath(); ctx.arc(28.3, -62.5, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = (tick % 16 < 8) ? '#fef08a' : '#f59e0b';
      ctx.beginPath(); ctx.arc(28.3, -62.5, 4.2, 0, Math.PI * 2); ctx.fill();
    }

    // Piloto 3D con sombreado volumétrico e inclinación dinámica en curvas
    const headX = steer * 8;
    ctx.save();
    ctx.translate(headX, -48);

    if (celebrate) {
      ctx.fillStyle = racer.accent || '#fda4af';
      fillRoundRect(ctx, -23, -15, 6.5, 19, 3);
      fillRoundRect(ctx, 16.5, -15, 6.5, 19, 3);
    }

    if (racer.id === 'pig') {
      // Bufanda dorada ondeando al viento
      const scarfWave = Math.sin(tick * 0.42) * 5;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(6, 5); ctx.quadraticCurveTo(18, 2 + scarfWave * 0.5, 29 + scarfWave, 8);
      ctx.lineTo(27 + scarfWave, 14); ctx.quadraticCurveTo(16, 9 + scarfWave * 0.4, 5, 11);
      ctx.closePath(); ctx.fill();

      // Orejitas chibi fieles a pig.svg (borde frambuesa #d81b60 + interior rosa claro)
      [-12, 12].forEach((ex, idx) => {
        ctx.save();
        ctx.translate(ex, -13);
        ctx.rotate(idx === 0 ? -0.35 : 0.35);
        ctx.fillStyle = '#f47c8c';
        ctx.strokeStyle = '#be123c';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 8.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffc5cf';
        ctx.beginPath(); ctx.ellipse(0, 0.8, 3.8, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Cabecita 3D con degradado radial idéntico al nuevo pig.svg
      const pigG = ctx.createRadialGradient(-5, -8, 2, 0, -2, 18);
      pigG.addColorStop(0, '#ffd1dc');
      pigG.addColorStop(0.55, '#ffa2b0');
      pigG.addColorStop(1, '#e11d48');
      ctx.fillStyle = pigG;
      ctx.strokeStyle = '#be123c';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, -2, 17, 15.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Brillo superior y ranura de alcancía en la coronilla
      ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
      ctx.beginPath(); ctx.ellipse(-5, -9.5, 5.5, 2.4, -0.32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#880e4f';
      ctx.beginPath(); ctx.ellipse(0, -14.2, 5.2, 1.5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (racer.id === 'michi') {
      ctx.fillStyle = '#c2410c';
      ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-10, -23); ctx.lineTo(-2, -10); ctx.fill();
      ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(10, -23); ctx.lineTo(2, -10); ctx.fill();
      const mg = ctx.createRadialGradient(-4, -7, 2, 0, -2, 16);
      mg.addColorStop(0, '#fdba74'); mg.addColorStop(0.6, '#fb923c'); mg.addColorStop(1, '#c2410c');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(0, -2, 15.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; fillRoundRect(ctx, -11, -20, 22, 7.5, 3);
      ctx.fillStyle = '#0284c7'; ctx.fillRect(-11, -15, 22, 3);
    } else if (racer.id === 'guau') {
      ctx.fillStyle = '#78350f'; fillRoundRect(ctx, -21, -8, 8.5, 20, 4); fillRoundRect(ctx, 12.5, -8, 8.5, 20, 4);
      const gg = ctx.createRadialGradient(-4, -7, 2, 0, -2, 16);
      gg.addColorStop(0, '#fcd34d'); gg.addColorStop(0.6, '#d97706'); gg.addColorStop(1, '#92400e');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, -2, 15.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; fillRoundRect(ctx, -15, -9, 30, 6, 2);
      ctx.fillStyle = '#38bdf8'; fillRoundRect(ctx, -11, -8, 9, 4, 1.5); fillRoundRect(ctx, 2, -8, 9, 4, 1.5);
    } else if (racer.id === 'sofia') {
      // Licenciada María Paula: melena castaño clarito + visera celeste ejecutiva
      const mpHair = ctx.createRadialGradient(-4, -10, 2, 0, -1, 17);
      mpHair.addColorStop(0, '#ecd0ab'); mpHair.addColorStop(0.55, '#d4a777'); mpHair.addColorStop(1, '#a97748');
      ctx.fillStyle = mpHair; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0284c7'; fillRoundRect(ctx, -16, -9, 32, 5.5, 2.5);
      ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(10, -6.5, 2.6, 0, Math.PI * 2); ctx.fill();
    } else if (racer.id === 'lucas') {
      // Jorge: bufanda naranja + cabello negro peinado en librito
      ctx.fillStyle = '#f97316'; ctx.fillRect(8, 5, 20 + Math.cos(tick * 0.45) * 5, 6);
      const jg = ctx.createRadialGradient(-4, -9, 2, 0, -3, 17);
      jg.addColorStop(0, '#1f2937'); jg.addColorStop(0.45, '#0a0d12'); jg.addColorStop(1, '#020305');
      ctx.fillStyle = jg; ctx.beginPath(); ctx.arc(0, -3, 16.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38bdf8'; fillRoundRect(ctx, -12, -10, 24, 5.5, 2);
      ctx.fillStyle = '#0a0d12'; ctx.fillRect(-1.5, -18, 3, 7);
    } else if (racer.id === 'clara') {
      const cg = ctx.createRadialGradient(-4, -7, 2, 0, -2, 16);
      cg.addColorStop(0, '#b45309'); cg.addColorStop(1, '#451a03');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, -2, 15, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -18, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444'; fillRoundRect(ctx, -9, -14, 18, 4, 2);
    } else if (racer.id === 'mateo') {
      ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; fillRoundRect(ctx, -16, -12, 32, 4.5, 2); fillRoundRect(ctx, -11, -26, 22, 15, 3);
      ctx.fillStyle = '#facc15'; ctx.fillRect(-11, -15, 22, 3.2);
    } else if (racer.id === 'capi') {
      const capG = ctx.createRadialGradient(-4, -8, 2, 0, -3, 17);
      capG.addColorStop(0, '#d97706'); capG.addColorStop(1, '#78350f');
      ctx.fillStyle = capG; fillRoundRect(ctx, -15, -16, 30, 26, 10);
      ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(0, -20, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#22c55e'; ctx.fillRect(0, -27, 4, 4);
    } else {
      const kg = ctx.createRadialGradient(-4, -6, 2, 0, 0, 16);
      kg.addColorStop(0, '#9333ea'); kg.addColorStop(1, '#3b0764');
      ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-13, -10); ctx.lineTo(-14, -27); ctx.lineTo(-5, -17); ctx.lineTo(0, -29);
      ctx.lineTo(5, -17); ctx.lineTo(14, -27); ctx.lineTo(13, -10); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // Escudo holográfico translúcido de cristal energético (nunca tapa al piloto ni al kart!)
    if (shields > 0) {
      const shPulse = 0.72 + Math.sin(tick * 0.14) * 0.22;
      const domeG = ctx.createRadialGradient(0, -22, 18, 0, -22, 58);
      domeG.addColorStop(0, 'rgba(56, 189, 248, 0.01)');
      domeG.addColorStop(0.75, 'rgba(56, 189, 248, 0.06)');
      domeG.addColorStop(1, `rgba(125, 211, 252, ${(0.28 * shPulse).toFixed(2)})`);
      ctx.fillStyle = domeG;
      ctx.beginPath(); ctx.ellipse(0, -22, 58, 47, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.55 * shPulse).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, -22, 58, 47, 0, 0, Math.PI * 2); ctx.stroke();
      // Reflejo especular curvo en esquina superior izquierda del domo
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(0, -22, 54, 43, 0, Math.PI * 1.12, Math.PI * 1.38); ctx.stroke();
      ctx.lineCap = 'butt';
    }

    ctx.restore();
  }

  // Íconos vectoriales nítidos de las 6 Cajas Misteriosas (?) en el HUD del canvas
  function drawPowerIcon(ctx, itemId, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    if (itemId === 'turbo') {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#713f12';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(2, -r); ctx.lineTo(-r * 0.75, 2); ctx.lineTo(0, 2);
      ctx.lineTo(-2, r); ctx.lineTo(r * 0.75, -2); ctx.lineTo(0, -2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (itemId === 'coins') {
      [-r * 0.35, r * 0.35, 0].forEach((ox, idx) => {
        const oy = idx === 2 ? -r * 0.2 : r * 0.22;
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(ox, oy, r * 0.54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = '#78350f';
      ctx.font = `900 ${Math.round(r * 0.7)}px "Bahnschrift", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('$', 0, r * 0.06);
      ctx.textAlign = 'left';
    } else if (itemId === 'shield') {
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.92); ctx.lineTo(r * 0.82, -r * 0.52);
      ctx.lineTo(r * 0.7, r * 0.36); ctx.lineTo(0, r * 0.96);
      ctx.lineTo(-r * 0.7, r * 0.36); ctx.lineTo(-r * 0.82, -r * 0.52);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (itemId === 'magnet') {
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = r * 0.36;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(0, -r * 0.1, r * 0.62, Math.PI, 0, false);
      ctx.lineTo(r * 0.62, r * 0.55);
      ctx.moveTo(-r * 0.62, -r * 0.1);
      ctx.lineTo(-r * 0.62, r * 0.55);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-r * 0.82, r * 0.42, r * 0.4, r * 0.32);
      ctx.fillRect(r * 0.42, r * 0.42, r * 0.4, r * 0.32);
    } else if (itemId === 'zap') {
      ctx.fillStyle = '#f472b6';
      ctx.strokeStyle = '#fdf4ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(r * 0.25, -r); ctx.lineTo(-r * 0.78, -r * 0.05); ctx.lineTo(-r * 0.08, -r * 0.05);
      ctx.lineTo(-r * 0.38, r); ctx.lineTo(r * 0.78, r * 0.05); ctx.lineTo(r * 0.08, r * 0.05);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (itemId === 'star') {
      ctx.fillStyle = '#c084fc';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r * 0.96 : r * 0.44;
        const ang = (i * Math.PI / 5) - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  // Props Volumétricos 3D (con luz solar direccional, sombra proyectada y materiales ricos)
  function drawRoadsideProp(ctx, kind, sx, sy, roadW, isNight, tick) {
    const s = roadW * 0.46;
    if (s < 5 || s > 640) return;

    // Sombra proyectada sobre el terreno
    ctx.fillStyle = 'rgba(2, 6, 23, 0.3)';
    ctx.beginPath(); ctx.ellipse(sx + s * 0.08, sy, s * 0.48, s * 0.11, 0, 0, Math.PI * 2); ctx.fill();

    if (kind === 'palm') {
      const sway = Math.sin(tick * 0.045 + sx * 0.01) * s * 0.06;
      const tx = sx + sway, ty = sy - s * 1.34;
      // Tronco curvado sombreado + brillo solar
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = Math.max(2.5, s * 0.16);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + s * 0.14, sy - s * 0.64, tx, ty); ctx.stroke();
      ctx.strokeStyle = '#b45309'; ctx.lineWidth = Math.max(1.2, s * 0.075);
      ctx.beginPath(); ctx.moveTo(sx - s * 0.02, sy); ctx.quadraticCurveTo(sx + s * 0.1, sy - s * 0.64, tx - s * 0.02, ty); ctx.stroke();
      ctx.lineCap = 'butt';
      // 6 hojas de palmera en 2 niveles de sombra y luz tropical
      ctx.fillStyle = '#14532d';
      ctx.beginPath(); ctx.ellipse(tx - s * 0.42, ty + s * 0.08, s * 0.48, s * 0.14, -0.42, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(tx + s * 0.42, ty + s * 0.08, s * 0.48, s * 0.14, 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath(); ctx.ellipse(tx - s * 0.34, ty - s * 0.04, s * 0.46, s * 0.14, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(tx + s * 0.34, ty - s * 0.04, s * 0.46, s * 0.14, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath(); ctx.ellipse(tx - s * 0.18, ty - s * 0.15, s * 0.34, s * 0.1, -0.08, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(tx + s * 0.18, ty - s * 0.15, s * 0.34, s * 0.1, 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.beginPath(); ctx.arc(tx - s * 0.07, ty + s * 0.08, s * 0.075, 0, Math.PI * 2); ctx.arc(tx + s * 0.07, ty + s * 0.09, s * 0.075, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'lighthouse') {
      // Faro 3D cilíndrico con haz luminoso giratorio
      const beamSweep = Math.sin(tick * 0.04) * s * 1.4;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.18)';
      ctx.beginPath();
      ctx.moveTo(sx, sy - s * 1.9);
      ctx.lineTo(sx + beamSweep - s * 0.6, sy - s * 2.35);
      ctx.lineTo(sx + beamSweep + s * 0.6, sy - s * 1.65);
      ctx.closePath(); ctx.fill();

      const lhG = ctx.createLinearGradient(sx - s * 0.28, 0, sx + s * 0.28, 0);
      lhG.addColorStop(0, '#f8fafc'); lhG.addColorStop(0.55, '#e2e8f0'); lhG.addColorStop(1, '#64748b');
      ctx.fillStyle = lhG;
      ctx.beginPath();
      ctx.moveTo(sx - s * 0.3, sy); ctx.lineTo(sx - s * 0.22, sy - s * 1.8);
      ctx.lineTo(sx + s * 0.22, sy - s * 1.8); ctx.lineTo(sx + s * 0.3, sy);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(sx - s * 0.24, sy - s * 1.44, s * 0.48, s * 0.28);
      ctx.fillRect(sx - s * 0.27, sy - s * 0.78, s * 0.54, s * 0.28);
      ctx.fillStyle = '#fde047'; ctx.fillRect(sx - s * 0.21, sy - s * 2.06, s * 0.42, s * 0.27);
      ctx.fillStyle = '#991b1b';
      ctx.beginPath(); ctx.moveTo(sx - s * 0.3, sy - s * 2.06); ctx.lineTo(sx, sy - s * 2.34); ctx.lineTo(sx + s * 0.3, sy - s * 2.06); ctx.fill();
    } else if (kind === 'stall') {
      ctx.fillStyle = '#78350f'; ctx.fillRect(sx - s * 0.6, sy - s * 0.78, s * 1.2, s * 0.78);
      ctx.fillStyle = '#451a03'; ctx.fillRect(sx + s * 0.32, sy - s * 0.78, s * 0.28, s * 0.78);
      ctx.fillStyle = '#fffbeb'; ctx.fillRect(sx - s * 0.52, sy - s * 0.66, s * 0.78, s * 0.42);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#fef3c7';
        ctx.fillRect(sx - s * 0.66 + i * s * 0.22, sy - s * 1.06, s * 0.22, s * 0.32);
      }
    } else if (kind === 'bridge_tower') {
      const btG = ctx.createLinearGradient(sx - s * 0.24, 0, sx + s * 0.24, 0);
      btG.addColorStop(0, '#fef08a'); btG.addColorStop(0.5, '#f59e0b'); btG.addColorStop(1, '#78350f');
      ctx.fillStyle = btG; ctx.fillRect(sx - s * 0.22, sy - s * 2.35, s * 0.44, s * 2.35);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(sx - s * 0.26, sy - s * 1.65, s * 0.52, s * 0.14);
      ctx.fillRect(sx - s * 0.26, sy - s * 0.95, s * 0.52, s * 0.14);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.38)'; ctx.beginPath(); ctx.arc(sx, sy - s * 2.42, s * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(sx, sy - s * 2.42, s * 0.16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.58)'; ctx.lineWidth = Math.max(1, s * 0.03);
      ctx.beginPath(); ctx.moveTo(sx, sy - s * 2.2); ctx.lineTo(sx - s * 0.95, sy - s * 0.2);
      ctx.moveTo(sx, sy - s * 2.2); ctx.lineTo(sx + s * 0.95, sy - s * 0.2); ctx.stroke();
    } else if (kind === 'arch_lamp') {
      ctx.fillStyle = '#334155'; ctx.fillRect(sx - s * 0.05, sy - s * 1.15, s * 0.1, s * 1.15);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.3)'; ctx.beginPath(); ctx.arc(sx, sy - s * 1.2, s * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(sx, sy - s * 1.2, s * 0.13, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'billboard') {
      ctx.fillStyle = '#334155'; ctx.fillRect(sx - s * 0.08, sy - s * 1.6, s * 0.16, s * 1.6);
      ctx.fillStyle = '#090f24';
      fillRoundRect(ctx, sx - s * 0.72, sy - s * 1.9, s * 1.44, s * 0.74, Math.max(2, s * 0.08));
      ctx.strokeStyle = (tick % 20 < 10) ? '#22d3ee' : '#ec4899';
      ctx.lineWidth = Math.max(2, s * 0.05);
      strokeRoundRect(ctx, sx - s * 0.72, sy - s * 1.9, s * 1.44, s * 0.74, Math.max(2, s * 0.08));
      if (s > 40) {
        ctx.fillStyle = '#fef08a'; ctx.font = `900 italic ${Math.round(s * 0.2)}px "Bahnschrift", sans-serif`;
        ctx.textAlign = 'center'; ctx.fillText('AHORRA +20%', sx, sy - s * 1.44); ctx.textAlign = 'left';
      }
    } else if (kind === 'skyscraper') {
      const h = s * 2.68, w = s * 1.12;
      const bG = ctx.createLinearGradient(sx - w * 0.5, sy - h, sx + w * 0.25, sy);
      bG.addColorStop(0, '#1e293b'); bG.addColorStop(1, '#090f24');
      ctx.fillStyle = bG; ctx.fillRect(sx - w * 0.5, sy - h, w * 0.72, h);
      ctx.fillStyle = '#020617'; ctx.fillRect(sx + w * 0.22, sy - h, w * 0.28, h);
      ctx.fillStyle = isNight ? '#22d3ee' : '#94a3b8';
      ctx.fillRect(sx - w * 0.5, sy - h, w, Math.max(2, s * 0.05));
      // Antena roja parpadeante
      ctx.fillStyle = '#64748b'; ctx.fillRect(sx - s * 0.03, sy - h - s * 0.44, s * 0.06, s * 0.44);
      ctx.fillStyle = (tick % 30 < 15) ? '#ef4444' : '#fda4af';
      ctx.beginPath(); ctx.arc(sx, sy - h - s * 0.46, s * 0.075, 0, Math.PI * 2); ctx.fill();
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 3; c++) {
          ctx.fillStyle = (r + c) % 3 === 0 ? '#38bdf8' : '#fde047';
          ctx.fillRect(sx - w * 0.42 + c * w * 0.22, sy - h * 0.88 + r * h * 0.14, w * 0.14, h * 0.065);
        }
      }
    } else if (kind === 'neon_lamp') {
      ctx.fillStyle = '#334155'; ctx.fillRect(sx - s * 0.05, sy - s * 1.24, s * 0.1, s * 1.24);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.3)'; ctx.beginPath(); ctx.arc(sx, sy - s * 1.24, s * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#22d3ee'; fillRoundRect(ctx, sx - s * 0.26, sy - s * 1.29, s * 0.52, s * 0.11, s * 0.04);
    }
  }

  function drawCoin3D(ctx, sx, sy, roadW, tick) {
    const r = roadW * 0.088;
    if (r < 2.5 || r > 96) return;
    const cosSpin = Math.cos(tick * 0.13);
    const spinW = Math.max(0.22, Math.abs(cosSpin));
    const edgeOff = (cosSpin >= 0 ? 1 : -1) * Math.max(1.5, r * 0.16 * (1 - spinW * 0.4));
    const bob = Math.sin(tick * 0.12 + sx * 0.02) * r * 0.18;

    ctx.save();
    ctx.translate(sx, sy - r * 1.42 + bob);
    // Sombra suave
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.beginPath(); ctx.ellipse(0, r * 1.35 - bob, r * 0.72, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();
    // Grosor lateral 3D metálico
    ctx.fillStyle = '#b45309';
    ctx.beginPath(); ctx.ellipse(edgeOff, 0, r * spinW, r, 0, 0, Math.PI * 2); ctx.fill();
    // Cara dorada brillante con degradado
    const cg = ctx.createLinearGradient(-r * spinW, -r, r * spinW, r);
    cg.addColorStop(0, '#fef9c3'); cg.addColorStop(0.5, '#facc15'); cg.addColorStop(1, '#ea580c');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(0, 0, r * spinW, r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.beginPath(); ctx.ellipse(0, 0, r * spinW * 0.74, r * 0.74, 0, 0, Math.PI * 2); ctx.stroke();
    if (r > 9 && spinW > 0.45) {
      ctx.fillStyle = '#9a3412';
      ctx.font = `900 ${Math.round(r * 0.95)}px "Bahnschrift", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('$', 0, r * 0.34);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  function drawDecisionGate3D(ctx, gate, p1, tick, playerX) {
    const w = p1.screen.w;
    if (w < 22 || w > 2600) return;
    const cx = p1.screen.x, baseY = p1.screen.y;
    const pillarW = Math.max(4.5, w * 0.095);
    const gateH = w * 0.98;
    const topY = baseY - gateH;
    const leftX = cx - w * 1.06, rightX = cx + w * 1.06;
    const aimedLeft = playerX < 0;

    // Pilares metálicos 3D con acento dorado
    [leftX, cx, rightX].forEach((px, idx) => {
      const pw = idx === 1 ? pillarW * 0.8 : pillarW;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - pw / 2, topY, pw, gateH);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(px - pw * 0.22, topY, pw * 0.44, gateH);
    });

    // Cortinas holográficas degradadas verticales + flechas flotantes en el carril elegido
    const pulse = 0.24 + Math.sin(tick * 0.16) * 0.07;
    const lG = ctx.createLinearGradient(0, topY + gateH * 0.24, 0, baseY);
    lG.addColorStop(0, `rgba(56, 189, 248, ${(aimedLeft ? pulse + 0.22 : pulse * 0.6).toFixed(2)})`);
    lG.addColorStop(1, 'rgba(56, 189, 248, 0.04)');
    ctx.fillStyle = lG;
    ctx.fillRect(leftX + pillarW * 0.4, topY + gateH * 0.24, (cx - leftX) - pillarW * 0.8, gateH * 0.76);

    const rG = ctx.createLinearGradient(0, topY + gateH * 0.24, 0, baseY);
    rG.addColorStop(0, `rgba(250, 204, 21, ${(!aimedLeft ? pulse + 0.22 : pulse * 0.6).toFixed(2)})`);
    rG.addColorStop(1, 'rgba(250, 204, 21, 0.04)');
    ctx.fillStyle = rG;
    ctx.fillRect(cx + pillarW * 0.4, topY + gateH * 0.24, (rightX - cx) - pillarW * 0.8, gateH * 0.76);

    // Travesaño LED biselado redondeado
    const headerH = Math.max(19, gateH * 0.37);
    const fullW = (rightX - leftX) + pillarW;
    ctx.fillStyle = '#070d1e';
    fillRoundRect(ctx, leftX - pillarW / 2, topY - headerH * 0.3, fullW, headerH * 1.24, Math.max(4, headerH * 0.18));
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.6, w * 0.015);
    strokeRoundRect(ctx, leftX - pillarW / 2, topY - headerH * 0.3, fullW, headerH * 1.24, Math.max(4, headerH * 0.18));

    if (w > 80) {
      const fSize = Math.max(11, Math.min(25, Math.round(w * 0.064)));
      ctx.font = `900 ${fSize}px "Bahnschrift", "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      const laneW = (cx - leftX) - pillarW * 0.85;
      const maxTxtW = Math.max(28, laneW - 10);

      ctx.fillStyle = aimedLeft ? '#0284c7' : '#0f2947';
      fillRoundRect(ctx, leftX + pillarW * 0.42, topY + 2, laneW, headerH * 0.8, Math.max(3, headerH * 0.14));
      ctx.fillStyle = '#ffffff';
      ctx.fillText(gate.leftText, (leftX + cx) / 2, topY + headerH * 0.58, maxTxtW);

      ctx.fillStyle = !aimedLeft ? '#d97706' : '#52300e';
      fillRoundRect(ctx, cx + pillarW * 0.42, topY + 2, laneW, headerH * 0.8, Math.max(3, headerH * 0.14));
      ctx.fillStyle = '#fef9c3';
      ctx.fillText(gate.rightText, (cx + rightX) / 2, topY + headerH * 0.58, maxTxtW);
      ctx.textAlign = 'left';
    }
  }

  // Renderizador 3D AAA (cielo volumétrico, montañas sombreadas, agua brillante, asfalto continuo 3D)
  function renderRoadScene3D(ctx, circuit, track, camState, allDrivers, vpX, vpY, vpW, vpH, tick, demoMode = false) {
    const N = track.segments.length;
    ctx.save();
    ctx.beginPath();
    ctx.rect(vpX, vpY, vpW, vpH);
    ctx.clip();

    if (camState.shake > 0) {
      ctx.translate((Math.random() - 0.5) * camState.shake * 2, (Math.random() - 0.5) * camState.shake * 1.5);
    }

    const camDepth = BASE_CAM_DEPTH * (camState.boostTimer > 0 ? 0.89 : 1.0);
    const camHeight = BASE_CAM_H + (camState.introDrop || 0);
    const bankAngle = (camState.bank || 0) * 0.032;

    if (Math.abs(bankAngle) > 0.0005) {
      ctx.translate(vpX + vpW / 2, vpY + vpH / 2);
      ctx.rotate(bankAngle);
      ctx.translate(-(vpX + vpW / 2), -(vpY + vpH / 2));
    }

    const camZ = (camState.z - 520 + track.length) % track.length;
    const baseIdx = Math.floor(camZ / SEG_LEN) % N;
    const baseSeg = track.segments[baseIdx];
    const basePct = (camZ % SEG_LEN) / SEG_LEN;

    const pSegIdx = Math.floor(camState.z / SEG_LEN) % N;
    const pSeg = track.segments[pSegIdx];
    const pPct = (camState.z % SEG_LEN) / SEG_LEN;
    const playerY = pSeg.p1.world.y + (pSeg.p2.world.y - pSeg.p1.world.y) * pPct;

    // 1. CIELO ATMOSFÉRICO VOLUMÉTRICO, SOL/LUNA CON RAYOS DE LUZ, NUBES 3D Y HORIZONTE PARALLAX
    const padX = 52, padY = 44;
    const horizonY = vpY + vpH * 0.52;
    const skyG = ctx.createLinearGradient(0, vpY - padY, 0, horizonY + 14);
    skyG.addColorStop(0, circuit.skyTop);
    skyG.addColorStop(0.55, circuit.skyMid);
    skyG.addColorStop(1, circuit.skyBot);
    ctx.fillStyle = skyG;
    ctx.fillRect(vpX - padX, vpY - padY, vpW + padX * 2, (horizonY - vpY) + padY + 26);

    // Sol o Luna con halo multicapa y rayos atmosféricos suaves
    const sunX = vpX + ((vpW * 0.72 - camState.bgOffset * 0.14) % (vpW + 140) + vpW + 140) % (vpW + 140) - 70;
    const sunY = vpY + vpH * circuit.sunY;
    const sunHalo = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, circuit.isNight ? 88 : 165);
    sunHalo.addColorStop(0, circuit.isNight ? 'rgba(224,242,254,0.82)' : 'rgba(255,251,235,0.95)');
    sunHalo.addColorStop(0.32, circuit.isNight ? 'rgba(56,189,248,0.28)' : 'rgba(254,240,138,0.48)');
    sunHalo.addColorStop(0.68, circuit.isNight ? 'rgba(139,92,246,0.12)' : 'rgba(251,146,60,0.16)');
    sunHalo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sunHalo;
    ctx.beginPath(); ctx.arc(sunX, sunY, circuit.isNight ? 88 : 165, 0, Math.PI * 2); ctx.fill();

    if (!circuit.isNight) {
      // Rayos solares diagonales suaves
      ctx.fillStyle = 'rgba(254, 249, 195, 0.08)';
      ctx.beginPath();
      ctx.moveTo(sunX - 18, sunY); ctx.lineTo(sunX - 150, horizonY + 10); ctx.lineTo(sunX - 70, horizonY + 10);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(sunX + 12, sunY); ctx.lineTo(sunX + 60, horizonY + 10); ctx.lineTo(sunX + 145, horizonY + 10);
      ctx.closePath(); ctx.fill();
    }

    ctx.fillStyle = circuit.sunCol;
    ctx.beginPath(); ctx.arc(sunX, sunY, circuit.isNight ? 20 : 30, 0, Math.PI * 2); ctx.fill();
    if (circuit.isNight) {
      ctx.fillStyle = circuit.skyTop;
      ctx.beginPath(); ctx.arc(sunX + 7, sunY - 5, 17, 0, Math.PI * 2); ctx.fill();
    }

    if (circuit.isNight) {
      // Estrellas titilantes + reflectores diagonales de estadio + estrella fugaz
      for (let r = 0; r < 3; r++) {
        const bx = vpX + vpW * (0.18 + r * 0.32);
        const sweep = Math.sin(tick * 0.018 + r * 2.1) * 140;
        const beamG = ctx.createLinearGradient(bx, horizonY, bx + sweep, vpY);
        beamG.addColorStop(0, r % 2 === 0 ? 'rgba(34,211,238,0.16)' : 'rgba(236,72,153,0.16)');
        beamG.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = beamG;
        ctx.beginPath();
        ctx.moveTo(bx - 12, horizonY); ctx.lineTo(bx + sweep - 55, vpY - 20);
        ctx.lineTo(bx + sweep + 55, vpY - 20); ctx.lineTo(bx + 12, horizonY);
        ctx.closePath(); ctx.fill();
      }
      for (let s = 0; s < 48; s++) {
        const stx = vpX + ((s * 67 - Math.floor(camState.bgOffset * 0.08)) % vpW + vpW) % vpW;
        const sty = vpY + 8 + (s % 12) * 17;
        ctx.fillStyle = (tick + s * 5) % 44 < 22 ? '#ffffff' : '#93c5fd';
        ctx.fillRect(stx, sty, (s % 5 === 0) ? 2.6 : 1.6, (s % 5 === 0) ? 2.6 : 1.6);
      }
      const shootPhase = (tick % 240);
      if (shootPhase < 36) {
        const sx = vpX + vpW * 0.18 + shootPhase * 14;
        const sy = vpY + 26 + shootPhase * 3.2;
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 38, sy - 9); ctx.stroke();
      }
    } else {
      // Nubes cúmulo volumétricas con base sombreada y corona iluminada
      for (let c = 0; c < 6; c++) {
        const cx = vpX + ((c * 225 - camState.bgOffset * 0.16) % (vpW + 220) + vpW + 220) % (vpW + 220) - 110;
        const cy = vpY + 34 + (c % 3) * 28;
        ctx.fillStyle = circuit.propSet === 'bridge' ? 'rgba(254, 215, 170, 0.34)' : 'rgba(186, 230, 253, 0.44)';
        ctx.beginPath(); ctx.ellipse(cx + 8, cy + 7, 66, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = circuit.propSet === 'bridge' ? 'rgba(255, 247, 237, 0.8)' : 'rgba(255, 255, 255, 0.86)';
        ctx.beginPath();
        ctx.ellipse(cx - 18, cy + 1, 34, 15, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 12, cy - 8, 38, 19, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 42, cy + 2, 28, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (circuit.propSet === 'coast') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 2;
        for (let g = 0; g < 4; g++) {
          const gx = vpX + ((g * 220 + tick * 0.9 - camState.bgOffset * 0.2) % (vpW + 80) + vpW + 80) % (vpW + 80) - 40;
          const gy = vpY + 52 + (g % 2) * 30 + Math.sin(tick * 0.08 + g) * 6;
          const flap = Math.sin(tick * 0.18 + g * 2) * 5;
          ctx.beginPath(); ctx.moveTo(gx - 9, gy + flap); ctx.lineTo(gx, gy); ctx.lineTo(gx + 9, gy + flap); ctx.stroke();
        }
      } else if (circuit.propSet === 'bridge') {
        const bCols = ['#ef4444', '#38bdf8', '#facc15'];
        for (let b = 0; b < 3; b++) {
          const bx = vpX + ((b * 310 + 120 - camState.bgOffset * 0.15) % (vpW + 100) + vpW + 100) % (vpW + 100) - 50;
          const by = vpY + 60 + b * 24 + Math.sin(tick * 0.03 + b) * 7;
          ctx.fillStyle = bCols[b];
          ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(bx - 3, by - 12, 6, 22);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(bx - 4, by + 17, 8, 6);
        }
      }
    }

    // HORIZONTE PARALLAX VOLUMÉTRICO EN 2 CAPAS (Montañas 3D Facetadas + Bahía / Skyline Cyber)
    if (circuit.propSet === 'neon') {
      // Capa lejana de rascacielos + capa frontal iluminada con reflejo neón
      for (let m = -2; m < 14; m++) {
        const mx = vpX + m * 102 - ((camState.bgOffset * 0.2) % 102);
        const bh = 58 + ((m * 41) & 63);
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(mx, horizonY - bh, 64, bh + 16);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(mx + 48, horizonY - bh, 16, bh + 16);
      }
      for (let m = -2; m < 12; m++) {
        const mx = vpX + m * 124 - ((camState.bgOffset * 0.34) % 124);
        const bh = 38 + ((m * 29) & 47);
        ctx.fillStyle = '#090f24';
        ctx.fillRect(mx, horizonY - bh, 78, bh + 16);
        ctx.fillStyle = m % 2 === 0 ? '#22d3ee' : '#ec4899';
        ctx.fillRect(mx, horizonY - bh, 78, 2.5);
        for (let wy = 10; wy < bh - 8; wy += 12) {
          ctx.fillStyle = (m + wy) % 3 === 0 ? 'rgba(56,189,248,0.62)' : 'rgba(250,204,21,0.52)';
          ctx.fillRect(mx + 10, horizonY - bh + wy, 14, 5);
          ctx.fillRect(mx + 34, horizonY - bh + wy, 14, 5);
        }
      }
    } else if (circuit.propSet === 'bridge') {
      // Horizonte épico de Puente del Banco: Skyline dorado + Torres Monumentales Golden Gate + Bahía al Atardecer!
      for (let m = -2; m < 10; m++) {
        const mx = vpX + m * 170 - ((camState.bgOffset * 0.18) % 170);
        const pk = 72 + ((Math.abs(m) * 37) % 44);
        ctx.fillStyle = '#581c87';
        ctx.beginPath(); ctx.moveTo(mx - 85, horizonY); ctx.lineTo(mx + 40, horizonY - pk); ctx.lineTo(mx + 165, horizonY); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#9a3412';
        ctx.beginPath(); ctx.moveTo(mx - 85, horizonY); ctx.lineTo(mx + 40, horizonY - pk); ctx.lineTo(mx + 56, horizonY); ctx.closePath(); ctx.fill();
      }
      // Dos torres colgantes doradas monumentales con cables parabólicos en el horizonte
      const t1x = vpX + ((vpW * 0.25 - camState.bgOffset * 0.24) % (vpW + 240) + vpW + 240) % (vpW + 240) - 120;
      const t2x = t1x + 360;
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(t1x - 170, horizonY - 14);
      ctx.quadraticCurveTo(t1x - 70, horizonY - 38, t1x, horizonY - 122);
      ctx.quadraticCurveTo((t1x + t2x) / 2, horizonY - 34, t2x, horizonY - 122);
      ctx.quadraticCurveTo(t2x + 70, horizonY - 38, t2x + 170, horizonY - 14);
      ctx.stroke();
      [t1x, t2x].forEach(tx => {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(tx - 14, horizonY - 126, 6, 126);
        ctx.fillRect(tx + 8, horizonY - 126, 6, 126);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(tx - 16, horizonY - 112, 32, 6);
        ctx.fillRect(tx - 16, horizonY - 76, 32, 6);
        ctx.fillRect(tx - 16, horizonY - 40, 32, 5);
      });
      // Bahía dorada con reflejo solar brillante
      const bayG = ctx.createLinearGradient(0, horizonY - 10, 0, horizonY + 14);
      bayG.addColorStop(0, '#0c4a6e'); bayG.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = bayG;
      ctx.fillRect(vpX - padX, horizonY - 9, vpW + padX * 2, 20);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.65)';
      for (let w = 0; w < 6; w++) {
        ctx.fillRect(sunX - 46 + w * 5, horizonY - 7 + w * 2.8, 92 - w * 10, 2);
      }
    } else {
      // Costa Mercado: Cordillera costera 3D orgánica asimétrica + colinas tropicales + bahía turquesa con veleros!
      const peaks = [
        { ox: 0,   w: 260, h: 108 }, { ox: 170, w: 220, h: 78 },
        { ox: 330, w: 290, h: 118 }, { ox: 540, w: 210, h: 86 },
        { ox: 700, w: 270, h: 104 }, { ox: 890, w: 240, h: 82 }
      ];
      const spanM = 1100;
      for (let rep = -1; rep <= 1; rep++) {
        peaks.forEach(pk => {
          const mx = vpX + rep * spanM + pk.ox - (((camState.bgOffset * 0.2) % spanM + spanM) % spanM);
          if (mx + pk.w < vpX - 120 || mx - pk.w > vpX + vpW + 120) return;
          const apexX = mx + pk.w * 0.44;
          const apexY = horizonY - pk.h;
          ctx.fillStyle = '#0369a1';
          ctx.beginPath(); ctx.moveTo(mx, horizonY); ctx.lineTo(apexX, apexY); ctx.lineTo(mx + pk.w, horizonY); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath(); ctx.moveTo(mx, horizonY); ctx.lineTo(apexX, apexY); ctx.lineTo(apexX + pk.w * 0.08, horizonY); ctx.closePath(); ctx.fill();
          ctx.fillStyle = 'rgba(224, 242, 254, 0.48)';
          ctx.beginPath(); ctx.moveTo(apexX - pk.w * 0.12, apexY + pk.h * 0.28); ctx.lineTo(apexX, apexY); ctx.lineTo(apexX + pk.w * 0.14, apexY + pk.h * 0.28); ctx.closePath(); ctx.fill();
        });
      }
      // Colinas tropicales frontales en 2 tonos verdes
      for (let h = -2; h < 11; h++) {
        const hx = vpX + h * 155 - ((camState.bgOffset * 0.34) % 155);
        const hh = 24 + ((Math.abs(h) * 19) % 18);
        ctx.fillStyle = h % 2 === 0 ? '#0f766e' : '#15803d';
        ctx.beginPath(); ctx.ellipse(hx + 76, horizonY, 108, hh, 0, Math.PI, 0); ctx.fill();
      }
      // Mar turquesa brillante en el horizonte con reflejos y veleros blancos
      const seaG = ctx.createLinearGradient(0, horizonY - 10, 0, horizonY + 12);
      seaG.addColorStop(0, '#0284c7'); seaG.addColorStop(1, '#38bdf8');
      ctx.fillStyle = seaG;
      ctx.fillRect(vpX - padX, horizonY - 9, vpW + padX * 2, 18);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      for (let g = 0; g < 9; g++) {
        const gx = vpX + ((g * 135 + tick * 0.4 - camState.bgOffset * 0.25) % vpW + vpW) % vpW;
        ctx.fillRect(gx, horizonY - 5 + (g % 3) * 3, 24, 1.5);
      }
      for (let sb = 0; sb < 3; sb++) {
        const sbx = vpX + ((sb * 340 + 180 + tick * 0.15 - camState.bgOffset * 0.26) % vpW + vpW) % vpW;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(sbx, horizonY - 16); ctx.lineTo(sbx + 7, horizonY - 6); ctx.lineTo(sbx - 2, horizonY - 6); ctx.closePath(); ctx.fill();
      }
    }

    // Base de terreno bajo el horizonte
    ctx.fillStyle = circuit.grassDark;
    ctx.fillRect(vpX - padX, horizonY, vpW + padX * 2, vpH - (horizonY - vpY) + padY);

    // 2. PROYECCIÓN 3D SIN COSTURAS (SEAM-FREE) + BORDILLOS 3D + GUARDARRAÍLES CON POSTES + NIEBLA
    const projList = [];
    let maxy = vpY + vpH + padY;
    let x = 0;
    let dx = -(baseSeg.curve * basePct);

    function projectPt(pt, camX, camY, cZ) {
      pt.camera.x = pt.world.x - camX;
      pt.camera.y = pt.world.y - camY;
      pt.camera.z = pt.world.z - cZ;
      if (pt.camera.z <= 1) { pt.screen.scale = 0; return; }
      pt.screen.scale = camDepth / pt.camera.z;
      pt.screen.x = vpX + (vpW / 2) + (pt.screen.scale * pt.camera.x * (vpW / 2));
      pt.screen.y = vpY + (vpH / 2) - (pt.screen.scale * pt.camera.y * (vpH / 2));
      pt.screen.w = pt.screen.scale * ROAD_W * (vpW / 2);
    }

    for (let n = 0; n < DRAW_DIST; n++) {
      const seg = track.segments[(baseIdx + n) % N];
      const looped = seg.index < baseIdx;
      const segCamZ = camZ - (looped ? track.length : 0);

      projectPt(seg.p1, (camState.x * ROAD_W) - x, playerY + camHeight, segCamZ);
      projectPt(seg.p2, (camState.x * ROAD_W) - x - dx, playerY + camHeight, segCamZ);

      x += dx;
      dx += seg.curve;

      projList.push({
        n,
        seg,
        clip: maxy,
        p1s: { x: seg.p1.screen.x, y: seg.p1.screen.y, w: seg.p1.screen.w, scale: seg.p1.screen.scale },
        p2s: { x: seg.p2.screen.x, y: seg.p2.screen.y, w: seg.p2.screen.w, scale: seg.p2.screen.scale }
      });

      if (seg.p1.camera.z <= camDepth || seg.p2.screen.y >= seg.p1.screen.y || seg.p2.screen.y >= maxy) continue;

      const x1 = seg.p1.screen.x, y1 = seg.p1.screen.y, w1 = seg.p1.screen.w;
      const x2 = seg.p2.screen.x, y2 = seg.p2.screen.y, w2 = seg.p2.screen.w;
      // Límites verticales enteros exactos: el terreno NUNCA invade el asfalto del segmento inferior (0 líneas horizontales!)
      const iyTop = Math.floor(y2);
      const iyBot = Math.floor(Math.min(y1, maxy));
      if (iyBot <= iyTop) { maxy = Math.min(maxy, y2); continue; }
      const y1o = iyBot + 0.65;
      const y2o = iyTop;
      const r1 = w1 * 0.145, r2 = w2 * 0.145;

      // Terreno lateral acotado estrictamente a [iyTop .. iyBot] (cero sangrado sobre la pista!)
      ctx.fillStyle = seg.color.grass;
      ctx.fillRect(vpX - padX, iyTop, vpW + padX * 2, iyBot - iyTop);
      if (circuit.propSet === 'coast') {
        const shoreOff1 = w1 * 2.45, shoreOff2 = w2 * 2.45;
        ctx.fillStyle = seg.index % 6 < 3 ? '#0ea5e9' : '#38bdf8';
        drawPoly(ctx, vpX - padX, iyBot, x1 - shoreOff1, iyBot, x2 - shoreOff2, iyTop, vpX - padX, iyTop, ctx.fillStyle);
        drawPoly(ctx, x1 + shoreOff1, iyBot, vpX + vpW + padX, iyBot, vpX + vpW + padX, iyTop, x2 + shoreOff2, iyTop, ctx.fillStyle);
      } else if (circuit.propSet === 'neon') {
        const gOff1 = w1 * 1.68, gOff2 = w2 * 1.68;
        if (seg.index % 6 === 0) {
          drawPoly(ctx, x1 - gOff1, iyBot, x1 - w1 * 1.24, iyBot, x2 - w2 * 1.24, iyTop, x2 - gOff2, iyTop, 'rgba(34,211,238,0.22)');
          drawPoly(ctx, x1 + w1 * 1.24, iyBot, x1 + gOff1, iyBot, x2 + gOff2, iyTop, x2 + w2 * 1.24, iyTop, 'rgba(236,72,153,0.22)');
        }
      }

      // Guardarraíles metálicos 3D con barra cromada superior
      const railOff1 = w1 * 1.2, railOff2 = w2 * 1.2;
      const railH1 = w1 * 0.13, railH2 = w2 * 0.13;
      const railCol = (seg.index % 4 < 2) ? circuit.railTop : circuit.railSide;
      drawPoly(ctx, x1 - railOff1, y1o, x1 - railOff1, iyBot - railH1, x2 - railOff2, y2o - railH2, x2 - railOff2, y2o, railCol);
      drawPoly(ctx, x1 + railOff1, y1o, x1 + railOff1, iyBot - railH1, x2 + railOff2, y2o - railH2, x2 + railOff2, y2o, railCol);
      if (w1 > 18) {
        const capH1 = Math.max(1.2, railH1 * 0.25), capH2 = Math.max(1, railH2 * 0.25);
        drawPoly(ctx, x1 - railOff1, iyBot - railH1 + capH1, x1 - railOff1, iyBot - railH1, x2 - railOff2, y2o - railH2, x2 - railOff2, y2o - railH2 + capH2, 'rgba(255,255,255,0.48)');
        drawPoly(ctx, x1 + railOff1, iyBot - railH1 + capH1, x1 + railOff1, iyBot - railH1, x2 + railOff2, y2o - railH2, x2 + railOff2, y2o - railH2 + capH2, 'rgba(255,255,255,0.48)');
      }

      // Bordillos 3D biselados (cara superior + sombra lateral externa)
      drawPoly(ctx, x1 - w1 - r1 * 1.15, y1o, x1 - w1 - r1, y1o, x2 - w2 - r2, y2o, x2 - w2 - r2 * 1.15, y2o, 'rgba(2,6,23,0.42)');
      drawPoly(ctx, x1 + w1 + r1, y1o, x1 + w1 + r1 * 1.15, y1o, x2 + w2 + r2 * 1.15, y2o, x2 + w2 + r2, y2o, 'rgba(2,6,23,0.42)');
      drawPoly(ctx, x1 - w1 - r1, y1o, x1 - w1, y1o, x2 - w2, y2o, x2 - w2 - r2, y2o, seg.color.rumble);
      drawPoly(ctx, x1 + w1 + r1, y1o, x1 + w1, y1o, x2 + w2, y2o, x2 + w2 + r2, y2o, seg.color.rumble);

      // Asfalto continuo 3D 100% liso + huellas de rodadura + brillo especular central
      const isFinishBand = seg.index < 6;
      drawPoly(ctx, x1 - w1, y1o, x1 + w1, y1o, x2 + w2, y2o, x2 - w2, y2o, isFinishBand ? (seg.index % 2 === 0 ? '#ffffff' : '#0f172a') : seg.color.road);
      if (!isFinishBand) {
        drawPoly(ctx, x1 - w1 * 0.62, y1o, x1 - w1 * 0.34, y1o, x2 - w2 * 0.34, y2o, x2 - w2 * 0.62, y2o, 'rgba(2, 6, 23, 0.14)');
        drawPoly(ctx, x1 + w1 * 0.34, y1o, x1 + w1 * 0.62, y1o, x2 + w2 * 0.62, y2o, x2 + w2 * 0.34, y2o, 'rgba(2, 6, 23, 0.14)');
        const sheenCol = circuit.isNight ? 'rgba(56, 189, 248, 0.08)' : circuit.propSet === 'bridge' ? 'rgba(254, 240, 138, 0.08)' : 'rgba(255, 255, 255, 0.06)';
        drawPoly(ctx, x1 - w1 * 0.24, y1o, x1 + w1 * 0.24, y1o, x2 + w2 * 0.24, y2o, x2 - w2 * 0.24, y2o, sheenCol);
        const ed1 = Math.max(1.5, w1 * 0.032), ed2 = Math.max(1, w2 * 0.032);
        drawPoly(ctx, x1 - w1 * 0.96, y1o, x1 - w1 * 0.96 + ed1, y1o, x2 - w2 * 0.96 + ed2, y2o, x2 - w2 * 0.96, y2o, 'rgba(255,255,255,0.68)');
        drawPoly(ctx, x1 + w1 * 0.96 - ed1, y1o, x1 + w1 * 0.96, y1o, x2 + w2 * 0.96, y2o, x2 + w2 * 0.96 - ed2, y2o, 'rgba(255,255,255,0.68)');
      }

      // Línea divisoria central entre Carril Izquierdo y Carril Derecho
      if (!isFinishBand && seg.color.lane) {
        const l1 = Math.max(1.5, w1 * 0.028), l2 = Math.max(1, w2 * 0.028);
        drawPoly(ctx, x1 - l1, y1o, x1 + l1, y1o, x2 + l2, y2o, x2 - l2, y2o, seg.color.lane);
      }

      // Turbo Pad 3D luminoso con flecha chevron animada
      if (seg.boostPad) {
        const bx1 = x1 + seg.boostPad.offset * w1, bx2 = x2 + seg.boostPad.offset * w2;
        const bw1 = w1 * 0.27, bw2 = w2 * 0.27;
        drawPoly(ctx, bx1 - bw1, y1o, bx1 + bw1, y1o, bx2 + bw2, y2o, bx2 - bw2, y2o, '#0c4a6e');
        const pulseCol = (tick % 8 < 4) ? '#22d3ee' : '#fef08a';
        ctx.fillStyle = pulseCol;
        ctx.beginPath();
        ctx.moveTo(bx1 - bw1 * 0.78, y1o);
        ctx.lineTo(bx2, y2o);
        ctx.lineTo(bx1 + bw1 * 0.78, y1o);
        ctx.lineTo(bx1 + bw1 * 0.42, y1o);
        ctx.lineTo(bx2, y2o + (y1o - y2o) * 0.35);
        ctx.lineTo(bx1 - bw1 * 0.42, y1o);
        ctx.closePath(); ctx.fill();
      }

      // Niebla atmosférica suave hacia el horizonte
      if (n > 82) {
        const fogAlpha = Math.min(0.68, ((n - 82) / (DRAW_DIST - 82)) * 0.68);
        ctx.fillStyle = `${circuit.fogCol}${fogAlpha.toFixed(2)})`;
        ctx.fillRect(vpX - padX, iyTop, vpW + padX * 2, iyBot - iyTop);
      }

      maxy = iyTop;
    }

    // Agrupar TODOS los bots y compañeros por segmento
    const racersBySeg = {};
    const closeBehind = [];
    (allDrivers || []).forEach(d => {
      if (d === camState) return;
      const si = Math.floor(d.z / SEG_LEN) % N;
      if (!racersBySeg[si]) racersBySeg[si] = [];
      racersBySeg[si].push(d);
      if (!demoMode) {
        const behindDist = (camState.z - d.z + track.length) % track.length;
        if (behindDist > 120 && behindDist < 2200) closeBehind.push({ d, dist: behindDist });
      }
    });

    // 3. PASADA DE ATRÁS HACIA ADELANTE (PROPS 3D, MONEDAS, CAJAS DE PODER ?, ARCOS Y BOTS)
    let upcomingGate = null;
    for (let i = projList.length - 1; i >= 0; i--) {
      const entry = projList[i];
      const seg = entry.seg;
      const p1s = entry.p1s;
      if (p1s.scale <= 0) continue;

      if (!demoMode && seg.gate && entry.n >= 3 && entry.n <= 170) {
        upcomingGate = { gate: seg.gate, dist: entry.n };
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(vpX - padX, vpY - padY, vpW + padX * 2, Math.max(0, entry.clip - (vpY - padY)));
      ctx.clip();

      for (let s = 0; s < seg.sprites.length; s++) {
        const sp = seg.sprites[s];
        drawRoadsideProp(ctx, sp.kind, p1s.x + sp.offset * p1s.w, p1s.y, p1s.w, circuit.isNight, tick);
      }

      const takeKey = `${camState.id || 'demo'}_L${camState.lap || 1}`;
      for (let c = 0; c < seg.coins.length; c++) {
        const cn = seg.coins[c];
        if (!cn.takenBy[takeKey]) {
          const cxC = p1s.x + cn.offset * p1s.w;
          drawCoin3D(ctx, cxC, p1s.y, p1s.w, tick + c * 6);
          if (!demoMode && camState.magnetTimer > 0 && entry.n >= 1 && entry.n <= 24) {
            ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cxC, p1s.y - p1s.w * 0.1);
            ctx.lineTo(vpX + vpW / 2, vpY + vpH - 64);
            ctx.stroke();
          }
        }
      }

      for (let b = 0; b < seg.itemBoxes.length; b++) {
        const ib = seg.itemBoxes[b];
        if (tick >= ib.takenUntil) drawItemBox3D(ctx, p1s.x + ib.offset * p1s.w, p1s.y, p1s.w, tick + b * 12);
      }

      if (seg.index === 2) drawStartFinishArch3D(ctx, { screen: p1s });
      if (seg.gate) drawDecisionGate3D(ctx, seg.gate, { screen: p1s }, tick, camState.x);

      // Arcos escénicos 3D sobre la carretera
      if (!seg.gate && seg.index > 24 && p1s.w > 24 && p1s.w < 2400) {
        const archPeriod = circuit.propSet === 'neon' ? 76 : circuit.propSet === 'bridge' ? 88 : 96;
        if (seg.index % archPeriod === 0) {
          const aw = p1s.w, ax = p1s.x, ay = p1s.y;
          const ah = aw * 0.94;
          const alx = ax - aw * 1.15, arx = ax + aw * 1.15;
          if (circuit.propSet === 'neon') {
            ctx.strokeStyle = (seg.index % (archPeriod * 2) === 0) ? '#22d3ee' : '#ec4899';
            ctx.lineWidth = Math.max(2, aw * 0.048);
            ctx.beginPath(); ctx.arc(ax, ay - ah * 0.05, aw * 1.14, Math.PI, 0); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,0.72)';
            ctx.lineWidth = Math.max(1, aw * 0.016);
            ctx.beginPath(); ctx.arc(ax, ay - ah * 0.05, aw * 1.14, Math.PI, 0); ctx.stroke();
          } else if (circuit.propSet === 'bridge') {
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = Math.max(2.2, aw * 0.055);
            ctx.beginPath();
            ctx.moveTo(alx, ay); ctx.lineTo(alx, ay - ah); ctx.lineTo(arx, ay - ah); ctx.lineTo(arx, ay);
            ctx.stroke();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = Math.max(1, aw * 0.02);
            ctx.beginPath(); ctx.moveTo(alx, ay - ah * 0.72); ctx.lineTo(arx, ay - ah * 0.72); ctx.stroke();
          } else {
            ctx.strokeStyle = '#78350f'; ctx.lineWidth = Math.max(1.5, aw * 0.025);
            ctx.beginPath(); ctx.moveTo(alx, ay); ctx.lineTo(alx, ay - ah * 0.92); ctx.moveTo(arx, ay); ctx.lineTo(arx, ay - ah * 0.92); ctx.stroke();
            const fCols = ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#f472b6'];
            for (let f = 0; f < 7; f++) {
              const fx = alx + ((arx - alx) * (f + 0.5)) / 7;
              const fy = ay - ah * 0.9 + Math.sin((f / 6) * Math.PI) * ah * 0.14;
              ctx.fillStyle = fCols[f % fCols.length];
              ctx.beginPath(); ctx.moveTo(fx - aw * 0.09, fy); ctx.lineTo(fx + aw * 0.09, fy); ctx.lineTo(fx, fy + ah * 0.16); ctx.closePath(); ctx.fill();
            }
          }
        }
      }

      // Señales luminosas de curva cerrada en el borde exterior
      if (Math.abs(seg.curve) >= 2.1 && seg.index % 14 === 0 && p1s.w > 22 && p1s.w < 1600) {
        const signSide = seg.curve > 0 ? -1.3 : 1.3;
        const sx = p1s.x + signSide * p1s.w;
        const sw = p1s.w * 0.24, sh = p1s.w * 0.22;
        ctx.fillStyle = '#090f24';
        fillRoundRect(ctx, sx - sw / 2, p1s.y - sh * 1.4, sw, sh, Math.max(2, sw * 0.14));
        ctx.fillStyle = (tick % 16 < 8) ? '#facc15' : '#fb923c';
        ctx.font = `900 ${Math.max(8, Math.round(sh * 0.72))}px "Bahnschrift", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(seg.curve > 0 ? '▶' : '◀', sx, p1s.y - sh * 0.65);
        ctx.textAlign = 'left';
      }

      const others = racersBySeg[seg.index];
      if (others) {
        others.forEach(od => {
          const ox = p1s.x + od.x * p1s.w;
          const oy = p1s.y;
          const kScale = Math.min(1.6, p1s.w / 292);
          if (kScale > 0.08) {
            drawKart3D(ctx, ox, oy, kScale * (od.zapSlow > 0 ? 0.84 : 1), od.racer, od.paint, {
              steer: od.zapSlow > 0 ? Math.sin(tick * 0.9) * 1.4 : (od.steer || 0),
              driftDir: od.driftDir || 0,
              driftLvl: od.driftLvl || 0,
              boostTimer: od.boostTimer || 0,
              zapped: od.zapSlow > 0,
              bounce: Math.sin(tick * 0.45 + ox) * 2 * kScale,
              tick
            });
            if (!demoMode && kScale > 0.24) {
              const labelTxt = `${od.rank}º ${od.tag}`;
              const tagW = Math.max(66, labelTxt.length * 6.4 + 16);
              const tagY = oy - 90 * kScale - 4;
              ctx.fillStyle = od.isHuman ? 'rgba(2, 132, 199, 0.92)' : od.racer.id === 'king' ? 'rgba(126, 34, 206, 0.92)' : 'rgba(7, 13, 28, 0.84)';
              fillRoundRect(ctx, ox - tagW / 2, tagY, tagW, 18, 9);
              ctx.strokeStyle = od.rank === 1 ? '#facc15' : 'rgba(148, 163, 184, 0.35)';
              ctx.lineWidth = 1.1;
              strokeRoundRect(ctx, ox - tagW / 2, tagY, tagW, 18, 9);
              ctx.fillStyle = '#fef08a';
              ctx.font = '800 10px "Bahnschrift", "Segoe UI", sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(labelTxt, ox, tagY + 12.5);
              ctx.textAlign = 'left';
            }
          }
        });
      }

      ctx.restore();
    }

    ctx.restore();
    return { upcomingGate, closeBehind };
  }

  // ============================================================================
  // 7. MOTOR DE CARRERA (8 PILOTOS, CAJAS ?, TURBO, PAUSA, PANTALLA DIVIDIDA 2P)
  // ============================================================================
  let activeRaf = null;
  let lobbyRaf = null;
  let keyDownFn = null;
  let keyUpFn = null;
  let keys = {};

  function stopKartEngine(keepLobby = false) {
    if (activeRaf) { cancelAnimationFrame(activeRaf); activeRaf = null; }
    if (!keepLobby && lobbyRaf) { cancelAnimationFrame(lobbyRaf); lobbyRaf = null; }
    if (keyDownFn) { window.removeEventListener('keydown', keyDownFn); keyDownFn = null; }
    if (keyUpFn) { window.removeEventListener('keyup', keyUpFn); keyUpFn = null; }
    keys = {};
    KartAudio.stopAll();
  }

  function bindRaceKeys(onKeyPress) {
    if (keyDownFn) window.removeEventListener('keydown', keyDownFn);
    if (keyUpFn) window.removeEventListener('keyup', keyUpFn);
    keys = {};
    keyDownFn = (e) => {
      const k = e.key.toLowerCase();
      const code = (e.code || '').toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      const firstDown = !keys[k];
      keys[k] = true;
      if (code) keys[code] = true;
      if (firstDown && typeof onKeyPress === 'function') onKeyPress(k, code);
    };
    keyUpFn = (e) => {
      const k = e.key.toLowerCase();
      const code = (e.code || '').toLowerCase();
      keys[k] = false;
      if (code) keys[code] = false;
    };
    window.addEventListener('keydown', keyDownFn);
    window.addEventListener('keyup', keyUpFn);
  }

  function formatRaceTime(ms) {
    const s = Math.max(0, ms / 1000);
    const mins = Math.floor(s / 60);
    const rem = Math.floor(s % 60);
    const hun = Math.floor((s - Math.floor(s)) * 100);
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}.${String(hun).padStart(2, '0')}`;
  }

  function startRace(circuitId) {
    stopKartEngine(false);
    const root = document.getElementById('kart-3d-root');
    if (!root) return;

    const kState = ensureKartState();
    kState.selectedCircuit = circuitId;
    const circuit = CIRCUITS.find(c => c.id === circuitId) || CIRCUITS[0];
    const ccCfg = SPEED_CLASSES[kState.cc] || SPEED_CLASSES.cc100;
    const isSplit = Boolean(kState.splitScreen);
    const track = buildTrack(circuit);
    const N = track.segments.length;
    const paintObj = PAINTS[kState.paint] || PAINTS.classic;

    const p1Data = RACERS.find(r => r.id === kState.p1Racer) || RACERS[0];
    const p2Data = RACERS.find(r => r.id === kState.p2Racer) || RACERS[1];

    const baseMaxSpeed = ccCfg.baseSpeed;
    const engBonus = 1 + (kState.upgrades.engine - 1) * 0.045;
    const turboBonus = 1 + (kState.upgrades.turbo - 1) * 0.15;
    const handleBonus = 1 + (kState.upgrades.handling - 1) * 0.09;
    const startShields = kState.upgrades.shield - 1;

    function createHumanRacer(slot, rData, startX, startZ) {
      return {
        isHuman: true,
        slot,
        id: `p${slot + 1}`,
        tag: slot === 0 ? 'P1' : 'P2',
        racer: rData,
        paint: paintObj,
        x: startX,
        z: startZ,
        totalZ: startZ,
        lap: 1,
        speed: 0,
        maxSpeed: baseMaxSpeed * engBonus * (0.96 + rData.stats.spd * 0.015),
        accelRate: (baseMaxSpeed * 0.44) * (0.94 + rData.stats.acc * 0.024) * engBonus,
        steer: 0,
        bank: 0,
        introDrop: 460,
        braking: false,
        driftDir: 0,
        driftCharge: 0,
        driftLvl: 0,
        boostTimer: 0,
        slowTimer: 0,
        magnetTimer: 0,
        starTimer: 0,
        zapFlashTimer: 0,
        celebrateTimer: 0,
        shields: startShields,
        heldItem: null,
        itemSpinTimer: 0,
        itemSpinTick: 0,
        queuedItemUse: false,
        coins: 0,
        smartGates: 0,
        totalGates: 0,
        lastGateKey: '',
        bgOffset: 0,
        finished: false,
        finishMs: 0,
        rank: 8,
        feedback: null,
        learnedTips: [],
        particles: [],
        shake: 0
      };
    }

    const humans = isSplit
      ? [createHumanRacer(0, p1Data, -0.42, 420), createHumanRacer(1, p2Data, 0.42, 300)]
      : [createHumanRacer(0, p1Data, 0, 420)];

    // Parrilla de 8 Karts (1 o 2 humanos + 6 o 7 Bots IA visibles en formación!)
    const usedIds = new Set(humans.map(h => h.racer.id));
    const botRoster = [...EXTRA_BOTS, ...RACERS.filter(r => !usedIds.has(r.id))].slice(0, 8 - humans.length);
    const rivals = botRoster.map((rData, idx) => {
      const startZ = 1480 + idx * 540;
      const laneX = idx % 2 === 0 ? -0.44 : 0.44;
      return {
        isHuman: false,
        id: `ai_${rData.id}`,
        tag: rData.id === 'king' ? 'REY DEUDA' : rData.name.toUpperCase(),
        racer: rData,
        paint: PAINTS.classic,
        x: laneX,
        targetX: laneX,
        z: startZ,
        totalZ: startZ,
        lap: 1,
        speed: 0,
        basePace: baseMaxSpeed * ccCfg.aiScale * (0.94 + (idx === 0 ? 0.07 : idx * 0.014)),
        steer: 0,
        driftDir: 0,
        driftLvl: 0,
        boostTimer: 0,
        zapSlow: 0,
        finished: false,
        finishMs: 0,
        rank: idx + 1,
        packOffset: (idx - 2.4) * 2400
      };
    });

    const allDrivers = [...humans, ...rivals];
    const canvasW = isSplit ? 1200 : 960;
    const canvasH = 540;

    root.innerHTML = `
      <div class="kart-fs-shell">
        <header class="kart-topbar">
          <button type="button" class="kart-btn kart-btn-ghost" id="kart-exit-lobby">
            ${ICO.back} <span>Salir al Menú</span>
          </button>

          <div class="kart-top-title">
            <span class="kart-brand-title"><span class="kart-brand-crest"><img src="assets/mascots/pig.svg" alt="" width="24" height="24"></span><strong>${circuit.name.toUpperCase()}</strong></span>
            <span class="kart-pill is-speed">${ICO.gauge} <strong>${ccCfg.label}</strong></span>
            ${isSplit ? `<span class="kart-pill is-split">${ICO.split} 2P DIVIDIDA</span>` : ''}
            <span class="kart-pill kart-gp-pill" data-gp-status>CONTROL USB / BT</span>
          </div>

          <div class="kart-nav-tabs">
            <button type="button" class="kart-btn kart-btn-ghost" id="kart-pause-btn">${ICO.pause} <span>Pausa</span></button>
            <button type="button" class="kart-btn kart-btn-accent" id="kart-restart-btn">${ICO.restart} <span>Reiniciar</span></button>
          </div>
        </header>

        <div class="kart-viewport-wrap">
          <canvas id="kart-3d-canvas" width="${canvasW}" height="${canvasH}" class="kart-3d-canvas"></canvas>
          <div id="kart-gantry" class="kart-gantry-lights">
            <div class="kart-light-housing">
              <div class="kart-light-bulb" id="kl-1"></div>
              <div class="kart-light-bulb" id="kl-2"></div>
              <div class="kart-light-bulb" id="kl-3"></div>
            </div>
            <span id="kart-countdown-txt">¡PREPÁRATE!</span>
          </div>
          <div id="kart-pause-overlay" class="kart-podium-overlay hidden">
            <div class="kart-pause-card">
              <div class="kart-modal-badge">${ICO.pause} PAUSA</div>
              <h3>CARRERA EN PAUSA</h3>
              <p>${circuit.name} · ${ccCfg.label}</p>
              <div class="kart-podium-actions">
                <button type="button" class="kart-btn kart-btn-go kart-btn-xl" id="kart-resume-btn">${ICO.play} <span>Continuar</span></button>
                <button type="button" class="kart-btn kart-btn-accent" id="kart-pause-restart">${ICO.restart} <span>Reiniciar</span></button>
                <button type="button" class="kart-btn kart-btn-ghost" id="kart-pause-lobby">${ICO.back} <span>Menú Kart</span></button>
              </div>
            </div>
          </div>
          <div id="kart-podium-overlay" class="kart-podium-overlay hidden"></div>
        </div>

        <footer class="kart-controls-footer">
          ${isSplit
            ? `<div class="kart-keys-strip"><span><strong>P1 (${p1Data.name}):</strong> <kbd class="kart-kbd">WASD</kbd> Girar · <kbd class="kart-kbd">SHIFT</kbd> Derrape · <kbd class="kart-kbd">E</kbd>/<kbd class="kart-kbd">F</kbd> Poder (?)</span><span class="kart-keys-sep">|</span><span><strong>P2 (${p2Data.name}):</strong> <kbd class="kart-kbd">FLECHAS</kbd> Girar · <kbd class="kart-kbd">CTRL</kbd> Derrape · <kbd class="kart-kbd">K</kbd>/<kbd class="kart-kbd">L</kbd> Poder (?)</span></div>`
            : `<div class="kart-footer-flex">
                <div class="kart-keys-strip">
                  <span><kbd class="kart-kbd">WASD</kbd> / <kbd class="kart-kbd">FLECHAS</kbd> Girar</span>
                  <span><kbd class="kart-kbd">SHIFT</kbd> / <kbd class="kart-kbd">ESPACIO</kbd> Derrapar</span>
                  <span><kbd class="kart-kbd">E</kbd> / <kbd class="kart-kbd">F</kbd> / <kbd class="kart-kbd">Q</kbd> / <kbd class="kart-kbd">ENTER</kbd> Usar Caja (?)</span>
                  <span><kbd class="kart-kbd">ESC</kbd> Pausa</span>
                </div>
                <div class="kart-touch-row">
                  <button type="button" class="kart-touch-btn" data-khold="a">${ICO.back} IZQ</button>
                  <button type="button" class="kart-touch-btn is-drift" data-khold="shift">${ICO.bolt} DERRAPE</button>
                  <button type="button" class="kart-touch-btn is-power" id="kart-touch-item">${ICO.gauge} PODER [E]</button>
                  <button type="button" class="kart-touch-btn" data-khold="d">DER ${ICO.next}</button>
                </div>
              </div>`}
        </footer>
      </div>
    `;

    window.AF.gamepad?.refreshBadges?.();
    root.querySelector('#kart-exit-lobby').onclick = () => renderKartLobby();
    root.querySelector('#kart-restart-btn').onclick = () => startRace(circuitId);
    root.querySelectorAll('[data-khold]').forEach(btn => {
      const k = btn.dataset.khold;
      btn.onpointerdown = () => { keys[k] = true; };
      btn.onpointerup = btn.onpointerleave = () => { keys[k] = false; };
    });

    const canvas = root.querySelector('#kart-3d-canvas');
    const ctx = canvas.getContext('2d');
    const gantryEl = root.querySelector('#kart-gantry');
    const countTxt = root.querySelector('#kart-countdown-txt');
    const pauseEl = root.querySelector('#kart-pause-overlay');
    const podiumEl = root.querySelector('#kart-podium-overlay');

    let tick = 0;
    let phase = 'countdown';
    let paused = false;
    let countdownStep = 0;
    let countdownTimer = 0;
    let raceStartMs = 0;
    let finalLapMusicOn = false;
    let lastTs = performance.now();

    function spawnParticles(player, color, count = 16) {
      for (let i = 0; i < count; i++) {
        player.particles.push({
          x: 0.5 + (Math.random() - 0.5) * 0.25,
          y: 0.78,
          vx: (Math.random() - 0.5) * 0.95,
          vy: -0.45 - Math.random() * 0.72,
          color,
          life: 0.75 + Math.random() * 0.4
        });
      }
    }

    function useHeldItem(p) {
      if (!p || p.finished || !p.heldItem || phase !== 'race') return;
      if (p.itemSpinTimer > 0) {
        p.queuedItemUse = true;
        return;
      }
      const item = p.heldItem;
      p.heldItem = null;
      p.queuedItemUse = false;
      p.celebrateTimer = 0.95;

      if (item.id === 'turbo') {
        KartAudio.turbo();
        p.boostTimer = Math.max(p.boostTimer, 3.2 * turboBonus);
        p.speed = Math.max(p.speed, p.maxSpeed * 1.38);
        spawnParticles(p, '#facc15', 26);
        p.feedback = { text: '¡TURBO COHETE ACTIVADO!', sub: 'Velocidad máxima de plasma (3.2s)', good: true, life: 2.1 };
      } else if (item.id === 'coins') {
        KartAudio.goodGate();
        p.coins += 8;
        p.boostTimer = Math.max(p.boostTimer, 1.2 * turboBonus);
        p.speed = Math.max(p.speed, p.maxSpeed * 1.2);
        spawnParticles(p, '#facc15', 30);
        spawnParticles(p, '#fef08a', 14);
        p.feedback = { text: '¡LLUVIA DE +8 MONEDAS!', sub: 'Aumenta tu velocidad punta y tu premio final', good: true, life: 2.1 };
      } else if (item.id === 'shield') {
        p.shields = Math.min(4, p.shields + 1);
        p.boostTimer = Math.max(p.boostTimer, 1.1);
        KartAudio.shield();
        spawnParticles(p, '#38bdf8', 22);
        p.feedback = { text: `¡ESCUDO DE AHORRO (x${p.shields})!`, sub: 'Bloquea trampas financieras y choques sin freno', good: true, life: 2.1 };
      } else if (item.id === 'magnet') {
        KartAudio.itemUse();
        p.magnetTimer = 8.0;
        p.coins += 2;
        spawnParticles(p, '#4ade80', 24);
        p.feedback = { text: '¡IMÁN DORADO ACTIVO (8s)!', sub: '+2 monedas y atrae todas las monedas cercanas', good: true, life: 2.2 };
      } else if (item.id === 'zap') {
        KartAudio.zap();
        p.zapFlashTimer = 0.65;
        rivals.forEach(ai => { ai.zapSlow = 3.8; ai.speed *= 0.52; });
        p.shake = 5.5;
        spawnParticles(p, '#f472b6', 28);
        spawnParticles(p, '#fef08a', 16);
        p.feedback = { text: '¡RAYO ANTI-DEUDA LANZADO!', sub: 'Todos los rivales pierden velocidad durante 3.8s', good: true, life: 2.3 };
      } else if (item.id === 'star') {
        KartAudio.star();
        p.starTimer = 5.5;
        p.boostTimer = Math.max(p.boostTimer, 1.8);
        p.speed = Math.max(p.speed, p.maxSpeed * 1.28);
        spawnParticles(p, '#c084fc', 28);
        spawnParticles(p, '#facc15', 18);
        p.feedback = { text: '¡ESTRELLA INVENCIBLE (5.5s)!', sub: 'Velocidad arcoíris e inmunidad total a trampas y choques', good: true, life: 2.3 };
      }
    }

    const touchItemBtn = root.querySelector('#kart-touch-item');
    if (touchItemBtn) touchItemBtn.onclick = () => useHeldItem(humans[0]);

    // Clic directo sobre la ranura de Caja de Poder (?) en el canvas también activa el poder
    canvas.addEventListener('pointerdown', (e) => {
      if (paused || phase !== 'race') return;
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * canvasW;
      const cy = ((e.clientY - rect.top) / rect.height) * canvasH;
      if (!isSplit) {
        if (cx >= 10 && cx <= 178 && cy >= 108 && cy <= 174) useHeldItem(humans[0]);
      } else {
        const half = canvasW / 2;
        if (cx >= 10 && cx <= 178 && cy >= 108 && cy <= 174) useHeldItem(humans[0]);
        else if (humans[1] && cx >= half + 10 && cx <= half + 178 && cy >= 108 && cy <= 174) useHeldItem(humans[1]);
      }
    });

    function togglePause() {
      if (phase !== 'race') return;
      paused = !paused;
      if (pauseEl) pauseEl.classList.toggle('hidden', !paused);
      KartAudio.updateEngine(0, false, paused);
    }

    root.querySelector('#kart-pause-btn').onclick = togglePause;
    root.querySelector('#kart-resume-btn').onclick = togglePause;
    root.querySelector('#kart-pause-restart').onclick = () => startRace(circuitId);
    root.querySelector('#kart-pause-lobby').onclick = () => renderKartLobby();

    bindRaceKeys((k) => {
      if (k === 'escape' || k === 'p') { togglePause(); return; }
      if (paused) return;
      if (!isSplit) {
        if (k === 'e' || k === 'f' || k === 'q' || k === 'c' || k === 'enter') useHeldItem(humans[0]);
      } else {
        if (k === 'e' || k === 'f' || k === 'c') useHeldItem(humans[0]);
        if (humans[1] && (k === 'k' || k === 'l' || k === '0' || k === 'backspace')) useHeldItem(humans[1]);
      }
    });

    function showPodium() {
      if (phase === 'finished') return;
      phase = 'finished';
      KartAudio.stopAll();
      KartAudio.victory();

      const p1 = humans[0];
      const bestRank = Math.min(...humans.map(h => h.rank));
      const trophyKey = bestRank === 1 ? 'gold' : bestRank === 2 ? 'silver' : bestRank === 3 ? 'bronze' : null;
      const trophyOrder = { bronze: 1, silver: 2, gold: 3 };
      if (trophyKey && (!kState.trophies[circuit.id] || trophyOrder[trophyKey] > trophyOrder[kState.trophies[circuit.id]])) {
        kState.trophies[circuit.id] = trophyKey;
      }
      const p1Ms = p1.finishMs || (Date.now() - raceStartMs);
      if (!kState.bestTimes[circuit.id] || p1Ms < kState.bestTimes[circuit.id]) {
        kState.bestTimes[circuit.id] = p1Ms;
      }
      const totalSmart = humans.reduce((acc, h) => acc + h.smartGates, 0);
      const totalSeen = humans.reduce((acc, h) => acc + h.totalGates, 0);
      const totalTrackCoins = humans.reduce((acc, h) => acc + h.coins, 0);
      kState.totalSmartGates = (kState.totalSmartGates || 0) + totalSmart;

      const posBonus = bestRank === 1 ? 130 : bestRank === 2 ? 95 : bestRank === 3 ? 70 : 45;
      const gateBonus = totalSmart * 12;
      const totalReward = Math.round((posBonus + gateBonus + totalTrackCoins * 2) * ccCfg.rewardMult);

      const gs = window.AF.gameState;
      if (gs) {
        gs.coins = (gs.coins || 0) + totalReward;
        gs.totalCoinsEarned = (gs.totalCoinsEarned || 0) + totalReward;
        gs.xp = (gs.xp || 0) + Math.round(75 * ccCfg.rewardMult);
        window.AF.economy?.recordTransaction?.('earned', totalReward, `Pigcoin Kart 3D (${circuit.name}): ${bestRank}.º lugar`);
        window.AF.saveSystem?.saveState?.();
        if (typeof window.updateUI === 'function') window.updateUI();
      }
      if (bestRank <= 3) window.AF.economy?.launchConfetti?.(140);

      const sorted = [...allDrivers].sort((a, b) => a.rank - b.rank);
      const nextCircuit = CIRCUITS[(CIRCUITS.findIndex(c => c.id === circuit.id) + 1) % CIRCUITS.length];
      const tipsToShow = (p1.learnedTips.length > 0 ? p1.learnedTips : circuit.gates.slice(0, 2).map(g => g.tip)).slice(0, 2);

      podiumEl.classList.remove('hidden');
      podiumEl.innerHTML = `
        <div class="kart-podium-card">
          <div class="kart-podium-head">
            <div class="kart-podium-trophy-ring">${ICO.trophy}</div>
            <span class="kart-podium-kicker">BANDERA A CUADROS · ${circuit.name.toUpperCase()} · ${ccCfg.label}</span>
            <h2>${bestRank === 1 ? '¡1.º LUGAR — CAMPEÓN DEL CIRCUITO!' : bestRank <= 3 ? `¡PODIO EN ${bestRank}.º LUGAR DE 8!` : `CARRERA COMPLETADA (${bestRank}.º DE 8)`}</h2>
          </div>

          <div class="kart-podium-grid">
            <div class="kart-standings-box">
              <h4>POSICIONES FINALES (8 PILOTOS)</h4>
              ${sorted.map(d => `
                <div class="kart-stand-row ${d.isHuman ? 'is-human' : ''} ${d.rank === 1 ? 'is-r1' : d.rank === 2 ? 'is-r2' : d.rank === 3 ? 'is-r3' : ''}">
                  <span class="kart-stand-pos">${d.rank}.º</span>
                  <strong>${d.isHuman ? `${d.tag} · ` : ''}${d.racer.name}</strong>
                  <span class="kart-stand-time">${d.finished ? formatRaceTime(d.finishMs) : `Vuelta ${d.lap}/${TOTAL_LAPS}`}</span>
                </div>
              `).join('')}
            </div>

            <div class="kart-finance-recap">
              <h4>BOLETA FINANCIERA DE CARRERA</h4>
              <div class="kart-recap-stat"><span>Decisiones Inteligentes</span><strong>${totalSmart} / ${Math.max(1, totalSeen)}</strong></div>
              <div class="kart-recap-stat"><span>Monedas en Pista</span><strong>${totalTrackCoins}</strong></div>
              <div class="kart-recap-stat"><span>Trofeo Ganado</span><strong class="kart-medal-txt is-${trophyKey || 'none'}">${trophyKey === 'gold' ? 'ORO' : trophyKey === 'silver' ? 'PLATA' : trophyKey === 'bronze' ? 'BRONCE' : 'PARTICIPACIÓN'}</strong></div>
              <div class="kart-recap-stat is-gold"><span>Premio Total Acreditado</span><strong>+${totalReward} Monedas</strong></div>

              <div class="kart-tips-recap">
                <small>CLAVES QUE PRACTICASTE EN ESTA PISTA</small>
                ${tipsToShow.map(t => `<p>• ${t}</p>`).join('')}
              </div>
            </div>
          </div>

          <div class="kart-podium-actions">
            <button type="button" class="kart-btn kart-btn-go kart-btn-xl" id="kart-pod-next">${ICO.play} <span>Siguiente: ${nextCircuit.name}</span></button>
            <button type="button" class="kart-btn kart-btn-accent" id="kart-pod-retry">${ICO.restart} <span>Repetir Circuito</span></button>
            <button type="button" class="kart-btn kart-btn-ghost" id="kart-pod-shop">${ICO.wrench} <span>Taller</span></button>
            <button type="button" class="kart-btn kart-btn-ghost" id="kart-pod-lobby">${ICO.back} <span>Menú</span></button>
          </div>
        </div>
      `;

      podiumEl.querySelector('#kart-pod-next').onclick = () => startRace(nextCircuit.id);
      podiumEl.querySelector('#kart-pod-retry').onclick = () => startRace(circuit.id);
      podiumEl.querySelector('#kart-pod-shop').onclick = () => renderKartLobby('workshop');
      podiumEl.querySelector('#kart-pod-lobby').onclick = () => renderKartLobby('race');
    }

    function updatePhysics(dt) {
      if (paused) return;

      // Paneo de entrada cinemático de la cámara durante el conteo 3-2-1
      humans.forEach(p => {
        if (p.introDrop > 0) p.introDrop = Math.max(0, p.introDrop - dt * 210);
      });

      if (phase === 'countdown') {
        countdownTimer += dt;
        if (countdownTimer >= 0.8) {
          countdownTimer = 0;
          countdownStep++;
          if (countdownStep <= 3) {
            root.querySelector(`#kl-${countdownStep}`)?.classList.add('is-red');
            if (countTxt) countTxt.textContent = String(4 - countdownStep);
            KartAudio.countdown(false);
          } else {
            ['#kl-1', '#kl-2', '#kl-3'].forEach(sel => {
              const el = root.querySelector(sel);
              if (el) { el.classList.remove('is-red'); el.classList.add('is-green'); }
            });
            if (countTxt) countTxt.textContent = '¡ARRANCA!';
            KartAudio.countdown(true);
            phase = 'race';
            raceStartMs = Date.now();
            KartAudio.startEngine();
            KartAudio.startMusic(circuit, false);
            if (keys['w'] || keys['arrowup'] || keys[' ']) {
              humans[0].boostTimer = 1.25;
              humans[0].speed = humans[0].maxSpeed * 0.92;
              humans[0].celebrateTimer = 0.8;
              humans[0].feedback = { text: '¡SALIDA TURBO PERFECTA!', sub: 'Arranque de campeón', good: true, life: 1.4 };
              KartAudio.turbo();
            }
            setTimeout(() => { if (gantryEl) gantryEl.classList.add('hidden'); }, 800);
          }
        }
        return;
      }

      if (phase !== 'race') return;

      const gp0 = window.AF.gamepad?.getPlayerState?.(0);
      const gp1 = window.AF.gamepad?.getPlayerState?.(1);

      humans.forEach((p, idx) => {
        if (p.shake > 0) p.shake = Math.max(0, p.shake - dt * 18);
        if (p.magnetTimer > 0) p.magnetTimer = Math.max(0, p.magnetTimer - dt);
        if (p.starTimer > 0) p.starTimer = Math.max(0, p.starTimer - dt);
        if (p.zapFlashTimer > 0) p.zapFlashTimer = Math.max(0, p.zapFlashTimer - dt);
        if (p.celebrateTimer > 0) p.celebrateTimer = Math.max(0, p.celebrateTimer - dt);
        if (p.itemSpinTimer > 0) {
          p.itemSpinTimer = Math.max(0, p.itemSpinTimer - dt);
          const spinBucket = Math.floor(p.itemSpinTimer * 12);
          if (spinBucket !== p.itemSpinTick) {
            p.itemSpinTick = spinBucket;
            KartAudio.itemTick(spinBucket);
          }
          if (p.itemSpinTimer === 0 && p.heldItem) {
            if (p.queuedItemUse) {
              useHeldItem(p);
            } else {
              KartAudio.itemReady();
              p.feedback = {
                text: `¡CAJA (?): ${p.heldItem.name}!`,
                sub: p.slot === 1 ? 'Pulsa [K] o [L] para activarlo' : 'Pulsa [E], [F], [Q], [ENTER] o haz clic en Poder',
                good: true,
                life: 2.4
              };
            }
          }
        }
        for (let i = p.particles.length - 1; i >= 0; i--) {
          const pt = p.particles[i];
          pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 1.4 * dt; pt.life -= dt;
          if (pt.life <= 0) p.particles.splice(i, 1);
        }

        if (p.finished) {
          p.speed = Math.max(0, p.speed - 6500 * dt);
          p.z = (p.z + p.speed * dt) % track.length;
          return;
        }

        const gp = idx === 0 ? gp0 : gp1;
        let left = false, right = false, accel = kState.autoAccel, brake = false, drift = false;

        if (!isSplit) {
          left = Boolean(keys['a'] || keys['arrowleft']);
          right = Boolean(keys['d'] || keys['arrowright']);
          if (keys['w'] || keys['arrowup']) accel = true;
          brake = Boolean(keys['s'] || keys['arrowdown']);
          drift = Boolean(keys['shift'] || keys[' '] || keys['x']);
        } else if (idx === 0) {
          left = Boolean(keys['a']);
          right = Boolean(keys['d']);
          if (keys['w']) accel = true;
          brake = Boolean(keys['s']);
          drift = Boolean(keys['shiftleft'] || keys[' '] || keys['q']);
        } else {
          left = Boolean(keys['arrowleft']);
          right = Boolean(keys['arrowright']);
          if (keys['arrowup']) accel = true;
          brake = Boolean(keys['arrowdown']);
          drift = Boolean(keys['enter'] || keys['control'] || keys['shiftright'] || keys['m'] || keys['.']);
        }

        if (gp && gp.connected) {
          if (gp.dx < -0.25) left = true;
          if (gp.dx > 0.25) right = true;
          if (gp.jump) accel = true;
          if (gp.back && !gp.jump) brake = true;
          if (gp.dash && !gp.back) drift = true;
          if (gp.superPressed) useHeldItem(p);
        }
        if (brake) accel = false;
        p.braking = brake;

        const segIdx = Math.floor(p.z / SEG_LEN) % N;
        const curSeg = track.segments[segIdx];

        let approachingGate = false;
        for (let look = 2; look <= 96; look++) {
          if (track.segments[(segIdx + look) % N].gate) { approachingGate = true; break; }
        }

        const coinSpeedBonus = 1 + Math.min(10, p.coins) * 0.012;
        const offRoad = Math.abs(p.x) > 1.08;
        const starMult = p.starTimer > 0 ? 1.26 : 1;
        const boostMult = p.boostTimer > 0 ? 1.34 : starMult;
        const slowMult = (p.slowTimer > 0 && p.starTimer <= 0) ? 0.62 : 1;
        const gateFocusMult = (approachingGate && p.boostTimer <= 0 && p.starTimer <= 0) ? ccCfg.gateSlow : 1;
        const offMult = (offRoad && p.starTimer <= 0) ? (0.72 + (kState.upgrades.handling - 1) * 0.04) : 1;
        const capSpeed = p.maxSpeed * coinSpeedBonus * boostMult * slowMult * gateFocusMult * offMult;

        if (p.boostTimer > 0) p.boostTimer = Math.max(0, p.boostTimer - dt);
        if (p.slowTimer > 0) p.slowTimer = Math.max(0, p.slowTimer - dt);

        if (accel) p.speed = Math.min(capSpeed, p.speed + p.accelRate * (p.boostTimer > 0 ? 2.3 : 1) * dt);
        else if (brake) p.speed = Math.max(0, p.speed - p.accelRate * 2.2 * dt);
        else p.speed = Math.max(0, p.speed - p.accelRate * 0.6 * dt);
        if (p.speed > capSpeed) p.speed -= (p.speed - capSpeed) * Math.min(1, dt * 4.0);

        const speedRatio = Math.min(1.3, p.speed / p.maxSpeed);
        const steerInput = (left ? -1 : 0) + (right ? 1 : 0);

        // Derrape con chispas Azul -> Naranja -> Magenta/Oro
        if (drift && speedRatio > 0.42 && (steerInput !== 0 || p.driftDir !== 0)) {
          if (p.driftDir === 0 && steerInput !== 0) p.driftDir = steerInput;
          const prevLvl = p.driftLvl;
          p.driftCharge += dt * turboBonus;
          p.driftLvl = p.driftCharge >= 1.95 ? 3 : p.driftCharge >= 1.15 ? 2 : p.driftCharge >= 0.48 ? 1 : 0;
          if (p.driftLvl > prevLvl) KartAudio.driftSpark(p.driftLvl);
        } else {
          if (p.driftDir !== 0 && p.driftLvl > 0) {
            const dur = (p.driftLvl === 3 ? 2.15 : p.driftLvl === 2 ? 1.5 : 0.95) * turboBonus;
            p.boostTimer = Math.max(p.boostTimer, dur);
            p.speed = Math.max(p.speed, p.maxSpeed * 1.28);
            p.celebrateTimer = 0.65;
            KartAudio.turbo();
            spawnParticles(p, p.driftLvl === 3 ? '#f472b6' : '#38bdf8', 16);
            p.feedback = {
              text: p.driftLvl === 3 ? 'ULTRA-TURBO!' : p.driftLvl === 2 ? 'SÚPER-TURBO!' : 'MINI-TURBO!',
              sub: 'Derrape perfecto en curva',
              good: true,
              life: 1.2
            };
          }
          p.driftDir = 0; p.driftCharge = 0; p.driftLvl = 0;
        }

        const targetSteer = steerInput * (p.driftDir !== 0 ? 1.25 : 1.0);
        p.steer += (targetSteer - p.steer) * Math.min(1, dt * 12);
        const targetBank = (steerInput * 0.75 + p.driftDir * 0.6 - curSeg.curve * 0.14) * speedRatio;
        p.bank += (targetBank - p.bank) * Math.min(1, dt * 6);

        const dxTurn = dt * 1.72 * Math.max(0.42, speedRatio) * handleBonus;
        p.x += (steerInput * dxTurn) + (p.driftDir * dt * 0.38 * speedRatio);
        const smartFactor = kState.smartSteer ? 0.50 : 1.0;
        const centGrip = ((p.driftDir !== 0 ? 0.45 : 0.78) / handleBonus) * smartFactor;
        p.x -= (dxTurn * speedRatio * curSeg.curve * 0.21 * centGrip);

        // Volante Inteligente (estilo Mario Kart 8 Deluxe): mantiene suavemente el kart sobre el asfalto!
        if (kState.smartSteer) {
          if (p.x > 0.88) p.x -= (p.x - 0.88) * Math.min(1, dt * 8.5);
          if (p.x < -0.88) p.x -= (p.x + 0.88) * Math.min(1, dt * 8.5);
          p.x = Math.max(-1.02, Math.min(1.02, p.x));
        } else {
          p.x = Math.max(-1.55, Math.min(1.55, p.x));
        }

        const prevZ = p.z;
        const stepZ = p.speed * dt;
        p.z += stepZ;
        p.totalZ += stepZ;
        p.bgOffset = (p.bgOffset + curSeg.curve * (stepZ / SEG_LEN) * 1.45) % 2400;

        if (p.z >= track.length) {
          p.z -= track.length;
          p.lap++;
          if (idx === 0) {
            track.segments.forEach(s => {
              if (s.gate) {
                const nextPool = (s.gate.poolIdx + 2) % circuit.gates.length;
                const gd = circuit.gates[nextPool];
                const gL = Math.random() < 0.5;
                s.gate.poolIdx = nextPool;
                s.gate.topic = gd.topic;
                s.gate.leftText = gL ? gd.good : gd.bad;
                s.gate.rightText = gL ? gd.bad : gd.good;
                s.gate.goodSide = gL ? 'left' : 'right';
                s.gate.tip = gd.tip;
              }
            });
          }
          if (p.lap > TOTAL_LAPS) {
            p.finished = true;
            p.finishMs = Date.now() - raceStartMs;
            if (humans.every(h => h.finished)) showPodium();
          } else {
            const isFinal = p.lap === TOTAL_LAPS;
            KartAudio.lap(isFinal);
            if (isFinal && !finalLapMusicOn) {
              finalLapMusicOn = true;
              KartAudio.startMusic(circuit, true);
            }
            p.feedback = {
              text: isFinal ? '¡ÚLTIMA VUELTA (3/3)!' : `VUELTA ${p.lap} / ${TOTAL_LAPS}`,
              sub: isFinal ? '¡Acelera por el trofeo de oro!' : 'Nuevas decisiones financieras en pista',
              good: true,
              life: 1.8
            };
          }
        }

        // Recoger Monedas 3D (con Imán!), Cajas Misteriosas (?), Turbo Pads y Arcos Financieros
        // Barrido completo de todos los segmentos recorridos en este frame (imposible atravesar una caja sin agarrarla!)
        const newSegIdx = Math.floor(p.z / SEG_LEN) % N;
        const oldSegIdx = Math.floor(prevZ / SEG_LEN) % N;
        const stepsFwd = (newSegIdx - oldSegIdx + N) % N;
        const maxSweep = Math.min(10, stepsFwd);
        const checkSet = new Set();
        for (let st = 0; st <= maxSweep + 2; st++) {
          checkSet.add((oldSegIdx + st) % N);
        }
        if (p.magnetTimer > 0) {
          for (let mg = 3; mg <= 7; mg++) checkSet.add((newSegIdx + mg) % N);
        }

        checkSet.forEach(si => {
          const sg = track.segments[si];
          const coinRad = p.magnetTimer > 0 ? 2.6 : 0.36;
          sg.coins.forEach(cn => {
            const takeKey = `${p.id}_L${p.lap}`;
            if (!cn.takenBy[takeKey] && Math.abs(p.x - cn.offset) < coinRad) {
              cn.takenBy[takeKey] = true;
              p.coins++;
              KartAudio.coin();
              spawnParticles(p, p.magnetTimer > 0 ? '#4ade80' : '#facc15', 7);
            }
          });

          // Cajas Misteriosas 3D (?) con hitbox generosa y 6 poderes activos!
          sg.itemBoxes.forEach(ib => {
            if (tick >= ib.takenUntil && Math.abs(p.x - ib.offset) < 0.48) {
              ib.takenUntil = tick + 170;
              if (!p.heldItem) {
                const pool = Object.values(POWER_ITEMS);
                p.heldItem = pool[Math.floor(Math.random() * pool.length)];
                p.itemSpinTimer = 0.82;
                p.itemSpinTick = -1;
                p.queuedItemUse = false;
                KartAudio.itemBox();
                spawnParticles(p, '#facc15', 14);
                spawnParticles(p, p.heldItem.color, 12);
              } else {
                // Si ya traes un poder guardado, romper otra caja (?) siempre te premia!
                p.coins += 3;
                KartAudio.coin();
                spawnParticles(p, '#facc15', 14);
                p.feedback = {
                  text: '¡CAJA BONUS +3 MONEDAS!',
                  sub: `Ya tienes ${p.heldItem.short}: pulsa [${p.slot === 1 ? 'K' : 'E'}] para usarlo`,
                  good: true,
                  life: 1.6
                };
              }
            }
          });

          if (sg.boostPad && Math.abs(p.x - sg.boostPad.offset) < 0.42 && p.boostTimer < 0.9) {
            p.boostTimer = 1.45 * turboBonus;
            p.speed = Math.max(p.speed, p.maxSpeed * 1.32);
            KartAudio.turbo();
            spawnParticles(p, '#22d3ee', 14);
          }

          if (sg.gate) {
            const gKey = `${sg.gate.id}_L${p.lap}`;
            if (p.lastGateKey !== gKey && Math.abs(p.x) <= 1.28) {
              p.lastGateKey = gKey;
              p.totalGates++;
              const pickedSide = p.x < 0 ? 'left' : 'right';
              const isGood = pickedSide === sg.gate.goodSide;
              if (!p.learnedTips.includes(sg.gate.tip)) p.learnedTips.push(sg.gate.tip);

              if (isGood) {
                p.smartGates++;
                p.coins += 2;
                p.boostTimer = Math.max(p.boostTimer, 1.85 * turboBonus);
                p.speed = Math.max(p.speed, p.maxSpeed * 1.34);
                p.celebrateTimer = 0.95;
                KartAudio.goodGate();
                spawnParticles(p, '#4ade80', 22);
                spawnParticles(p, '#fde047', 16);
                p.feedback = { text: '¡DECISIÓN INTELIGENTE! +TURBO', sub: sg.gate.tip, good: true, life: 2.3 };
              } else if (p.starTimer > 0) {
                KartAudio.shield();
                spawnParticles(p, '#c084fc', 20);
                p.feedback = { text: '¡ESTRELLA INVENCIBLE! TRAMPA ANULADA', sub: sg.gate.tip, good: true, life: 2.2 };
              } else if (p.shields > 0) {
                p.shields--;
                KartAudio.shield();
                spawnParticles(p, '#38bdf8', 18);
                p.feedback = { text: '¡ESCUDO FINANCIERO ACTIVADO!', sub: `Sin freno · ${sg.gate.tip}`, good: true, life: 2.3 };
              } else {
                p.slowTimer = 1.3;
                p.boostTimer = 0;
                p.speed *= 0.62;
                p.shake = 5.0;
                KartAudio.badGate();
                p.feedback = { text: '¡TRAMPA FINANCIERA! -VELOCIDAD', sub: sg.gate.tip, good: false, life: 2.3 };
              }
            }
          }
        });

        if (p.feedback) {
          p.feedback.life -= dt;
          if (p.feedback.life <= 0) p.feedback = null;
        }
      });

      KartAudio.updateEngine(Math.min(1, humans[0].speed / humans[0].maxSpeed), humans[0].boostTimer > 0, false);

      // 2. Actualizar los 7 BOTS IA (carrera codo a codo siempre visible!)
      const refZ = humans[0].totalZ;
      rivals.forEach((ai, idx) => {
        if (ai.finished) return;
        if (ai.zapSlow > 0) ai.zapSlow = Math.max(0, ai.zapSlow - dt);
        if (ai.boostTimer > 0) ai.boostTimer = Math.max(0, ai.boostTimer - dt);

        const desiredZ = refZ + ai.packOffset;
        const diffZ = desiredZ - ai.totalZ;
        let packMult = 1.0;
        if (diffZ > 7500) packMult = 1.19;
        else if (diffZ > 2800) packMult = 1.08;
        else if (diffZ < -8500) packMult = 0.83;
        else if (diffZ < -3200) packMult = 0.91;

        const targetSpd = ai.basePace * packMult * (ai.zapSlow > 0 ? 0.65 : 1) * (ai.boostTimer > 0 ? 1.18 : 1);
        ai.speed += (targetSpd - ai.speed) * Math.min(1, dt * 2.8);

        const stepZ = ai.speed * dt;
        ai.z += stepZ;
        ai.totalZ += stepZ;
        if (ai.z >= track.length) {
          ai.z -= track.length;
          ai.lap++;
          if (ai.lap > TOTAL_LAPS) {
            ai.finished = true;
            ai.finishMs = Date.now() - raceStartMs;
          }
        }

        const aiSeg = track.segments[Math.floor(ai.z / SEG_LEN) % N];
        const lookSeg = track.segments[(Math.floor(ai.z / SEG_LEN) + 20) % N];
        if (aiSeg.boostPad && Math.abs(ai.x - aiSeg.boostPad.offset) < 0.38) ai.boostTimer = 0.95;
        if (lookSeg.gate) {
          const picksSmart = idx < 3 ? true : ((ai.lap + idx) % 2 === 0);
          ai.targetX = (picksSmart ? (lookSeg.gate.goodSide === 'left' ? -0.46 : 0.46) : (lookSeg.gate.goodSide === 'left' ? 0.46 : -0.46));
        } else if (tick % 85 === idx * 11) {
          ai.targetX = -0.66 + Math.random() * 1.32;
        }
        ai.x += (ai.targetX - ai.x) * Math.min(1, dt * 2.3);
        ai.steer = Math.max(-1, Math.min(1, (ai.targetX - ai.x) * 3.4));
        if (Math.abs(aiSeg.curve) > 1.8) {
          ai.driftDir = aiSeg.curve > 0 ? 1 : -1;
          ai.driftLvl = 1;
        } else {
          ai.driftDir = 0; ai.driftLvl = 0;
        }
      });

      // 3. Colisiones suaves entre karts cercanos (Estrella / Turbo / Escudo protegen al jugador!)
      humans.forEach(p => {
        if (p.finished) return;
        allDrivers.forEach(other => {
          if (other === p || other.finished) return;
          let dz = Math.abs(other.z - p.z);
          if (dz > track.length / 2) dz = track.length - dz;
          if (dz < 185 && Math.abs(other.x - p.x) < 0.28) {
            if (p.starTimer > 0) {
              const knock = other.x >= p.x ? 0.35 : -0.35;
              other.x = Math.max(-1.4, Math.min(1.4, other.x + knock));
              other.speed *= 0.72;
              spawnParticles(p, '#c084fc', 10);
              KartAudio.bump();
            } else {
              const push = p.x <= other.x ? -0.11 : 0.11;
              p.x = Math.max(-1.52, Math.min(1.52, p.x + push));
              if (p.shields <= 0 && p.boostTimer <= 0) p.speed *= 0.95;
              p.shake = 2.4;
              KartAudio.bump();
            }
          }
        });
      });

      const ranked = [...allDrivers].sort((a, b) => {
        if (a.finished && b.finished) return a.finishMs - b.finishMs;
        if (a.finished) return -1;
        if (b.finished) return 1;
        return b.totalZ - a.totalZ;
      });
      ranked.forEach((d, idx) => { d.rank = idx + 1; });
    }

    function renderPlayerViewport(player, vpX, vpY, vpW, vpH) {
      const { upcomingGate, closeBehind } = renderRoadScene3D(ctx, circuit, track, player, allDrivers, vpX, vpY, vpW, vpH, tick, false);

      ctx.save();
      ctx.beginPath();
      ctx.rect(vpX, vpY, vpW, vpH);
      ctx.clip();

      // Kart del jugador en primer plano
      const speedRatio = Math.min(1.35, player.speed / player.maxSpeed);
      const offRoad = Math.abs(player.x) > 1.08;
      const bounce = (offRoad ? Math.sin(tick * 1.4) * 5 : Math.sin(tick * 0.5) * 1.6) * speedRatio;
      const kartScale = isSplit ? 0.98 : 1.18;

      drawKart3D(ctx, vpX + vpW / 2, vpY + vpH - 48, kartScale, player.racer, player.paint, {
        steer: player.steer,
        braking: player.braking,
        driftDir: player.driftDir,
        driftLvl: player.driftLvl,
        boostTimer: player.boostTimer,
        shields: player.shields,
        magnetOn: player.magnetTimer > 0,
        starOn: player.starTimer > 0,
        celebrate: player.celebrateTimer > 0,
        smartSteerOn: Boolean(kState.smartSteer),
        bounce,
        tick
      });

      // Destello eléctrico global cuando lanzas el Rayo Anti-Deuda!
      if (player.zapFlashTimer > 0) {
        const zAlpha = Math.min(0.45, player.zapFlashTimer * 0.72);
        ctx.fillStyle = `rgba(244, 114, 182, ${zAlpha.toFixed(2)})`;
        ctx.fillRect(vpX, vpY, vpW, vpH);
        ctx.strokeStyle = `rgba(254, 240, 138, ${Math.min(0.95, player.zapFlashTimer * 1.5).toFixed(2)})`;
        ctx.lineWidth = 4;
        [0.24, 0.52, 0.78].forEach((xf, bi) => {
          const bx = vpX + vpW * xf;
          ctx.beginPath();
          ctx.moveTo(bx, vpY);
          ctx.lineTo(bx + (bi % 2 === 0 ? -24 : 26), vpY + vpH * 0.22);
          ctx.lineTo(bx + (bi % 2 === 0 ? 18 : -16), vpY + vpH * 0.42);
          ctx.lineTo(bx - 12, vpY + vpH * 0.62);
          ctx.stroke();
        });
      }

      player.particles.forEach(pt => {
        ctx.fillStyle = pt.color;
        ctx.fillRect(vpX + pt.x * vpW, vpY + pt.y * vpH, 6, 6);
      });

      // Avisos retrovisores cuando un bot te acecha detrás
      closeBehind.slice(0, 2).forEach(cb => {
        const relX = vpX + vpW / 2 + (cb.d.x - player.x) * (vpW * 0.34);
        const clampedX = Math.max(vpX + 54, Math.min(vpX + vpW - 54, relX));
        ctx.fillStyle = 'rgba(220, 38, 38, 0.92)';
        fillRoundRect(ctx, clampedX - 46, vpY + vpH - 22, 92, 18, 5);
        ctx.fillStyle = '#fef08a'; ctx.font = '900 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText(`▼ ${cb.d.racer.name.slice(0, 8).toUpperCase()}`, clampedX, vpY + vpH - 9);
        ctx.textAlign = 'left';
      });

      // Speed-lines radiales intensas en Turbo!
      if (player.boostTimer > 0) {
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.42)';
        ctx.lineWidth = 2.5;
        for (let l = 0; l < 14; l++) {
          const ang = (l / 14) * Math.PI * 2 + (tick * 0.07);
          const cx = vpX + vpW / 2, cy = vpY + vpH * 0.44;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * (vpW * 0.28), cy + Math.sin(ang) * (vpH * 0.28));
          ctx.lineTo(cx + Math.cos(ang) * (vpW * 0.64), cy + Math.sin(ang) * (vpH * 0.64));
          ctx.stroke();
        }
      }

      // HUD POSICIÓN (1.º / 8) + VUELTA + MONEDAS + ESCUDOS (ESTILO ARCADE AAA)
      const rankCol = player.rank === 1 ? '#facc15' : player.rank === 2 ? '#e2e8f0' : player.rank === 3 ? '#fb923c' : '#38bdf8';
      const hudG = ctx.createLinearGradient(vpX + 12, vpY + 12, vpX + 12, vpY + 72);
      hudG.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
      hudG.addColorStop(1, 'rgba(7, 13, 28, 0.88)');
      ctx.fillStyle = hudG;
      fillRoundRect(ctx, vpX + 12, vpY + 12, 138, 60, 12);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 1.5;
      strokeRoundRect(ctx, vpX + 12, vpY + 12, 138, 60, 12);
      // Acento lateral luminoso por posición
      ctx.fillStyle = rankCol;
      fillRoundRect(ctx, vpX + 16, vpY + 17, 5, 50, 3);
      ctx.fillStyle = rankCol;
      ctx.font = '900 italic 31px "Bahnschrift", "Segoe UI", sans-serif';
      ctx.fillText(`${player.rank}.º`, vpX + 28, vpY + 46);
      ctx.fillStyle = '#94a3b8'; ctx.font = '900 12px "Bahnschrift", monospace';
      ctx.fillText('/ 8', vpX + 74, vpY + 44);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '900 10px "Bahnschrift", monospace';
      ctx.fillText(`VUELTA ${Math.min(TOTAL_LAPS, player.lap)}/${TOTAL_LAPS}`, vpX + 28, vpY + 64);
      // Puntos indicadores de vuelta
      for (let lp = 1; lp <= TOTAL_LAPS; lp++) {
        ctx.fillStyle = lp <= player.lap ? '#facc15' : 'rgba(148, 163, 184, 0.28)';
        ctx.beginPath();
        ctx.arc(vpX + 111 + (lp - 1) * 11, vpY + 60, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cápsula de Monedas & Escudos con íconos vectoriales limpios
      ctx.fillStyle = 'rgba(9, 16, 34, 0.88)';
      fillRoundRect(ctx, vpX + 12, vpY + 78, 138, 26, 9);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.lineWidth = 1.2;
      strokeRoundRect(ctx, vpX + 12, vpY + 78, 138, 26, 9);
      // Mini moneda dorada
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(vpX + 26, vpY + 91, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#854d0e'; ctx.font = '900 9px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('$', vpX + 26, vpY + 94);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fef08a'; ctx.font = '900 12px monospace';
      ctx.fillText(`${player.coins}`, vpX + 37, vpY + 95);
      // Mini escudo azul
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(vpX + 94, vpY + 84);
      ctx.lineTo(vpX + 101, vpY + 86.5);
      ctx.lineTo(vpX + 100, vpY + 93.5);
      ctx.lineTo(vpX + 94, vpY + 97.5);
      ctx.lineTo(vpX + 88, vpY + 93.5);
      ctx.lineTo(vpX + 87, vpY + 86.5);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#bae6fd'; ctx.font = '900 12px monospace';
      ctx.fillText(`x${player.shields}`, vpX + 106, vpY + 95);

      // RANURA DE CAJA MISTERIOSA (?) estilo Mario Kart 8 (con ícono vectorial, brillo pulsante y clic directo!)
      const slotX = vpX + 12, slotY = vpY + 110;
      const slotW = 164, slotH = 58;
      const allPowerList = Object.values(POWER_ITEMS);
      const itemReady = Boolean(player.heldItem);
      const displayItem = itemReady
        ? (player.itemSpinTimer > 0 ? allPowerList[Math.floor(tick / 3) % allPowerList.length] : player.heldItem)
        : null;
      const pulseReady = itemReady && player.itemSpinTimer <= 0 && (tick % 20 < 10);

      ctx.fillStyle = itemReady ? 'rgba(12, 23, 46, 0.96)' : 'rgba(9, 16, 34, 0.80)';
      fillRoundRect(ctx, slotX, slotY, slotW, slotH, 13);
      ctx.strokeStyle = displayItem ? (pulseReady ? '#ffffff' : displayItem.color) : 'rgba(100, 116, 139, 0.48)';
      ctx.lineWidth = itemReady ? (pulseReady ? 3.2 : 2.5) : 1.5;
      strokeRoundRect(ctx, slotX, slotY, slotW, slotH, 13);

      if (displayItem) {
        // Círculo del ícono a la izquierda
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath(); ctx.arc(slotX + 28, slotY + 29, 19, 0, Math.PI * 2); ctx.fill();
        drawPowerIcon(ctx, displayItem.id, slotX + 28, slotY + 29, 13);

        ctx.textAlign = 'left';
        ctx.fillStyle = displayItem.color;
        ctx.font = '900 12px "Bahnschrift", "Segoe UI", sans-serif';
        ctx.fillText(displayItem.short, slotX + 54, slotY + 24);
        // Cápsula de activación llamativa
        ctx.fillStyle = player.itemSpinTimer > 0 ? 'rgba(255,255,255,0.14)' : displayItem.color;
        fillRoundRect(ctx, slotX + 53, slotY + 31, 100, 18, 6);
        ctx.fillStyle = player.itemSpinTimer > 0 ? '#f8fafc' : '#090f24';
        ctx.font = '900 9.5px "Bahnschrift", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          player.itemSpinTimer > 0 ? 'GIRANDO...' : (player.slot === 1 ? 'USAR [K] / [L]' : 'USAR [E] / CLIC'),
          slotX + 103, slotY + 43.5
        );
      } else {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#94a3b8';
        ctx.font = '900 11px "Bahnschrift", monospace';
        ctx.fillText('CAJA MISTERIOSA (?)', slotX + slotW / 2, slotY + 26);
        ctx.fillStyle = '#64748b';
        ctx.font = '700 9.5px "Segoe UI", sans-serif';
        ctx.fillText('Atraviesa cubos (?) en pista', slotX + slotW / 2, slotY + 43);
      }
      ctx.textAlign = 'left';

      // Barra de duración activa para Imán Dorado o Estrella Invencible
      if (player.starTimer > 0 || player.magnetTimer > 0) {
        const isStar = player.starTimer > 0;
        const frac = isStar ? Math.min(1, player.starTimer / 5.5) : Math.min(1, player.magnetTimer / 8.0);
        const aCol = isStar ? '#c084fc' : '#4ade80';
        const barY2 = slotY + slotH + 7;
        ctx.fillStyle = 'rgba(9, 16, 34, 0.9)';
        fillRoundRect(ctx, slotX, barY2, slotW, 20, 8);
        ctx.strokeStyle = aCol; ctx.lineWidth = 1.4;
        strokeRoundRect(ctx, slotX, barY2, slotW, 20, 8);
        ctx.fillStyle = aCol;
        fillRoundRect(ctx, slotX + 3, barY2 + 3, Math.max(10, Math.round((slotW - 6) * frac)), 14, 5);
        ctx.fillStyle = '#090f24';
        ctx.font = '900 9.5px "Bahnschrift", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(isStar ? `ESTRELLA ${player.starTimer.toFixed(1)}s` : `IMÁN ${player.magnetTimer.toFixed(1)}s`, slotX + slotW / 2, barY2 + 13.5);
        ctx.textAlign = 'left';
      }

      // Actualizar en vivo el botón inferior PODER [E] para que brille cuando haya un poder listo!
      if (!isSplit && player.slot === 0 && touchItemBtn) {
        const readyNow = Boolean(player.heldItem) && player.itemSpinTimer <= 0;
        touchItemBtn.classList.toggle('is-ready', readyNow);
        const nextTxt = readyNow ? `USAR: ${player.heldItem.short} [E]` : (player.heldItem ? 'RULETA (?)...' : 'PODER [E]');
        if (touchItemBtn.dataset.lastTxt !== nextTxt) {
          touchItemBtn.dataset.lastTxt = nextTxt;
          touchItemBtn.innerHTML = `${ICO.bolt} ${nextTxt}`;
        }
      }

      // VELOCÍMETRO TACÓMETRO ARCADE PRO (RPM + MARCAS + AGUJA LUMINOSA)
      const kmh = Math.round((player.speed / player.maxSpeed) * ccCfg.kmhMax);
      const gx = vpX + vpW - 68, gy = vpY + vpH - 22;
      const dialGrad = ctx.createRadialGradient(gx, gy - 8, 8, gx, gy, 56);
      dialGrad.addColorStop(0, 'rgba(30, 41, 59, 0.95)');
      dialGrad.addColorStop(1, 'rgba(7, 13, 28, 0.94)');
      ctx.fillStyle = dialGrad;
      ctx.beginPath(); ctx.arc(gx, gy, 54, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(gx, gy, 54, Math.PI, 0); ctx.stroke();

      // Marcas finas del tacómetro
      for (let t = 0; t <= 10; t++) {
        const a = Math.PI + (t / 10) * Math.PI;
        ctx.strokeStyle = t >= 8 ? 'rgba(249, 115, 22, 0.7)' : 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = t % 2 === 0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(gx + Math.cos(a) * 47, gy + Math.sin(a) * 47);
        ctx.lineTo(gx + Math.cos(a) * 51, gy + Math.sin(a) * 51);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.95)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(gx, gy, 40, Math.PI, 0); ctx.stroke();
      const rpmFrac = Math.min(1, player.speed / (player.maxSpeed * 1.32));
      const rpmCol = player.boostTimer > 0 ? '#22d3ee' : rpmFrac > 0.82 ? '#fb923c' : '#4ade80';
      ctx.strokeStyle = rpmCol;
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(gx, gy, 40, Math.PI, Math.PI + Math.max(0.02, rpmFrac) * Math.PI); ctx.stroke();
      ctx.lineCap = 'butt';
      // Punto luminoso al final del arco RPM
      const tipAng = Math.PI + rpmFrac * Math.PI;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(gx + Math.cos(tipAng) * 40, gy + Math.sin(tipAng) * 40, 3.8, 0, Math.PI * 2); ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = player.boostTimer > 0 ? '#a5f3fc' : '#ffffff';
      ctx.font = '900 italic 25px "Bahnschrift", "Segoe UI", sans-serif';
      ctx.fillText(`${kmh}`, gx, gy - 12);
      ctx.fillStyle = '#94a3b8'; ctx.font = '900 9px "Bahnschrift", monospace';
      ctx.fillText(player.boostTimer > 0 ? 'TURBO' : 'KM/H', gx, gy - 1);
      ctx.textAlign = 'left';

      if (player.driftDir !== 0) {
        const pct = Math.min(1, player.driftCharge / 1.95);
        const drCol = player.driftLvl >= 3 ? '#f472b6' : player.driftLvl === 2 ? '#fb923c' : '#38bdf8';
        ctx.fillStyle = 'rgba(9, 16, 34, 0.92)';
        fillRoundRect(ctx, vpX + vpW - 124, vpY + vpH - 94, 112, 16, 8);
        ctx.strokeStyle = drCol; ctx.lineWidth = 1.4;
        strokeRoundRect(ctx, vpX + vpW - 124, vpY + vpH - 94, 112, 16, 8);
        ctx.fillStyle = drCol;
        fillRoundRect(ctx, vpX + vpW - 121, vpY + vpH - 91, Math.max(8, Math.round(106 * pct)), 10, 5);
      }

      // MINI-MAPA DE CIRCUITO EN VIVO (8 PILOTOS!)
      const mmS = isSplit ? 68 : 88;
      const mmX = vpX + vpW - mmS - 16, mmY = vpY + 14;
      ctx.fillStyle = 'rgba(9, 16, 34, 0.86)';
      fillRoundRect(ctx, mmX - 9, mmY - 9, mmS + 18, mmS + 18, 12);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)'; ctx.lineWidth = 1.5;
      strokeRoundRect(ctx, mmX - 9, mmY - 9, mmS + 18, mmS + 18, 12);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.95)'; ctx.lineWidth = 6;
      ctx.beginPath();
      track.mapPts.forEach((pt, idx) => {
        const pxM = mmX + pt.x * mmS, pyM = mmY + pt.y * mmS;
        if (idx === 0) ctx.moveTo(pxM, pyM); else ctx.lineTo(pxM, pyM);
      });
      ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.8;
      ctx.stroke();

      allDrivers.forEach(d => {
        const pt = track.mapPts[Math.floor(d.z / SEG_LEN) % N];
        if (!pt) return;
        const dxM = mmX + pt.x * mmS, dyM = mmY + pt.y * mmS;
        if (d === player) {
          ctx.fillStyle = 'rgba(250, 204, 21, 0.32)';
          ctx.beginPath(); ctx.arc(dxM, dyM, 8.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = d === player ? '#fde047' : d.isHuman ? '#38bdf8' : d.racer.id === 'king' ? '#c084fc' : '#ef4444';
        ctx.beginPath();
        ctx.arc(dxM, dyM, d === player ? 5 : 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // CARTEL DE DECISIÓN FINANCIERA ULTRA LEGIBLE (SOLO EN CARRERA ACTIVA, SIN TAPAR SEMÁFORO)
      if (phase === 'race' && upcomingGate && !player.feedback) {
        const g = upcomingGate.gate;
        const aimedLeft = player.x < 0;
        const barW = Math.min(vpW - 34, isSplit ? 440 : 548);
        const barX = vpX + (vpW - barW) / 2;
        const barY = vpY + (isSplit ? 104 : 14);

        ctx.fillStyle = 'rgba(8, 14, 30, 0.94)';
        fillRoundRect(ctx, barX, barY, barW, 78, 14);
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.4;
        strokeRoundRect(ctx, barX, barY, barW, 78, 14);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047'; ctx.font = '900 11px monospace';
        ctx.fillText(`DECISIÓN EN PISTA · ${g.topic}`, barX + barW / 2, barY + 18);

        const halfW = (barW - 24) / 2;
        ctx.fillStyle = aimedLeft ? '#0284c7' : 'rgba(30, 41, 59, 0.9)';
        fillRoundRect(ctx, barX + 8, barY + 25, halfW, 35, 9);
        if (aimedLeft) { ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.4; strokeRoundRect(ctx, barX + 8, barY + 25, halfW, 35, 9); }

        ctx.fillStyle = !aimedLeft ? '#d97706' : 'rgba(30, 41, 59, 0.9)';
        fillRoundRect(ctx, barX + 16 + halfW, barY + 25, halfW, 35, 9);
        if (!aimedLeft) { ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.4; strokeRoundRect(ctx, barX + 16 + halfW, barY + 25, halfW, 35, 9); }

        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${isSplit ? 13 : 16}px "Nunito", sans-serif`;
        ctx.fillText(`◀ ${g.leftText}`, barX + 8 + halfW / 2, barY + 48, halfW - 12);
        ctx.fillText(`${g.rightText} ▶`, barX + 16 + halfW * 1.5, barY + 48, halfW - 12);

        const prog = Math.max(0, Math.min(1, 1 - (upcomingGate.dist / 170)));
        ctx.fillStyle = '#1e293b'; fillRoundRect(ctx, barX + 12, barY + 66, barW - 24, 6, 3);
        ctx.fillStyle = aimedLeft ? '#38bdf8' : '#facc15';
        fillRoundRect(ctx, barX + 12, barY + 66, Math.max(8, Math.round((barW - 24) * prog)), 6, 3);
        ctx.textAlign = 'left';
      }

      if (player.feedback) {
        const fbW = Math.min(vpW - 32, 486);
        const fbX = vpX + (vpW - fbW) / 2;
        const fbY = vpY + (isSplit ? 104 : 16);
        ctx.fillStyle = player.feedback.good ? 'rgba(6, 78, 59, 0.95)' : 'rgba(127, 29, 29, 0.95)';
        fillRoundRect(ctx, fbX, fbY, fbW, 58, 14);
        ctx.strokeStyle = player.feedback.good ? '#4ade80' : '#fda4af';
        ctx.lineWidth = 2.4; strokeRoundRect(ctx, fbX, fbY, fbW, 58, 14);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a'; ctx.font = '900 15px "Nunito", sans-serif';
        ctx.fillText(player.feedback.text, fbX + fbW / 2, fbY + 24);
        ctx.fillStyle = '#f8fafc'; ctx.font = '700 12px "Nunito", sans-serif';
        ctx.fillText(player.feedback.sub.slice(0, 64), fbX + fbW / 2, fbY + 45, fbW - 18);
        ctx.textAlign = 'left';
      }

      ctx.restore();
    }

    function frameLoop(now) {
      if (!document.getElementById('kart-3d-canvas')) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!paused) tick++;

      updatePhysics(dt);

      ctx.clearRect(0, 0, canvasW, canvasH);
      if (isSplit) {
        const half = canvasW / 2;
        renderPlayerViewport(humans[0], 0, 0, half - 3, canvasH);
        renderPlayerViewport(humans[1], half + 3, 0, half - 3, canvasH);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(half - 3, 0, 6, canvasH);
      } else {
        renderPlayerViewport(humans[0], 0, 0, canvasW, canvasH);
      }

      activeRaf = requestAnimationFrame(frameLoop);
    }

    activeRaf = requestAnimationFrame(frameLoop);
  }

  // ============================================================================
  // 8. INICIO POR PASOS ESTILO MARIO KART (1. MODO -> 2. VELOCIDAD -> 3. PILOTO -> 4. CIRCUITO)
  //    + TALLER CON MONEDAS REALES + FONDO 3D EN VIVO
  // ============================================================================
  function renderKartLobby(initialStep = 'mode') {
    stopKartEngine(false);
    const root = document.getElementById('kart-3d-root');
    if (!root) return;

    const kState = ensureKartState();
    let step = initialStep === 'workshop' ? 'workshop' : (['mode', 'cc', 'racer', 'circuit'].includes(initialStep) ? initialStep : 'mode');
    const stepOrder = ['mode', 'cc', 'racer', 'circuit'];

    function spendCoins(price, label) {
      const gs = window.AF.gameState;
      if (!gs || (gs.coins || 0) < price) {
        KartAudio.badGate();
        return false;
      }
      gs.coins -= price;
      window.AF.economy?.recordTransaction?.('spent', price, `Taller Kart 3D: ${label}`);
      window.AF.saveSystem?.saveState?.();
      if (typeof window.updateUI === 'function') window.updateUI();
      KartAudio.coin();
      return true;
    }

    function renderUI() {
      if (lobbyRaf) { cancelAnimationFrame(lobbyRaf); lobbyRaf = null; }
      const coins = window.AF.gameState?.coins || 0;
      const p1Obj = RACERS.find(r => r.id === kState.p1Racer) || RACERS[0];
      const p2Obj = RACERS.find(r => r.id === kState.p2Racer) || RACERS[1];
      const paintObj = PAINTS[kState.paint] || PAINTS.classic;
      const activeCircuit = CIRCUITS.find(c => c.id === kState.selectedCircuit) || CIRCUITS[0];
      const stepIdx = stepOrder.indexOf(step);

      const stepperHtml = step === 'workshop' ? '' : `
        <nav class="kart-stepper" aria-label="Pasos para iniciar carrera">
          <div class="kart-stepper-dock">
            ${[
              { id: 'mode',    num: '1', label: 'MODO' },
              { id: 'cc',      num: '2', label: 'VELOCIDAD' },
              { id: 'racer',   num: '3', label: 'PILOTO' },
              { id: 'circuit', num: '4', label: 'CIRCUITO' }
            ].map((s, idx) => {
              const isCur = step === s.id;
              const isDone = idx < stepIdx;
              return `
                <button type="button" class="kart-step-pill ${isCur ? 'is-current' : isDone ? 'is-done' : ''}" data-go-step="${s.id}">
                  <span class="kart-step-num">${isDone ? ICO.check : s.num}</span>
                  <strong>${s.label}</strong>
                </button>
              `;
            }).join('<span class="kart-step-connector" aria-hidden="true"></span>')}
          </div>
        </nav>
      `;

      let bodyHtml = '';

      if (step === 'mode') {
        bodyHtml = `
          <div class="kart-step-wrap kart-mode-stage">
            <div class="kart-title-emblem">
              <div class="kart-title-wing is-left" aria-hidden="true"></div>
              <div class="kart-title-core">
                <span class="kart-step-kicker">GRAND PRIX FINANCIERO · 3 CIRCUITOS 3D</span>
                <h2 class="kart-logo-headline">PIGCOIN <span>KART 3D</span></h2>
                <p class="kart-logo-sub">Elige tu modo de juego para arrancar</p>
              </div>
              <div class="kart-title-wing is-right" aria-hidden="true"></div>
            </div>

            <div class="kart-mode-cards">
              <button type="button" class="kart-mode-card is-p1" id="kart-pick-1p">
                <div class="kart-mode-banner">
                  <div class="kart-banner-checkers" aria-hidden="true"></div>
                  <svg class="kart-banner-art" viewBox="0 0 280 120" aria-hidden="true">
                    <defs>
                      <linearGradient id="kArt1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/><stop offset="100%" stop-color="#facc15" stop-opacity="0.1"/></linearGradient>
                    </defs>
                    <polygon points="0,120 82,0 132,0 50,120" fill="url(#kArt1)"/>
                    <polygon points="155,120 225,0 265,0 195,120" fill="rgba(255,255,255,0.08)"/>
                    <path d="M22 92 L110 92" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
                    <path d="M12 102 L82 102" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
                    <g transform="translate(200,22) rotate(10)">
                      <path d="M14 54 L14 8 L54 14 L54 44 Z" fill="rgba(254,240,138,0.22)" stroke="#fde047" stroke-width="2.2"/>
                      <rect x="18" y="12" width="9" height="8" fill="#fef08a" opacity="0.8"/>
                      <rect x="36" y="14" width="9" height="8" fill="#fef08a" opacity="0.8"/>
                      <rect x="27" y="21" width="9" height="8" fill="#fef08a" opacity="0.8"/>
                      <rect x="18" y="29" width="9" height="8" fill="#fef08a" opacity="0.8"/>
                      <rect x="36" y="31" width="9" height="8" fill="#fef08a" opacity="0.8"/>
                      <line x1="14" y1="6" x2="14" y2="72" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
                    </g>
                  </svg>
                  <span class="kart-mode-badge">8 PILOTOS</span>
                  <div class="kart-mode-medallion">
                    <img src="assets/mascots/pig.svg" alt="" width="58" height="58">
                  </div>
                </div>
                <div class="kart-mode-body">
                  <span class="kart-mode-tag">GRAND PRIX INDIVIDUAL</span>
                  <h3>1 JUGADOR</h3>
                  <p>Compite contra 7 bots rivales en 3 circuitos 3D con arcos financieros y Cajas de Poder (?).</p>
                  <div class="kart-mode-chips"><span>3 Circuitos</span><span>Cajas (?)</span><span>Trofeos</span></div>
                  <span class="kart-mode-cta"><span>JUGAR 1P</span> ${ICO.next}</span>
                </div>
              </button>

              <button type="button" class="kart-mode-card is-p2" id="kart-pick-2p">
                <div class="kart-mode-banner">
                  <div class="kart-banner-checkers" aria-hidden="true"></div>
                  <svg class="kart-banner-art" viewBox="0 0 280 120" aria-hidden="true">
                    <polygon points="140,0 162,0 118,120 96,120" fill="rgba(254,240,138,0.22)"/>
                    <polygon points="146,8 124,62 146,62 128,112 162,52 140,52" fill="#fde047" opacity="0.9"/>
                    <g transform="translate(38,28)">
                      <rect x="0" y="0" width="68" height="62" rx="16" fill="rgba(250,204,21,0.18)" stroke="#fde047" stroke-width="2.4"/>
                      <text x="34" y="40" text-anchor="middle" fill="#fef08a" font-family="Bahnschrift,Segoe UI,sans-serif" font-weight="900" font-size="28" font-style="italic">P1</text>
                    </g>
                    <g transform="translate(174,28)">
                      <rect x="0" y="0" width="68" height="62" rx="16" fill="rgba(56,189,248,0.2)" stroke="#7dd3fc" stroke-width="2.4"/>
                      <text x="34" y="40" text-anchor="middle" fill="#bae6fd" font-family="Bahnschrift,Segoe UI,sans-serif" font-weight="900" font-size="28" font-style="italic">P2</text>
                    </g>
                  </svg>
                  <span class="kart-mode-badge">PANTALLA DIVIDIDA</span>
                </div>
                <div class="kart-mode-body">
                  <span class="kart-mode-tag">MULTIJUGADOR LOCAL</span>
                  <h3>2 JUGADORES</h3>
                  <p>Pantalla dividida real para 2 jugadores en el mismo teclado o con 2 controles USB / Bluetooth.</p>
                  <div class="kart-mode-chips"><span>WASD + Flechas</span><span>2 Controles</span></div>
                  <span class="kart-mode-cta"><span>CORRER 2P</span> ${ICO.next}</span>
                </div>
              </button>

              <button type="button" class="kart-mode-card is-shop" id="kart-pick-shop">
                <div class="kart-mode-banner">
                  <div class="kart-banner-checkers" aria-hidden="true"></div>
                  <svg class="kart-banner-art" viewBox="0 0 280 120" aria-hidden="true">
                    <circle cx="140" cy="62" r="44" fill="rgba(250,204,21,0.14)" stroke="rgba(254,240,138,0.45)" stroke-width="2" stroke-dasharray="8 6"/>
                    <circle cx="140" cy="62" r="28" fill="rgba(249,115,22,0.22)" stroke="#fde047" stroke-width="2.6"/>
                    <path d="M126 76 L154 48 M148 44 L158 54" stroke="#fef08a" stroke-width="4.5" stroke-linecap="round"/>
                    <circle cx="129" cy="73" r="6" fill="none" stroke="#fef08a" stroke-width="3"/>
                    <g transform="translate(46,32)">
                      <path d="M16 4 L28 10 L26 26 L16 34 L6 26 L4 10 Z" fill="rgba(56,189,248,0.25)" stroke="#7dd3fc" stroke-width="2"/>
                    </g>
                    <g transform="translate(202,34)">
                      <polygon points="16,2 4,22 15,22 12,38 28,16 17,16" fill="#fde047" opacity="0.9"/>
                    </g>
                  </svg>
                  <span class="kart-mode-badge is-gold">${ICO.coin} ${coins}</span>
                </div>
                <div class="kart-mode-body">
                  <span class="kart-mode-tag">GARAGE DE MEJORAS</span>
                  <h3>TALLER DEL KART</h3>
                  <p>Mejora Motor V8, Derrape, Neumáticos, Escudos Anti-Trampas y pinturas metálicas exclusivas.</p>
                  <div class="kart-mode-chips"><span>Motor V8</span><span>Escudos</span><span>Pinturas</span></div>
                  <span class="kart-mode-cta"><span>ABRIR TALLER</span> ${ICO.next}</span>
                </div>
              </button>
            </div>
          </div>
        `;
      } else if (step === 'cc') {
        bodyHtml = `
          <div class="kart-step-wrap">
            <div class="kart-step-hero">
              <span class="kart-step-kicker">PASO 2 DE 4 · CILINDRADA Y ASISTENCIAS</span>
              <h2>Elige velocidad y ayudas de manejo</h2>
            </div>

            <div class="kart-cc-cards">
              ${Object.values(SPEED_CLASSES).map((cc, idx) => `
                <button type="button" class="kart-cc-card is-${cc.id} ${kState.cc === cc.id ? 'is-active' : ''}" data-cc="${cc.id}">
                  <div class="kart-cc-top">
                    <span class="kart-cc-mult">PREMIO ${cc.rewardMult}×</span>
                    ${kState.cc === cc.id ? `<span class="kart-cc-sel">${ICO.check} ACTIVO</span>` : ''}
                  </div>
                  <h3>${cc.label}</h3>
                  <div class="kart-cc-bars" aria-hidden="true">
                    <span class="is-lit"></span>
                    <span class="${idx >= 1 ? 'is-lit' : ''}"></span>
                    <span class="${idx >= 2 ? 'is-lit' : ''}"></span>
                  </div>
                  <p>${cc.desc}</p>
                  <div class="kart-cc-kmh">${ICO.gauge} <span>Hasta ${cc.kmhMax} KM/H</span></div>
                </button>
              `).join('')}
            </div>

            <div class="kart-assists-bar">
              <button type="button" class="kart-assist-card ${kState.smartSteer ? 'is-on' : ''}" id="kart-toggle-smart">
                <span class="kart-assist-ico">${ICO.wheel}</span>
                <div class="kart-assist-copy">
                  <strong>Volante Inteligente</strong>
                  <small>Te mantiene suavemente en el asfalto en curvas cerradas (antena dorada).</small>
                </div>
                <span class="kart-toggle-switch ${kState.smartSteer ? 'is-on' : ''}" aria-hidden="true">
                  <span class="kart-toggle-thumb"></span>
                </span>
              </button>

              <button type="button" class="kart-assist-card ${kState.autoAccel ? 'is-on' : ''}" id="kart-toggle-auto">
                <span class="kart-assist-ico">${ICO.bolt}</span>
                <div class="kart-assist-copy">
                  <strong>Auto-Acelerar</strong>
                  <small>El kart acelera solo para concentrarte en girar, derrapar y leer los arcos.</small>
                </div>
                <span class="kart-toggle-switch ${kState.autoAccel ? 'is-on' : ''}" aria-hidden="true">
                  <span class="kart-toggle-thumb"></span>
                </span>
              </button>
            </div>

            <div class="kart-step-nav">
              <button type="button" class="kart-btn kart-btn-ghost" data-go-step="mode">${ICO.back} <span>Atrás</span></button>
              <button type="button" class="kart-btn kart-btn-go kart-btn-xl" data-go-step="racer"><span>Siguiente: Elegir Piloto</span> ${ICO.next}</button>
            </div>
          </div>
        `;
      } else if (step === 'racer') {
        bodyHtml = `
          <div class="kart-step-wrap">
            <div class="kart-step-hero">
              <span class="kart-step-kicker">PASO 3 DE 4 · ${kState.splitScreen ? 'SELECCIÓN P1 Y P2' : 'PILOTO Y ESCUDERÍA'}</span>
              <h2>Prepara tu Kart en el Pit-Lane</h2>
            </div>

            <div class="kart-showroom-card">
              <div class="kart-showroom-stage">
                <canvas id="kart-lobby-preview" width="460" height="205" class="kart-showroom-canvas"></canvas>
                <span class="kart-showroom-live">VISTA 3D EN VIVO</span>
              </div>
              <div class="kart-showroom-stats">
                <div class="kart-showroom-head">
                  <span class="kart-showroom-num">#${p1Obj.num}</span>
                  <span class="kart-showroom-kart">${p1Obj.kartName}</span>
                </div>
                <h3>${p1Obj.name}</h3>
                <p>${p1Obj.desc}</p>
                <div class="kart-stat-bars">
                  <div><span>VELOCIDAD</span><b><i style="width:${p1Obj.stats.spd * 20}%"></i></b><em>${p1Obj.stats.spd}/5</em></div>
                  <div><span>ACELERACIÓN</span><b><i style="width:${p1Obj.stats.acc * 20}%"></i></b><em>${p1Obj.stats.acc}/5</em></div>
                  <div><span>MANEJO</span><b><i style="width:${p1Obj.stats.hnd * 20}%"></i></b><em>${p1Obj.stats.hnd}/5</em></div>
                </div>
                <div class="kart-quick-paints">
                  ${kState.ownedPaints.map(pid => {
                    const pt = PAINTS[pid];
                    return pt ? `<button type="button" class="kart-qpaint-dot ${kState.paint === pid ? 'is-on' : ''}" data-equip-paint="${pid}" title="${pt.name}" style="background:${pt.badge};"></button>` : '';
                  }).join('')}
                  <small>Pintura: ${paintObj.name}</small>
                </div>
              </div>
            </div>

            <div class="kart-sub-label" style="text-align:center;">PILOTO 1 ${kState.splitScreen ? '· WASD / CONTROL 1' : ''}</div>
            <div class="kart-racers-row">
              ${RACERS.map(r => `
                <button type="button" class="kart-racer-chip ${kState.p1Racer === r.id ? 'is-active' : ''}" data-p1="${r.id}" style="--rc:${r.body};--rhi:${r.hi};">
                  <span class="kart-racer-num">#${r.num}</span>
                  ${kState.p1Racer === r.id ? '<span class="kart-racer-tag">P1</span>' : ''}
                  <strong>${r.name}</strong>
                  <small>${r.kartName}</small>
                </button>
              `).join('')}
            </div>

            ${kState.splitScreen ? `
              <div class="kart-sub-label" style="text-align:center;margin-top:6px;">PILOTO 2 · FLECHAS / CONTROL 2 — Actual: ${p2Obj.name}</div>
              <div class="kart-racers-row">
                ${RACERS.map(r => `
                  <button type="button" class="kart-racer-chip ${kState.p2Racer === r.id ? 'is-active is-p2' : ''}" data-p2="${r.id}" style="--rc:${r.body};--rhi:${r.hi};">
                    <span class="kart-racer-num">#${r.num}</span>
                    ${kState.p2Racer === r.id ? '<span class="kart-racer-tag is-p2">P2</span>' : ''}
                    <strong>${r.name}</strong>
                    <small>${r.kartName}</small>
                  </button>
                `).join('')}
              </div>
            ` : ''}

            <div class="kart-step-nav">
              <button type="button" class="kart-btn kart-btn-ghost" data-go-step="cc">${ICO.back} <span>Atrás</span></button>
              <button type="button" class="kart-btn kart-btn-go kart-btn-xl" data-go-step="circuit"><span>Siguiente: Elegir Circuito</span> ${ICO.next}</button>
            </div>
          </div>
        `;
      } else if (step === 'circuit') {
        bodyHtml = `
          <div class="kart-step-wrap">
            <div class="kart-step-hero">
              <span class="kart-step-kicker">PASO 4 DE 4 · ${kState.splitScreen ? '2P DIVIDIDA' : '1 JUGADOR'} · ${SPEED_CLASSES[kState.cc].label}</span>
              <h2>Selecciona la pista para arrancar</h2>
            </div>

            <div class="kart-circuit-cards-3">
              ${CIRCUITS.map(c => {
                const tr = kState.trophies[c.id];
                const bt = kState.bestTimes[c.id];
                const isSel = c.id === activeCircuit.id;
                return `
                  <article class="kart-circuit-tile ${isSel ? 'is-selected-circuit' : ''}" data-preview-circuit="${c.id}" style="--ca:${c.accent};">
                    <div class="kart-tile-sky" style="background:linear-gradient(180deg,${c.skyTop},${c.skyMid},${c.skyBot});">
                      <canvas class="kart-tile-map" data-tile-map="${c.id}" width="132" height="88"></canvas>
                      <span class="kart-circuit-badge">${c.badge}</span>
                      ${isSel ? `<span class="kart-tile-selected">${ICO.check} LISTO</span>` : ''}
                    </div>
                    <div class="kart-tile-body">
                      <h3>${c.name}</h3>
                      <p>${c.subtitle}</p>
                      <div class="kart-circuit-records">
                        <span class="kart-medal-pill is-${tr || 'none'}">${ICO.trophy} <strong>${tr === 'gold' ? 'ORO' : tr === 'silver' ? 'PLATA' : tr === 'bronze' ? 'BRONCE' : 'Sin trofeo'}</strong></span>
                        <span class="kart-time-pill"><strong>${bt ? formatRaceTime(bt) : '--:--.--'}</strong></span>
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>

            <div class="kart-step-nav">
              <button type="button" class="kart-btn kart-btn-ghost" data-go-step="racer">${ICO.back} <span>Atrás</span></button>
              <button type="button" class="kart-btn kart-btn-go kart-btn-xl" id="kart-launch-race-btn">
                ${ICO.flag} <span>¡ARRANCAR EN ${activeCircuit.name.toUpperCase()}!</span>
              </button>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="kart-workshop-layout">
            <div class="kart-step-hero" style="margin-bottom:4px;">
              <span class="kart-step-kicker">TALLER DE MEJORAS · USA TUS MONEDAS REALES</span>
              <h2>Mejora tu Kart para dominar los 3 circuitos</h2>
            </div>
            <div class="kart-workshop-grid">
              ${[
                { key: 'engine',   ico: ICO.engine, name: 'Motor Turbo V8',       max: 5, desc: 'Aumenta velocidad punta y aceleración en rectas.' },
                { key: 'turbo',    ico: ICO.bolt,   name: 'Sistema de Derrape',   max: 5, desc: 'Carga chispas de Mini-Turbo más rápido y dura más.' },
                { key: 'handling', ico: ICO.wheel,  name: 'Neumáticos & Agarre',  max: 5, desc: 'Mejor control en curvas cerradas y fuera de pista.' },
                { key: 'shield',   ico: ICO.shield, name: 'Escudo Anti-Trampas',  max: 4, desc: 'Absorbe carriles trampa sin frenarte (0 a 3 escudos).' }
              ].map(up => {
                const lvl = kState.upgrades[up.key];
                const isMax = lvl >= up.max;
                const price = isMax ? 0 : UPGRADE_COSTS[up.key][lvl];
                return `
                  <article class="kart-up-card ${isMax ? 'is-maxed' : ''}">
                    <div class="kart-up-head">
                      <span class="kart-up-ico">${up.ico}</span>
                      <strong>${up.name}</strong>
                      <span class="kart-up-lvl">NV ${lvl}/${up.max}</span>
                    </div>
                    <p>${up.desc}</p>
                    <div class="kart-stat-pips" style="grid-template-columns:repeat(${up.max},1fr);">
                      ${Array.from({ length: up.max }, (_, i) => `<span class="${i < lvl ? 'is-on' : ''}"></span>`).join('')}
                    </div>
                    <button type="button" class="kart-btn ${isMax ? 'kart-btn-ghost' : 'kart-btn-go'}"
                            data-buy-up="${up.key}" ${isMax || coins < price ? 'disabled' : ''}>
                      ${isMax ? `${ICO.check} <span>MÁXIMO ALCANZADO</span>` : `${ICO.coin} <span>Mejorar (${price} Monedas)</span>`}
                    </button>
                  </article>
                `;
              }).join('')}
            </div>

            <div class="kart-paints-panel">
              <h4>PINTURAS METÁLICAS ESPECIALES</h4>
              <div class="kart-paints-row">
                ${Object.values(PAINTS).map(pt => {
                  const owned = kState.ownedPaints.includes(pt.id);
                  const active = kState.paint === pt.id;
                  return `
                    <button type="button" class="kart-paint-btn ${active ? 'is-active' : ''}" data-buy-paint="${pt.id}" ${!owned && coins < pt.price ? 'disabled' : ''}>
                      <span class="kart-paint-dot" style="--pb:${pt.badge};"></span>
                      <div>
                        <strong>${pt.name}</strong>
                        <small>${active ? 'Equipada' : owned ? 'Equipar pintura' : `${pt.price} Monedas`}</small>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="kart-step-nav">
              <button type="button" class="kart-btn kart-btn-go kart-btn-xl" data-go-step="mode">${ICO.back} <span>Volver al Menú Kart</span></button>
            </div>
          </div>
        `;
      }

      root.innerHTML = `
        <div class="kart-fs-shell kart-live-shell">
          <canvas id="kart-lobby-bg3d" width="960" height="540" class="kart-lobby-bg3d" aria-hidden="true"></canvas>
          <div class="kart-lobby-scrim" aria-hidden="true"></div>

          <header class="kart-topbar">
            <button type="button" class="kart-btn kart-btn-ghost" onclick="window.AF.kart3d.exitToMainGame()">
              ${ICO.back} <span>Aventura Financiera</span>
            </button>

            <div class="kart-top-title">
              <span class="kart-brand-title"><span class="kart-brand-crest"><img src="assets/mascots/pig.svg" alt="" width="24" height="24"></span><strong>PIGCOIN KART 3D</strong></span>
              <span class="kart-pill is-gold">${ICO.coin} <strong>${coins} Monedas</strong></span>
              <span class="kart-pill kart-gp-pill" data-gp-status>CONTROL USB / BT</span>
            </div>

            <div class="kart-nav-tabs kart-segmented-nav">
              <button type="button" class="kart-seg-btn ${step !== 'workshop' ? 'is-active is-race' : ''}" id="kart-tab-race">
                ${ICO.flag} <span>Grand Prix</span>
              </button>
              <button type="button" class="kart-seg-btn ${step === 'workshop' ? 'is-active is-shop' : ''}" id="kart-tab-shop">
                ${ICO.wrench} <span>Taller</span>
              </button>
            </div>
          </header>

          ${stepperHtml}

          <main class="kart-lobby-main">
            ${bodyHtml}
          </main>
        </div>
      `;

      window.AF.gamepad?.refreshBadges?.();
      root.querySelector('#kart-tab-race').onclick = () => { step = 'mode'; renderUI(); };
      root.querySelector('#kart-tab-shop').onclick = () => { step = 'workshop'; renderUI(); };
      root.querySelectorAll('[data-go-step]').forEach(b => {
        b.onclick = () => { step = b.dataset.goStep; KartAudio.driftSpark(1); renderUI(); };
      });

      const pick1p = root.querySelector('#kart-pick-1p');
      if (pick1p) pick1p.onclick = () => { kState.splitScreen = false; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(1); step = 'cc'; renderUI(); };
      const pick2p = root.querySelector('#kart-pick-2p');
      if (pick2p) pick2p.onclick = () => { kState.splitScreen = true; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(2); step = 'cc'; renderUI(); };
      const pickShop = root.querySelector('#kart-pick-shop');
      if (pickShop) pickShop.onclick = () => { KartAudio.driftSpark(1); step = 'workshop'; renderUI(); };

      root.querySelectorAll('[data-cc]').forEach(b => {
        b.onclick = () => { kState.cc = b.dataset.cc; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(1); renderUI(); };
      });
      const smartBtn = root.querySelector('#kart-toggle-smart');
      if (smartBtn) smartBtn.onclick = () => { kState.smartSteer = !kState.smartSteer; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(1); renderUI(); };
      const autoBtn = root.querySelector('#kart-toggle-auto');
      if (autoBtn) autoBtn.onclick = () => { kState.autoAccel = !kState.autoAccel; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(1); renderUI(); };

      root.querySelectorAll('[data-p1]').forEach(b => {
        b.onclick = () => { kState.p1Racer = b.dataset.p1; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(1); renderUI(); };
      });
      root.querySelectorAll('[data-p2]').forEach(b => {
        b.onclick = () => { kState.p2Racer = b.dataset.p2; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(2); renderUI(); };
      });
      root.querySelectorAll('[data-equip-paint]').forEach(b => {
        b.onclick = () => { kState.paint = b.dataset.equipPaint; window.AF.saveSystem?.saveState?.(); KartAudio.driftSpark(2); renderUI(); };
      });

      root.querySelectorAll('[data-preview-circuit]').forEach(card => {
        card.onclick = () => {
          kState.selectedCircuit = card.dataset.previewCircuit;
          window.AF.saveSystem?.saveState?.();
          KartAudio.driftSpark(1);
          renderUI();
        };
        card.ondblclick = () => startRace(card.dataset.previewCircuit);
      });
      const launchBtn = root.querySelector('#kart-launch-race-btn');
      if (launchBtn) launchBtn.onclick = () => startRace(activeCircuit.id);

      root.querySelectorAll('[data-buy-up]').forEach(b => {
        b.onclick = () => {
          const key = b.dataset.buyUp;
          const lvl = kState.upgrades[key];
          const price = UPGRADE_COSTS[key][lvl];
          if (!price || !spendCoins(price, `${key} nivel ${lvl + 1}`)) return;
          kState.upgrades[key] = lvl + 1;
          window.AF.saveSystem?.saveState?.();
          renderUI();
        };
      });

      root.querySelectorAll('[data-buy-paint]').forEach(b => {
        b.onclick = () => {
          const id = b.dataset.buyPaint;
          const pt = PAINTS[id];
          if (!pt) return;
          if (!kState.ownedPaints.includes(id)) {
            if (!spendCoins(pt.price, pt.name)) return;
            kState.ownedPaints.push(id);
          } else {
            KartAudio.driftSpark(2);
          }
          kState.paint = id;
          window.AF.saveSystem?.saveState?.();
          renderUI();
        };
      });

      // Dibujar siluetas 2D reales de los 3 circuitos con halo neón y línea de meta
      root.querySelectorAll('[data-tile-map]').forEach(mc => {
        const cObj = CIRCUITS.find(c => c.id === mc.dataset.tileMap);
        if (!cObj) return;
        const trk = buildTrack(cObj);
        const mctx = mc.getContext('2d');
        mctx.clearRect(0, 0, mc.width, mc.height);
        mctx.lineJoin = 'round';
        mctx.lineCap = 'round';
        mctx.strokeStyle = 'rgba(7, 13, 28, 0.85)';
        mctx.lineWidth = 10;
        mctx.beginPath();
        trk.mapPts.forEach((p, idx) => {
          const x = 18 + p.x * (mc.width - 36), y = 12 + p.y * (mc.height - 24);
          if (idx === 0) mctx.moveTo(x, y); else mctx.lineTo(x, y);
        });
        mctx.closePath(); mctx.stroke();
        mctx.strokeStyle = '#fef08a';
        mctx.lineWidth = 3.6;
        mctx.stroke();
        // Punto de salida / meta brillante
        const sp = trk.mapPts[0];
        if (sp) {
          const sx = 18 + sp.x * (mc.width - 36), sy = 12 + sp.y * (mc.height - 24);
          mctx.fillStyle = '#22c55e';
          mctx.beginPath(); mctx.arc(sx, sy, 5.2, 0, Math.PI * 2); mctx.fill();
          mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.6;
          mctx.stroke();
        }
      });

      // ANIMACIÓN 3D EN VIVO AL FONDO DEL LOBBY + SHOWROOM 3D EN PASO 3
      const bgCanvas = root.querySelector('#kart-lobby-bg3d');
      const prevCanvas = root.querySelector('#kart-lobby-preview');
      const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;
      const pctx = prevCanvas ? prevCanvas.getContext('2d') : null;
      const demoTrack = buildTrack(activeCircuit);
      const demoCam = { z: 600, x: 0, bgOffset: 0, bank: 0, boostTimer: 0, shake: 0 };
      const demoBots = RACERS.slice(0, 4).map((r, i) => ({
        racer: r, paint: PAINTS.classic, x: i % 2 === 0 ? -0.45 : 0.45,
        z: 1400 + i * 900, steer: 0, driftDir: 0, driftLvl: 0, boostTimer: i === 0 ? 1 : 0, tag: r.name, rank: i + 1
      }));

      let pt = 0;
      const drawLobbyLoop = () => {
        if (!document.getElementById('kart-lobby-bg3d')) return;
        pt++;

        if (bgCtx) {
          demoCam.z = (demoCam.z + 125) % demoTrack.length;
          const seg = demoTrack.segments[Math.floor(demoCam.z / SEG_LEN) % demoTrack.segments.length];
          demoCam.bgOffset = (demoCam.bgOffset + seg.curve * 0.9) % 2400;
          demoCam.bank += (-seg.curve * 0.14 - demoCam.bank) * 0.06;
          demoBots.forEach((b, i) => {
            b.z = (b.z + 128 + i * 3) % demoTrack.length;
            b.x = Math.sin(pt * 0.016 + i * 1.4) * 0.52;
          });
          renderRoadScene3D(bgCtx, activeCircuit, demoTrack, demoCam, demoBots, 0, 0, 960, 540, pt, true);
        }

        if (pctx) {
          const g = pctx.createLinearGradient(0, 0, 0, 205);
          g.addColorStop(0, '#070d1e'); g.addColorStop(0.55, '#13203d'); g.addColorStop(1, '#040814');
          pctx.fillStyle = g; pctx.fillRect(0, 0, 460, 205);
          // Rejilla sutil de fondo Pit-Lane
          pctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
          pctx.lineWidth = 1;
          for (let gx = 20; gx < 460; gx += 28) {
            pctx.beginPath(); pctx.moveTo(gx, 0); pctx.lineTo(gx, 145); pctx.stroke();
          }
          // Focos de showroom dinámicos
          const sweep = Math.sin(pt * 0.024) * 28;
          pctx.fillStyle = 'rgba(56, 189, 248, 0.13)';
          pctx.beginPath(); pctx.moveTo(130 + sweep, 0); pctx.lineTo(42, 205); pctx.lineTo(255, 205); pctx.fill();
          pctx.fillStyle = 'rgba(250, 204, 21, 0.11)';
          pctx.beginPath(); pctx.moveTo(330 - sweep, 0); pctx.lineTo(205, 205); pctx.lineTo(418, 205); pctx.fill();
          // Plataforma giratoria metálica con doble aro neón
          const deckGrad = pctx.createRadialGradient(230, 166, 12, 230, 168, 182);
          deckGrad.addColorStop(0, '#334155');
          deckGrad.addColorStop(0.65, '#1e293b');
          deckGrad.addColorStop(1, '#0b1327');
          pctx.fillStyle = deckGrad;
          pctx.beginPath(); pctx.ellipse(230, 168, 184, 30, 0, 0, Math.PI * 2); pctx.fill();
          pctx.strokeStyle = 'rgba(56, 189, 248, 0.45)'; pctx.lineWidth = 2;
          pctx.beginPath(); pctx.ellipse(230, 168, 182, 29, 0, 0, Math.PI * 2); pctx.stroke();
          pctx.strokeStyle = '#facc15'; pctx.lineWidth = 2.6;
          pctx.beginPath(); pctx.ellipse(230, 168, 162, 22, 0, 0, Math.PI * 2); pctx.stroke();
          // Radios giratorios de la plataforma
          pctx.strokeStyle = 'rgba(250, 204, 21, 0.22)'; pctx.lineWidth = 1.5;
          for (let sp = 0; sp < 6; sp++) {
            const ang = (sp / 6) * Math.PI * 2 + pt * 0.015;
            pctx.beginPath();
            pctx.moveTo(230, 168);
            pctx.lineTo(230 + Math.cos(ang) * 160, 168 + Math.sin(ang) * 21);
            pctx.stroke();
          }

          const steerAnim = Math.sin(pt * 0.05) * 0.72;
          if (kState.splitScreen) {
            drawKart3D(pctx, 152, 154, 1.12, p1Obj, paintObj, { steer: steerAnim, boostTimer: 1, shields: kState.upgrades.shield - 1, smartSteerOn: kState.smartSteer, bounce: Math.sin(pt * 0.25) * 1.5, tick: pt });
            drawKart3D(pctx, 308, 154, 1.12, p2Obj, paintObj, { steer: -steerAnim, boostTimer: 1, shields: kState.upgrades.shield - 1, smartSteerOn: kState.smartSteer, bounce: Math.cos(pt * 0.25) * 1.5, tick: pt });
          } else {
            drawKart3D(pctx, 230, 154, 1.38, p1Obj, paintObj, { steer: steerAnim, driftDir: steerAnim > 0.35 ? 1 : 0, driftLvl: 2, boostTimer: 1, shields: kState.upgrades.shield - 1, smartSteerOn: kState.smartSteer, bounce: Math.sin(pt * 0.25) * 1.5, tick: pt });
          }
        }
        lobbyRaf = requestAnimationFrame(drawLobbyLoop);
      };
      drawLobbyLoop();
    }

    renderUI();
  }

  function exitToMainGame() {
    stopKartEngine(false);
    if (typeof window.showScreen === 'function') window.showScreen('screen-map');
  }

  window.AF.kart3d = {
    CIRCUITS,
    RACERS,
    renderKartLobby,
    startRace,
    stopKartEngine,
    exitToMainGame
  };
})();
