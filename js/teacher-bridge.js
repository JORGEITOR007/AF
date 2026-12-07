/**
 * ==============================================================================
 * AVENTURA FINANCIERA — PUENTE EN TIEMPO REAL CON AVENTURA_FINANCIERA_DOCENTES.EXE
 * ==============================================================================
 * Sincroniza automáticamente los 4 perfiles locales hacia el Panel Docente (.exe)
 * y aplica en vivo controles del maestro (Modo Demo Jurado, Modo Rural, Enfoque
 * de Examen, Premios de Monedas, Avisos y Reto de Preguntas del Maestro).
 */

window.AF = window.AF || {};

(function() {
  const DEMO_BACKUP_KEY = 'af_teacher_demo_backup_v1';
  const LAST_CMD_KEY = 'af_teacher_last_cmd_id';
  const LAST_NOTICE_KEY = 'af_teacher_last_notice_id';
  const DIAG_ENABLED_KEY = 'af_teacher_diagnostic_enabled';

  let pushTimer = null;
  let pollTimer = null;
  let demoActive = Boolean(localStorage.getItem(DEMO_BACKUP_KEY));
  let latestConfig = {};
  let hooksInstalled = false;

  function isLocalServer() {
    return window.location.protocol === 'http:' &&
      (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');
  }

  function getSlotKeysLocal(slot) {
    if (slot === 1) {
      return {
        STORAGE_KEY: 'gameState',
        CHALLENGE_KEY: 'dailyChallenge',
        QUEST_KEY: 'currentQuest',
        NAME_KEY: 'playerName'
      };
    }
    const suf = `_slot${slot}`;
    return {
      STORAGE_KEY: 'gameState' + suf,
      CHALLENGE_KEY: 'dailyChallenge' + suf,
      QUEST_KEY: 'currentQuest' + suf,
      NAME_KEY: 'playerName' + suf
    };
  }

  function buildSyncPayload() {
    const activeSlot = window.AF.saveSystem?.getActiveSlot?.() || 1;
    const slots = {};
    for (let s = 1; s <= 4; s++) {
      const k = getSlotKeysLocal(s);
      const rawName = (s === activeSlot && window.AF.playerName) ? window.AF.playerName : localStorage.getItem(k.NAME_KEY);
      let gs = null;
      if (s === activeSlot && window.AF.gameState && !demoActive) {
        gs = window.AF.gameState;
      } else {
        const rawG = localStorage.getItem(k.STORAGE_KEY);
        if (rawG) {
          try { gs = JSON.parse(rawG); } catch (_) {}
        }
      }
      const completed = Array.isArray(gs?.completedLevels) ? gs.completedLevels.length : 0;
      const coins = Number(gs?.coins ?? 100);
      const hasData = Boolean(rawName) || completed > 0 || coins !== 100 || (gs && Object.keys(gs.worldExams || {}).length > 0);
      slots[String(s)] = {
        slot: s,
        hasData,
        playerName: rawName || (hasData ? `Alumno ${s}` : `Espacio ${s}`),
        gameState: gs
      };
    }
    return {
      app: 'AventuraFinanciera',
      updatedAt: new Date().toISOString(),
      activeSlot,
      demoActive,
      slots
    };
  }

  function pushSyncNow() {
    if (!isLocalServer() || demoActive) return;
    try {
      const payload = buildSyncPayload();
      fetch('/api/sync-save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (_) {}
  }

  function schedulePush() {
    if (!isLocalServer() || demoActive) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushTimer = null;
      pushSyncNow();
    }, 350);
  }

  function showTeacherToast(title, body, accent = '#0284c7') {
    document.querySelectorAll('#af-teacher-toast').forEach(el => el.remove());
    const box = document.createElement('div');
    box.id = 'af-teacher-toast';
    box.style.cssText = `
      position: fixed;
      top: 18px;
      right: 18px;
      z-index: 10050;
      max-width: 380px;
      background: linear-gradient(135deg, #071832 0%, #0f294a 100%);
      color: #f8fafc;
      border: 2px solid ${accent};
      border-radius: 16px;
      padding: 13px 16px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
      font-family: 'Segoe UI', system-ui, sans-serif;
      display: flex;
      align-items: center;
      gap: 12px;
      animation: efLessonShellEnter 0.22s ease both;
    `;
    box.innerHTML = `
      <div style="width:42px;height:42px;border-radius:50%;background:#1e3a8a;border:2px solid #facc15;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        <img src="assets/mascots/pig.svg" alt="" width="30" height="30" style="display:block;">
      </div>
      <div style="min-width:0;">
        <div style="font-size:0.72rem;font-weight:900;letter-spacing:0.06em;color:#fde047;text-transform:uppercase;">${title}</div>
        <div style="font-size:0.88rem;line-height:1.35;color:#f1f5f9;margin-top:2px;">${body}</div>
      </div>
    `;
    document.body.appendChild(box);
    setTimeout(() => {
      box.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      box.style.opacity = '0';
      box.style.transform = 'translateY(-8px)';
      setTimeout(() => box.remove(), 360);
    }, 4800);
  }

  function renderDemoBadge(active) {
    let badge = document.getElementById('af-demo-jury-badge');
    if (!active) {
      if (badge) badge.remove();
      return;
    }
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'af-demo-jury-badge';
      badge.style.cssText = `
        position: fixed;
        bottom: 14px;
        right: 14px;
        z-index: 9980;
        background: linear-gradient(135deg, #f59e0b, #dc2626);
        color: #ffffff;
        border: 2px solid #fef08a;
        border-radius: 999px;
        padding: 7px 15px;
        font-family: 'Bahnschrift', 'Segoe UI', sans-serif;
        font-size: 0.78rem;
        font-weight: 900;
        letter-spacing: 0.06em;
        box-shadow: 0 8px 24px rgba(220, 38, 38, 0.45);
        pointer-events: none;
      `;
      badge.textContent = 'MODO DEMO JURADO ACTIVO · PROGRESO REAL PROTEGIDO';
      document.body.appendChild(badge);
    }
  }

  function refreshAllGameViews() {
    if (window.AF.syncLegacySession) window.AF.syncLegacySession();
    if (typeof window.updateUI === 'function') window.updateUI();
    if (typeof window.renderProfileSlotsUI === 'function') window.renderProfileSlotsUI();
    if (window.AF.mapManager?.renderCurrentWorldMap) window.AF.mapManager.renderCurrentWorldMap();
    if (window.AF.collections?.renderProfileDiplomas) window.AF.collections.renderProfileDiplomas();
    if (window.AF.worldManager?.renderWorldsOverview) window.AF.worldManager.renderWorldsOverview();
  }

  function enableDemoMode() {
    if (demoActive || !window.AF.gameState) return;
    const slot = window.AF.saveSystem?.getActiveSlot?.() || 1;
    const k = getSlotKeysLocal(slot);
    // Guardar copia intacta del progreso real del alumno antes de entrar a Demo
    const backup = {
      slot,
      rawState: localStorage.getItem(k.STORAGE_KEY) || JSON.stringify(window.AF.gameState),
      rawName: localStorage.getItem(k.NAME_KEY) || window.AF.playerName || ''
    };
    localStorage.setItem(DEMO_BACKUP_KEY, JSON.stringify(backup));
    demoActive = true;

    const fallbackLevels = [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
      201, 202, 203, 204, 205, 206,
      301, 302, 303, 304, 305, 306,
      401, 402, 403, 404, 405, 406,
      501, 502, 503, 504, 505, 506
    ];
    const allLevels = window.AF.worldManager?.allLevelsData
      ? Object.keys(window.AF.worldManager.allLevelsData).map(Number).filter(n => !Number.isNaN(n))
      : fallbackLevels;

    const gs = window.AF.gameState;
    gs.coins = Math.max(2500, gs.coins || 0);
    gs.totalCoinsEarned = Math.max(3200, gs.totalCoinsEarned || 0);
    gs.xp = Math.max(1800, gs.xp || 0);
    gs.streak = Math.max(8, gs.streak || 0);
    gs.bestStreak = Math.max(12, gs.bestStreak || 0);
    gs.unlockedWorlds = [1, 2, 3, 4, 5];
    gs.completedLevels = allLevels;
    gs.unlockedLevel = 11;
    gs.islandsCompleted = 11;
    gs.stats = gs.stats || { firstTryWins: [] };
    gs.stats.firstTryWins = allLevels.slice(0, Math.round(allLevels.length * 0.88));
    gs.worldExams = {
      1: { passed: true, score: 10, total: 10, bestScore: 10 },
      2: { passed: true, score: 9, total: 10, bestScore: 9 },
      3: { passed: true, score: 10, total: 10, bestScore: 10 },
      4: { passed: true, score: 9, total: 10, bestScore: 9 },
      5: { passed: true, score: 10, total: 10, bestScore: 10 }
    };
    gs.cupheadWorld = gs.cupheadWorld || {};
    gs.cupheadWorld.grades = { d1: 'A+', d2: 'A', d3: 'A+', d4: 'A', d5: 'A+', d6: 'S', secret: 'S' };
    gs.cupheadWorld.secretCleared = true;
    gs.kart3d = gs.kart3d || {};
    gs.kart3d.trophies = { costa_mercado: 'gold', puente_banco: 'gold', metropolis_noche: 'gold' };
    gs.kart3d.upgrades = { engine: 4, turbo: 4, handling: 4, shield: 3 };
    gs.kart3d.ownedPaints = ['classic', 'gold', 'neon', 'ink'];
    if (gs.pet) {
      gs.pet.unlockedPets = ['pig', 'dog', 'rabbit', 'fox', 'cat', 'turtle', 'raccoon', 'axolotl', 'panda', 'penguin', 'capybara'];
    }
    gs.achievements = gs.achievements || {};
    Object.keys(gs.achievements).forEach(ak => { gs.achievements[ak] = true; });

    renderDemoBadge(true);
    refreshAllGameViews();
    showTeacherToast('Modo Demo para Jurado', 'Todos los mundos, diplomas, Isla Tinta y Kart 3D desbloqueados temporalmente. Tu progreso real está protegido.', '#f59e0b');
  }

  function disableDemoMode() {
    if (!demoActive) return;
    try {
      const rawBak = localStorage.getItem(DEMO_BACKUP_KEY);
      if (rawBak) {
        const bak = JSON.parse(rawBak);
        const k = getSlotKeysLocal(bak.slot || 1);
        if (bak.rawState) localStorage.setItem(k.STORAGE_KEY, bak.rawState);
        if (bak.rawName) localStorage.setItem(k.NAME_KEY, bak.rawName);
      }
    } catch (_) {}
    localStorage.removeItem(DEMO_BACKUP_KEY);
    demoActive = false;
    renderDemoBadge(false);
    window.AF.saveSystem?.loadState?.();
    refreshAllGameViews();
    pushSyncNow();
    showTeacherToast('Modo Demo Finalizado', 'Se restauró intacto el progreso real de los alumnos.', '#22c55e');
  }

  function applyPendingCommands(commands) {
    if (!Array.isArray(commands) || commands.length === 0) return;
    let lastId = Number(localStorage.getItem(LAST_CMD_KEY) || 0);
    let executed = false;
    const activeSlot = window.AF.saveSystem?.getActiveSlot?.() || 1;

    commands.forEach(cmd => {
      const cid = Number(cmd?.id || 0);
      if (!cid || cid <= lastId) return;
      lastId = cid;
      executed = true;

      if (cmd.type === 'grant_coins') {
        const amt = Math.max(1, Math.min(5000, Number(cmd.amount) || 50));
        const target = Number(cmd.slot) || activeSlot;
        if (target === activeSlot && window.AF.gameState && !demoActive) {
          window.AF.gameState.coins = (window.AF.gameState.coins || 0) + amt;
          window.AF.gameState.totalCoinsEarned = (window.AF.gameState.totalCoinsEarned || 0) + amt;
          window.AF.economy?.recordTransaction?.('earned', amt, cmd.reason || 'Premio del Maestro en clase');
          window.AF.saveSystem?.saveState?.();
          refreshAllGameViews();
          showTeacherToast('Premio del Maestro', `Recibiste +${amt} monedas por tu esfuerzo en clase.`, '#facc15');
        } else {
          const k = getSlotKeysLocal(target);
          const raw = localStorage.getItem(k.STORAGE_KEY);
          if (raw) {
            try {
              const obj = JSON.parse(raw);
              obj.coins = (Number(obj.coins) || 0) + amt;
              obj.totalCoinsEarned = (Number(obj.totalCoinsEarned) || 0) + amt;
              localStorage.setItem(k.STORAGE_KEY, JSON.stringify(obj));
            } catch (_) {}
          }
        }
      } else if (cmd.type === 'grant_all') {
        const amt = Math.max(1, Math.min(2000, Number(cmd.amount) || 50));
        for (let s = 1; s <= 4; s++) {
          if (s === activeSlot && window.AF.gameState && !demoActive) {
            window.AF.gameState.coins = (window.AF.gameState.coins || 0) + amt;
            window.AF.gameState.totalCoinsEarned = (window.AF.gameState.totalCoinsEarned || 0) + amt;
          } else {
            const k = getSlotKeysLocal(s);
            const raw = localStorage.getItem(k.STORAGE_KEY);
            if (raw) {
              try {
                const obj = JSON.parse(raw);
                obj.coins = (Number(obj.coins) || 0) + amt;
                obj.totalCoinsEarned = (Number(obj.totalCoinsEarned) || 0) + amt;
                localStorage.setItem(k.STORAGE_KEY, JSON.stringify(obj));
              } catch (_) {}
            }
          }
        }
        window.AF.saveSystem?.saveState?.();
        refreshAllGameViews();
        showTeacherToast('Premio Grupal del Maestro', `Toda la clase recibió +${amt} monedas de bonificación.`, '#facc15');
      } else if (cmd.type === 'rename_slot' && cmd.name) {
        const target = Number(cmd.slot) || activeSlot;
        const cleanName = String(cmd.name).trim().slice(0, 28);
        if (cleanName) {
          const k = getSlotKeysLocal(target);
          localStorage.setItem(k.NAME_KEY, cleanName);
          if (target === activeSlot) {
            window.AF.playerName = cleanName;
            window.playerName = cleanName;
            refreshAllGameViews();
          }
        }
      } else if (cmd.type === 'reset_slot') {
        const target = Number(cmd.slot);
        if (target >= 1 && target <= 4) {
          const k = getSlotKeysLocal(target);
          localStorage.removeItem(k.STORAGE_KEY);
          localStorage.removeItem(k.NAME_KEY);
          localStorage.removeItem(k.CHALLENGE_KEY);
          localStorage.removeItem(k.QUEST_KEY);
          if (target === activeSlot && !demoActive) {
            window.AF.playerName = '';
            window.AF.saveSystem?.loadState?.();
            refreshAllGameViews();
          }
        }
      }
    });

    if (executed) {
      localStorage.setItem(LAST_CMD_KEY, String(lastId));
      schedulePush();
    }
  }

  function updateTeacherDiagnosticButton(enabled) {
    const isOn = Boolean(enabled);
    try { localStorage.setItem(DIAG_ENABLED_KEY, isOn ? '1' : '0'); } catch (_) {}
    // El Diagnóstico Pre/Post SOLO aparece dentro del Menú del juego cuando el maestro lo activa (nunca al inicio)
    const container = document.querySelector('#header-menu-panel .menu-category-btns') || document.querySelector('.menu-category-btns');
    let btn = document.getElementById('btn-teacher-diagnostic-menu');
    if (!isOn) {
      if (btn) btn.remove();
      return;
    }
    if (!btn && container) {
      btn = document.createElement('button');
      btn.id = 'btn-teacher-diagnostic-menu';
      btn.type = 'button';
      btn.className = 'menu-svg-btn';
      btn.style.cssText = 'border-color:#38bdf8;background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#ffffff;';
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg><span>📊 Diagnóstico Pre/Post</span>';
      btn.onclick = () => {
        document.getElementById('header-menu-panel')?.classList.add('hidden');
        if (window.AF.adaptive?.openDiagnosticModal) {
          window.AF.adaptive.openDiagnosticModal();
        }
      };
      container.appendChild(btn);
    }
  }

  function updateTeacherQuizButton(questions) {
    const hasQ = Array.isArray(questions) && questions.length > 0;
    const container = document.querySelector('.menu-category-btns');
    let btn = document.getElementById('btn-teacher-quiz-menu');
    if (!hasQ) {
      if (btn) btn.remove();
      return;
    }
    if (!btn && container) {
      btn = document.createElement('button');
      btn.id = 'btn-teacher-quiz-menu';
      btn.type = 'button';
      btn.className = 'menu-svg-btn';
      btn.style.cssText = 'border-color:#facc15;background:linear-gradient(135deg,#071832,#1e3a8a);color:#fef08a;';
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fde047" stroke-width="2.2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>Reto del Maestro</span>';
      btn.onclick = () => openTeacherQuizModal();
      container.appendChild(btn);
    }
  }

  function openTeacherQuizModal() {
    const questions = Array.isArray(latestConfig.customQuestions) ? latestConfig.customQuestions : [];
    if (questions.length === 0) {
      showTeacherToast('Reto del Maestro', 'Aún no hay preguntas personalizadas activas.', '#38bdf8');
      return;
    }
    document.getElementById('af-teacher-quiz-modal')?.remove();
    const overlay = document.createElement('div');
    overlay.id = 'af-teacher-quiz-modal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:10040;background:rgba(4,10,24,0.84);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:18px;';

    let idx = 0;
    let score = 0;
    let locked = false;

    function renderQ() {
      if (idx >= questions.length) {
        const reward = score * 25;
        if (window.AF.gameState && !demoActive) {
          window.AF.gameState.coins = (window.AF.gameState.coins || 0) + reward;
          window.AF.gameState.totalCoinsEarned = (window.AF.gameState.totalCoinsEarned || 0) + reward;
          window.AF.gameState.teacherQuizStats = {
            lastScore: score,
            lastTotal: questions.length,
            attempts: (window.AF.gameState.teacherQuizStats?.attempts || 0) + 1,
            bestPct: Math.max(window.AF.gameState.teacherQuizStats?.bestPct || 0, Math.round((score / questions.length) * 100)),
            date: new Date().toISOString()
          };
          window.AF.economy?.recordTransaction?.('earned', reward, `Reto del Maestro (${score}/${questions.length})`);
          window.AF.saveSystem?.saveState?.();
          refreshAllGameViews();
        }
        overlay.innerHTML = `
          <div style="width:min(540px,95vw);background:linear-gradient(180deg,#0b1e3b,#071429);border:2.5px solid #facc15;border-radius:22px;padding:26px;color:#f8fafc;text-align:center;font-family:'Segoe UI',sans-serif;box-shadow:0 24px 60px rgba(0,0,0,0.75);">
            <div style="font-size:0.76rem;font-weight:900;letter-spacing:0.1em;color:#7dd3fc;">RETO DEL MAESTRO COMPLETADO</div>
            <h2 style="margin:8px 0;font-size:1.7rem;color:#fef08a;">Resultado: ${score} / ${questions.length}</h2>
            <p style="color:#cbd5e1;margin:0 0 18px;">Ganaste <strong style="color:#fde047;">+${reward} monedas</strong> y tu calificación ya se envió al Panel Docente.</p>
            <button type="button" id="tq-close-done" style="padding:11px 26px;border-radius:12px;border:2px solid #bae6fd;background:linear-gradient(135deg,#22c55e,#0ea5e9);color:#fff;font-weight:900;cursor:pointer;">Finalizar</button>
          </div>
        `;
        overlay.querySelector('#tq-close-done').onclick = () => overlay.remove();
        return;
      }

      locked = false;
      const q = questions[idx];
      overlay.innerHTML = `
        <div style="width:min(600px,95vw);background:linear-gradient(180deg,#0b1e3b,#071429);border:2.5px solid #38bdf8;border-radius:22px;padding:24px;color:#f8fafc;font-family:'Segoe UI',sans-serif;box-shadow:0 24px 60px rgba(0,0,0,0.75);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
            <span style="padding:4px 11px;border-radius:999px;background:rgba(56,189,248,0.18);border:1px solid #38bdf8;color:#7dd3fc;font-size:0.74rem;font-weight:800;">RETO DEL MAESTRO · ${q.topic || 'CLASE'}</span>
            <span style="font-size:0.8rem;font-weight:800;color:#fde047;">Pregunta ${idx + 1} de ${questions.length}</span>
          </div>
          <h3 style="margin:0 0 16px;font-size:1.2rem;line-height:1.4;color:#ffffff;">${q.question}</h3>
          <div id="tq-opts" style="display:flex;flex-direction:column;gap:10px;">
            ${(q.options || []).map((opt, oi) => `
              <button type="button" data-oi="${oi}" style="text-align:left;padding:12px 15px;border-radius:12px;background:rgba(15,23,42,0.88);border:2px solid rgba(148,163,184,0.35);color:#f8fafc;font-size:0.95rem;font-weight:700;cursor:pointer;">
                <strong style="color:#fde047;margin-right:8px;">${String.fromCharCode(65 + oi)})</strong> ${opt}
              </button>
            `).join('')}
          </div>
          <div id="tq-fb" style="margin-top:14px;min-height:22px;font-size:0.88rem;"></div>
          <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;">
            <button type="button" id="tq-cancel" style="padding:8px 14px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-weight:700;cursor:pointer;">Salir</button>
            <button type="button" id="tq-next" style="display:none;padding:10px 22px;border-radius:10px;border:2px solid #bae6fd;background:linear-gradient(135deg,#22c55e,#0ea5e9);color:#fff;font-weight:900;cursor:pointer;">Siguiente</button>
          </div>
        </div>
      `;

      overlay.querySelector('#tq-cancel').onclick = () => overlay.remove();
      const nextBtn = overlay.querySelector('#tq-next');
      nextBtn.onclick = () => { idx++; renderQ(); };

      overlay.querySelectorAll('[data-oi]').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          const pick = Number(btn.dataset.oi);
          const ok = pick === Number(q.correctIdx);
          if (ok) score++;
          btn.style.borderColor = ok ? '#4ade80' : '#f87171';
          btn.style.background = ok ? 'rgba(22,163,74,0.32)' : 'rgba(220,38,38,0.32)';
          const rightBtn = overlay.querySelector(`[data-oi="${q.correctIdx}"]`);
          if (rightBtn) rightBtn.style.borderColor = '#4ade80';
          const fb = overlay.querySelector('#tq-fb');
          fb.innerHTML = `<span style="color:${ok ? '#86efac' : '#fca5a5'};font-weight:800;">${ok ? '¡Correcto!' : 'Revisa esta respuesta:'}</span> ${q.explanation || ''}`;
          nextBtn.style.display = 'inline-block';
        };
      });
    }

    renderQ();
    document.body.appendChild(overlay);
  }

  function installClassroomLocks() {
    if (hooksInstalled) return;
    hooksInstalled = true;

    if (typeof window.showScreen === 'function') {
      const origShow = window.showScreen;
      window.showScreen = function(id) {
        if (id === 'screen-kart-3d' && (latestConfig.lockKart3d || latestConfig.lockArcade)) {
          showTeacherToast('Modo Enfoque Activo', 'Pigcoin Kart 3D está pausado temporalmente por el Maestro durante esta clase.', '#f97316');
          return;
        }
        if (id === 'screen-arcade' && latestConfig.lockArcade) {
          showTeacherToast('Modo Enfoque Activo', 'La Sala de Minijuegos está pausada temporalmente por el Maestro.', '#f97316');
          return;
        }
        return origShow.apply(this, arguments);
      };
    }

    if (window.AF.cupheadWorld && typeof window.AF.cupheadWorld.openRetroWorldsMenu === 'function') {
      const origRetro = window.AF.cupheadWorld.openRetroWorldsMenu;
      window.AF.cupheadWorld.openRetroWorldsMenu = function() {
        if (latestConfig.lockRetro16Bit || latestConfig.lockArcade) {
          showTeacherToast('Modo Enfoque Activo', 'Los Mundos 16-Bit están pausados temporalmente por el Maestro durante esta clase.', '#f97316');
          return;
        }
        return origRetro.apply(this, arguments);
      };
    }
  }

  function applyTeacherConfig(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    latestConfig = cfg;

    if (cfg.demoMode && !demoActive) enableDemoMode();
    else if (!cfg.demoMode && demoActive) disableDemoMode();

    if (cfg.ruralMode === 'on' && window.AF.ruralMode?.setRuralMode) {
      if (!window.AF.ruralMode.isRuralMode?.()) window.AF.ruralMode.setRuralMode(true);
    } else if (cfg.ruralMode === 'off' && window.AF.ruralMode?.setRuralMode) {
      if (window.AF.ruralMode.isRuralMode?.()) window.AF.ruralMode.setRuralMode(false);
    }

    updateTeacherQuizButton(cfg.customQuestions);
    updateTeacherDiagnosticButton(Boolean(cfg.diagnosticEnabled));

    if (cfg.notice && cfg.notice.id && cfg.notice.text) {
      const lastN = Number(localStorage.getItem(LAST_NOTICE_KEY) || 0);
      if (Number(cfg.notice.id) > lastN) {
        localStorage.setItem(LAST_NOTICE_KEY, String(cfg.notice.id));
        showTeacherToast('Aviso del Maestro', String(cfg.notice.text), '#38bdf8');
      }
    }

    applyPendingCommands(cfg.commands);
  }

  function pollTeacherConfig() {
    if (!isLocalServer()) return;
    fetch('/api/teacher-config?_=' + Date.now(), { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(cfg => { if (cfg) applyTeacherConfig(cfg); })
      .catch(() => {});
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      installClassroomLocks();
      if (demoActive) renderDemoBadge(true);
      if (localStorage.getItem(DIAG_ENABLED_KEY) === '1') {
        updateTeacherDiagnosticButton(true);
      }
      pushSyncNow();
      pollTeacherConfig();
      if (isLocalServer()) {
        pollTimer = setInterval(pollTeacherConfig, 3500);
      }
    }, 650);
  });

  window.AF.teacherBridge = {
    schedulePush,
    pushSyncNow,
    pollTeacherConfig,
    openTeacherQuizModal,
    setDiagnosticEnabled: updateTeacherDiagnosticButton,
    isDiagnosticEnabled: () => localStorage.getItem(DIAG_ENABLED_KEY) === '1',
    isDemoActive: () => demoActive
  };
})();
