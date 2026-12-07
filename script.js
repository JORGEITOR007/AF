/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MOTOR PRINCIPAL DEL VIDEOJUEGO
 * Compatibilidad con Sistema Modular: Si js/main.js ya está cargado,
 * este archivo actúa como bridge para el Mundo 1 sin redefinir globals.
 * ==============================================================================
 */

// ===== BRIDGE MODULAR =====
// Si el sistema modular (js/main.js) ya inicializó window.AF.gameState,
// sincronizamos gameState con él para compatibilidad bidireccional.
(function() {
  if (window.AF && window.AF.gameState) {
    // El estado modular ya existe: usar como fuente de verdad
    window._useModularSystem = true;
    console.log('🔄 Bridge: Sistema modular detectado. script.js en modo compatibilidad.');
  }
})();

// --- 1. ESTADO GLOBAL DEL JUEGO (GAME STATE) ---
let gameState = window.AF && window.AF.gameState ? window.AF.gameState : {
  saveVersion: 2,
  coins: 100, // Monedas disponibles para la tienda y metas
  unlockedLevel: 1, // Isla máxima disponible (1 a 11)
  islandsCompleted: 0, // Conteo de islas completadas al 100%
  completedLevels: [], // Arreglo de IDs de islas completadas [1, 2, ...]
  levelProgress: {}, // Subnivel actual en progreso por isla
  levelCoinTotals: {}, // Monedas acumuladas por isla
  inventory: { coinboost: 0 },
  savingsGoal: { target: 100, progress: 0 },
  budgetPlan: { spending: 40, saving: 30, goal: 20 },
  totalCoinsEarned: 0,
  streak: 0,
  bestStreak: 0,
  xp: 0, // Puntos de Experiencia del Jugador
  pet: {
    activePet: 'pig',
    unlockedPets: ['pig'],
    activeDecorations: [],
    growthXp: 0,
    growthByPet: { pig: 0, dog: 0, rabbit: 0, fox: 0 }
  },
  cards: {
    owned: []
  },
  music: {
    unlockedTracks: ['calm'],
    activeTrack: 'calm'
  },
  achievements: {
    complete3: false,
    save500: false,
    buySkin: false,
    master11: false
  },
  missions: {
    neighbor: false,
    teacher: false,
    neighborFailed: false,
    teacherFailed: false
  },
  dailyMissions: {
    date: '',
    neighbor: null,
    teacher: null
  },
  settings: {
    voice: true,
    music: false,
    effects: true,
    speedChallenges: true,
    musicVolume: 0.35
  },
  transactionHistory: [] // Historial de transacciones de monedas
};

// Variables de partida y sesión
const totalLevels = 11;
// Usar globals de main.js si ya están definidos, si no declararlos
if (typeof currentLevel === 'undefined') var currentLevel = 0;
if (typeof currentSublevel === 'undefined') var currentSublevel = 1;
if (typeof maxSublevels === 'undefined') var maxSublevels = 3;
let levelCoinTotal = 0;
if (typeof runErrors === 'undefined') var runErrors = 0;
if (typeof winPending === 'undefined') var winPending = false;
let pendingPurchase = null;
let rainInterval = null;
let currentQuest = null;
let playerName = localStorage.getItem('playerName') || 'amigo';
let dailyChallenge = { date: '', active: false, level: 1, maxErrors: 2, errors: 0, reward: 140, completed: false };

// Variables de audio y accesibilidad
let musicEnabled = false;
let voiceEnabled = true;
let effectsEnabled = true;
let speedChallengesEnabled = true;
let accessibilityMode = false;
let lightBoostActive = false;
let coinBoostActive = false;
let currentSkin = 'default';
let activeRarityFilter = 'all';

// Web Audio API Context
let audioCtx = null;
let musicInterval = null;
let musicStep = 0;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// --- 2. SISTEMA DE COLECCIÓN DE CARTAS (20 CARTAS ÚNICAS) ---
const cardPool = [
  { id: 'c1', name: 'Semilla del Ahorro', emoji: '🌱', rarity: 'Común', lore: 'Guardar hoy permite cosechar tranquilidad mañana.' },
  { id: 'c2', name: 'Alcancía de Arcilla', emoji: '🏺', rarity: 'Común', lore: 'El recipiente más noble: protege tus monedas del impulso inmediato.' },
  { id: 'c3', name: 'Bolsa de Monedas', emoji: '🪙', rarity: 'Común', lore: 'Un flujo constante de pequeñas cantidades construye una gran meta.' },
  { id: 'c4', name: 'Lista de Compras', emoji: '📝', rarity: 'Común', lore: 'Comprar con lista evita gastar en distracciones de pasillo.' },
  { id: 'c5', name: 'Gota de Agua Vital', emoji: '💧', rarity: 'Común', lore: 'Símbolo de las necesidades básicas que siempre tienen prioridad.' },
  { id: 'c6', name: 'Brújula del Presupuesto', emoji: '🧭', rarity: 'Poco común', lore: 'Te orienta entre el 50% indispensable y el 20% de ahorro.' },
  { id: 'c7', name: 'Lupa del Precio Unitario', emoji: '🔍', rarity: 'Poco común', lore: 'Permite calcular cuánto cuesta cada gramo o litro de producto.' },
  { id: 'c8', name: 'Reloj de la Paciencia', emoji: '⏳', rarity: 'Poco común', lore: 'Esperar 24 horas antes de comprar un gusto aclara la mente.' },
  { id: 'c9', name: 'Escudo del Descuento', emoji: '🛡️', rarity: 'Poco común', lore: 'Protege tu bolsillo verificando si la rebaja es real o simulada.' },
  { id: 'c10', name: 'Baladí del Trueque', emoji: '🔄', rarity: 'Poco común', lore: 'El intercambio inteligente aprovecha recursos que ya posees.' },
  { id: 'c11', name: 'Árbol Frutal de Rendimiento', emoji: '🌳', rarity: 'Raro', lore: 'Invertir en conocimiento o proyectos rinde frutos a mediano plazo.' },
  { id: 'c12', name: 'Balanza Equitativa', emoji: '⚖️', rarity: 'Raro', lore: 'Equilibrio perfecto entre disfrutar el presente y asegurar el mañana.' },
  { id: 'c13', name: 'Cofre de Emergencia', emoji: '📦', rarity: 'Raro', lore: 'Un fondo para imprevistos que evita endeudarte ante urgencias.' },
  { id: 'c14', name: 'Faro de la Constancia', emoji: '🏮', rarity: 'Raro', lore: 'La luz que guía 30 días seguidos de hábitos financieros sanos.' },
  { id: 'c15', name: 'Cristal de la Racha', emoji: '💎', rarity: 'Épico', lore: 'Multiplica la satisfacción de cumplir tus metas día tras día.' },
  { id: 'c16', name: 'Telescopio del Futuro', emoji: '🔭', rarity: 'Épico', lore: 'Visualizar tus metas universitarias o personales a largo plazo.' },
  { id: 'c17', name: 'Molino de Energía Sostenible', emoji: '⚙️', rarity: 'Épico', lore: 'Administrar los recursos para que no se agoten jamás.' },
  { id: 'c18', name: 'Corona del Maestro', emoji: '👑', rarity: 'Legendario', lore: 'El pináculo del dominio: controlar tus finanzas sin que ellas te controlen.' },
  { id: 'c19', name: 'Fénix del Ahorro', emoji: '🦅', rarity: 'Legendario', lore: 'Capaz de reconstruir cualquier presupuesto tras una dificultad.' },
  { id: 'c20', name: 'Tesoro del Buen Vivir', emoji: '🌟', rarity: 'Legendario', lore: 'La verdadera riqueza: paz mental, libertad y bienestar para tu comunidad.' }
];

const packProfiles = {
  basic: { label: 'Sobre básico', weights: { Común: 50, 'Poco común': 30, Raro: 14, Épico: 5, Legendario: 1 } },
  premium: { label: 'Sobre premium', weights: { Común: 20, 'Poco común': 35, Raro: 25, Épico: 15, Legendario: 5 } },
  gold: { label: 'Sobre dorado', weights: { Común: 5, 'Poco común': 15, Raro: 35, Épico: 30, Legendario: 15 } }
};

// --- 3. INFORMACIÓN DETALLADA DE LAS 11 ISLAS ---
const islandDetails = {
  1: {
    title: 'Isla del Deseo y la Necesidad',
    theme: 'Educación Básica y Prioridades',
    desc: 'Aprende a clasificar los gastos de la vida cotidiana. Descubre por qué un alimento o ropa adecuada al clima es vital, mientras que un juguete o golosina es un gusto opcional.',
    reward: '70 monedas + 40 XP',
    sublevels: 3,
    icon: 'assets/islands/island-1.svg'
  },
  2: {
    title: 'Isla de Mi Presupuesto',
    theme: 'Distribución Equilibrada 50/30/20',
    desc: 'Domina el arte de no gastar más de lo que ingresa. Reparte una suma asignada entre necesidades escolares y ahorros sin generar déficit.',
    reward: '70 monedas + 50 XP',
    sublevels: 3,
    icon: 'assets/islands/island-2.svg'
  },
  3: {
    title: 'Isla de Decidir con Calma',
    theme: 'Paciencia y Metas a Plazo',
    desc: 'Supera la gratificación instantánea. Aprende a reservar dinero para metas a 3 semanas en lugar de agotarlo en compras impulsivas.',
    reward: '80 monedas + 50 XP',
    sublevels: 3,
    icon: 'assets/islands/island-3.svg'
  },
  4: {
    title: 'Isla de Monedas en Acción',
    theme: 'Flujo de Dinero y Seguridad',
    desc: 'Practica la recolección rápida de monedas y comprende la diferencia entre guardar en una alcancía segura y asumir riesgos calculados.',
    reward: '110 monedas + 60 XP',
    sublevels: 3,
    icon: 'assets/islands/island-4.svg'
  },
  5: {
    title: 'Isla de Ahorrar para una Meta',
    theme: 'Ahorro Sistemático en Pasos',
    desc: 'Reúne el dinero para un uniforme o útiles escolares mediante pasos semanales constantes, evitando las tentaciones del camino.',
    reward: '100 monedas + 60 XP',
    sublevels: 3,
    icon: 'assets/islands/island-5.svg'
  },
  6: {
    title: 'Isla de Comparar Precios',
    theme: 'Precio Unitario y Valor Real',
    desc: 'Aprende a calcular el precio por kilogramo o unidad. Compara puestos de mercado para identificar ofertas genuinas frente a trampas de marketing.',
    reward: '80 monedas + 65 XP',
    sublevels: 3,
    icon: 'assets/islands/island-6.svg'
  },
  7: {
    title: 'Isla del Plan de 30 Días',
    theme: 'Constancia y Planificación Mensual',
    desc: 'Divide una meta mensual en 4 semanas alcanzables. Aprende a administrar los excedentes para amortiguar cualquier imprevisto.',
    reward: '90 monedas + 70 XP',
    sublevels: 3,
    icon: 'assets/islands/island-7.svg'
  },
  8: {
    title: 'Isla de Compras Inteligentes',
    theme: 'Descuentos, Calidad y Presupuesto',
    desc: 'Calcula promociones del 50%, compara durabilidad y mantén tus compras firmemente dentro de los límites de tu dinero disponible.',
    reward: '90 monedas + 75 XP',
    sublevels: 3,
    icon: 'assets/islands/island-8.svg'
  },
  9: {
    title: 'Isla de Elegir lo Mejor',
    theme: 'Inversión, Educación y Paciencia',
    desc: 'Descubre que aprender nuevas habilidades es la mejor inversión personal. Entiende que toda inversión tiene riesgos y requiere análisis.',
    reward: '120 monedas + 85 XP',
    sublevels: 3,
    icon: 'assets/islands/island-9.svg'
  },
  10: {
    title: 'Isla de la Memoria del Ahorro',
    theme: 'Consolidación de Hábitos Financieros',
    desc: 'Empareja los símbolos del hábito financiero saludable: libro, cerebro, alcancía, manzana y monedas en un divertido memorama reflexivo.',
    reward: '170 monedas + 100 XP',
    sublevels: 1,
    icon: 'assets/islands/island-10.svg'
  },
  11: {
    title: 'Isla Cumbre de Maestría',
    theme: 'Graduación y Certificación Oficial',
    desc: 'El templo celestial del saber financiero. Revisa tus logros, genera tu Certificado de Maestría y celebra tu preparación para la vida real.',
    reward: 'Diploma Oficial + Título Maestro',
    sublevels: 1,
    icon: 'assets/islands/island-11.svg'
  }
};

// --- 4. PERSISTENCIA SEGURA Y MIGRACIÓN (localStorage) ---
function saveState() {
  // Delegar al sistema de guardado modular cuando esté activo
  if (window._useModularSystem && window.AF && window.AF.saveSystem && window.AF.saveSystem.saveState) {
    window.AF.dailyChallenge = { ...(window.AF.dailyChallenge || {}), ...dailyChallenge };
    window.AF.currentQuest = currentQuest;
    window.AF.playerName = playerName;
    window.AF.saveSystem.saveState();
    return;
  }
  try {
    localStorage.setItem('gameState', JSON.stringify(gameState));
    localStorage.setItem('dailyChallenge', JSON.stringify(dailyChallenge));
    localStorage.setItem('currentQuest', JSON.stringify(currentQuest));
    localStorage.setItem('playerName', playerName);
  } catch (e) {
    console.warn('Advertencia al guardar progreso en localStorage:', e);
  }
}

function loadState() {
  // Delegar al cargador modular cuando esté activo
  if (window._useModularSystem && window.AF && window.AF.saveSystem && window.AF.saveSystem.loadState) {
    window.AF.saveSystem.loadState();
    window.AF.syncLegacySession?.();
    generateDailyMissions();
    return;
  }
  try {
    const savedGame = localStorage.getItem('gameState');
    const savedChallenge = localStorage.getItem('dailyChallenge');
    const savedQuest = localStorage.getItem('currentQuest');
    const savedName = localStorage.getItem('playerName');

    if (savedName) playerName = savedName;

    if (savedGame) {
      const parsed = JSON.parse(savedGame);      // Fusión no destructiva
      gameState = {
        ...gameState,
        ...parsed,
        inventory: { coinboost: 0, ...(parsed.inventory || {}) },
        levelProgress: parsed.levelProgress || {},
        levelCoinTotals: parsed.levelCoinTotals || {},
        savingsGoal: { target: 100, progress: 0, ...(parsed.savingsGoal || {}) },
        budgetPlan: { spending: 40, saving: 30, goal: 20, ...(parsed.budgetPlan || {}) },
        achievements: { complete3: false, save500: false, buySkin: false, master11: false, ...(parsed.achievements || {}) },
        missions: { neighbor: false, teacher: false, neighborFailed: false, teacherFailed: false, ...(parsed.missions || {}) },
        settings: { voice: true, music: false, effects: true, speedChallenges: true, musicVolume: 0.35, ...(parsed.settings || {}) },
        transactionHistory: Array.isArray(parsed.transactionHistory) ? parsed.transactionHistory : []
      };

      // Compatibilidad con progreso antiguo
      const legacyCompleted = Math.min(totalLevels, Math.max(Number(parsed.islandsCompleted) || 0, (Number(parsed.unlockedLevel) || 1) - 1));
      gameState.completedLevels = Array.isArray(parsed.completedLevels)
        ? [...new Set(parsed.completedLevels.filter(lvl => Number.isInteger(lvl) && lvl >= 1 && lvl <= totalLevels))]
        : Array.from({ length: legacyCompleted }, (_, i) => i + 1);

      gameState.islandsCompleted = gameState.completedLevels.length;
      gameState.coins = Math.max(0, Number(gameState.coins) || 0);
      gameState.xp = Math.max(0, Number(gameState.xp) || (gameState.islandsCompleted * 80));
    }

    if (savedChallenge) {
      dailyChallenge = { ...dailyChallenge, ...JSON.parse(savedChallenge) };
    }
    if (savedQuest) {
      currentQuest = JSON.parse(savedQuest);
    }
  } catch (e) {
    console.warn('Advertencia al cargar progreso:', e);
  }

  // Asegurar estructura de mascotas
  gameState.pet = gameState.pet || { activePet: 'pig', unlockedPets: ['pig'], activeDecorations: [], growthXp: 0, growthByPet: { pig: 0, dog: 0, rabbit: 0, fox: 0 } };
  gameState.pet.unlockedPets = gameState.pet.unlockedPets || ['pig'];
  gameState.pet.activeDecorations = gameState.pet.activeDecorations || [];
  gameState.pet.growthByPet = gameState.pet.growthByPet || { pig: 0, dog: 0, rabbit: 0, fox: 0 };
  gameState.pet.growthXp = gameState.pet.growthByPet[gameState.pet.activePet] ?? gameState.pet.growthXp ?? 0;

  // Ajustes de audio y accesibilidad
  musicEnabled = Boolean(gameState.settings?.music);
  voiceEnabled = gameState.settings?.voice !== false;
  effectsEnabled = gameState.settings?.effects !== false;
  speedChallengesEnabled = gameState.settings?.speedChallenges !== false;
  accessibilityMode = Boolean(gameState.settings?.accessible);
  const btnAccInit = document.getElementById('btn-accessibility');
  if (btnAccInit) {
    btnAccInit.setAttribute('aria-pressed', String(accessibilityMode));
    btnAccInit.classList.toggle('active', accessibilityMode);
    btnAccInit.innerText = accessibilityMode ? '🦮 Modo accesible ACTIVADO' : '🦮 Modo accesible';
  }

  // Sincronizar unlockedLevel con islas completadas
  gameState.unlockedLevel = 1;
  while (gameState.completedLevels.includes(gameState.unlockedLevel) && gameState.unlockedLevel < totalLevels) {
    gameState.unlockedLevel++;
  }

  // Desafío diario fecha
  if (dailyChallenge.date !== getTodayKey()) {
    dailyChallenge = { ...dailyChallenge, date: getTodayKey(), active: false, errors: 0, completed: false };
  }

  updatePlayerRank();
  generateDailyMissions();
  updateUI();
}

// Fecha clave YYYY-MM-DD
function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

// Historial de transacciones de monedas
function recordTransaction(type, amount, desc) {
  const entry = {
    date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    type,
    amount,
    desc
  };
  gameState.transactionHistory = gameState.transactionHistory || [];
  gameState.transactionHistory.unshift(entry);
  if (gameState.transactionHistory.length > 15) {
    gameState.transactionHistory.pop();
  }
}

// Nivel y Rango del Jugador por XP
function getPlayerLevelInfo(xp = gameState.xp) {
  const levels = [
    { level: 1, title: 'Novato Financiero', minXp: 0, nextXp: 100 },
    { level: 2, title: 'Ahorrador Curioso', minXp: 100, nextXp: 250 },
    { level: 3, title: 'Estratega del Presupuesto', minXp: 250, nextXp: 450 },
    { level: 4, title: 'Inversionista Prudente', minXp: 450, nextXp: 700 },
    { level: 5, title: 'Maestro de la Aventura', minXp: 700, nextXp: 1000 },
    { level: 6, title: 'Titán de la Sabiduría', minXp: 1000, nextXp: 1500 }
  ];
  let cur = levels[0];
  for (const l of levels) {
    if (xp >= l.minXp) cur = l;
  }
  return cur;
}

function updatePlayerRank() {
  const rank = getPlayerLevelInfo(gameState.xp);
  const badge = document.getElementById('player-rank-badge');
  const profTitle = document.getElementById('profile-rank-title');
  const profLevelChip = document.getElementById('profile-level-chip');
  if (badge) badge.innerText = rank.title;
  if (profTitle) profTitle.innerText = rank.title;
  if (profLevelChip) profLevelChip.innerText = `Nvl ${rank.level}`;
}

// --- 5. AUDIO Y SÍNTESIS DE VOZ ---
function playTone(frequency, duration, type = 'sine', gainVal = 0.18) {
  if (!effectsEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration / 1000 + 0.05);
  } catch (e) {
    console.warn('Audio tone error:', e);
  }
}

function playCorrect() {
  playTone(523.25, 90, 'sine', 0.15); // C5
  setTimeout(() => playTone(659.25, 90, 'sine', 0.18), 70); // E5
  setTimeout(() => playTone(783.99, 140, 'triangle', 0.22), 140); // G5
}

function playWrong() {
  playTone(261.63, 140, 'sawtooth', 0.15);
  setTimeout(() => playTone(220, 180, 'sawtooth', 0.18), 120);
}

function playCoinSound() {
  playTone(987.77, 80, 'sine', 0.16);
  setTimeout(() => playTone(1318.51, 120, 'sine', 0.2), 60);
}

function playPackOpenSound() {
  playTone(440, 100, 'triangle', 0.15);
  setTimeout(() => playTone(554.37, 100, 'triangle', 0.18), 90);
  setTimeout(() => playTone(659.25, 120, 'triangle', 0.2), 180);
  setTimeout(() => playTone(880, 200, 'sine', 0.25), 270);
}

function playAmbientNote() {
  const ctx = getAudioContext();
  if (!ctx || !musicEnabled) return;
  const patterns = {
    calm: [261.63, 329.63, 392.00, 523.25, 392.00, 329.63], // Do Mi Sol Do Sol Mi
    jungle: [293.66, 349.23, 440.00, 392.00, 349.23, 440.00],
    space: [220.00, 261.63, 329.63, 349.23, 329.63, 261.63]
  };
  const notes = patterns[gameState.music.activeTrack] || patterns.calm;
  const freq = notes[musicStep++ % notes.length];
  const vol = Number(gameState.settings?.musicVolume ?? 0.35);

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.028 * vol, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  } catch (e) {}
}

function startBackgroundMusic() {
  if (window.AF && window.AF.audio && window.AF.audio.startBackgroundMusic) {
    if (window.AF.gameState?.settings) window.AF.gameState.settings.music = true;
    window.AF.audio.startBackgroundMusic();
    return;
  }
  if (musicInterval) clearInterval(musicInterval);
  if (!musicEnabled) return;
  getAudioContext();
  musicStep = 0;
  playAmbientNote();
  musicInterval = setInterval(playAmbientNote, 750);
}

function stopBackgroundMusic() {
  if (window.AF && window.AF.audio && window.AF.audio.stopBackgroundMusic) {
    window.AF.audio.stopBackgroundMusic();
  }
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
}

function speakText(text, opts) {
  if (window.AF && window.AF.audio && window.AF.audio.speakText) {
    window.AF.audio.speakText(text, opts || {});
    return;
  }
  if (!('speechSynthesis' in window) || !voiceEnabled) return;
  try {
    window.speechSynthesis.cancel();
    if (!text) return;
    const clean = text.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{27BF}]/gu, ' ')
                      .replace(/\s+/g, ' ')
                      .trim();
    if (!clean) return;
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'es-MX';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('Speech error:', e);
  }
}

// --- 6. MISIONES DIARIAS NPC ---
const neighborMissionPool = [
  { id: 'n1', text: 'Completa la Isla 1 sin cometer errores.', reward: 75, targetLevel: 1 },
  { id: 'n2', text: 'Domina la Isla 2 sin exceder el presupuesto.', reward: 85, targetLevel: 2 },
  { id: 'n3', text: 'Supera la Isla 3 reflexionando con calma.', reward: 95, targetLevel: 3 },
  { id: 'n4', text: 'Atrapa las monedas de la Isla 4 sin fallar.', reward: 105, targetLevel: 4 }
];

const teacherMissionPool = [
  { id: 't1', text: 'Alcanza la meta de ahorro en la Isla 5.', reward: 100, targetLevel: 5 },
  { id: 't2', text: 'Encuentra las mejores ofertas en la Isla 6.', reward: 110, targetLevel: 6 },
  { id: 't3', text: 'Organiza el plan de 30 días en la Isla 7.', reward: 120, targetLevel: 7 },
  { id: 't4', text: 'Aplica el escudo de compras en la Isla 8.', reward: 130, targetLevel: 8 }
];

function generateDailyMissions() {
  const cur = gameState.dailyMissions || {};
  if (cur.date === getTodayKey() && cur.neighbor && cur.teacher) return;

  const n = neighborMissionPool[Math.floor(Math.random() * neighborMissionPool.length)];
  let t = teacherMissionPool[Math.floor(Math.random() * teacherMissionPool.length)];
  while (t.targetLevel === n.targetLevel) {
    t = teacherMissionPool[Math.floor(Math.random() * teacherMissionPool.length)];
  }

  gameState.missions = {
    ...gameState.missions,
    neighbor: false,
    teacher: false,
    neighborFailed: false,
    teacherFailed: false,
    weeklyDone: gameState.missions?.weeklyDone || [],
    worldQuests: gameState.missions?.worldQuests || {}
  };
  currentQuest = null;
  gameState.dailyMissions = {
    date: getTodayKey(),
    neighbor: n,
    teacher: t
  };
  saveState();
}

// --- 7. ACTUALIZACIÓN INTEGRAL DE LA INTERFAZ DE USUARIO (UI) ---
function updateUI() {
  // Delegar al sistema modular si está activo para evitar duplicación de lógica UI
  if (window._useModularSystem && window.AF && window.AF.main && window.AF.main.updateUI) {
    window.AF.main.updateUI();
    return;
  }

  // Saldo de monedas con animación
  const coinEl = document.getElementById('coin-count');
  if (coinEl) coinEl.innerText = gameState.coins;

  const storeCoins = document.getElementById('store-coins-display');
  if (storeCoins) storeCoins.innerText = gameState.coins;


  // Rachas
  const streakEl = document.getElementById('streak-count');
  if (streakEl) streakEl.innerText = gameState.streak || 0;

  const bestStreakEl = document.getElementById('best-streak-count');
  if (bestStreakEl) bestStreakEl.innerText = gameState.bestStreak || 0;

  // Barra de progreso y ratio en Header
  const islandsRatio = document.getElementById('header-islands-ratio');
  if (islandsRatio) islandsRatio.innerText = `${gameState.completedLevels.length}/11`;

  const progressPercent = Math.min(100, Math.round((gameState.completedLevels.length / totalLevels) * 100));
  const pBar = document.getElementById('progress-bar');
  if (pBar) pBar.style.width = `${progressPercent}%`;

  const pContainer = document.querySelector('.progress-container');
  if (pContainer) pContainer.setAttribute('aria-valuenow', String(progressPercent));

  // Botón continuar aventura en Home
  const btnContinue = document.getElementById('btn-continue-game');
  if (btnContinue) {
    if (gameState.completedLevels.length > 0 || gameState.coins !== 100) {
      btnContinue.classList.remove('hidden');
      btnContinue.innerText = `🗺️ Continuar (Isla ${gameState.unlockedLevel})`;
    } else {
      btnContinue.classList.add('hidden');
    }
  }

  updatePlayerRank();
  updateMapButtons();
  updateMissionButtons();
  updatePetUI();
  updateMusicUI();
  updateCardsUI();
  updateStoreItems();
  updateBudgetUI();
  updateProfileUI();
}

// Actualiza botones y estados del Mapa Mundial
function updateMapButtons() {
  document.querySelectorAll('.level-btn').forEach(btn => {
    const lvl = parseInt(btn.dataset.level, 10);
    const statusPill = btn.querySelector('.island-status-pill');
    btn.classList.remove('locked', 'in-progress', 'completed');

    if (gameState.completedLevels.includes(lvl)) {
      btn.classList.add('completed');
      btn.disabled = false;
      if (statusPill) statusPill.innerText = '⭐ 100%';
    } else if (lvl === gameState.unlockedLevel) {
      if (gameState.levelProgress?.[lvl] && gameState.levelProgress[lvl] > 1) {
        btn.classList.add('in-progress');
        if (statusPill) statusPill.innerText = `⏳ Subnivel ${gameState.levelProgress[lvl]}/3`;
      } else {
        if (statusPill) statusPill.innerText = '⚡ ¡Disponible!';
      }
      btn.disabled = false;
    } else if (lvl < gameState.unlockedLevel) {
      btn.disabled = false;
      if (statusPill) statusPill.innerText = 'Reintentar';
    } else {
      btn.classList.add('locked');
      btn.disabled = true;
      if (statusPill) statusPill.innerText = '🔒 Bloqueada';
    }
  });
}

// Modal de Previsualización de Isla
function openIslandModal(level) {
  const modal = document.getElementById('island-modal');
  const info = islandDetails[level];
  if (!modal || !info) return startGame(level);

  document.getElementById('island-modal-img').src = info.icon;
  document.getElementById('island-modal-category').innerText = info.theme;
  document.getElementById('island-modal-title').innerText = `Isla ${level}: ${info.title}`;
  document.getElementById('island-modal-desc').innerText = info.desc;
  document.getElementById('island-modal-reward').innerText = info.reward;

  const isCompleted = gameState.completedLevels.includes(level);
  const curSub = gameState.levelProgress?.[level] || 1;
  document.getElementById('island-modal-sublevels').innerText = `${info.sublevels} ${info.sublevels === 1 ? 'Actividad' : 'Subniveles'}`;
  document.getElementById('island-modal-progress').innerText = isCompleted ? '100% Completada' : `${Math.round(((curSub - 1) / info.sublevels) * 100)}%`;

  const playBtn = document.getElementById('btn-island-modal-play');
  playBtn.innerText = isCompleted ? 'Repasar Isla 🔁' : '¡Comenzar Nivel! 🌱';
  playBtn.onclick = () => {
    closeIslandModal();
    showLesson(level);
  };

  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  playBtn.focus();
}

function closeIslandModal() {
  const modal = document.getElementById('island-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }
}

// Misiones de Vecino y Maestro
function updateMissionButtons() {
  const npcNeighbor = document.getElementById('btn-npc-neighbor');
  const npcTeacher = document.getElementById('btn-npc-teacher');
  const questText = document.getElementById('npc-quest');

  const nm = gameState.dailyMissions?.neighbor;
  const tm = gameState.dailyMissions?.teacher;

  if (npcNeighbor) {
    npcNeighbor.innerText = gameState.missions.neighbor
      ? '✅ Vecino: ¡Completada!'
      : `🧑‍🌾 Vecino: ${nm ? nm.text : 'Misión del día'}`;
  }

  if (npcTeacher) {
    npcTeacher.innerText = gameState.missions.teacher
      ? '✅ Maestro: ¡Completada!'
      : `👩‍🏫 Maestro: ${tm ? tm.text : 'Misión del día'}`;
  }

  if (questText) {
    if (!currentQuest) {
      questText.innerText = 'Selecciona una misión arriba para ganar monedas adicionales.';
    } else if (currentQuest === 'neighbor' && nm) {
      questText.innerText = `Misión Activa: ${nm.text} (Recompensa: +${nm.reward} monedas).`;
    } else if (currentQuest === 'teacher' && tm) {
      questText.innerText = `Misión Activa: ${tm.text} (Recompensa: +${tm.reward} monedas).`;
    }
  }
}

// Actualiza Mascota Activa
function getPetStage(xp) {
  if (xp < 5) return { name: 'Recién nacido', next: 5, pct: (xp / 5) * 100 };
  if (xp < 10) return { name: 'Joven', next: 10, pct: ((xp - 5) / 5) * 100 };
  if (xp < 15) return { name: 'Adulto joven', next: 15, pct: ((xp - 10) / 5) * 100 };
  if (xp < 20) return { name: 'Adulto', next: 20, pct: ((xp - 15) / 5) * 100 };
  return { name: 'Guardián Financiero', next: 25, pct: 100 };
}

function updatePetUI() {
  const pet = gameState.pet;
  const petImgMap = {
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
  const petNameMap = {
    pig: 'Pigcoin',
    dog: 'Guaucoin (Perro Guardián)',
    rabbit: 'Billetín (Conejo Saltarín)',
    fox: 'Zorrorro (Zorro Estratega)',
    cat: 'Michimoney (Gato Curioso)',
    turtle: 'Tortucéntimo (Tortuga Firme)',
    raccoon: 'Mapacheque (Mapache Ingenioso)',
    axolotl: 'Ajolopeso (Ajolote Mágico)',
    panda: 'Pandahorro (Panda Paciente)',
    penguin: 'Pingüipeso (Pingüino Explorador)',
    capybara: 'Capibanco (Capibara Sabio)'
  };

  const activeSrc = petImgMap[pet.activePet] || petImgMap.pig;
  const activeName = petNameMap[pet.activePet] || 'Tu Mascota';

  // Header mascota
  const headerImg = document.getElementById('mascot-img');
  if (headerImg) headerImg.src = activeSrc;

  // Sincronizar Guarida Interactiva cuando la pantalla de mascotas está abierta
  if (window.AF && window.AF.visualPolish && window.AF.visualPolish.renderPetRoom) {
    const petScreenEl = document.getElementById('screen-pet');
    if (petScreenEl && petScreenEl.classList.contains('active')) {
      window.AF.visualPolish.renderPetRoom();
    }
  }

  const clothing = gameState.inventory?.clothing || {};
  const activeDecos = Array.isArray(pet.activeDecorations) ? pet.activeDecorations : [];
  const unlockedClothing = Array.isArray(gameState.inventory?.unlockedClothing) ? gameState.inventory.unlockedClothing : [];

  const hasHat = Boolean(clothing.hat || activeDecos.includes('sombrero'));
  const hasGlasses = Boolean(clothing.glasses || activeDecos.includes('lentes'));
  const hasBow = Boolean(clothing.bow || activeDecos.includes('lazo'));
  const hasBackpack = Boolean(clothing.backpack || activeDecos.includes('mochila'));
  const hasAura = Boolean(clothing.aura || activeDecos.includes('brillante'));

  // Accesorios puestos directamente sobre la mascota en el Header (SVG vectorial 1:1)
  const leftAcc = document.querySelector('.mascot-accessory-left');
  const rightAcc = document.querySelector('.mascot-accessory-right');
  const headerMascotWrap = document.querySelector('#mascot .mascot-img-wrap');
  if (leftAcc) leftAcc.innerText = '';
  if (rightAcc) rightAcc.innerText = '';
  if (headerMascotWrap) {
    headerMascotWrap.style.boxShadow = hasAura ? '0 0 18px rgba(255, 215, 0, 0.9)' : '';
    headerMascotWrap.style.borderRadius = '50%';
  }
  if (headerImg && window.AF?.inventory?.syncWearablesOnImage) {
    window.AF.inventory.syncWearablesOnImage(headerImg, pet.activePet);
  }

  // Pantalla Mascota: Accesorios puestos literalmente sobre la mascota (Gorra, Lentes, Lazo, Mochila y Aura SVG)
  const stageImg = document.getElementById('pet-stage-img');
  if (stageImg) {
    stageImg.src = activeSrc;
    if (window.AF?.inventory?.syncWearablesOnImage) {
      window.AF.inventory.syncWearablesOnImage(stageImg, pet.activePet);
    }
  }

  const petStageBox = document.querySelector('#screen-pet .pet-avatar-stage');
  if (petStageBox) {
    petStageBox.style.position = 'relative';
    petStageBox.style.boxShadow = hasAura ? '0 0 34px rgba(255, 215, 0, 0.85), inset 0 0 20px rgba(255, 215, 0, 0.45)' : '';
    petStageBox.style.borderRadius = '50%';

    const oldOverlay = document.getElementById('pet-stage-decor-overlay');
    if (oldOverlay) oldOverlay.remove();
  }

  // Perfil del Jugador: Mascota en el marco del perfil con sus accesorios puestos
  const profileImg = document.getElementById('profile-avatar-img');
  if (profileImg) {
    profileImg.src = activeSrc;
    if (window.AF?.inventory?.syncWearablesOnImage) {
      window.AF.inventory.syncWearablesOnImage(profileImg, pet.activePet);
    }
  }

  const nameEl = document.getElementById('pet-name');
  if (nameEl) nameEl.innerText = activeName;

  const curXp = pet.growthByPet?.[pet.activePet] ?? pet.growthXp ?? 0;
  const stage = getPetStage(curXp);

  const stageEl = document.getElementById('pet-stage');
  const petMeta = window.AF?.inventory?.petMetadata?.[pet.activePet];
  if (stageEl) {
    stageEl.innerText = petMeta?.perkName
      ? `Etapa: ${stage.name} • ${petMeta.perkName}`
      : `Etapa: ${stage.name}`;
  }

  const accBonus = window.AF?.inventory?.getEquippedAccessoriesBonus
    ? window.AF.inventory.getEquippedAccessoriesBonus(50)
    : { extraCoins: 0, extraXpPct: 0 };

  const progEl = document.getElementById('pet-progress');
  if (progEl) {
    progEl.innerHTML = `Progreso de XP: ${curXp} / ${stage.next}`
      + `${petMeta?.perkDesc ? `<br><small style="color:var(--orange-accent);font-weight:700;">✨ Poder de Mascota: ${petMeta.perkDesc}</small>` : ''}`
      + `${(accBonus.extraCoins > 0 || accBonus.extraXpPct > 0) ? `<br><small style="color:var(--green-dark);font-weight:700;">🎀 Bono de Decoraciones Equipadas: +${accBonus.extraCoins} 🪙 y +${Math.round(accBonus.extraXpPct * 100)}% XP por nivel</small>` : ''}`;
  }

  const fillEl = document.getElementById('pet-xp-bar-fill');
  if (fillEl) fillEl.style.width = `${Math.min(100, Math.max(0, stage.pct))}%`;

  // Barra de Felicidad y Ánimo de la mascota
  pet.happiness = typeof pet.happiness === 'number' ? Math.max(0, Math.min(100, pet.happiness)) : 80;
  const moodLabelEl = document.getElementById('pet-mood-label');
  const moodBonusEl = document.getElementById('pet-mood-bonus-pill');
  const happyBarEl = document.getElementById('pet-happiness-bar-fill');
  const moodText = pet.happiness >= 80 ? '¡Radiante!' : pet.happiness >= 50 ? 'Contenta' : 'Necesita cariño';
  if (moodLabelEl) moodLabelEl.innerText = `💖 Felicidad: ${pet.happiness}% (${moodText})`;
  if (moodBonusEl) {
    moodBonusEl.innerText = pet.happiness >= 80 ? '✨ +5 🪙 Bono Ánimo ACTIVO' : 'Sube a 80% para +5 🪙';
    moodBonusEl.style.background = pet.happiness >= 80 ? '#dcfce7' : '#fce7f3';
    moodBonusEl.style.color = pet.happiness >= 80 ? '#15803d' : '#be185d';
  }
  if (happyBarEl) happyBarEl.style.width = `${pet.happiness}%`;

  // Lista moderna de mascotas desbloqueadas (tarjetas limpias)
  const unlList = document.getElementById('pet-unlocked-list');
  if (unlList) {
    unlList.innerHTML = pet.unlockedPets.map(pKey => {
      const pMeta = window.AF?.inventory?.petMetadata?.[pKey];
      const isAct = pKey === pet.activePet;
      return `
        <button class="pet-modern-card-btn ${isAct ? 'active' : ''}" type="button" onclick="selectPet('${pKey}')">
          <img src="${petImgMap[pKey] || petImgMap.pig}" alt="${pKey}" class="pet-modern-card-thumb">
          <span class="pet-modern-card-title">${petNameMap[pKey] || pKey}</span>
          ${pMeta?.perkName ? `<span class="pet-modern-card-perk">${pMeta.perkName}</span>` : ''}
          <span class="pet-modern-card-status">${isAct ? 'Activa ✓' : 'Elegir'}</span>
        </button>
      `;
    }).join('');
  }

  // Guardarropa de Mascota (tarjetas modernas con íconos SVG limpios)
  const decorList = document.getElementById('pet-decor-list');
  if (decorList) {
    const decoSvgs = {
      bow: `<svg width="34" height="34" viewBox="0 0 40 40"><path d="M19 20 C6 9 3 27 16 25 Z" fill="#F50057" stroke="#880E4F" stroke-width="1.5"/><path d="M21 20 C34 9 37 27 24 25 Z" fill="#F50057" stroke="#880E4F" stroke-width="1.5"/><circle cx="20" cy="21" r="4" fill="#FF80AB" stroke="#880E4F" stroke-width="1.4"/></svg>`,
      hat: `<svg width="34" height="34" viewBox="0 0 40 40"><path d="M8 24 C8 11 32 11 32 24 Z" fill="#0288D1" stroke="#0D47A1" stroke-width="1.5"/><path d="M6 24 Q20 29 36 23 Q34 29 20 30 Q8 29 6 24 Z" fill="#01579B"/><circle cx="20" cy="18" r="3.5" fill="#FFD54F"/></svg>`,
      glasses: `<svg width="34" height="34" viewBox="0 0 40 40"><circle cx="12" cy="21" r="7" fill="rgba(129,212,250,0.35)" stroke="#0288D1" stroke-width="2.5"/><circle cx="28" cy="21" r="7" fill="rgba(129,212,250,0.35)" stroke="#0288D1" stroke-width="2.5"/><path d="M19 20 Q20 17 21 20" fill="none" stroke="#FFB300" stroke-width="2.5"/></svg>`,
      backpack: `<svg width="34" height="34" viewBox="0 0 40 40"><rect x="9" y="10" width="22" height="24" rx="6" fill="#795548" stroke="#3E2723" stroke-width="1.6"/><path d="M9 15 Q20 7 31 15 L30 21 Q20 25 10 21 Z" fill="#5D4037"/><rect x="17" y="19" width="6" height="5" rx="1.2" fill="#FFD54F" stroke="#E65100" stroke-width="1"/></svg>`,
      aura: `<svg width="34" height="34" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="rgba(255,215,0,0.22)" stroke="#FFB300" stroke-width="2" stroke-dasharray="5 3"/><path d="M20 7 L22.5 16 L31 18.5 L22.5 21 L20 30 L17.5 21 L9 18.5 L17.5 16 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="1"/></svg>`
    };
    const allDecos = [
      { slot: 'bow', petKey: 'lazo', emoji: '🎀', label: 'Lazo Festivo', bonus: '+3 monedas/nivel', equipped: hasBow },
      { slot: 'hat', petKey: 'sombrero', emoji: '🧢', label: 'Gorra Aventurero', bonus: '+3 monedas/nivel', equipped: hasHat },
      { slot: 'glasses', petKey: 'lentes', emoji: '👓', label: 'Lentes Buen Ojo', bonus: '+5% XP/nivel', equipped: hasGlasses },
      { slot: 'backpack', petKey: 'mochila', emoji: '🎒', label: 'Mochila Expedición', bonus: '+4 monedas/nivel', equipped: hasBackpack },
      { slot: 'aura', petKey: 'brillante', emoji: '✨', label: 'Aura Dorada', bonus: '+10% monedas/nivel', equipped: hasAura }
    ];

    const ownedDecos = allDecos.filter(d => d.equipped || unlockedClothing.includes(d.slot) || activeDecos.includes(d.petKey));

    if (ownedDecos.length === 0) {
      decorList.innerHTML = `
        <div style="grid-column:1/-1;background:var(--surface-subtle);border:1.5px dashed var(--border-subtle);border-radius:14px;padding:14px;text-align:center;">
          <p style="font-size:0.86rem;color:var(--text-muted);margin:0 0 10px;">Aún no has comprado accesorios para vestir a tu mascota.</p>
          <button class="btn small" type="button" onclick="window.AF?.shop?.setCategory('accesorios'); showScreen('screen-store');">🛒 Ir a Accesorios en la Tienda</button>
        </div>
      `;
    } else {
      decorList.innerHTML = ownedDecos.map(d => `
        <button class="pet-modern-card-btn ${d.equipped ? 'active' : ''}" type="button"
                onclick="window.AF?.inventory?.toggleClothing('${d.slot}', '${d.emoji}'); updatePetUI();"
                title="Haz clic para ${d.equipped ? 'quitar' : 'equipar'}">
          <div>${decoSvgs[d.slot] || d.emoji}</div>
          <span class="pet-modern-card-title">${d.label}</span>
          <span class="pet-modern-card-perk">${d.bonus}</span>
          <span class="pet-modern-card-status">${d.equipped ? 'Puesto ✓' : 'Poner'}</span>
        </button>
      `).join('');
    }
  }
}

function selectPet(key) {
  if (!gameState.pet.unlockedPets.includes(key)) return;
  gameState.pet.activePet = key;
  saveState();
  updatePetUI();
  playTone(600, 100);
}

function removeDecoration(dec) {
  const mapSlot = { lazo: 'bow', sombrero: 'hat', lentes: 'glasses', mochila: 'backpack', brillante: 'aura' };
  const slot = mapSlot[dec];
  if (slot && gameState.inventory?.clothing) {
    gameState.inventory.clothing[slot] = null;
  }
  gameState.pet.activeDecorations = (gameState.pet.activeDecorations || []).filter(d => d !== dec);
  saveState();
  updatePetUI();
}

// Álbum de Cartas Coleccionables
function updateCardsUI() {
  if (window.AF && window.AF.collections && window.AF.collections.renderCardAlbum) {
    window.AF.collections.renderCardAlbum();
    return;
  }
}

function inspectCard(cardId) {
  if (window.AF && window.AF.collections && window.AF.collections.inspectCard) {
    window.AF.collections.inspectCard(cardId);
    return;
  }
}

function hideCardInspect() {
  if (window.AF && window.AF.collections && window.AF.collections.hideCardInspect) {
    window.AF.collections.hideCardInspect();
    return;
  }
  const modal = document.getElementById('card-inspect-modal');
  if (modal) modal.classList.add('hidden');
}

// Filtros de rareza de cartas
document.addEventListener('click', e => {
  const fBtn = e.target.closest('.filter-btn');
  if (fBtn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    fBtn.classList.add('active');
    activeRarityFilter = fBtn.dataset.rarity || 'all';
    if (window.AF && window.AF.collections && window.AF.collections.setFilter) {
      window.AF.collections.setFilter(activeRarityFilter);
    } else {
      updateCardsUI();
    }
  }
});

// Tienda y Sobres
function updateStoreItems() {
  const coins = gameState.coins;
  document.querySelectorAll('.store-item').forEach(btn => {
    const cost = parseInt(btn.dataset.cost, 10);
    const reward = btn.dataset.reward;
    const isPack = reward.startsWith('pack-cards');

    const alreadyOwned = !isPack && reward !== 'coinboost' && (
      Boolean(gameState.inventory?.[reward]) ||
      (reward === 'pet-dog' && gameState.pet.unlockedPets.includes('dog')) ||
      (reward === 'pet-rabbit' && gameState.pet.unlockedPets.includes('rabbit')) ||
      (reward === 'pet-fox' && gameState.pet.unlockedPets.includes('fox')) ||
      (reward === 'music-calm' && gameState.music.unlockedTracks.includes('calm')) ||
      (reward === 'music-jungle' && gameState.music.unlockedTracks.includes('jungle')) ||
      (reward === 'music-space' && gameState.music.unlockedTracks.includes('space'))
    );

    if (alreadyOwned) {
      btn.disabled = true;
      btn.innerText = 'En colección ✅';
    } else if (isPack && gameState.cards.owned.length >= cardPool.length) {
      btn.disabled = true;
      btn.innerText = '¡Colección Completa! 🏆';
    } else {
      btn.disabled = false;
      if (reward === 'coinboost') {
        const uses = gameState.inventory.coinboost || 0;
        btn.innerText = `150 monedas (${uses} disponible${uses === 1 ? '' : 's'})`;
      }
    }
  });
}

function buyItem(reward, cost) {
  const msg = document.getElementById('store-message');
  if (gameState.coins < cost) {
    const diff = cost - gameState.coins;
    const warning = `Te faltan ${diff} monedas para adquirir esto. ¡Supera una isla o el desafío diario para ganarlas!`;
    if (msg) msg.innerText = warning;
    speakText(warning);
    playWrong();
    return;
  }

  // Confirmación
  pendingPurchase = { reward, cost };
  const confirmModal = document.getElementById('buy-confirm-modal');
  const confirmDesc = document.getElementById('buy-confirm-desc');
  if (confirmModal && confirmDesc) {
    confirmDesc.innerText = `¿Deseas gastar ${cost} monedas en esta mejora?`;
    confirmModal.classList.remove('hidden');
    document.getElementById('btn-buy-confirm-yes').focus();
  } else {
    executePurchase(reward, cost);
  }
}

function executePurchase(reward, cost) {
  gameState.coins -= cost;
  recordTransaction('spent', cost, `Compra en tienda: ${reward}`);
  playTone(800, 100);

  const msg = document.getElementById('store-message');

  if (reward.startsWith('pack-cards')) {
    const packType = reward === 'pack-cards-premium' ? 'premium' : reward === 'pack-cards-gold' ? 'gold' : 'basic';
    const card = openCardPack(packType);
    if (!card) {
      gameState.coins += cost; // Reembolso si no hay cartas
      if (msg) msg.innerText = '¡Ya posees todas las 20 cartas del juego!';
    }
  } else if (reward === 'glow') {
    gameState.inventory.glow = true;
    lightBoostActive = true;
    if (msg) msg.innerText = '¡Luz de Ahorro activada! +20% de monedas por subnivel.';
  } else if (reward === 'coinboost') {
    gameState.inventory.coinboost = (gameState.inventory.coinboost || 0) + 1;
    coinBoostActive = true;
    if (msg) msg.innerText = `¡Bono 1.5x listo! Usos disponibles: ${gameState.inventory.coinboost}.`;
  } else if (reward.startsWith('pet-')) {
    const pKey = reward.replace('pet-', '');
    if (!gameState.pet.unlockedPets.includes(pKey)) {
      gameState.pet.unlockedPets.push(pKey);
    }
    gameState.pet.activePet = pKey;
    if (msg) msg.innerText = '¡Nueva mascota adoptada y equipada!';
  } else if (reward.startsWith('deco-')) {
    const dec = reward.replace('deco-', '');
    if (!gameState.pet.activeDecorations.includes(dec)) {
      gameState.pet.activeDecorations.push(dec);
    }
    if (msg) msg.innerText = '¡Accesorio equipado en tu mascota!';
  } else if (reward.startsWith('skin')) {
    gameState.inventory[reward] = true;
    currentSkin = reward;
    gameState.achievements.buySkin = true;
    if (msg) msg.innerText = '¡Skin equipada con éxito!';
  } else if (reward.startsWith('music-')) {
    const tr = reward.replace('music-', '');
    if (!gameState.music.unlockedTracks.includes(tr)) {
      gameState.music.unlockedTracks.push(tr);
    }
    setMusicTrack(tr);
    if (msg) msg.innerText = `¡Pista musical ${tr} desbloqueada!`;
  }

  saveState();
  updateUI();
}

// Apertura de Sobres de Cartas
function getRandomCard(packType = 'basic') {
  const profile = packProfiles[packType] || packProfiles.basic;
  const available = cardPool.filter(c => !gameState.cards.owned.includes(c.id));
  if (!available.length) return null;

  const weightsList = [];
  available.forEach(c => {
    const w = profile.weights[c.rarity] || 10;
    for (let i = 0; i < w; i++) weightsList.push(c);
  });

  return weightsList[Math.floor(Math.random() * weightsList.length)];
}

function openCardPack(packType = 'basic') {
  const card = getRandomCard(packType);
  if (!card) return null;

  gameState.cards.owned.push(card.id);
  playPackOpenSound();
  showCardRevealAnimation(card);
  return card;
}

function showCardRevealAnimation(card) {
  const overlay = document.createElement('div');
  overlay.className = 'card-reveal-overlay';
  overlay.innerHTML = `
    <div class="card-reveal-panel">
      <div class="card-reveal-badge" style="background:#FEF3C7;color:#92400E;">${card.rarity}</div>
      <div class="card-reveal-emoji">${card.emoji}</div>
      <h3 class="card-reveal-name">${card.name}</h3>
      <p style="color:#475569;font-size:0.95rem;margin:10px 0;">${card.lore}</p>
      <button class="btn large" type="button" onclick="this.closest('.card-reveal-overlay').remove()">¡Fantástico! 🌟</button>
    </div>
  `;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  launchConfetti(50);
}

// Probabilidades del sobre
function showPackProbabilities(packKey) {
  const modal = document.getElementById('pack-info-modal');
  const title = document.getElementById('pack-info-title');
  const list = document.getElementById('pack-info-list');
  if (!modal || !title || !list) return;

  const profile = packProfiles[packKey] || packProfiles.basic;
  title.innerText = `${profile.label} — Probabilidades`;
  list.innerHTML = Object.entries(profile.weights).map(([rarity, w]) => `
    <li>
      <span>${rarity}</span>
      <strong>${w}%</strong>
    </li>
  `).join('');

  modal.classList.remove('hidden');
}

function hidePackProbabilities() {
  const modal = document.getElementById('pack-info-modal');
  if (modal) modal.classList.add('hidden');
}

// Laboratorio de Presupuesto (Cálculos y Donut SVG)
function updateBudgetUI() {
  const plan = gameState.budgetPlan || { spending: 40, saving: 30, goal: 20 };
  const sInput = document.getElementById('budget-spending');
  const aInput = document.getElementById('budget-saving');
  const gInput = document.getElementById('budget-goal');

  if (sInput && document.activeElement !== sInput) sInput.value = plan.spending;
  if (aInput && document.activeElement !== aInput) aInput.value = plan.saving;
  if (gInput && document.activeElement !== gInput) gInput.value = plan.goal;

  const s = Number(plan.spending) || 0;
  const a = Number(plan.saving) || 0;
  const g = Number(plan.goal) || 0;
  const total = s + a + g;
  const remain = 100 - total;

  const remEl = document.getElementById('budget-remaining');
  if (remEl) {
    remEl.innerText = remain >= 0
      ? `Saldo disponible en el plan: ${remain} monedas.`
      : `¡Atención! Te excedes por ${Math.abs(remain)} monedas. Ajusta los valores para sumar 100.`;
    remEl.style.color = remain >= 0 ? 'var(--green-success)' : 'var(--red-error)';
  }

  // Actualizar Donut SVG
  const circumference = 2 * Math.PI * 38; // ~238.76
  const sSlice = document.getElementById('donut-slice-spending');
  const aSlice = document.getElementById('donut-slice-saving');
  const gSlice = document.getElementById('donut-slice-goal');

  if (sSlice && aSlice && gSlice) {
    const sLen = (s / 100) * circumference;
    const aLen = (a / 100) * circumference;
    const gLen = (g / 100) * circumference;

    sSlice.style.strokeDasharray = `${sLen} ${circumference}`;
    sSlice.style.strokeDashoffset = '0';

    aSlice.style.strokeDasharray = `${aLen} ${circumference}`;
    aSlice.style.strokeDashoffset = `-${sLen}`;

    gSlice.style.strokeDasharray = `${gLen} ${circumference}`;
    gSlice.style.strokeDashoffset = `-${sLen + aLen}`;
  }

  // Meta de Ahorro
  const goal = gameState.savingsGoal;
  const targetInput = document.getElementById('savings-target');
  if (targetInput && document.activeElement !== targetInput) targetInput.value = goal.target;

  const progEl = document.getElementById('savings-progress');
  if (progEl) {
    const pct = Math.min(100, Math.round((goal.progress / goal.target) * 100));
    progEl.innerText = `Progreso: ${goal.progress} / ${goal.target} monedas reunidas (${pct}%).`;
  }

  const balEl = document.getElementById('savings-balance');
  if (balEl) balEl.innerText = `Tus monedas disponibles en el juego: ${gameState.coins}.`;
}

// Perfil de Jugador
function updateProfileUI() {
  const nameEl = document.getElementById('profile-player-name');
  if (nameEl) nameEl.innerText = window.AF?.playerName || playerName;

  const coinsEl = document.getElementById('profile-coins');
  if (coinsEl) coinsEl.innerText = gameState.coins;

  const totalEl = document.getElementById('profile-total');
  if (totalEl) totalEl.innerText = gameState.totalCoinsEarned;

  const activeW = Number(gameState.activeWorld) || 1;
  const wm = window.AF?.worldManager;
  const wLevels = wm?.worldsData?.[activeW]?.levels || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const wComp = wLevels.filter(id => gameState.completedLevels.includes(id)).length;

  const islandsEl = document.getElementById('profile-islands');
  if (islandsEl) islandsEl.innerText = `${wComp} / ${wLevels.length} (Mundo ${activeW})`;

  const progEl = document.getElementById('profile-progress');
  if (progEl) progEl.innerText = `${Math.round((wComp / wLevels.length) * 100)}%`;

  const cardsEl = document.getElementById('profile-cards-count');
  if (cardsEl) {
    const totalPool = window.AF?.collections?.cardPool?.length || 36;
    cardsEl.innerText = `${gameState.cards?.owned?.length || 0} / ${totalPool}`;
  }
  if (window.AF && window.AF.screenVisuals && window.AF.screenVisuals.renderProfilePassport) {
    window.AF.screenVisuals.renderProfilePassport();
  }

  const streakEl = document.getElementById('profile-best-streak');
  if (streakEl) streakEl.innerText = gameState.bestStreak || 0;

  // XP y barra
  const rank = getPlayerLevelInfo(gameState.xp);
  const xpText = document.getElementById('profile-xp-text');
  const xpFill = document.getElementById('profile-xp-fill');
  if (xpText) xpText.innerText = `${gameState.xp} / ${rank.nextXp} XP`;
  if (xpFill) {
    const pct = Math.min(100, Math.round(((gameState.xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100));
    xpFill.style.width = `${pct}%`;
  }

  // Logros
  const ach3 = document.getElementById('achievement-complete3');
  if (ach3) {
    ach3.innerText = gameState.achievements.complete3 ? '✅ Desbloqueado' : '⏳ Pendiente (3 islas)';
    ach3.closest('.achievement-card')?.classList.toggle('unlocked', gameState.achievements.complete3);
  }
  const ach500 = document.getElementById('achievement-save500');
  if (ach500) {
    ach500.innerText = gameState.achievements.save500 ? '✅ Desbloqueado' : '⏳ Pendiente (500 monedas)';
    ach500.closest('.achievement-card')?.classList.toggle('unlocked', gameState.achievements.save500);
  }
  const achSkin = document.getElementById('achievement-skin');
  if (achSkin) {
    achSkin.innerText = gameState.achievements.buySkin ? '✅ Desbloqueado' : '⏳ Pendiente (1 skin)';
    achSkin.closest('.achievement-card')?.classList.toggle('unlocked', gameState.achievements.buySkin);
  }
  const ach11 = document.getElementById('achievement-master11');
  if (ach11) {
    ach11.innerText = gameState.completedLevels.length >= totalLevels ? '✅ Desbloqueado' : '⏳ Pendiente (11 islas)';
    ach11.closest('.achievement-card')?.classList.toggle('unlocked', gameState.completedLevels.length >= totalLevels);
  }

  // Diplomas Oficiales del Jugador
  if (window.AF && window.AF.collections && window.AF.collections.renderProfileDiplomas) {
    window.AF.collections.renderProfileDiplomas();
  }

  // Historial de transacciones
  const histList = document.getElementById('coin-history-list');
  if (histList) {
    if (!gameState.transactionHistory || gameState.transactionHistory.length === 0) {
      histList.innerHTML = '<li class="history-empty">Aún no hay transacciones registradas.</li>';
    } else {
      histList.innerHTML = gameState.transactionHistory.map(tx => `
        <li class="history-item">
          <span>${tx.date} — ${tx.desc}</span>
          <strong style="color:${tx.type === 'earned' ? 'var(--green-success)' : 'var(--red-error)'};">
            ${tx.type === 'earned' ? '+' : '-'}${tx.amount} 💰
          </strong>
        </li>
      `).join('');
    }
  }
}

// Selector de Pistas de Música (Unificado con las 5 pistas de la Tienda y el Motor Armónico)
function updateMusicUI() {
  const musicList = document.getElementById('music-list');
  const musicCurrent = document.getElementById('music-current');
  if (!musicList) return;

  const state = (window.AF && window.AF.gameState) ? window.AF.gameState : gameState;
  state.music = state.music || { unlockedTracks: ['calm'], activeTrack: 'calm' };
  const unlocked = Array.isArray(state.music.unlockedTracks) ? state.music.unlockedTracks : ['calm'];
  const activeTrack = state.music.activeTrack || 'calm';
  const isPlaying = Boolean(state.settings?.music);

  const tracks = [
    { key: 'calm', label: 'Calma Acústica', style: 'Arpa y piano cálido', bpm: '92 BPM', color: '#0284c7' },
    { key: 'jungle', label: 'Jungla Tropical', style: 'Marimba alegre y congas', bpm: '124 BPM', color: '#16a34a' },
    { key: 'space', label: 'Sintetizador Espacial', style: 'Arpegios etéreos futuristas', bpm: '86 BPM', color: '#7c3aed' },
    { key: 'market', label: 'El Gran Mercado', style: 'Feria comercial festiva', bpm: '132 BPM', color: '#ea580c' },
    { key: 'metropolis', label: 'Urbana: Metrópolis', style: 'Lo-Fi jazz moderno con ritmo', bpm: '112 BPM', color: '#d97706' }
  ];

  musicList.className = 'pet-modern-cards-grid';
  musicList.style.maxWidth = '780px';
  musicList.style.margin = '0 auto 16px';

  musicList.innerHTML = tracks.map(tr => {
    const isUnlocked = unlocked.includes(tr.key);
    const isAct = activeTrack === tr.key;
    return `
      <button class="pet-modern-card-btn ${isAct ? 'active' : ''}" type="button"
              onclick="setMusicTrack('${tr.key}')"
              style="${!isUnlocked ? 'opacity:0.65;' : ''}">
        <div style="width:42px;height:42px;border-radius:12px;background:${isUnlocked ? tr.color + '18' : '#e2e8f0'};color:${isUnlocked ? tr.color : '#64748b'};display:flex;align-items:center;justify-content:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        </div>
        <span class="pet-modern-card-title">${tr.label}</span>
        <span class="pet-modern-card-perk" style="color:var(--text-muted);">${tr.style} • ${tr.bpm}</span>
        <span class="pet-modern-card-status">${!isUnlocked ? 'Bloqueada (Tienda)' : (isAct && isPlaying ? 'Sonando ♪' : isAct ? 'Seleccionada ✓' : 'Reproducir ▶')}</span>
      </button>
    `;
  }).join('');

  if (musicCurrent) {
    const cur = tracks.find(t => t.key === activeTrack) || tracks[0];
    if (window.AF && window.AF.screenVisuals && window.AF.screenVisuals.renderMusicTurntable) {
      window.AF.screenVisuals.renderMusicTurntable(cur, isPlaying);
    }
    musicCurrent.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;margin-top:6px;">
        <span><strong>Pista activa:</strong> ${cur.label} (${cur.style})</span>
        <button class="btn small" type="button" onclick="toggleMusicPlaybackFromScreen()">
          ${isPlaying ? '⏸️ Pausar Música' : '▶️ Reproducir Música'}
        </button>
      </div>
    `;
  }
}

function toggleMusicPlaybackFromScreen() {
  const state = (window.AF && window.AF.gameState) ? window.AF.gameState : gameState;
  state.settings = state.settings || {};
  const next = !Boolean(state.settings.music);
  state.settings.music = next;
  musicEnabled = next;

  const btnMus = document.getElementById('btn-music');
  if (btnMus) {
    btnMus.innerText = next ? '🎵 Música ON' : '🔇 Música OFF';
    btnMus.setAttribute('aria-pressed', String(next));
  }

  if (next) {
    startBackgroundMusic();
  } else {
    stopBackgroundMusic();
  }
  if (window.AF && window.AF.saveState) window.AF.saveState();
  else saveState();
  updateMusicUI();
}

function setMusicTrack(track) {
  const state = (window.AF && window.AF.gameState) ? window.AF.gameState : gameState;
  state.music = state.music || { unlockedTracks: ['calm'], activeTrack: 'calm' };
  if (!state.music.unlockedTracks.includes(track)) {
    if (window.AF?.main?.showFeedback) {
      window.AF.main.showFeedback('error', 'Esta pista está bloqueada. ¡Puedes desbloquearla en la categoría Música de la Tienda!');
    }
    return;
  }

  state.music.activeTrack = track;
  // Encender automáticamente la música al seleccionar una pista para que el niño la escuche de inmediato
  state.settings = state.settings || {};
  state.settings.music = true;
  musicEnabled = true;

  const btnMus = document.getElementById('btn-music');
  if (btnMus) {
    btnMus.innerText = '🎵 Música ON';
    btnMus.setAttribute('aria-pressed', 'true');
  }

  stopBackgroundMusic();
  startBackgroundMusic();

  if (window.AF && window.AF.saveState) window.AF.saveState();
  else saveState();
  updateMusicUI();
}
window.toggleMusicPlaybackFromScreen = toggleMusicPlaybackFromScreen;
window.setMusicTrack = setMusicTrack;

// --- 8. GESTIÓN DE PANTALLAS Y NAVEGACIÓN ---
function showScreen(id) {
  // Delegar al sistema modular cuando esté activo (maneja todas las pantallas nuevas)
  if (window._useModularSystem && window.AF && window.AF.main && window.AF.main.showScreen) {
    window.AF.main.showScreen(id);
    return;
  }

  document.querySelectorAll('.screen').forEach(scr => {
    scr.classList.remove('active');
    scr.classList.add('hidden');
    scr.setAttribute('aria-hidden', 'true');
  });

  const cur = document.getElementById(id);
  if (!cur) return;

  cur.classList.remove('hidden');
  cur.classList.add('active');
  cur.setAttribute('aria-hidden', 'false');

  // Menú colapsable
  const menuPanel = document.getElementById('header-menu-panel');
  const menuBtn = document.getElementById('btn-menu');
  if (menuPanel) menuPanel.classList.add('hidden');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');

  // Visibilidad del HUD
  const header = document.getElementById('game-header');
  if (header) {
    if (id === 'screen-home') {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
    }
  }

  // Al volver al mapa, resetear estados pendientes y refrescar UI
  if (id === 'screen-map') {
    winPending = false;
    updateUI();
    updateMapButtons();
    // Si el sistema modular está activo, re-renderizar el mapa del mundo actual
    if (window._useModularSystem && window.AF && window.AF.mapManager && window.AF.mapManager.renderCurrentWorldMap) {
      window.AF.mapManager.renderCurrentWorldMap();
    }
  }

  // Actualizar textos accesibles de mascota
  const msgEl = document.getElementById('mascot-message');
  if (id === 'screen-map') {
    if (msgEl) msgEl.innerText = '¡Elige una isla para explorar!';
    speakText('Mapa mundial. Selecciona una isla para comenzar tu reto.');
  } else if (id === 'screen-game') {
    if (msgEl) msgEl.innerText = `Isla ${currentLevel} — Reto en marcha`;
  } else if (id === 'screen-store') {
    if (msgEl) msgEl.innerText = '¡Bienvenido a la tienda!';
    renderStore();
  } else if (id === 'screen-cards') {
    if (msgEl) msgEl.innerText = 'Tus cartas coleccionables.';
    renderCardAlbum();
  } else if (id === 'screen-pet') {
    renderPetSanctuary();
  } else if (id === 'screen-profile') {
    renderProfile();
  } else if (id === 'screen-budget') {
    renderBudgetScreen();
  } else if (id === 'screen-vocabulary') {
    renderVocabulary();
  } else if (id === 'screen-summary') {
    if (msgEl) msgEl.innerText = '¡Felicidades Graduado!';
  } else if (id === 'screen-worlds') {
    if (msgEl) msgEl.innerText = '🌍 Mapa de los 5 Mundos';
    if (window.AF && window.AF.mapManager && window.AF.mapManager.renderWorldHub) {
      window.AF.mapManager.renderWorldHub();
    }
  } else if (id === 'screen-inventory') {
    if (msgEl) msgEl.innerText = '🎒 Inventario';
    if (window.AF && window.AF.inventory && window.AF.inventory.renderInventoryUI) {
      window.AF.inventory.renderInventoryUI();
    }
  } else if (id === 'screen-missions') {
    if (msgEl) msgEl.innerText = '🎯 Misiones';
    if (window.AF && window.AF.missions && window.AF.missions.renderMissionsUI) {
      window.AF.missions.renderMissionsUI();
    }
  }

  // Botón rápido de volver al mapa
  const backBtn = document.getElementById('btn-back-map');
  if (backBtn) {
    if (id === 'screen-game' || id === 'screen-lesson') {
      backBtn.classList.remove('hidden');
    } else {
      backBtn.classList.add('hidden');
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Garantizar exposición global para eventos inline HTML
// Solo redefinir si js/main.js NO ya lo hizo (modo bridge)
if (!window._useModularSystem) {
  window.showScreen = showScreen;
}

// --- 9. MECÁNICAS DE JUEGO, GANANCIA Y RECOMPENSAS ---
function startGame(level) {
  currentLevel = level;
  winPending = false;
  currentSublevel = gameState.completedLevels.includes(level) ? 1 : (gameState.levelProgress?.[level] || 1);
  levelCoinTotal = gameState.levelCoinTotals?.[level] || 0;
  runErrors = 0;

  const tag = document.getElementById('level-indicator-tag');
  if (tag) tag.innerText = `Isla ${level} (Subnivel ${currentSublevel}/${maxSublevels})`;

  showScreen('screen-game');
  loadLevel();
}

function loadLevel() {
  winPending = false;
  const area = document.getElementById('game-area');
  if (!area) return;
  area.innerHTML = '';

  const tag = document.getElementById('level-indicator-tag');
  if (tag) tag.innerText = `Nivel ${currentLevel} (Subnivel ${currentSublevel}/${maxSublevels})`;

  // Verificar si existe un juego modular registrado en window.AF.games
  const lvl = currentLevel;
  const worldId = lvl <= 11 ? 1 : Math.floor(lvl / 100);
  const modularGames = window.AF && window.AF.games && window.AF.games[worldId];

  if (modularGames && typeof modularGames[lvl] === 'function') {
    modularGames[lvl](area);
    return;
  }

  // Fallback: Juegos originales del Mundo 1 (compatibilidad total)
  if (currentLevel === 1) game1(area);
  else if (currentLevel === 2) game2(area);
  else if (currentLevel === 3) game3(area);
  else if (currentLevel === 4) game4(area);
  else if (currentLevel === 5) game5(area);
  else if (currentLevel === 6) game6(area);
  else if (currentLevel === 7) game7(area);
  else if (currentLevel === 8) game8(area);
  else if (currentLevel === 9) game9(area);
  else if (currentLevel === 10) game10(area);
  else if (currentLevel === 11) game11(area);
}

function showFeedback(type, text) {
  const fb = document.getElementById('game-feedback');
  const area = document.getElementById('game-area');
  if (!fb) return;

  fb.className = type === 'success' ? 'feedback-success' : 'feedback-error';
  fb.innerText = text;
  fb.classList.remove('hidden');

  if (area) {
    area.classList.remove('highlight-success', 'highlight-error');
    area.classList.add(type === 'success' ? 'highlight-success' : 'highlight-error');
    setTimeout(() => area.classList.remove('highlight-success', 'highlight-error'), 1800);
  }

  if (type === 'success') {
    playCorrect();
    launchCoinEffect(area || document.body, 6);
  } else {
    playWrong();
  }

  setTimeout(() => fb.classList.add('hidden'), 3800);
}

function handleIncorrect(message) {
  runErrors++;
  gameState.streak = 0;
  saveState();
  updateUI();

  showFeedback('error', message);
  showMotivationalCharacter();

  if (dailyChallenge.active && currentLevel === dailyChallenge.level) {
    dailyChallenge.errors++;
    if (dailyChallenge.errors > dailyChallenge.maxErrors) {
      dailyChallenge.active = false;
      showFeedback('error', 'Desafío diario pausado por límite de errores. Puedes reintentarlo más tarde.');
      saveState();
      return;
    }
  }

  setTimeout(loadLevel, 2400);
}

function showMotivationalCharacter() {
  const char = document.getElementById('motivational-character');
  const msg = document.querySelector('.char-message');
  if (!char || !msg) return;

  const quotes = [
    '¡Tómate un respiro! Lee la pista con calma y analiza la mejor decisión.',
    'Cada error enseña una valiosa lección financiera. ¡Tú puedes!',
    'Recuerda priorizar lo indispensable antes de los gustos.',
    '¡No te desanimes! Los mejores inversionistas aprenden practicando.'
  ];
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  msg.innerText = q;
  char.classList.remove('hidden');
  speakText(q);

  setTimeout(() => char.classList.add('hidden'), 4500);
}

function win(level, baseCoins) {
  if (level !== currentLevel || winPending) return;

  // Delegar al sistema modular para niveles de Mundos 2-5
  if (level > 11 && window._useModularSystem && window.AF && window.AF.main && window.AF.main.win) {
    window.AF.main.win(level, baseCoins);
    return;
  }

  winPending = true;

  // Crecimiento de Mascota
  const curPet = gameState.pet.activePet;
  const currentGrowth = gameState.pet.growthByPet?.[curPet] || 0;
  gameState.pet.growthByPet[curPet] = Math.min(25, currentGrowth + 1);
  gameState.pet.growthXp = gameState.pet.growthByPet[curPet];

  // Racha
  gameState.streak = (gameState.streak || 0) + 1;
  gameState.bestStreak = Math.max(gameState.bestStreak || 0, gameState.streak);

  // Bonos de monedas
  let earned = baseCoins;
  const streakBonus = Math.max(0, (gameState.streak - 1) * 5);
  earned += streakBonus;

  if (coinBoostActive && gameState.inventory.coinboost > 0) {
    earned = Math.round(earned * 1.5);
    gameState.inventory.coinboost--;
    if (gameState.inventory.coinboost <= 0) coinBoostActive = false;
  }

  if (lightBoostActive) {
    earned += Math.ceil(earned * 0.2);
  }

  // Puntos de Experiencia (XP)
  const earnedXp = Math.round(earned * 0.8) + 15;
  gameState.xp += earnedXp;

  // Guardar en saldo
  gameState.coins += earned;
  gameState.totalCoinsEarned += earned;
  recordTransaction('earned', earned, `Superado reto en Isla ${level}`);

  // Verificar si hay más subniveles
  const isIsland10or11 = level === 10 || level === 11;
  if (!isIsland10or11 && currentSublevel < maxSublevels) {
    levelCoinTotal += earned;
    gameState.levelProgress[level] = currentSublevel + 1;
    gameState.levelCoinTotals[level] = levelCoinTotal;

    saveState();
    updateUI();
    showFeedback('success', `¡Subnivel ${currentSublevel} completado! +${earned} monedas y +${earnedXp} XP.`);
    currentSublevel++;
    setTimeout(loadLevel, 1000);
    return;
  }

  // ¡Isla Completada al 100%!
  if (!gameState.completedLevels.includes(level)) {
    gameState.completedLevels.push(level);
    gameState.completedLevels.sort((a, b) => a - b);
  }
  gameState.islandsCompleted = gameState.completedLevels.length;

  while (gameState.completedLevels.includes(gameState.unlockedLevel) && gameState.unlockedLevel < totalLevels) {
    gameState.unlockedLevel++;
  }

  delete gameState.levelProgress[level];
  delete gameState.levelCoinTotals[level];

  // Comprobar Logros
  if (gameState.islandsCompleted >= 3) gameState.achievements.complete3 = true;
  if (gameState.totalCoinsEarned >= 500) gameState.achievements.save500 = true;
  if (gameState.completedLevels.length >= totalLevels) gameState.achievements.master11 = true;

  // Recompensas de misiones y desafío diario
  applyQuestRewards(level);

  saveState();
  updateUI();

  // Pantalla de Felicitaciones
  if (level === totalLevels) {
    if (window.AF && window.AF.collections && window.AF.collections.showDiploma) {
      window.AF.collections.showDiploma(1);
    } else {
      launchConfetti(80);
      const certName = document.getElementById('cert-player-name');
      if (certName) certName.innerText = playerName;
      const certCoins = document.getElementById('cert-coins-total');
      if (certCoins) certCoins.innerText = `${gameState.totalCoinsEarned} Monedas Ganadas`;
      showScreen('screen-summary');
    }
  } else {
    document.getElementById('complete-title').innerText = `🎉 ¡Isla ${level} Completada!`;
    document.getElementById('complete-coins').innerHTML = `
      <img src="assets/icons/coin.svg" width="48" height="48" alt="Moneda">
      <span class="coin-amount">${earned}</span>
      <span class="coin-label">monedas (+${earnedXp} XP)</span>
    `;
    const btnNext = document.getElementById('btn-complete-next');
    if (btnNext) {
      btnNext.onclick = (e) => {
        if (e) e.preventDefault();
        winPending = false;
        showScreen('screen-map');
      };
    }
    launchConfetti(40);
    showScreen('screen-complete');
  }

  // Verificar si se deben desbloquear nuevos mundos (sistema modular)
  setTimeout(() => {
    if (window.AF && window.AF.worldManager && window.AF.worldManager.checkWorldUnlockTriggers) {
      window.AF.worldManager.checkWorldUnlockTriggers(level);
    }
  }, 1600);
}

function applyQuestRewards(level) {
  if (dailyChallenge.active && level === dailyChallenge.level && dailyChallenge.errors <= dailyChallenge.maxErrors) {
    gameState.coins += dailyChallenge.reward;
    gameState.totalCoinsEarned += dailyChallenge.reward;
    recordTransaction('earned', dailyChallenge.reward, 'Premio Desafío Diario');
    dailyChallenge.completed = true;
    dailyChallenge.active = false;
    showFeedback('success', `¡Desafío Diario Superado! +${dailyChallenge.reward} monedas.`);
  }

  const nm = gameState.dailyMissions?.neighbor;
  const tm = gameState.dailyMissions?.teacher;

  if (currentQuest === 'neighbor' && nm && level === nm.targetLevel && runErrors === 0 && !gameState.missions.neighbor) {
    gameState.missions.neighbor = true;
    gameState.coins += nm.reward;
    gameState.totalCoinsEarned += nm.reward;
    recordTransaction('earned', nm.reward, 'Misión del Vecino cumplida');
    currentQuest = null;
    showFeedback('success', `¡Misión del Vecino completada! +${nm.reward} monedas.`);
  }

  if (currentQuest === 'teacher' && tm && level === tm.targetLevel && runErrors === 0 && !gameState.missions.teacher) {
    gameState.missions.teacher = true;
    gameState.coins += tm.reward;
    gameState.totalCoinsEarned += tm.reward;
    recordTransaction('earned', tm.reward, 'Misión del Maestro cumplida');
    currentQuest = null;
    showFeedback('success', `¡Misión del Maestro completada! +${tm.reward} monedas.`);
  }
}

// Efectos Visuales
function launchConfetti(count = 50) {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  const colors = ['#FF6500', '#FFD700', '#10B981', '#008DDA', '#AB47BC', '#EF4444'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const sz = Math.random() * 8 + 6;
    piece.style.width = `${sz}px`;
    piece.style.height = `${sz * 1.4}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    piece.style.animationDuration = `${2.2 + Math.random() * 1.5}s`;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

function launchCoinEffect(container, count = 6) {
  for (let i = 0; i < count; i++) {
    const coin = document.createElement('div');
    coin.className = 'flying-coin';
    coin.innerText = '💰';
    coin.style.left = `${35 + Math.random() * 30}%`;
    coin.style.top = `${50 + Math.random() * 20}%`;
    coin.style.animationDelay = `${i * 0.08}s`;
    container.appendChild(coin);
    setTimeout(() => coin.remove(), 1200);
  }
}

// --- 10. LECCIONES Y MINIJUEGOS DE LAS 11 ISLAS ---
const lessonData = {
  1: {
    title: 'Lección Isla 1: ¿Necesidad o Deseo?',
    emoji: '🍎 vs 🎮',
    text: 'Aprender a diferenciar una necesidad vital de un gusto pasajero es el primer paso para proteger tu dinero. Las necesidades cubren tu supervivencia y desarrollo; los deseos son placeres que pueden esperar.',
    tips: [
      'Alimentación, salud, vivienda y educación siempre son prioridad uno.',
      'Un juguete nuevo o una golosina son gustos opcionales.',
      'Pregúntate siempre antes de comprar: "¿Qué pasa si espero una semana?"'
    ]
  },
  2: {
    title: 'Lección Isla 2: Mi Presupuesto y la Regla 50/30/20',
    emoji: '⚖️',
    text: 'Un presupuesto no te quita libertad, ¡te da control! La regla de oro sugiere destinar un 50% a necesidades, 30% a gustos personales y un 20% obligatorio a tu fondo de ahorro.',
    tips: [
      'Nunca gastes más de lo que ingresas.',
      'Anota tus ingresos y tus salidas con honestidad.',
      'Aparta el ahorro al inicio del periodo, no lo que "sobre".'
    ]
  },
  3: {
    title: 'Lección Isla 3: Decidir con Calma',
    emoji: '🧠',
    text: 'Las compras por impulso son el mayor enemigo del ahorro. Cuando recibes dinero inesperado, distribuirlo entre una recompensa justa y tu meta futura es la decisión más sabia.',
    tips: [
      'Divide los ingresos extraordinarios: una parte para ahorrar y otra para disfrutar.',
      'Plantear metas de mediano plazo (ej. 3 semanas) entrena tu disciplina.',
      'Pensar a futuro te permite comprar bienes de mayor valor y utilidad.'
    ]
  },
  4: {
    title: 'Lección Isla 4: Monedas en Acción y Riesgo',
    emoji: '🪙',
    text: 'El dinero debe cuidarse. Mientras que una alcancía protege tus ahorros de forma segura, toda inversión o negocio conlleva riesgos que deben analizarse cuidadosamente.',
    tips: [
      'Cada moneda cuenta para construir tu fondo.',
      'No pongas todos los huevos en la misma canasta.',
      'Comienza siempre con un fondo de seguridad antes de arriesgar.'
    ]
  },
  5: {
    title: 'Lección Isla 5: Ahorrar para una Meta',
    emoji: '🎯',
    text: 'Las metas grandes se logran con pequeños pasos semanales. Cumplir un objetivo programado produce una satisfacción duradera que supera cualquier antojo momentáneo.',
    tips: [
      'Establece una cantidad fija semanal (ej. $20 semanales para reunir $60).',
      'No toques los ahorros de tu meta para antojos de última hora.',
      'Celebra cada paso que te acerca a la cima.'
    ]
  },
  6: {
    title: 'Lección Isla 6: Comparar Precios y Ofertas',
    emoji: '🛍️',
    text: 'El precio más bajo no siempre es la mejor compra, y lo más caro no siempre es lo mejor. Aprender a calcular el costo por kilogramo o unidad revela la verdadera economía.',
    tips: [
      'Calcula el precio unitario: divide el precio total entre la cantidad.',
      'Evalúa la calidad: si un producto barato se rompe rápido, gastarás el doble.',
      'Compra a granel solo si realmente vas a consumir el producto antes de que venza.'
    ]
  },
  7: {
    title: 'Lección Isla 7: El Plan de 30 Días',
    emoji: '📅',
    text: 'La constancia vence al talento cuando se trata de finanzas. Un plan mensual dividido en semanas te permite sortear gastos imprevistos sin abandonar tus sueños.',
    tips: [
      'Divide tu meta mensual en 4 pagos semanales sencillos.',
      'Revisa tu avance cada fin de semana.',
      'Si surge un dinero extra, resérvalo para amortiguar emergencias.'
    ]
  },
  8: {
    title: 'Lección Isla 8: Compras Inteligentes',
    emoji: '🛡️',
    text: 'Los comercios usan promociones para acelerar tus decisiones. Un verdadero comprador inteligente calcula los porcentajes reales y nunca compra algo solo porque "está en rebaja".',
    tips: [
      'Un 50% de descuento en algo que no necesitas sigue siendo un gasto del 100%.',
      'Compara opciones antes de pasar por caja.',
      'Verifica que la suma total se ajuste a lo que tienes en el bolsillo.'
    ]
  },
  9: {
    title: 'Lección Isla 9: Elegir lo Mejor e Invertir',
    emoji: '🌱',
    text: 'Invertir en tu educación y en proyectos productivos hace que tu esfuerzo crezca. Sin embargo, no existen ganancias mágicas: la paciencia y el estudio son indispensables.',
    tips: [
      'Aprender un oficio o habilidad es la inversión más rentable.',
      'Desconfía de ofertas que prometen dinero fácil o duplicar sin esfuerzo.',
      'El interés compuesto premia a quienes empiezan a ahorrar temprano.'
    ]
  },
  10: {
    title: 'Lección Isla 10: Memoria del Ahorro',
    emoji: '🧠',
    text: 'Nuestros hábitos determinan nuestro destino financiero. Emparejar decisiones sabias fortalece tu cerebro para actuar con rapidez y sensatez en el día a día.',
    tips: [
      'Planear, comparar, ahorrar y reflexionar son hábitos de por vida.',
      'Equivocarse es normal: lo importante es reajustar el rumbo sin rendirse.',
      'La memoria financiera se ejercita con la práctica constante.'
    ]
  },
  11: {
    title: 'Lección Isla 11: Cumbre de Maestría',
    emoji: '🏆',
    text: 'Has recorrido las 11 islas del archipiélago y demostrado que tienes las herramientas para administrar tus recursos con criterio, responsabilidad y visión de futuro.',
    tips: [
      'Aplica lo aprendido en tus decisiones personales y familiares.',
      'Comparte el conocimiento con tus amigos y comunidad.',
      '¡El dinero es una herramienta para construir bienestar y felicidad!'
    ]
  }
};

function showLesson(level) {
  // Delegar al sistema modular para niveles de Mundos 2-5
  if (level > 11 && window._useModularSystem && window.AF && window.AF.main && window.AF.main.showLesson) {
    window.AF.main.showLesson(level);
    return;
  }

  const lesson = lessonData[level];
  if (!lesson) return startGame(level);

  document.getElementById('lesson-title').innerText = lesson.title;
  document.getElementById('lesson-emoji').innerText = lesson.emoji;
  document.getElementById('lesson-text').innerText = lesson.text;

  const tipList = document.getElementById('lesson-tips');
  tipList.innerHTML = lesson.tips.map(t => `<li>${t}</li>`).join('');

  document.getElementById('btn-start-lesson').onclick = () => {
    speakText(`Iniciando la Isla ${level}. ¡Mucho éxito!`);
    startGame(level);
  };

  showScreen('screen-lesson');
  speakText(`${lesson.title}. ${lesson.text}`);
}

// MINIJUEGOS DETALLADOS DE LAS 11 ISLAS
function game1(area) {
  document.getElementById('game-title').innerText = 'Isla 1: ¿Necesidad o Deseo?';
  let situation = '', correctFeedback = '', wrongFeedback = '', itemImg = '';

  if (currentSublevel === 1) {
    situation = 'Tienes cubiertos tus alimentos y ropa de la semana. Quieres comprar un nuevo videojuego de moda.';
    correctFeedback = '¡Exacto! El videojuego es un DESEO o gusto opcional que puede esperar.';
    wrongFeedback = 'Pista: Piensa si este artículo es vital para tu salud o es una diversión.';
    itemImg = '🎮';
  } else if (currentSublevel === 2) {
    situation = 'Falta comida en casa para el almuerzo escolar de hoy y necesitas comprar frijoles y arroz.';
    correctFeedback = '¡Muy bien! Los alimentos nutritivos son una NECESIDAD vital inmediata.';
    wrongFeedback = 'Pista: Sin alimento no podemos estudiar ni vivir saludablemente.';
    itemImg = '🥗';
  } else {
    situation = 'Ya tienes tus cuadernos obligatorios completos y ves unos stickers decorativos en la papelería.';
    correctFeedback = '¡Correcto! Los stickers son un DESEO; los cuadernos necesarios ya están cubiertos.';
    wrongFeedback = 'Pista: Tus útiles indispensables ya están completos; los stickers son un adorno.';
    itemImg = '🎨';
  }

  document.getElementById('game-instructions').innerText = situation;
  area.innerHTML = `
    <div class="item-card">${itemImg}</div>
    <div class="options-row">
      <button class="btn large" id="btn-opt-deseo">🎁 Es un Deseo</button>
      <button class="btn large" id="btn-opt-necesidad">🍎 Es una Necesidad</button>
    </div>
  `;

  document.getElementById('btn-opt-deseo').onclick = () => {
    if (currentSublevel === 2) handleIncorrect(wrongFeedback);
    else {
      showFeedback('success', correctFeedback);
      setTimeout(() => win(1, currentSublevel === 1 ? 25 : 45), 700);
    }
  };

  document.getElementById('btn-opt-necesidad').onclick = () => {
    if (currentSublevel === 1 || currentSublevel === 3) handleIncorrect(wrongFeedback);
    else {
      showFeedback('success', correctFeedback);
      setTimeout(() => win(1, 35), 700);
    }
  };
}

function game2(area) {
  document.getElementById('game-title').innerText = 'Isla 2: Mi Presupuesto Equilibrado';
  let budget = currentSublevel === 1 ? 100 : (currentSublevel === 2 ? 80 : 60);
  document.getElementById('game-instructions').innerText = `Tu presupuesto ficticio es de $${budget}. Selecciona compras esenciales y llega exactamente a $0 sin pasarte.`;

  area.innerHTML = `
    <div style="font-size:1.6rem;font-family:var(--font-game);color:var(--orange-accent);margin-bottom:14px;">
      Presupuesto Restante: $<span id="budget-curr">${budget}</span>
    </div>
    <div class="options-row">
      <button class="btn" onclick="buyBudgetItem(40)">📚 Mochila escolar $40</button>
      <button class="btn" onclick="buyBudgetItem(30)">🌱 Semillas nutritivas $30</button>
      <button class="btn" onclick="buyBudgetItem(${currentSublevel === 3 ? 20 : (currentSublevel === 2 ? 10 : 30)})">
        👟 Calzado $${currentSublevel === 3 ? 20 : (currentSublevel === 2 ? 10 : 30)}
      </button>
    </div>
  `;

  window.buyBudgetItem = function(cost) {
    budget -= cost;
    const bSpan = document.getElementById('budget-curr');
    if (bSpan) bSpan.innerText = budget;

    if (budget < 0) {
      handleIncorrect('¡Te has pasado del presupuesto! En la vida real esto genera deudas. Intenta otra combinación.');
    } else if (budget === 0) {
      showFeedback('success', '¡Excelente! Presupuesto administrado a la perfección sin generar déficit.');
      setTimeout(() => win(2, currentSublevel === 1 ? 30 : 40), 700);
    } else {
      playTone(700, 80);
      showFeedback('success', `Gasto registrado. Te quedan $${budget}.`);
    }
  };
}

function game3(area) {
  document.getElementById('game-title').innerText = 'Isla 3: Decidir con Calma';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = 'Te regalaron $50 extraordinarios. Hoy tus necesidades están cubiertas.';
    area.innerHTML = `
      <div class="item-card">🎁</div>
      <div class="options-row">
        <button class="btn" id="btn-c1">Apartar $40 para tu meta y usar $10 en un gusto planeado</button>
        <button class="btn" id="btn-c2">Gastar los $50 inmediatamente en golosinas</button>
      </div>
    `;
    document.getElementById('btn-c1').onclick = () => {
      showFeedback('success', '¡Estrategia balanceada! Ahorraste el 80% y disfrutaste una pequeña recompensa.');
      setTimeout(() => win(3, 40), 700);
    };
    document.getElementById('btn-c2').onclick = () => {
      handleIncorrect('Gastar todo de golpe te deja sin fondos cuando surja una necesidad real.');
    };
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Necesitas $120 en 3 semanas para materiales escolares ($40 por semana).';
    area.innerHTML = `
      <div class="item-card">🎯</div>
      <div class="options-row">
        <button class="btn" id="btn-c3">Apartar $40 cada semana disciplinadamente</button>
        <button class="btn" id="btn-c4">Ahorrar solo $10 por semana y gastar el resto</button>
      </div>
    `;
    document.getElementById('btn-c3').onclick = () => {
      showFeedback('success', '¡3 semanas x $40 = $120 exactos! Alcanzarás tu meta a tiempo.');
      setTimeout(() => win(3, 45), 700);
    };
    document.getElementById('btn-c4').onclick = () => {
      handleIncorrect('$10 x 3 semanas = $30. Te faltarían $90 y no podrías comprar los materiales.');
    };
  } else {
    document.getElementById('game-instructions').innerText = 'Has reunido tus primeros ahorros. ¿Qué destino le das a este dinero?';
    area.innerHTML = `
      <div class="item-card">💡</div>
      <div class="options-row">
        <button class="btn" id="btn-c5">Guardar un fondo de reserva en tu alcancía</button>
        <button class="btn" id="btn-c6">Prestarlo a desconocidos que prometen duplicarlo</button>
      </div>
    `;
    document.getElementById('btn-c5').onclick = () => {
      showFeedback('success', '¡Excelente! La seguridad de tus ahorros es fundamental antes de cualquier otra cosa.');
      setTimeout(() => win(3, 50), 700);
    };
    document.getElementById('btn-c6').onclick = () => {
      handleIncorrect('Las promesas de dinero fácil suelen ser estafas. Protege tus recursos.');
    };
  }
}

function game4(area) {
  document.getElementById('game-title').innerText = 'Isla 4: Monedas en Acción';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = '✨ Atrapa 10 monedas flotantes haciendo clic sobre ellas antes de que caigan.';
    let collected = 0;
    area.innerHTML = `
      <div id="rain-area"></div>
      <p style="font-size:1.2rem;font-weight:700;margin-top:10px;">Recolectadas: <span id="coin-counter-text">0</span> / 10</p>
    `;
    const rainBox = document.getElementById('rain-area');
    const spawn = () => {
      if (collected >= 10 || !rainBox) return;
      const c = document.createElement('button');
      c.className = 'rain-coin';
      c.innerText = '💰';
      c.style.left = `${Math.random() * 85 + 5}%`;
      c.onclick = () => {
        collected++;
        playCoinSound();
        const cSpan = document.getElementById('coin-counter-text');
        if (cSpan) cSpan.innerText = collected;
        c.remove();
        if (collected >= 10) {
          if (rainInterval) clearInterval(rainInterval);
          showFeedback('success', '¡Genial! Has recolectado 10 monedas y completado la prueba.');
          setTimeout(() => win(4, 40), 700);
        }
      };
      rainBox.appendChild(c);
      setTimeout(() => { if (c.parentNode) c.remove(); }, 3200);
    };

    if (rainInterval) clearInterval(rainInterval);
    rainInterval = setInterval(spawn, speedChallengesEnabled ? 350 : 700);
    for (let i = 0; i < 4; i++) setTimeout(spawn, i * 200);
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Tienes 100 monedas y quieres probar una pequeña inversión productiva.';
    area.innerHTML = `
      <div class="item-card">🌱</div>
      <div class="options-row">
        <button class="btn" id="btn-inv1">Invertir 20 monedas en semillas y guardar 80 de reserva</button>
        <button class="btn" id="btn-inv2">Apostar las 100 monedas en un solo boleto de rifa</button>
      </div>
    `;
    document.getElementById('btn-inv1').onclick = () => {
      showFeedback('success', '¡Gran diversificación! Limitas el riesgo al 20% y mantienes 80 monedas a salvo.');
      setTimeout(() => win(4, 50), 700);
    };
    document.getElementById('btn-inv2').onclick = () => {
      handleIncorrect('Arriesgar el 100% en juegos de azar no es invertir; es poner en riesgo todo tu patrimonio.');
    };
  } else {
    document.getElementById('game-instructions').innerText = 'Pedro desea una bicicleta de $300. ¿Qué camino le garantiza lograrlo?';
    area.innerHTML = `
      <div class="item-card">🚲</div>
      <div class="options-row">
        <button class="btn" id="btn-bici1">Ahorrar $25 semanales de forma constante</button>
        <button class="btn" id="btn-bici2">Comprar golosinas y esperar que alguien se la regale</button>
      </div>
    `;
    document.getElementById('btn-bici1').onclick = () => {
      showFeedback('success', '¡En 12 semanas tendrá sus $300 gracias a la disciplina del ahorro!');
      setTimeout(() => win(4, 55), 700);
    };
    document.getElementById('btn-bici2').onclick = () => {
      handleIncorrect('Depender de la suerte no es un plan financiero. El ahorro constante sí garantiza resultados.');
    };
  }
}

function game5(area) {
  document.getElementById('game-title').innerText = 'Isla 5: Ahorrar para una Meta';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = 'Meta: Reúne $60 para tus útiles escolares aportando de $20 en $20.';
    let saved = 0;
    area.innerHTML = `
      <div class="item-card">🐷</div>
      <p style="font-size:1.4rem;font-weight:700;color:var(--orange-accent);margin:10px 0;">
        Ahorro en Alcancía: $<span id="saved-display">0</span> / $60
      </p>
      <button class="btn large" id="btn-deposit-step">Depositar $20 🪙</button>
    `;
    document.getElementById('btn-deposit-step').onclick = () => {
      saved += 20;
      playCoinSound();
      const sDisp = document.getElementById('saved-display');
      if (sDisp) sDisp.innerText = saved;
      if (saved >= 60) {
        showFeedback('success', '¡Meta de $60 alcanzada paso a paso!');
        setTimeout(() => win(5, 45), 700);
      }
    };
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Tienes $30 ahorrados para tu meta escolar y pasas frente a una tienda de golosinas.';
    area.innerHTML = `
      <div class="item-card">🧁</div>
      <div class="options-row">
        <button class="btn" id="btn-tempt1">Mantener los $30 reservados y resistir el antojo</button>
        <button class="btn" id="btn-tempt2">Gastar los $30 en cupcakes y reiniciar tu meta desde cero</button>
      </div>
    `;
    document.getElementById('btn-tempt1').onclick = () => {
      showFeedback('success', '¡Excelente autocontrol! Los $30 te dejan a mitad de camino de tu meta.');
      setTimeout(() => win(5, 50), 700);
    };
    document.getElementById('btn-tempt2').onclick = () => {
      handleIncorrect('Gastar el fondo reservado retrasará tu objetivo escolar. ¡Mantén la meta clara!');
    };
  } else {
    document.getElementById('game-instructions').innerText = '¡Has completado tus $60! ¿Cuál es el paso final correcto?';
    area.innerHTML = `
      <div class="item-card">📚</div>
      <div class="options-row">
        <button class="btn" id="btn-buy-goal">Comprar los útiles escolares que planificaste con orgullo</button>
        <button class="btn" id="btn-buy-junk">Olvidar los útiles y comprar cosas que no necesitas</button>
      </div>
    `;
    document.getElementById('btn-buy-goal').onclick = () => {
      showFeedback('success', '¡Meta cumplida con éxito! Disfruta la satisfacción del esfuerzo propio.');
      setTimeout(() => win(5, 60), 700);
    };
    document.getElementById('btn-buy-junk').onclick = () => {
      handleIncorrect('Cumplir el propósito para el que ahorraste refuerza tus hábitos positivos.');
    };
  }
}

function game6(area) {
  document.getElementById('game-title').innerText = 'Isla 6: Comparar Precios y Ofertas';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = 'Necesitas 1 kg de frijoles de calidad idéntica. ¿Cuál oferta tiene el mejor precio?';
    area.innerHTML = `
      <div class="item-card">🛍️</div>
      <div class="options-row">
        <button class="btn" id="btn-pr1">Puesto A: 1 kg por $45</button>
        <button class="btn" id="btn-pr2">Puesto B: 1 kg por $55</button>
        <button class="btn" id="btn-pr3">Puesto C: 1 kg por $50</button>
      </div>
    `;
    document.getElementById('btn-pr1').onclick = () => {
      showFeedback('success', '¡Correcto! $45 es el menor precio para la misma cantidad y calidad.');
      setTimeout(() => win(6, 40), 700);
    };
    document.getElementById('btn-pr2').onclick = () => handleIncorrect('$55 es más caro por el mismo producto.');
    document.getElementById('btn-pr3').onclick = () => handleIncorrect('$50 no es la opción más económica.');
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Evaluando calzado escolar: analiza precio y durabilidad estimada.';
    area.innerHTML = `
      <div class="item-card">👞</div>
      <div class="options-row">
        <button class="btn" id="btn-q1">Zapatos B: $42 (Excelente calidad y durabilidad por 1 año)</button>
        <button class="btn" id="btn-q2">Zapatos C: $35 (Calidad muy baja, se rompen en 1 mes)</button>
      </div>
    `;
    document.getElementById('btn-q1').onclick = () => {
      showFeedback('success', '¡Excelente visión! Pagar $7 más por un calzado que dura 12 meses ahorra mucho más.');
      setTimeout(() => win(6, 50), 700);
    };
    document.getElementById('btn-q2').onclick = () => {
      handleIncorrect('Lo barato sale caro: comprar 3 pares de $35 costaría $105 en lugar de $42.');
    };
  } else {
    document.getElementById('game-instructions').innerText = 'Necesitas 3 kg de cereal. ¿Cuál paquete tiene el mejor costo por kilo?';
    area.innerHTML = `
      <div class="item-card">📦</div>
      <div class="options-row">
        <button class="btn" id="btn-vol1">Paquete familiar: 3 kg por $90 ($30/kg)</button>
        <button class="btn" id="btn-vol2">Paquete mediano: 2 kg por $70 ($35/kg)</button>
      </div>
    `;
    document.getElementById('btn-vol1').onclick = () => {
      showFeedback('success', '¡Cálculo exacto! 90 / 3 = $30 por kilo, más barato que los $35/kg del mediano.');
      setTimeout(() => win(6, 60), 700);
    };
    document.getElementById('btn-vol2').onclick = () => {
      handleIncorrect('70 / 2 = $35 por kilo. Pagarías $5 más por cada kilo.');
    };
  }
}

function game7(area) {
  document.getElementById('game-title').innerText = 'Isla 7: El Plan de 30 Días';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = 'Inicia tu plan mensual de 30 días. ¿Qué objetivo define mejor tu meta?';
    area.innerHTML = `
      <div class="item-card">📅</div>
      <div class="options-row">
        <button class="btn" id="btn-pl1">Meta clara: Ahorrar $80 para un curso de computación</button>
        <button class="btn" id="btn-pl2">Meta vaga: "Gastar poco y ver qué pasa"</button>
      </div>
    `;
    document.getElementById('btn-pl1').onclick = () => {
      showFeedback('success', '¡Una meta con cifra y propósito claros es la clave del éxito!');
      setTimeout(() => win(7, 40), 700);
    };
    document.getElementById('btn-pl2').onclick = () => {
      handleIncorrect('Sin una cifra ni un objetivo concreto, es muy difícil mantener la constancia.');
    };
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Para tu meta de $80 en 30 días (4 semanas), ¿cómo divides el esfuerzo?';
    area.innerHTML = `
      <div class="item-card">🔢</div>
      <div class="options-row">
        <button class="btn" id="btn-div1">Apartar $20 cada semana de forma regular</button>
        <button class="btn" id="btn-div2">No ahorrar nada y esperar conseguir $80 el día 30</button>
      </div>
    `;
    document.getElementById('btn-div1').onclick = () => {
      showFeedback('success', '¡$20 x 4 semanas = $80! Un ritmo cómodo y predecible.');
      setTimeout(() => win(7, 50), 700);
    };
    document.getElementById('btn-div2').onclick = () => {
      handleIncorrect('Dejar todo para el final casi siempre termina en frustración o préstamos.');
    };
  } else {
    document.getElementById('game-instructions').innerText = 'En la semana 3 recibiste $15 extra por ayudar en una tarea. ¿Qué haces?';
    area.innerHTML = `
      <div class="item-card">💡</div>
      <div class="options-row">
        <button class="btn" id="btn-ext1">Añadirlo a tu fondo de reserva para acelerar la meta</button>
        <button class="btn" id="btn-ext2">Gastarlo inmediatamente en golosinas sin planear</button>
      </div>
    `;
    document.getElementById('btn-ext1').onclick = () => {
      showFeedback('success', '¡Excelente! Los ingresos extra refuerzan tu tranquilidad financiera.');
      setTimeout(() => win(7, 60), 700);
    };
    document.getElementById('btn-ext2').onclick = () => {
      handleIncorrect('Aprovechar ingresos extra acelera tus metas y protege tu presupuesto.');
    };
  }
}

function game8(area) {
  document.getElementById('game-title').innerText = 'Isla 8: Compras Inteligentes';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = 'Revisa tu presupuesto: tienes $50 para comprar mochila escolar. Elige la mejor opción.';
    area.innerHTML = `
      <div class="item-card">🎒</div>
      <div class="options-row">
        <button class="btn" id="btn-sh1">Mochila azul de calidad: $35 (Sobran $15 de ahorro)</button>
        <button class="btn" id="btn-sh2">Mochila dorada de lujo: $65 (Faltan $15)</button>
      </div>
    `;
    document.getElementById('btn-sh1').onclick = () => {
      showFeedback('success', '¡Decisión inteligente! Compras lo necesario y conservas $15.');
      setTimeout(() => win(8, 40), 700);
    };
    document.getElementById('btn-sh2').onclick = () => {
      handleIncorrect('Cuesta $65 y solo tienes $50. No debes endeudarte por lujos innecesarios.');
    };
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Promoción de calzado: Precio original $40 con 50% de descuento real.';
    area.innerHTML = `
      <div class="item-card">🏷️</div>
      <div class="options-row">
        <button class="btn" id="btn-ds1">Pagar $20 gracias al 50% de descuento</button>
        <button class="btn" id="btn-ds2">Pagar $35 pensando que no hay rebaja</button>
      </div>
    `;
    document.getElementById('btn-ds1').onclick = () => {
      showFeedback('success', '¡40 / 2 = $20! Aprovechaste un descuento real de $20 en un bien necesario.');
      setTimeout(() => win(8, 50), 700);
    };
    document.getElementById('btn-ds2').onclick = () => {
      handleIncorrect('El 50% de $40 son $20. Aprende a calcular tus descuentos.');
    };
  } else {
    document.getElementById('game-instructions').innerText = 'Tienes $50. Cuaderno cuesta $30 y lápices $15 (Total $45). ¿Se ajusta a tu presupuesto?';
    area.innerHTML = `
      <div class="item-card">🧺</div>
      <div class="options-row">
        <button class="btn" id="btn-tot1">Sí, 30 + 15 = $45 y quedan $5 de cambio</button>
        <button class="btn" id="btn-tot2">No, 30 + 15 = $60 y falta dinero</button>
      </div>
    `;
    document.getElementById('btn-tot1').onclick = () => {
      showFeedback('success', '¡Cálculo perfecto! Gastas de forma responsable dentro de tus posibilidades.');
      setTimeout(() => win(8, 60), 700);
    };
    document.getElementById('btn-tot2').onclick = () => {
      handleIncorrect('30 + 15 = 45. Suma con calma antes de pagar.');
    };
  }
}

function game9(area) {
  document.getElementById('game-title').innerText = 'Isla 9: Inversión, Futuro y Paciencia';
  if (currentSublevel === 1) {
    document.getElementById('game-instructions').innerText = 'Tienes monedas para invertir. ¿Cuál alternativa genera valor real a largo plazo?';
    area.innerHTML = `
      <div class="item-card">🌱</div>
      <div class="options-row">
        <button class="btn" id="btn-inv-ed">Inscribirte en un taller de programación o idiomas</button>
        <button class="btn" id="btn-inv-junk">Comprar billetes de lotería esperando hacerte rico</button>
      </div>
    `;
    document.getElementById('btn-inv-ed').onclick = () => {
      showFeedback('success', '¡Aprender conocimientos nuevos multiplica tus oportunidades de por vida!');
      setTimeout(() => win(9, 50), 700);
    };
    document.getElementById('btn-inv-junk').onclick = () => {
      handleIncorrect('La lotería tiene probabilidades casi nulas. La educación siempre da rendimiento.');
    };
  } else if (currentSublevel === 2) {
    document.getElementById('game-instructions').innerText = 'Te ofrecen invertir en un negocio escolar de huerto orgánico con riesgo moderado.';
    area.innerHTML = `
      <div class="item-card">📊</div>
      <div class="options-row">
        <button class="btn" id="btn-risk1">Aportar una cantidad que no comprometa tus necesidades básicas</button>
        <button class="btn" id="btn-risk2">Pedir dinero prestado con intereses para invertir el doble</button>
      </div>
    `;
    document.getElementById('btn-risk1').onclick = () => {
      showFeedback('success', '¡Regla de oro de inversión! Solo se invierte capital que no arriesgue tus necesidades.');
      setTimeout(() => win(9, 60), 700);
    };
    document.getElementById('btn-risk2').onclick = () => {
      handleIncorrect('Endeudarse para especular es muy peligroso si el negocio tiene dificultades.');
    };
  } else {
    document.getElementById('game-instructions').innerText = 'Prueba de madurez económica: ¿Esperar 1 mes para comprar algo de calidad o comprar algo desechable hoy?';
    area.innerHTML = `
      <div class="item-card">⏳</div>
      <div class="options-row">
        <button class="btn" id="btn-wait1">Esperar con paciencia y adquirir lo que durará años</button>
        <button class="btn" id="btn-wait2">Gastar ya por impaciencia aunque se rompa mañana</button>
      </div>
    `;
    document.getElementById('btn-wait1').onclick = () => {
      showFeedback('success', '¡Has dominado el tiempo! La paciencia es el superpoder del inversionista.');
      setTimeout(() => win(9, 70), 700);
    };
    document.getElementById('btn-wait2').onclick = () => {
      handleIncorrect('La impaciencia destruye el patrimonio familiar. ¡Aprende a esperar!');
    };
  }
}

function game10(area) {
  if (window.AF?.games?.[1]?.[10]) {
    return window.AF.games[1][10](area);
  }
  document.getElementById('game-title').innerText = 'Isla 10: Memoria del Ahorro';
  document.getElementById('game-instructions').innerText = 'Encuentra las parejas de hábitos financieros saludables. El juego no se reinicia si fallas.';

  const pairs = ['💡', '💰', '🍎', '🎁', '📚', '🛒', '🏦', '🧠'];
  const cards = [...pairs, ...pairs].sort(() => Math.random() - 0.5);
  let selected = [];
  let matched = 0;
  let attempts = 0;

  area.innerHTML = `
    <p style="font-weight:700;margin-bottom:12px;">Intentos realizados: <span id="mem-attempts">0</span></p>
    <div id="memory-grid"></div>
  `;

  const grid = document.getElementById('memory-grid');
  cards.forEach((symbol, i) => {
    const btn = document.createElement('button');
    btn.className = 'memory-card';
    btn.dataset.symbol = symbol;
    btn.innerText = '❓';
    btn.setAttribute('aria-label', `Carta ${i + 1}`);

    btn.onclick = () => {
      if (btn.classList.contains('matched') || btn.classList.contains('revealed') || selected.length === 2) return;

      btn.classList.add('revealed');
      btn.innerText = symbol;
      selected.push(btn);
      playTone(600, 60);

      if (selected.length === 2) {
        attempts++;
        const attEl = document.getElementById('mem-attempts');
        if (attEl) attEl.innerText = attempts;

        const [a, b] = selected;
        if (a.dataset.symbol === b.dataset.symbol) {
          playCorrect();
          setTimeout(() => {
            a.classList.add('matched');
            b.classList.add('matched');
            matched += 2;
            selected = [];
            if (matched === cards.length) {
              showFeedback('success', `¡Memorama completado en ${attempts} intentos!`);
              setTimeout(() => win(10, 170), 800);
            }
          }, 300);
        } else {
          playWrong();
          setTimeout(() => {
            a.classList.remove('revealed');
            b.classList.remove('revealed');
            a.innerText = '❓';
            b.innerText = '❓';
            selected = [];
          }, 750);
        }
      }
    };
    grid.appendChild(btn);
  });
}

function game11(area) {
  document.getElementById('game-title').innerText = 'Isla 11: Cumbre de Maestría Financiera';
  document.getElementById('game-instructions').innerText = '¡Felicidades! Has alcanzado la cima del archipiélago financiero.';

  area.innerHTML = `
    <div style="text-align:center;padding:20px;">
      <img src="assets/islands/island-11.svg" width="180" height="150" alt="Isla 11" style="margin-bottom:14px;">
      <h3 style="font-family:var(--font-game);color:var(--orange-accent);font-size:1.8rem;">¡Gran Graduación Financiera!</h3>
      <p style="font-size:1.1rem;max-width:540px;margin:10px auto 20px;color:var(--text-muted);">
        Demostraste dominio en las 10 islas anteriores. Ahora puedes reclamar tu Diploma Oficial y tus honores de Maestro.
      </p>
      <button class="btn large" id="btn-claim-diploma">Reclamar Diploma Oficial 📜</button>
    </div>
  `;

  document.getElementById('btn-claim-diploma').onclick = () => {
    win(11, 200);
  };
}

// --- 11. ESCENARIOS DEL LABORATORIO DE PRESUPUESTO ---
const scenarioData = {
  change: {
    prompt: 'Un cuaderno escolar cuesta $32 y pagas con un billete de $50. ¿Cuánto cambio exacto debes recibir?',
    options: [['18', '$18 de cambio (50 - 32)'], ['22', '$22 de cambio'], ['12', '$12 de cambio']],
    answers: ['18'],
    explanation: '50 - 32 = 18. Siempre cuenta tu cambio antes de retirarte del mostrador.'
  },
  'unit-price': {
    prompt: '2 lápices cuestan $30 ($15 c/u) y un paquete de 3 lápices iguales cuesta $39 ($13 c/u). ¿Cuál conviene si necesitas varios?',
    options: [['three', 'El paquete de 3 por $39 ($13 c/u)'], ['two', 'El paquete de 2 por $30 ($15 c/u)']],
    answers: ['three'],
    explanation: '39 / 3 = $13 por lápiz. Ahorras $2 por cada unidad.'
  },
  unexpected: {
    prompt: 'De tus $100 tienes $50 para comida y surge un gasto médico imprevisto de $15. ¿Cómo ajustas tu plan?',
    options: [['spending', 'Reducir temporalmente gastos flexibles o entretenimiento en $15'], ['debt', 'Pedir un préstamo caro con intereses altos']],
    answers: ['spending'],
    explanation: 'Ajustar los gastos flexibles protege tu estabilidad sin endeudarte.'
  },
  'game-purchase': {
    prompt: 'Un juego móvil ofrece una espada digital por $10 con tu tarjeta. ¿Qué debes revisar primero?',
    options: [['terms', 'Consultar con tus padres/tutores y comprobar si es un cobro recurrente'], ['tap', 'Comprar rápido antes de que se acabe']],
    answers: ['terms'],
    explanation: 'Muchas microtransacciones ocultan suscripciones periódicas. Consulta siempre a personas de confianza.'
  },
  message: {
    prompt: 'Recibes un mensaje de texto que promete "$500 monedas gratis si introduces tu contraseña aquí". ¿Qué haces?',
    options: [['stop', 'Cerrar el mensaje, no ingresar datos y avisar a un adulto de confianza'], ['share', 'Introducir tu contraseña de inmediato']],
    answers: ['stop'],
    explanation: '¡Alerta de phishing! Ningún servicio legítimo te pedirá contraseñas por mensajes.'
  },
  context: {
    prompt: 'Vives en una zona fría y tu abrigo se rompió por completo. ¿Comprar un abrigo abrigador es necesidad o deseo?',
    options: [['need', 'Es una Necesidad vital para proteger tu salud del frío'], ['want', 'Siempre es un gusto opcional']],
    answers: ['need'],
    explanation: 'El contexto define la necesidad: protegerse de temperaturas extremas es indispensable para la salud.'
  }
};

function renderScenario() {
  const scKey = document.getElementById('scenario-type')?.value;
  const sc = scenarioData[scKey];
  const ansSel = document.getElementById('scenario-answer');
  const pBox = document.getElementById('scenario-prompt');
  const fBox = document.getElementById('scenario-feedback');
  if (!sc || !ansSel || !pBox) return;

  pBox.innerText = sc.prompt;
  ansSel.innerHTML = sc.options.map(([val, lbl]) => `<option value="${val}">${lbl}</option>`).join('');
  if (fBox) fBox.innerText = '';
}

// --- 12. RESPALDO Y EXPORTACIÓN/IMPORTACIÓN DE DATOS (JSON) ---
function exportSaveData() {
  if (window.AF && window.AF.saveSystem && window.AF.saveSystem.exportSaveData) {
    window.AF.saveSystem.exportSaveData();
    return;
  }
  saveState();
  const data = {
    app: 'AventuraFinanciera',
    version: gameState.saveVersion,
    exportDate: new Date().toISOString(),
    gameState,
    dailyChallenge,
    playerName
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Aventura_Financiera_${playerName}_${getTodayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 1500);
}

function importSaveData(event) {
  if (window.AF && window.AF.saveSystem && window.AF.saveSystem.importSaveData) {
    window.AF.saveSystem.importSaveData(event);
    return;
  }
  const file = event.target?.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.app === 'AventuraFinanciera' && data.gameState) {
        Object.assign(gameState, data.gameState);
        if (data.dailyChallenge) dailyChallenge = { ...dailyChallenge, ...data.dailyChallenge };
        if (data.playerName) playerName = data.playerName;
        saveState();
        alert('¡Partida restaurada con éxito!');
        window.location.reload();
      } else {
        alert('El archivo no parece ser una copia de seguridad válida de Aventura Financiera.');
      }
    } catch (err) {
      alert('Error al leer el archivo de copia de seguridad.');
    }
  };
  reader.readAsText(file);
}

// --- 13. CAMBIO DE TEMA CLARO / OSCURO ---
function setTheme(theme) {
  const btn = document.getElementById('btn-theme');
  if (theme === 'dark') {
    document.body.classList.add('dark-theme');
    localStorage.setItem('theme', 'dark');
    if (btn) btn.innerText = '☀️ Tema claro';
  } else {
    document.body.classList.remove('dark-theme');
    localStorage.setItem('theme', 'light');
    if (btn) btn.innerText = '🌙 Tema oscuro';
  }
}

// --- 14. INICIALIZACIÓN DE EVENTOS AL CARGAR EL DOM ---
window.addEventListener('DOMContentLoaded', () => {
  // Tema guardado
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) setTheme(savedTheme);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
  else setTheme('light');

  const btnTheme = document.getElementById('btn-theme');
  if (btnTheme) {
    btnTheme.onclick = () => {
      setTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark');
    };
  }

  // Generar burbujas animadas de fondo
  const bubbleBg = document.querySelector('.bubble-bg');
  if (bubbleBg) {
    for (let i = 0; i < 20; i++) {
      const b = document.createElement('div');
      b.className = 'bubble';
      const sz = 20 + Math.random() * 50;
      b.style.width = `${sz}px`;
      b.style.height = `${sz}px`;
      b.style.left = `${Math.random() * 100}vw`;
      b.style.animationDuration = `${10 + Math.random() * 12}s`;
      b.style.animationDelay = `${Math.random() * 10}s`;
      bubbleBg.appendChild(b);
    }
  }

  // Cargar estado guardado
  loadState();

  // Control de Menú Desplegable
  const menuBtn = document.getElementById('btn-menu');
  const menuPanel = document.getElementById('header-menu-panel');
  if (menuBtn && menuPanel) {
    menuBtn.onclick = () => {
      const isHidden = menuPanel.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    };
  }

  // Botón Comenzar en Home (siempre inicia en Modo Estándar original)
  const btnStart = document.getElementById('btn-start');
  if (btnStart) {
    btnStart.onclick = () => {
      if (window.AF?.ruralMode?.enterStandardAdventure) {
        window.AF.ruralMode.enterStandardAdventure('screen-intro');
      } else {
        showScreen('screen-intro');
      }
      getAudioContext();
    };
  }

  // Botón Intro Siguiente (Pasos simplificados + Temporizador de lectura obligatorio)
  const btnIntroNext = document.getElementById('btn-intro-next');
  const introInput = document.getElementById('intro-text');
  const tutCard = document.getElementById('intro-tutorial-card');
  let introTutorialIdx = 0;
  let tutorialStepTimer = null;

  const introSteps = [
    {
      title: 'Ahorro - Metas',
      text: 'Guarda una parte de tus monedas en tu alcancía antes de gastar y alcanza tus metas paso a paso.',
      points: [
        '🐷 Págate primero: reserva siempre para tu alcancía.',
        '🎯 Divide metas grandes en pequeños pasos semanales.'
      ]
    },
    {
      title: 'Presupuesto - Explora',
      text: 'Diferencia necesidades de deseos (50/30/20), compara precios y explora los 5 mundos financieros.',
      points: [
        '⚖️ Prioriza lo indispensable sin gastar más de lo que tienes.',
        '🗺️ Supera retos, colecciona cartas, mascotas y diplomas.'
      ]
    }
  ];

  function startTutorialStepReadingTimer(isLastStep) {
    if (tutorialStepTimer) {
      clearInterval(tutorialStepTimer);
      tutorialStepTimer = null;
    }

    const nextStepBtn = document.getElementById('btn-tutorial-next');
    const startMapBtn = document.getElementById('btn-intro-start');
    const timerMsg = document.getElementById('tutorial-timer-msg');

    if (nextStepBtn) nextStepBtn.classList.add('hidden');
    if (startMapBtn) startMapBtn.classList.add('hidden');

    let secondsLeft = 3;
    if (timerMsg) {
      timerMsg.innerText = `⏱️ Tiempo de lectura: ${secondsLeft} s...`;
      timerMsg.classList.remove('hidden');
    }

    tutorialStepTimer = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0) {
        if (timerMsg) timerMsg.innerText = `⏱️ Tiempo de lectura: ${secondsLeft} s...`;
      } else {
        clearInterval(tutorialStepTimer);
        tutorialStepTimer = null;
        if (timerMsg) timerMsg.innerText = '✅ ¡Listo! Ya puedes avanzar al siguiente paso.';
        if (nextStepBtn) {
          nextStepBtn.innerText = isLastStep ? 'Siguiente paso: ¡Entrar al Mapa! 🗺️' : 'Siguiente paso ➔';
          nextStepBtn.classList.remove('hidden');
        }
      }
    }, 1000);
  }

  if (btnIntroNext) {
    btnIntroNext.onclick = () => {
      playerName = introInput?.value.trim().slice(0, 16) || 'amigo';
      window.AF.playerName = playerName;
      window.playerName = playerName;
      localStorage.setItem('playerName', playerName);
      document.getElementById('player-name-chip').innerText = playerName;
      if (introInput) introInput.disabled = true;
      btnIntroNext.classList.add('hidden');
      tutCard.classList.remove('hidden');
      introTutorialIdx = 0;

      const renderTut = () => {
        const s = introSteps[introTutorialIdx];
        document.getElementById('tutorial-badge').innerText = `Paso ${introTutorialIdx + 1}/${introSteps.length}`;
        document.getElementById('tutorial-title').innerText = s.title;
        document.getElementById('tutorial-text').innerText = s.text;
        const pointsUl = document.getElementById('tutorial-points');
        if (pointsUl) {
          pointsUl.innerHTML = (s.points || []).map(pt => `<li>${pt}</li>`).join('');
        }
        document.getElementById('tutorial-dots').innerHTML = introSteps.map((_, i) => `
          <span class="tutorial-dot ${i === introTutorialIdx ? 'active' : ''}"></span>
        `).join('');

        startTutorialStepReadingTimer(introTutorialIdx === introSteps.length - 1);
      };
      renderTut();

      document.getElementById('btn-tutorial-next').onclick = () => {
        if (introTutorialIdx < introSteps.length - 1) {
          introTutorialIdx++;
          renderTut();
        } else {
          showScreen('screen-map');
        }
      };
    };
  }

  document.getElementById('btn-intro-start')?.addEventListener('click', () => {
    showScreen('screen-map');
  });

  document.getElementById('btn-intro-back')?.addEventListener('click', () => {
    showScreen('screen-home');
  });

  // Interacción de Islas en el Mapa
  document.querySelectorAll('.level-btn').forEach(btn => {
    btn.onclick = () => {
      const lvl = parseInt(btn.dataset.level, 10);
      if (lvl <= gameState.unlockedLevel || gameState.completedLevels.includes(lvl)) {
        openIslandModal(lvl);
      }
    };
  });

  document.getElementById('btn-island-modal-close')?.addEventListener('click', closeIslandModal);

  // Botones de Audio en Header
  const btnMus = document.getElementById('btn-music');
  if (btnMus) {
    const curState = (window.AF && window.AF.gameState) ? window.AF.gameState : gameState;
    musicEnabled = Boolean(curState.settings?.music);
    btnMus.innerText = musicEnabled ? '🎵 Música ON' : '🔇 Música OFF';
    btnMus.onclick = () => {
      const st = (window.AF && window.AF.gameState) ? window.AF.gameState : gameState;
      st.settings = st.settings || {};
      musicEnabled = !Boolean(st.settings.music);
      st.settings.music = musicEnabled;
      gameState.settings.music = musicEnabled;
      btnMus.innerText = musicEnabled ? '🎵 Música ON' : '🔇 Música OFF';
      btnMus.setAttribute('aria-pressed', String(musicEnabled));
      if (window.AF && window.AF.saveState) window.AF.saveState();
      else saveState();
      if (musicEnabled) startBackgroundMusic();
      else stopBackgroundMusic();
      updateMusicUI();
    };
  }

  const btnEff = document.getElementById('btn-effects');
  if (btnEff) {
    btnEff.innerText = effectsEnabled ? '🔔 Efectos ON' : '🔕 Efectos OFF';
    btnEff.onclick = () => {
      effectsEnabled = !effectsEnabled;
      gameState.settings.effects = effectsEnabled;
      btnEff.innerText = effectsEnabled ? '🔔 Efectos ON' : '🔕 Efectos OFF';
      saveState();
    };
  }

  const volSlider = document.getElementById('volume-slider');
  const volDisp = document.getElementById('volume-display');
  if (volSlider) {
    volSlider.value = gameState.settings?.musicVolume ?? 0.35;
    if (volDisp) volDisp.innerText = `${Math.round(volSlider.value * 100)}%`;
    volSlider.oninput = () => {
      gameState.settings.musicVolume = Number(volSlider.value);
      if (volDisp) volDisp.innerText = `${Math.round(volSlider.value * 100)}%`;
      saveState();
    };
  }

  const btnVoz = document.getElementById('btn-voice');
  if (btnVoz) {
    btnVoz.innerText = voiceEnabled ? '🗣️ Voz ON' : '🔇 Voz OFF';
    btnVoz.onclick = () => {
      voiceEnabled = !voiceEnabled;
      gameState.settings.voice = voiceEnabled;
      btnVoz.innerText = voiceEnabled ? '🗣️ Voz ON' : '🔇 Voz OFF';
      saveState();
      if (!voiceEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }

  const btnSpd = document.getElementById('btn-speed');
  if (btnSpd) {
    window.speedChallengesEnabled = speedChallengesEnabled;
    btnSpd.innerText = speedChallengesEnabled ? '⏱️ Retos rápidos ON' : '⏱️ Sin tiempo';
    btnSpd.onclick = () => {
      speedChallengesEnabled = !speedChallengesEnabled;
      window.speedChallengesEnabled = speedChallengesEnabled;
      gameState.settings.speedChallenges = speedChallengesEnabled;
      btnSpd.innerText = speedChallengesEnabled ? '⏱️ Retos rápidos ON' : '⏱️ Sin tiempo';
      saveState();
    };
  }

  // Modo accesible (delegado al motor integral js/accessibility.js cuando está disponible)
  const btnAcc = document.getElementById('btn-accessibility');
  if (btnAcc && !window.AF?.accessibility) {
    if (gameState.settings?.accessible) {
      accessibilityMode = true;
      btnAcc.setAttribute('aria-pressed', 'true');
      btnAcc.classList.add('active');
      btnAcc.innerText = '🦮 Modo accesible ACTIVADO';
    }
    btnAcc.onclick = () => {
      accessibilityMode = !accessibilityMode;
      btnAcc.setAttribute('aria-pressed', String(accessibilityMode));
      btnAcc.classList.toggle('active', accessibilityMode);
      btnAcc.innerText = accessibilityMode ? '🦮 Modo accesible ACTIVADO' : '🦮 Modo accesible';
      if (accessibilityMode) {
        voiceEnabled = true;
        gameState.settings.voice = true;
        speakText('Modo accesible activado.');
      } else {
        speakText('Modo accesible desactivado.');
      }
      gameState.settings.accessible = accessibilityMode;
      saveState();
    };
  }

  // Lectura por voz legacy (solo si el motor integral js/accessibility.js no está cargado)
  let speechDebounceTimer = null;
  let lastSpokenElement = null;

  document.addEventListener('mouseover', (e) => {
    if (window.AF?.accessibility) return;
    if (!accessibilityMode || !voiceEnabled) return;

    const target = e.target.closest('button, [role="button"], a.btn, .level-btn, .store-card, .album-card-slot, .summary-chip, .vocab-card, input, select');
    if (!target || target === lastSpokenElement || target.id === 'btn-accessibility') return;

    clearTimeout(speechDebounceTimer);
    speechDebounceTimer = setTimeout(() => {
      lastSpokenElement = target;

      let label = target.getAttribute('aria-label') || target.getAttribute('data-speech') || target.title || '';
      if (!label) {
        if (target.classList.contains('level-btn')) {
          const islandName = target.querySelector('.island-name')?.innerText || '';
          const status = target.querySelector('.island-status-pill')?.innerText || '';
          const lvl = target.dataset.level || '';
          label = `Isla ${lvl}: ${islandName}. ${status}`;
        } else {
          label = target.innerText || target.textContent || '';
        }
      }

      if (!label && target.querySelector('img')) {
        label = target.querySelector('img').getAttribute('alt') || 'Elemento interactivo';
      }

      label = label.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ')
                   .replace(/\s+/g, ' ')
                   .trim();

      if (!label) return;

      if (target.tagName.toLowerCase() === 'button' || target.getAttribute('role') === 'button') {
        if (!label.toLowerCase().startsWith('botón')) {
          speakText(`Botón: ${label}`);
        } else {
          speakText(label);
        }
      } else {
        speakText(label);
      }
    }, 180);
  }, true);

  document.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget || !e.relatedTarget.closest('button, [role="button"], a.btn, .level-btn, .store-card')) {
      clearTimeout(speechDebounceTimer);
      lastSpokenElement = null;
    }
  }, true);

  document.addEventListener('focusin', (e) => {
    if (!accessibilityMode || !voiceEnabled) return;
    const target = e.target.closest('button, [role="button"], a.btn, .level-btn, input, select');
    if (!target || target === lastSpokenElement || target.id === 'btn-accessibility') return;

    lastSpokenElement = target;
    let label = target.getAttribute('aria-label') || target.innerText || target.placeholder || '';
    label = label.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ').replace(/\s+/g, ' ').trim();
    if (label) speakText(`Enfocado: ${label}`);
  }, true);

  // Reiniciar Progreso
  document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
    if (confirm('¿Estás seguro de que deseas reiniciar tu progreso en este dispositivo? Esta acción no se puede deshacer.')) {
      localStorage.clear();
      window.location.reload();
    }
  });

  // Misiones NPC
  document.getElementById('btn-toggle-missions')?.addEventListener('click', () => {
    const p = document.getElementById('missions-panel');
    if (p) p.classList.toggle('hidden');
  });

  document.getElementById('btn-npc-neighbor')?.addEventListener('click', () => {
    currentQuest = 'neighbor';
    saveState();
    updateMissionButtons();
    const nm = gameState.dailyMissions?.neighbor;
    speakText(`Misión del Vecino activada: ${nm?.text}`);
  });

  document.getElementById('btn-npc-teacher')?.addEventListener('click', () => {
    currentQuest = 'teacher';
    saveState();
    updateMissionButtons();
    const tm = gameState.dailyMissions?.teacher;
    speakText(`Misión del Maestro activada: ${tm?.text}`);
  });

  // Tienda y Pestañas (Delegación al sistema modular de tienda)
  document.querySelectorAll('.store-tab').forEach(tab => {
    tab.onclick = () => {
      const cat = tab.dataset.tab || 'all';
      if (window._useModularSystem && window.AF && window.AF.shop && window.AF.shop.setCategory) {
        window.AF.shop.setCategory(cat);
      } else {
        document.querySelectorAll('.store-tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-pressed', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-pressed', 'true');

        document.querySelectorAll('.store-item-card, .store-pack-card').forEach(item => {
          const iCat = item.dataset.category || item.querySelector('[data-category]')?.dataset.category;
          item.style.display = (cat === 'all' || cat === iCat) ? '' : 'none';
        });
      }
    };
  });

  document.querySelectorAll('.store-item').forEach(btn => {
    btn.onclick = () => {
      const cost = parseInt(btn.dataset.cost, 10);
      const rew = btn.dataset.reward;
      buyItem(rew, cost);
    };
  });

  document.querySelectorAll('.pack-info-btn').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      showPackProbabilities(btn.dataset.pack || 'basic');
    };
  });

  document.getElementById('pack-info-close')?.addEventListener('click', hidePackProbabilities);

  // Modal Confirmar Compra
  document.getElementById('btn-buy-confirm-yes')?.addEventListener('click', () => {
    if (pendingPurchase) {
      executePurchase(pendingPurchase.reward, pendingPurchase.cost);
      pendingPurchase = null;
    }
    document.getElementById('buy-confirm-modal')?.classList.add('hidden');
  });

  document.getElementById('btn-buy-confirm-cancel')?.addEventListener('click', () => {
    pendingPurchase = null;
    document.getElementById('buy-confirm-modal')?.classList.add('hidden');
  });

  // Laboratorio de Presupuesto
  ['budget-spending', 'budget-saving', 'budget-goal'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      const s = Math.max(0, Number(document.getElementById('budget-spending')?.value) || 0);
      const a = Math.max(0, Number(document.getElementById('budget-saving')?.value) || 0);
      const g = Math.max(0, Number(document.getElementById('budget-goal')?.value) || 0);
      gameState.budgetPlan = { spending: s, saving: a, goal: g };
      updateBudgetUI();
    });
  });

  document.getElementById('btn-budget-confirm')?.addEventListener('click', () => {
    const s = Number(document.getElementById('budget-spending')?.value) || 0;
    const a = Number(document.getElementById('budget-saving')?.value) || 0;
    const g = Number(document.getElementById('budget-goal')?.value) || 0;
    if (s + a + g > 100) {
      alert('Tu plan supera las 100 monedas. Ajusta los gastos para no crear deudas.');
      return;
    }
    gameState.budgetPlan = { spending: s, saving: a, goal: g };
    saveState();
    playCorrect();
    const fb = document.getElementById('budget-feedback');
    if (fb) fb.innerText = '¡Plan de presupuesto guardado exitosamente!';
  });

  document.getElementById('scenario-type')?.addEventListener('change', renderScenario);
  document.getElementById('btn-scenario-check')?.addEventListener('click', () => {
    const scKey = document.getElementById('scenario-type')?.value;
    const sc = scenarioData[scKey];
    const ans = document.getElementById('scenario-answer')?.value;
    const fb = document.getElementById('scenario-feedback');
    if (!sc || !fb) return;

    if (sc.answers.includes(ans)) {
      fb.style.color = 'var(--green-success)';
      fb.innerText = `¡Excelente decisión! ${sc.explanation}`;
      playCorrect();
    } else {
      fb.style.color = 'var(--red-error)';
      fb.innerText = `Revisa tu estrategia: ${sc.explanation}`;
      playWrong();
    }
  });
  renderScenario();

  // Aportes a Meta de Ahorro
  document.getElementById('btn-savings-add')?.addEventListener('click', () => {
    const amount = Math.floor(Number(document.getElementById('savings-contribution')?.value) || 0);
    const fb = document.getElementById('savings-feedback');
    if (amount <= 0) {
      if (fb) fb.innerText = 'Ingresa una cantidad mayor a cero.';
      return;
    }
    if (amount > gameState.coins) {
      if (fb) fb.innerText = `Tu saldo actual es de ${gameState.coins} monedas. ¡Gana más en las islas!`;
      playWrong();
      return;
    }

    const goal = gameState.savingsGoal;
    const add = Math.min(amount, goal.target - goal.progress);
    goal.progress += add;
    gameState.coins -= add;
    recordTransaction('spent', add, 'Aporte a tu meta de ahorro');
    saveState();
    updateUI();
    playCoinSound();

    if (fb) {
      fb.innerText = goal.progress >= goal.target
        ? '🎉 ¡Felicidades! Has completado tu meta de ahorro.'
        : `Aportaste $${add} monedas. Faltan $${goal.target - goal.progress} para tu objetivo.`;
    }
  });

  // Botón Repetir Instrucciones
  document.getElementById('btn-repeat-game-instructions')?.addEventListener('click', () => {
    const title = document.getElementById('game-title')?.innerText || '';
    const inst = document.getElementById('game-instructions')?.innerText || '';
    speakText(`${title}. ${inst}`);
  });

  // Enlaces de Menú
  document.getElementById('btn-info')?.addEventListener('click', () => showScreen('screen-info'));
  document.getElementById('btn-store')?.addEventListener('click', () => showScreen('screen-store'));
  document.getElementById('btn-cards-menu')?.addEventListener('click', () => showScreen('screen-cards'));
  document.getElementById('btn-pet-menu')?.addEventListener('click', () => showScreen('screen-pet'));
  document.getElementById('btn-budget-menu')?.addEventListener('click', () => showScreen('screen-budget'));
  document.getElementById('btn-vocabulary')?.addEventListener('click', () => showScreen('screen-vocabulary'));
  document.getElementById('btn-profile-menu')?.addEventListener('click', () => showScreen('screen-profile'));
  document.getElementById('btn-music-menu')?.addEventListener('click', () => showScreen('screen-music'));
  document.getElementById('btn-back-map')?.addEventListener('click', () => showScreen('screen-map'));
  document.getElementById('btn-header-map')?.addEventListener('click', () => showScreen('screen-map'));

  // Delegación de clic para botón de mapa en el encabezado
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target) return;
    if (target.closest && target.closest('#btn-header-map')) {
      e.preventDefault();
      winPending = false;
      showScreen('screen-map');
    }
  });

  // Desafío Diario
  const btnChall = document.getElementById('btn-challenge-start');
  if (btnChall) {
    btnChall.onclick = () => {
      if (dailyChallenge.active && !dailyChallenge.completed) {
        startGame(dailyChallenge.level);
      }
    };
  }
});

// Desafío Diario Iniciación
function initDailyChallenge() {
  const cText = document.getElementById('challenge-text');
  const startBtn = document.getElementById('btn-challenge-start');
  showScreen('screen-challenge');

  if (dailyChallenge.completed) {
    if (cText) cText.innerText = '¡Ya completaste el desafío de hoy! Mañana habrá uno nuevo esperando por ti.';
    if (startBtn) startBtn.disabled = true;
    return;
  }

  const possibleLevels = Math.max(1, Math.min(gameState.unlockedLevel, totalLevels - 1));
  dailyChallenge.date = getTodayKey();
  dailyChallenge.active = true;
  dailyChallenge.level = Math.floor(Math.random() * possibleLevels) + 1;
  dailyChallenge.errors = 0;
  dailyChallenge.maxErrors = 2;
  dailyChallenge.reward = 140;

  if (cText) {
    cText.innerText = `Reto: Supera la Isla ${dailyChallenge.level} con un máximo de ${dailyChallenge.maxErrors} errores. ¡Recompensa de +${dailyChallenge.reward} monedas!`;
  }
  if (startBtn) startBtn.disabled = false;

  saveState();
  speakText(`Desafío diario en Isla ${dailyChallenge.level}. Tienes máximo 2 errores permitidos.`);
}

window.updateProfileUI = updateProfileUI;
window.updatePetUI = updatePetUI;
window.updateMusicUI = updateMusicUI;
window.updateBudgetUI = (window.AF && window.AF.renderBudgetLab) ? window.AF.renderBudgetLab : updateBudgetUI;
window.updateMissionButtons = updateMissionButtons;

// Las declaraciones globales de este script clásico pueden reemplazar las del motor modular.
if (window._useModularSystem && window.AF && window.AF.main) {
  const main = window.AF.main;
  window.showScreen = main.showScreen;
  window.showLesson = main.showLesson;
  window.startGame = main.showLesson ? main.startGame : startGame;
  window.loadLevel = main.loadLevel;
  window.win = main.win;
  window.showFeedback = main.showFeedback;
  window.handleIncorrect = main.handleIncorrect;
  window.updateUI = main.updateUI;
}

window.AF.syncLegacySession = () => {
  if (window.AF.dailyChallenge) {
    dailyChallenge = { ...dailyChallenge, ...window.AF.dailyChallenge };
  }
  currentQuest = window.AF.currentQuest || null;
  playerName = window.AF.playerName || playerName;
};
