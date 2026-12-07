/**
 * ==============================================================================
 * AVENTURA FINANCIERA — GAME STATE (ESTADO GLOBAL DEL VIDEOJUEGO)
 * ==============================================================================
 */

window.AF = window.AF || {};

window.AF.gameState = {
  saveVersion: 3,
  coins: 100,
  xp: 0,
  streak: 0,
  bestStreak: 0,
  totalCoinsEarned: 0,

  // Sistema de Mundos
  activeWorld: 1, // Mundo actualmente visible (1 a 5)
  unlockedWorlds: [1], // Mundos desbloqueados ([1], [1, 2], etc.)
  completedLevels: [], // IDs de niveles completados ([1..11, 201..206, etc.])
  unlockedLevel: 1, // Para compatibilidad con Mundo 1
  islandsCompleted: 0, // Conteo de islas completadas en Mundo 1

  // Progreso en subniveles y monedas de sesión
  levelProgress: {},
  levelCoinTotals: {},

  // Mascotas (10 mascotas en total)
  pet: {
    activePet: 'pig',
    unlockedPets: ['pig'],
    activeDecorations: [],
    growthXp: 0,
    growthByPet: {
      pig: 0, dog: 0, rabbit: 0, fox: 0, cat: 0,
      turtle: 0, raccoon: 0, axolotl: 0, panda: 0, penguin: 0, capybara: 0
    }
  },

  // Inventario y Personalización
  inventory: {
    activeSkin: 'default',
    unlockedSkins: ['default'],
    clothing: {
      hat: null,
      glasses: null,
      backpack: null,
      aura: null,
      bow: null
    },
    ownedDecorations: [], // Artículos de decoración comprados
    placedDecorations: [null, null, null, null, null, null, null, null], // 8 espacios en Mi Plaza
    coinboost: 0,
    glow: false
  },

  // Colección de Cartas (20 cartas + Reto de Trivia del Álbum)
  cards: {
    owned: [],
    dailyQuizDate: '',
    dailyQuizCount: 0
  },

  // Banco de Pigcoin (Interés Compuesto Activo)
  pigcoinBank: {
    balance: 0,
    totalInterestEarned: 0
  },

  // Diálogos de Mentores, Exámenes Finales de Mundo y Estadísticas Pedagógicas
  visitedWorldDialogues: [],
  worldExams: {},
  stats: {
    firstTryWins: []
  },

  // Presupuesto y Metas Personales
  savingsGoal: { target: 100, progress: 0 },
  budgetPlan: { spending: 40, saving: 30, goal: 20 },

  // Música
  music: {
    unlockedTracks: ['calm'],
    activeTrack: 'calm',
    adaptiveMode: true
  },

  // Cofres del Camino 3D, Jefes Pixel-Art Opcionales, Torre de Jefes y Diario Moneda
  pathChestsClaimed: [],
  defeatedBosses: [],
  bossTower: {
    defeatedFloors: [],
    rushCleared: false,
    bestRushSeconds: null
  },
  cupheadWorld: {
    grades: {},
    weapon: 'coin',
    totalParries: 0
  },
  newspaperQuizDate: '',

  // Logros e Insignias
  achievements: {
    complete3: false,
    save500: false,
    buySkin: false,
    master11: false,
    world2Complete: false,
    world3Complete: false,
    world4Complete: false,
    world5Complete: false,
    allPetsAdopted: false,
    plazaDecorated: false
  },

  // Misiones
  missions: {
    neighbor: false,
    teacher: false,
    neighborFailed: false,
    teacherFailed: false,
    weeklyDone: [],
    worldQuests: {}
  },
  dailyMissions: {
    date: '',
    neighbor: null,
    teacher: null,
    clara: null,
    lucas: null
  },

  // Evento Temporal Local Activo
  activeEvent: 'festival_ahorro',

  // Configuración
  settings: {
    voice: true,
    music: false,
    effects: true,
    speedChallenges: true,
    musicVolume: 0.35,
    accessible: false,
    theme: 'light'
  },

  // Historial de transacciones
  transactionHistory: []
};

// Referencia global directa para máxima compatibilidad con código existente
window.gameState = window.AF.gameState;
