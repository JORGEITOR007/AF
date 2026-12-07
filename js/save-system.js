/**
 * ==============================================================================
 * AVENTURA FINANCIERA — SAVE SYSTEM (PERSISTENCIA Y MIGRACIÓN NO DESTRUCTIVA)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const BASE_STORAGE_KEY = 'gameState';
  const BASE_CHALLENGE_KEY = 'dailyChallenge';
  const BASE_QUEST_KEY = 'currentQuest';
  const BASE_NAME_KEY = 'playerName';
  const PROFILE_SLOT_KEY = 'af_active_profile_slot';

  function getActiveSlot() {
    const raw = Number(localStorage.getItem(PROFILE_SLOT_KEY));
    return (raw >= 1 && raw <= 4) ? raw : 1;
  }

  function getSlotKeys(slot = getActiveSlot()) {
    if (slot === 1) {
      return {
        STORAGE_KEY: BASE_STORAGE_KEY,
        CHALLENGE_KEY: BASE_CHALLENGE_KEY,
        QUEST_KEY: BASE_QUEST_KEY,
        NAME_KEY: BASE_NAME_KEY
      };
    }
    const suffix = `_slot${slot}`;
    return {
      STORAGE_KEY: BASE_STORAGE_KEY + suffix,
      CHALLENGE_KEY: BASE_CHALLENGE_KEY + suffix,
      QUEST_KEY: BASE_QUEST_KEY + suffix,
      NAME_KEY: BASE_NAME_KEY + suffix
    };
  }

  function getTodayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function getDefaultStateTemplate() {
    return {
      saveVersion: 3,
      coins: 100,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      totalCoinsEarned: 100,
      activeWorld: 1,
      unlockedWorlds: [1],
      completedLevels: [],
      unlockedLevel: 1,
      islandsCompleted: 0,
      levelProgress: {},
      levelCoinTotals: {},
      pet: {
        activePet: 'pig',
        unlockedPets: ['pig'],
        activeDecorations: [],
        happiness: 90,
        energy: 95,
        careActions: 0,
        careBonusDate: '',
        roomDecor: ['piggy_gold', 'star_rug', 'rainbow_lamp'],
        growthXp: 0,
        growthByPet: {
          pig: 0, dog: 0, rabbit: 0, fox: 0, cat: 0,
          turtle: 0, raccoon: 0, axolotl: 0, panda: 0, penguin: 0, capybara: 0
        }
      },
      inventory: {
        activeSkin: 'default',
        unlockedSkins: ['default'],
        clothing: { hat: null, glasses: null, backpack: null, aura: null, bow: null },
        ownedDecorations: [],
        placedDecorations: [null, null, null, null, null, null, null, null],
        coinboost: 0,
        glow: false
      },
      cards: {
        owned: [],
        unopenedPacks: { basic: 2, premium: 1, gold: 1 },
        dailyQuizDate: '',
        dailyQuizCount: 0
      },
      pigcoinBank: {
        balance: 0,
        totalInterestEarned: 0
      },
      visitedWorldDialogues: [],
      storyIntroSeen: false,
      seenWorldStories: [],
      reyDeudaDefeated: false,
      worldExams: {},
      stats: {
        firstTryWins: []
      },
      savingsGoal: { target: 100, progress: 0 },
      budgetPlan: { spending: 40, saving: 30, goal: 20 },
      music: { unlockedTracks: ['calm'], activeTrack: 'calm', adaptiveMode: true },
      pathChestsClaimed: [],
      defeatedBosses: [],
      bossTower: { defeatedFloors: [], rushCleared: false, bestRushSeconds: null },
      cupheadWorld: { grades: {}, weapon: 'coin', totalParries: 0 },
      newspaperQuizDate: '',
      achievements: {
        complete3: false, save500: false, buySkin: false, master11: false,
        world2Complete: false, world3Complete: false, world4Complete: false, world5Complete: false,
        allPetsAdopted: false, plazaDecorated: false
      },
      missions: {
        neighbor: false, teacher: false, neighborFailed: false, teacherFailed: false,
        weeklyDone: [], worldQuests: {}
      },
      dailyMissions: { date: '', neighbor: null, teacher: null, clara: null, lucas: null },
      activeEvent: 'festival_ahorro',
      settings: {
        voice: true, music: false, effects: true, speedChallenges: true,
        musicVolume: 0.35, accessible: false, theme: 'light'
      },
      transactionHistory: []
    };
  }

  function saveState() {
    try {
      const { STORAGE_KEY, CHALLENGE_KEY, QUEST_KEY, NAME_KEY } = getSlotKeys();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.AF.gameState));
      if (window.AF.dailyChallenge) {
        localStorage.setItem(CHALLENGE_KEY, JSON.stringify(window.AF.dailyChallenge));
      }
      localStorage.setItem(QUEST_KEY, JSON.stringify(window.AF.currentQuest ?? null));
      if (window.AF.playerName) {
        localStorage.setItem(NAME_KEY, window.AF.playerName);
      }
      if (window.AF.teacherBridge && window.AF.teacherBridge.schedulePush) {
        window.AF.teacherBridge.schedulePush();
      }
    } catch (e) {
      console.warn('Advertencia al guardar partida en localStorage:', e);
    }
  }

  function loadState() {
    try {
      const { STORAGE_KEY, CHALLENGE_KEY, QUEST_KEY, NAME_KEY } = getSlotKeys();
      const savedName = localStorage.getItem(NAME_KEY);
      if (savedName) {
        window.AF.playerName = savedName;
        window.playerName = savedName;
      } else {
        window.AF.playerName = 'amigo';
        window.playerName = 'amigo';
      }

      const rawGame = localStorage.getItem(STORAGE_KEY);
      if (rawGame) {
        const parsed = JSON.parse(rawGame);

        // Fusión defensiva no destructiva
        const state = window.AF.gameState;

        state.saveVersion = 3;
        state.coins = Math.max(0, Number(parsed.coins) || 0);
        state.xp = Math.max(0, Number(parsed.xp) || 0);
        state.streak = Math.max(0, Number(parsed.streak) || 0);
        state.bestStreak = Math.max(0, Number(parsed.bestStreak) || 0);
        state.totalCoinsEarned = Math.max(0, Number(parsed.totalCoinsEarned) || state.coins);

        // Migración de niveles completados (Mundo 1)
        const legacyCompleted = Math.min(11, Math.max(Number(parsed.islandsCompleted) || 0, (Number(parsed.unlockedLevel) || 1) - 1));
        state.completedLevels = Array.isArray(parsed.completedLevels)
          ? [...new Set(parsed.completedLevels.filter(lvl => Number.isInteger(lvl)))]
          : Array.from({ length: legacyCompleted }, (_, i) => i + 1);

        state.islandsCompleted = state.completedLevels.filter(lvl => lvl >= 1 && lvl <= 11).length;

        // Migración y cálculo de mundos desbloqueados
        state.unlockedWorlds = Array.isArray(parsed.unlockedWorlds) ? [...parsed.unlockedWorlds] : [1];
        if (!state.unlockedWorlds.includes(1)) state.unlockedWorlds.push(1);

        // Desbloqueo progresivo si ya terminó Mundo 1 (11 islas)
        if (state.completedLevels.includes(11) && !state.unlockedWorlds.includes(2)) {
          state.unlockedWorlds.push(2);
        }
        // Desbloqueo de Mundo 3 si terminó Mundo 2 (206)
        if (state.completedLevels.includes(206) && !state.unlockedWorlds.includes(3)) {
          state.unlockedWorlds.push(3);
        }
        // Desbloqueo de Mundo 4 si terminó Mundo 3 (306)
        if (state.completedLevels.includes(306) && !state.unlockedWorlds.includes(4)) {
          state.unlockedWorlds.push(4);
        }
        // Desbloqueo de Mundo 5 si terminó Mundo 4 (406)
        if (state.completedLevels.includes(406) && !state.unlockedWorlds.includes(5)) {
          state.unlockedWorlds.push(5);
        }

        state.activeWorld = Number(parsed.activeWorld) || 1;

        // Nivel desbloqueado en Mundo 1
        state.unlockedLevel = 1;
        while (state.completedLevels.includes(state.unlockedLevel) && state.unlockedLevel < 11) {
          state.unlockedLevel++;
        }

        // Subniveles y monedas en curso
        state.levelProgress = parsed.levelProgress || {};
        state.levelCoinTotals = parsed.levelCoinTotals || {};

        // Mascotas (incluyendo felicidad y etapa)
        if (parsed.pet) {
          state.pet = {
            ...state.pet,
            ...parsed.pet,
            happiness: typeof parsed.pet.happiness === 'number' ? Math.max(0, Math.min(100, parsed.pet.happiness)) : 85,
            energy: typeof parsed.pet.energy === 'number' ? Math.max(0, Math.min(100, parsed.pet.energy)) : 92,
            careActions: Number(parsed.pet.careActions) || 0,
            careBonusDate: parsed.pet.careBonusDate || '',
            roomDecor: Array.isArray(parsed.pet.roomDecor) ? [...new Set(parsed.pet.roomDecor)] : ['piggy_gold', 'star_rug', 'rainbow_lamp'],
            unlockedPets: Array.isArray(parsed.pet.unlockedPets) ? [...new Set(parsed.pet.unlockedPets)] : ['pig'],
            activeDecorations: Array.isArray(parsed.pet.activeDecorations) ? [...parsed.pet.activeDecorations] : [],
            growthByPet: {
              ...state.pet.growthByPet,
              ...(parsed.pet.growthByPet || {})
            }
          };
          state.pet.growthXp = state.pet.growthByPet[state.pet.activePet] || 0;
        }

        // Ruleta diaria de Pigcoin
        if (parsed.fortuneWheel && typeof parsed.fortuneWheel === 'object') {
          state.fortuneWheel = { ...parsed.fortuneWheel };
        }

        // Inventario y Ropa
        if (parsed.inventory) {
          state.inventory = {
            ...state.inventory,
            ...parsed.inventory,
            unlockedClothing: Array.isArray(parsed.inventory.unlockedClothing) ? [...new Set(parsed.inventory.unlockedClothing)] : [],
            clothing: {
              ...state.inventory.clothing,
              ...(parsed.inventory.clothing || {})
            },
            ownedDecorations: Array.isArray(parsed.inventory.ownedDecorations) ? parsed.inventory.ownedDecorations : [],
            placedDecorations: Array.isArray(parsed.inventory.placedDecorations) && parsed.inventory.placedDecorations.length === 8
              ? parsed.inventory.placedDecorations
              : [null, null, null, null, null, null, null, null]
          };
        }

        // Cartas y Sobres Holográficos
        if (parsed.cards) {
          const up = parsed.cards.unopenedPacks;
          state.cards = {
            owned: Array.isArray(parsed.cards.owned) ? [...new Set(parsed.cards.owned)] : [],
            unopenedPacks: (up && typeof up === 'object')
              ? {
                  basic: Math.max(0, Number(up.basic) || 0),
                  premium: Math.max(0, Number(up.premium) || 0),
                  gold: Math.max(0, Number(up.gold) || 0)
                }
              : { basic: 2, premium: 1, gold: 1 },
            dailyQuizDate: parsed.cards.dailyQuizDate || '',
            dailyQuizCount: Number(parsed.cards.dailyQuizCount) || 0
          };
        }

        // Banco de Pigcoin
        if (parsed.pigcoinBank) {
          state.pigcoinBank = {
            balance: Math.max(0, Number(parsed.pigcoinBank.balance) || 0),
            totalInterestEarned: Math.max(0, Number(parsed.pigcoinBank.totalInterestEarned) || 0)
          };
        } else {
          state.pigcoinBank = { balance: 0, totalInterestEarned: 0 };
        }

        // Diálogos de Mentores, Exámenes Finales de Mundo y Estadísticas Pedagógicas
        state.visitedWorldDialogues = Array.isArray(parsed.visitedWorldDialogues) ? [...parsed.visitedWorldDialogues] : [];
        state.storyIntroSeen = Boolean(parsed.storyIntroSeen);
        state.seenWorldStories = Array.isArray(parsed.seenWorldStories) ? [...new Set(parsed.seenWorldStories.map(Number))] : [];
        state.reyDeudaDefeated = Boolean(parsed.reyDeudaDefeated);
        state.worldExams = (parsed.worldExams && typeof parsed.worldExams === 'object') ? { ...parsed.worldExams } : {};
        state.stats = {
          firstTryWins: Array.isArray(parsed.stats?.firstTryWins) ? [...new Set(parsed.stats.firstTryWins)] : []
        };

        // Presupuesto y Metas
        if (parsed.savingsGoal) state.savingsGoal = { ...state.savingsGoal, ...parsed.savingsGoal };
        if (parsed.budgetPlan) state.budgetPlan = { ...state.budgetPlan, ...parsed.budgetPlan };
        state.solvedCases = Array.isArray(parsed.solvedCases) ? [...new Set(parsed.solvedCases)] : [];
        state.timeLabSolved = Array.isArray(parsed.timeLabSolved) ? [...new Set(parsed.timeLabSolved)] : [];
        state.vocabMastered = Array.isArray(parsed.vocabMastered) ? [...new Set(parsed.vocabMastered)] : [];
        state.boatColor = parsed.boatColor || 'orange';
        if (parsed.dailyReward && typeof parsed.dailyReward === 'object') {
          state.dailyReward = {
            day: Number(parsed.dailyReward.day) || 0,
            lastClaimDate: parsed.dailyReward.lastClaimDate || ''
          };
        } else {
          state.dailyReward = { day: 0, lastClaimDate: '' };
        }

        // Música
        if (parsed.music) state.music = { adaptiveMode: true, ...state.music, ...parsed.music };
        state.pathChestsClaimed = Array.isArray(parsed.pathChestsClaimed) ? [...new Set(parsed.pathChestsClaimed)] : [];
        state.defeatedBosses = Array.isArray(parsed.defeatedBosses) ? [...new Set(parsed.defeatedBosses)] : [];
        if (parsed.bossTower && typeof parsed.bossTower === 'object') {
          state.bossTower = {
            defeatedFloors: Array.isArray(parsed.bossTower.defeatedFloors) ? [...new Set(parsed.bossTower.defeatedFloors)] : [],
            rushCleared: Boolean(parsed.bossTower.rushCleared),
            bestRushSeconds: Number.isFinite(Number(parsed.bossTower.bestRushSeconds)) && parsed.bossTower.bestRushSeconds !== null
              ? Number(parsed.bossTower.bestRushSeconds)
              : null
          };
        } else {
          state.bossTower = { defeatedFloors: [], rushCleared: false, bestRushSeconds: null };
        }
        if (parsed.cupheadWorld && typeof parsed.cupheadWorld === 'object') {
          state.cupheadWorld = {
            grades: (parsed.cupheadWorld.grades && typeof parsed.cupheadWorld.grades === 'object') ? { ...parsed.cupheadWorld.grades } : {},
            weapon: parsed.cupheadWorld.weapon || 'coin',
            totalParries: Number(parsed.cupheadWorld.totalParries) || 0,
            secretCleared: Boolean(parsed.cupheadWorld.secretCleared)
          };
        } else {
          state.cupheadWorld = { grades: {}, weapon: 'coin', totalParries: 0, secretCleared: false };
        }
        if (parsed.kart3d && typeof parsed.kart3d === 'object') {
          state.kart3d = { ...parsed.kart3d };
        }
        if (parsed.teacherQuizStats && typeof parsed.teacherQuizStats === 'object') {
          state.teacherQuizStats = { ...parsed.teacherQuizStats };
        }
        state.newspaperQuizDate = parsed.newspaperQuizDate || '';

        // Logros
        if (parsed.achievements) state.achievements = { ...state.achievements, ...parsed.achievements };

        // Misiones
        if (parsed.missions) state.missions = { ...state.missions, ...parsed.missions };
        if (parsed.dailyMissions) state.dailyMissions = { ...state.dailyMissions, ...parsed.dailyMissions };

        // Evento temporal
        if (parsed.activeEvent) state.activeEvent = parsed.activeEvent;

        // Configuración
        if (parsed.settings) state.settings = { ...state.settings, ...parsed.settings };

        // Historial
        if (Array.isArray(parsed.transactionHistory)) {
          state.transactionHistory = parsed.transactionHistory;
        }
      } else {
        // Perfil nuevo / vacío: restaurar plantilla limpia
        Object.assign(window.AF.gameState, getDefaultStateTemplate());
      }

      // Desafío Diario
      const rawChallenge = localStorage.getItem(CHALLENGE_KEY);
      if (rawChallenge) {
        window.AF.dailyChallenge = JSON.parse(rawChallenge);
      } else {
        window.AF.dailyChallenge = { date: getTodayKey(), active: false, level: 1, maxErrors: 2, errors: 0, reward: 140, completed: false };
      }
      if (window.AF.dailyChallenge.date !== getTodayKey()) {
        window.AF.dailyChallenge = { date: getTodayKey(), active: false, level: 1, maxErrors: 2, errors: 0, reward: 140, completed: false };
      }
      window.dailyChallenge = window.AF.dailyChallenge;

      // Misión Activa
      const rawQuest = localStorage.getItem(QUEST_KEY);
      if (rawQuest) {
        window.AF.currentQuest = JSON.parse(rawQuest);
        window.currentQuest = window.AF.currentQuest;
      } else {
        window.AF.currentQuest = null;
        window.currentQuest = null;
      }
    } catch (err) {
      console.warn('Error al cargar datos guardados:', err);
    }

    // Sincronizar referencia global
    window.gameState = window.AF.gameState;
  }

  function getProfilesSummary() {
    const active = getActiveSlot();
    const list = [];
    for (let s = 1; s <= 4; s++) {
      const keys = getSlotKeys(s);
      const rawName = localStorage.getItem(keys.NAME_KEY);
      const rawGame = localStorage.getItem(keys.STORAGE_KEY);
      let completedCount = 0;
      let coins = 100;
      let hasData = false;
      if (rawGame) {
        try {
          const parsed = JSON.parse(rawGame);
          completedCount = Array.isArray(parsed.completedLevels) ? parsed.completedLevels.length : 0;
          coins = Number(parsed.coins) || 0;
          hasData = completedCount > 0 || coins !== 100 || Boolean(rawName);
        } catch (e) {}
      }
      list.push({
        slot: s,
        isActive: s === active,
        hasData,
        name: rawName || (hasData ? `Jugador ${s}` : `Espacio ${s}`),
        completedCount,
        coins
      });
    }
    return list;
  }

  function switchProfileSlot(slotNum) {
    const targetSlot = Number(slotNum);
    if (targetSlot < 1 || targetSlot > 4) return;
    document.body.dataset.switchingProfile = '1';
    // Guardar el perfil actual antes de cambiar
    saveState();
    localStorage.setItem(PROFILE_SLOT_KEY, String(targetSlot));
    loadState();
    if (window.AF.syncLegacySession) window.AF.syncLegacySession();
    if (typeof window.updateUI === 'function') window.updateUI();
    if (typeof window.renderProfileSlotsUI === 'function') window.renderProfileSlotsUI();
    if (window.AF.mapManager && window.AF.mapManager.renderCurrentWorldMap) {
      window.AF.mapManager.renderCurrentWorldMap();
    }
    if (window.AF.teacherBridge && window.AF.teacherBridge.schedulePush) {
      window.AF.teacherBridge.schedulePush();
    }
    setTimeout(() => { delete document.body.dataset.switchingProfile; }, 120);
  }

  function showSaveToast(message, isError = false) {
    document.querySelectorAll('#af-save-toast').forEach(el => el.remove());
    const toast = document.createElement('div');
    toast.id = 'af-save-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      background: ${isError ? 'linear-gradient(135deg,#dc2626,#991b1b)' : 'linear-gradient(135deg,#16a34a,#15803d)'};
      color: #ffffff;
      border: 2px solid rgba(255,255,255,0.45);
      border-radius: 18px;
      padding: 13px 22px;
      box-shadow: 0 12px 30px rgba(0,0,0,0.35);
      font-family: var(--font-game);
      font-size: 0.95rem;
      font-weight: 800;
      text-align: center;
      max-width: 92vw;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 320);
    }, 3400);
  }

  function exportSaveData() {
    if (!window.AF.playerName && window.playerName) {
      window.AF.playerName = window.playerName;
    }
    saveState();

    // Capturar también todos los 4 perfiles para que la copia sea 100% completa
    const allSlots = {};
    for (let s = 1; s <= 4; s++) {
      const k = getSlotKeys(s);
      const rawG = localStorage.getItem(k.STORAGE_KEY);
      const rawN = localStorage.getItem(k.NAME_KEY);
      if (rawG || rawN) {
        try {
          allSlots[s] = {
            playerName: rawN || `Jugador ${s}`,
            gameState: rawG ? JSON.parse(rawG) : null,
            dailyChallenge: localStorage.getItem(k.CHALLENGE_KEY) ? JSON.parse(localStorage.getItem(k.CHALLENGE_KEY)) : null,
            currentQuest: localStorage.getItem(k.QUEST_KEY) ? JSON.parse(localStorage.getItem(k.QUEST_KEY)) : null
          };
        } catch (e) {}
      }
    }

    const safeName = (window.AF.playerName || 'Aventurero').replace(/[^a-zA-Z0-9_-]/g, '_');
    const fileName = `Aventura_Financiera_${safeName}_${getTodayKey()}.json`;
    const data = {
      app: 'AventuraFinanciera',
      version: window.AF.gameState.saveVersion || 3,
      exportDate: new Date().toISOString(),
      profileSlot: getActiveSlot(),
      playerName: window.AF.playerName || 'amigo',
      gameState: window.AF.gameState,
      dailyChallenge: window.AF.dailyChallenge,
      currentQuest: window.AF.currentQuest ?? null,
      allSlots
    };

    const jsonText = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 2000);

    showSaveToast(`💾 ¡Progreso de "${window.AF.playerName || 'Aventurero'}" exportado (${fileName})!`);
  }

  function importSaveData(event) {
    const input = event?.target;
    const file = input?.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      try {
        const rawText = String(e.target.result || '').replace(/^\uFEFF/, '').trim();
        const data = JSON.parse(rawText);
        const importedState = (data && data.gameState && typeof data.gameState === 'object')
          ? data.gameState
          : (data && typeof data.coins === 'number' ? data : null);

        if (importedState) {
          // 1. Restaurar otros perfiles si vienen en el respaldo
          if (data.allSlots && typeof data.allSlots === 'object') {
            for (const [slotKey, slotPayload] of Object.entries(data.allSlots)) {
              const sNum = Number(slotKey);
              if (sNum >= 1 && sNum <= 4 && slotPayload && typeof slotPayload === 'object') {
                const sk = getSlotKeys(sNum);
                if (slotPayload.gameState) localStorage.setItem(sk.STORAGE_KEY, JSON.stringify(slotPayload.gameState));
                if (slotPayload.playerName) localStorage.setItem(sk.NAME_KEY, String(slotPayload.playerName));
                if (slotPayload.dailyChallenge) localStorage.setItem(sk.CHALLENGE_KEY, JSON.stringify(slotPayload.dailyChallenge));
                if (slotPayload.currentQuest !== undefined) localStorage.setItem(sk.QUEST_KEY, JSON.stringify(slotPayload.currentQuest));
              }
            }
          }

          // 2. Restaurar en el perfil activo actual
          const { STORAGE_KEY, CHALLENGE_KEY, QUEST_KEY, NAME_KEY } = getSlotKeys();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(importedState));

          if (data.dailyChallenge && typeof data.dailyChallenge === 'object') {
            localStorage.setItem(CHALLENGE_KEY, JSON.stringify(data.dailyChallenge));
          }
          if (data.currentQuest !== undefined) {
            localStorage.setItem(QUEST_KEY, JSON.stringify(data.currentQuest));
          }
          const importedName = data.playerName || importedState.playerName;
          if (importedName) {
            localStorage.setItem(NAME_KEY, String(importedName));
            window.AF.playerName = String(importedName);
            window.playerName = String(importedName);
          }

          // 3. Recargar en memoria y refrescar TODAS las pantallas sin recargar ni cerrar el servidor
          loadState();
          if (window.AF.syncLegacySession) window.AF.syncLegacySession();
          if (window.AF.i18n && window.AF.gameState?.settings?.language) {
            window.AF.i18n.setLanguage(window.AF.gameState.settings.language, false);
          }
          if (window.AF.accessibility?.syncAccessibleUI) {
            window.AF.accessibility.syncAccessibleUI();
          }
          if (typeof window.updateUI === 'function') window.updateUI();
          if (typeof window.renderProfileSlotsUI === 'function') window.renderProfileSlotsUI();
          if (window.AF.mapManager?.renderCurrentWorldMap) window.AF.mapManager.renderCurrentWorldMap();
          if (window.AF.inventory?.renderInventory) window.AF.inventory.renderInventory();
          if (window.AF.shop?.renderStore) window.AF.shop.renderStore();
          if (window.AF.collections?.renderCardAlbum) window.AF.collections.renderCardAlbum();
          if (window.AF.collections?.renderProfileDiplomas) window.AF.collections.renderProfileDiplomas();

          if (window.AF.audio?.playCorrect) window.AF.audio.playCorrect();
          showSaveToast(`✅ ¡Partida de "${window.AF.playerName || 'Aventurero'}" restaurada! (${window.AF.gameState.completedLevels.length} niveles • ${window.AF.gameState.coins} monedas)`);
        } else {
          showSaveToast('❌ El archivo seleccionado no es una copia de seguridad válida.', true);
        }
      } catch (err) {
        console.error('Error al importar partida:', err);
        showSaveToast('❌ Error al leer el archivo .json de copia de seguridad.', true);
      } finally {
        if (input) input.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  window.AF.saveSystem = {
    saveState,
    loadState,
    exportSaveData,
    importSaveData,
    getActiveSlot,
    getProfilesSummary,
    switchProfileSlot
  };
  window.AF.saveState = saveState;
  window.AF.loadState = loadState;
  window.AF.exportSaveData = exportSaveData;
  window.AF.importSaveData = importSaveData;

  // Globales para compatibilidad
  window.saveState = saveState;
  window.loadState = loadState;
  window.exportSaveData = exportSaveData;
  window.importSaveData = importSaveData;
})();
