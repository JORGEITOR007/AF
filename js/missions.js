/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MISSIONS & EVENTS (TABLERO DE MISIONES Y EVENTOS)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const weeklyMissionsPool = [
    { id: 'w1', title: 'Gran Ahorrador Semanal', desc: 'Acumula al menos 200 monedas en tus actividades.', target: 200, type: 'coins', reward: 150 },
    { id: 'w2', title: 'Explorador Multimundo', desc: 'Supera 5 niveles en cualquiera de los mundos.', target: 5, type: 'levels', reward: 160 },
    { id: 'w3', title: 'Amigo de los Animales', desc: 'Desbloquea o adopta una nueva mascota compañera.', target: 1, type: 'pet', reward: 120 },
    { id: 'w4', title: 'Arquitecto de la Plaza', desc: 'Coloca al menos 2 decoraciones en Mi Plaza.', target: 2, type: 'decor', reward: 100 }
  ];

  const worldSpecialQuests = [
    { id: 'sq1', worldId: 1, char: 'pig', title: 'El Desafío de Pigcoin', desc: 'Supera la Isla 1 y la Isla 5 sin cometer errores.', reward: 130 },
    { id: 'sq2', worldId: 2, char: 'clara', title: 'La Canasta de Doña Clara', desc: 'Completa las 6 actividades de la Isla del Comercio.', reward: 200 },
    { id: 'sq3', worldId: 3, char: 'mateo', title: 'La Bóveda de Don Mateo', desc: 'Alcanza una meta de ahorro personal de 100 monedas en el Laboratorio.', reward: 220 },
    { id: 'sq4', worldId: 4, char: 'lucas', title: 'El Gran Invento de Jorge', desc: 'Administra con éxito el puesto de jugos en la Fábrica de Inventos.', reward: 250 },
    { id: 'sq5', worldId: 5, char: 'sofia', title: 'El Plan Maestro de Lic. María Paula', desc: 'Gradúate de la Academia Financiera en la Metrópolis.', reward: 350 }
  ];

  const localEvents = [
    {
      id: 'festival_ahorro',
      title: '🌟 Festival del Ahorro',
      status: 'active',
      desc: 'Celebración en la Ciudad del Ahorro: ¡Todas las actividades de metas y presupuesto otorgan +30% de monedas!',
      bonus: '+30% Monedas en Mundo 3'
    },
    {
      id: 'feria_emprendedores',
      title: '🚀 Feria de los Emprendedores',
      status: 'active',
      desc: 'Semana de la creatividad en el Puerto de Oportunidades: Gana Doble XP al calcular costos de producción.',
      bonus: 'Doble XP en Mundo 4'
    },
    {
      id: 'semana_comercio',
      title: '🛍️ Semana del Comercio',
      status: 'upcoming',
      desc: 'Doña Clara organiza descuentos en la tienda: ¡Sobres de cartas y atuendos con rebajas especiales!',
      bonus: 'Descuentos en Tienda'
    },
    {
      id: 'carnaval_monedas',
      title: '🪙 Carnaval de las Monedas',
      status: 'upcoming',
      desc: '¡Las rachas de aciertos multiplican tus ganancias por 2× en todos los mundos!',
      bonus: 'Bono 2× en Rachas'
    },
    {
      id: 'expedicion_inventores',
      title: '🧭 Expedición de los Inventores',
      status: 'upcoming',
      desc: 'Explora rutas secretas entre mundos y desbloquea insignias especiales.',
      bonus: 'Insignias Únicas'
    }
  ];

  let activeMissionTab = 'daily';

  function checkWeeklyMissions() {
    const state = window.AF.gameState;
    const weeklyDone = Array.isArray(state.missions.weeklyDone)
      ? state.missions.weeklyDone
      : (state.missions.weeklyDone = []);
    let updated = false;

    for (const mission of weeklyMissionsPool) {
      if (weeklyDone.includes(mission.id)) continue;

      const completed = mission.type === 'coins'
        ? state.totalCoinsEarned >= mission.target
        : mission.type === 'levels'
          ? state.completedLevels.length >= mission.target
          : mission.type === 'pet'
            ? state.pet.unlockedPets.length > 1
            : mission.type === 'decor'
              ? state.inventory.placedDecorations.filter(Boolean).length >= mission.target
              : false;

      if (!completed) continue;

      weeklyDone.push(mission.id);
      state.coins += mission.reward;
      state.totalCoinsEarned += mission.reward;
      window.AF.economy.recordTransaction('earned', mission.reward, `Misión semanal: ${mission.title}`);
      updated = true;
    }

    if (updated) {
      window.AF.saveState();
      window.updateUI();
    }
  }

  const MILESTONE_CHESTS = [
    { id: 'bronze', need: 1, icon: '🥉', title: 'Cofre de Bronce', rewardCoins: 35,  pack: null },
    { id: 'silver', need: 3, icon: '🥈', title: 'Cofre de Plata',  rewardCoins: 75,  pack: null },
    { id: 'gold',   need: 6, icon: '🥇', title: 'Cofre de Oro',    rewardCoins: 150, pack: 'premium' }
  ];

  function getTotalMissionsCompletedCount() {
    const state = window.AF.gameState || {};
    const m = state.missions || {};
    let count = 0;
    if (m.neighbor) count++;
    if (m.teacher) count++;
    if (Array.isArray(m.weeklyDone)) count += m.weeklyDone.length;
    if (m.worldQuests && typeof m.worldQuests === 'object') {
      count += Object.values(m.worldQuests).filter(Boolean).length;
    }
    return count;
  }

  function claimMilestoneChest(chestId) {
    const state = window.AF.gameState;
    if (!state) return;
    state.missions = state.missions || {};
    state.missions.milestoneChestsClaimed = Array.isArray(state.missions.milestoneChestsClaimed)
      ? state.missions.milestoneChestsClaimed
      : [];
    const chest = MILESTONE_CHESTS.find(c => c.id === chestId);
    if (!chest) return;
    if (state.missions.milestoneChestsClaimed.includes(chestId)) return;
    if (getTotalMissionsCompletedCount() < chest.need) return;

    state.missions.milestoneChestsClaimed.push(chestId);
    state.coins += chest.rewardCoins;
    state.totalCoinsEarned += chest.rewardCoins;
    window.AF.economy?.recordTransaction?.('earned', chest.rewardCoins, `Tablón de Misiones: ${chest.title}`);
    window.AF.audio?.playFanfare?.();
    window.AF.economy?.launchConfetti?.(65);
    window.AF.saveSystem?.saveState?.();
    window.updateUI?.();

    if (chest.pack && window.AF.collections?.openCardPack) {
      setTimeout(() => window.AF.collections.openCardPack(chest.pack), 350);
    }
    renderMissionsScreen();
  }

  function buildQuestBoardHeaderHtml() {
    const state = window.AF.gameState || {};
    const claimed = Array.isArray(state.missions?.milestoneChestsClaimed) ? state.missions.milestoneChestsClaimed : [];
    const done = getTotalMissionsCompletedCount();
    const pct = Math.min(100, Math.round((done / 6) * 100));

    return `
      <div class="ef-quest-board-banner">
        <div class="ef-quest-board-head">
          <strong>🪵 Tablón de Aventuras & Cofres de Hitos</strong>
          <span class="badge-pill" style="background:rgba(254,240,138,0.22);color:#fef08a;border:1.5px solid #facc15;">
            ⭐ ${done} misiones cumplidas
          </span>
        </div>
        <div class="ef-chest-track-wrap">
          <div class="ef-chest-bar-bg">
            <div class="ef-chest-bar-fill" style="width:${pct}%;"></div>
          </div>
          <div class="ef-chests-row">
            ${MILESTONE_CHESTS.map(c => {
              const isOpened = claimed.includes(c.id);
              const isReady = !isOpened && done >= c.need;
              return `
                <button type="button"
                        class="ef-milestone-chest ${isOpened ? 'is-opened' : isReady ? 'is-ready' : ''}"
                        ${isReady ? `onclick="window.AF.missions.claimMilestoneChest('${c.id}')"` : 'disabled'}>
                  <span style="font-size:1.85rem;line-height:1;">${isOpened ? '✅' : isReady ? '🎁' : c.icon}</span>
                  <div>
                    <div style="font-family:var(--font-game);font-size:0.84rem;font-weight:900;">${c.title}</div>
                    <div style="font-size:0.74rem;opacity:0.92;">
                      ${isOpened
                        ? 'Reclamado'
                        : isReady
                          ? `¡Toca! +${c.rewardCoins} 🪙${c.pack ? ' + Sobre' : ''}`
                          : `Meta: ${c.need} misión${c.need > 1 ? 'es' : ''} (+${c.rewardCoins} 🪙)`}
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderMissionsScreen() {
    const container = document.getElementById('missions-tab-content-area');
    if (!container) return;

    checkWeeklyMissions();

    const state = window.AF.gameState;
    const boardHeader = buildQuestBoardHeaderHtml();

    if (activeMissionTab === 'daily') {
      const nm = state.dailyMissions?.neighbor || { text: 'Completa una isla sin errores.', reward: 75 };
      const tm = state.dailyMissions?.teacher || { text: 'Alcanza la meta de ahorro.', reward: 100 };

      container.innerHTML = `
        <div class="missions-list-container">
          <div class="mission-entry-card ${state.missions?.neighbor ? 'completed' : ''}">
            <div class="mission-info-col">
              <div class="mission-avatar-icon">
                <img src="assets/mascots/pig.svg" alt="Vecino">
              </div>
              <div class="mission-details-body">
                <h4>🧑‍🌾 Misión del Vecino Amigo</h4>
                <p>${nm.text}</p>
                <span class="badge-pill">${state.missions?.neighbor ? '¡Completada! ✅' : 'En progreso'}</span>
              </div>
            </div>
            <div class="mission-reward-badge">+${nm.reward} 💰</div>
          </div>

          <div class="mission-entry-card ${state.missions?.teacher ? 'completed' : ''}">
            <div class="mission-info-col">
              <div class="mission-avatar-icon">
                <img src="assets/characters/clara-merchant.svg" alt="Maestro">
              </div>
              <div class="mission-details-body">
                <h4>👩‍🏫 Misión de la Maestra Sabia</h4>
                <p>${tm.text}</p>
                <span class="badge-pill">${state.missions?.teacher ? '¡Completada! ✅' : 'En progreso'}</span>
              </div>
            </div>
            <div class="mission-reward-badge">+${tm.reward} 💰</div>
          </div>
        </div>
      `;
    } else if (activeMissionTab === 'weekly') {
      container.innerHTML = `
        <div class="missions-list-container">
          ${weeklyMissionsPool.map(m => {
            const isDone = state.missions?.weeklyDone?.includes(m.id);
            return `
              <div class="mission-entry-card ${isDone ? 'completed' : ''}">
                <div class="mission-info-col">
                  <div class="mission-avatar-icon">
                    <span style="font-size:36px;">📅</span>
                  </div>
                  <div class="mission-details-body">
                    <h4>${m.title}</h4>
                    <p>${m.desc}</p>
                    <span class="badge-pill">${isDone ? 'Completada ✅' : 'Objetivo Semanal'}</span>
                  </div>
                </div>
                <div class="mission-reward-badge">+${m.reward} 💰</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeMissionTab === 'special') {
      container.innerHTML = `
        <div class="missions-list-container">
          ${worldSpecialQuests.map(q => {
            const isDone = Boolean(state.missions?.worldQuests?.[q.id]);
            const charIcon = q.char === 'clara' ? 'assets/characters/clara-merchant.svg'
              : q.char === 'mateo' ? 'assets/characters/mateo-banker.svg'
              : q.char === 'lucas' ? 'assets/characters/lucas-inventor.svg'
              : q.char === 'sofia' ? 'assets/characters/sofia-architect.svg'
              : 'assets/mascots/pig.svg';

            return `
              <div class="mission-entry-card ${isDone ? 'completed' : ''}">
                <div class="mission-info-col">
                  <div class="mission-avatar-icon">
                    <img src="${charIcon}" alt="${q.title}">
                  </div>
                  <div class="mission-details-body">
                    <h4>${q.title} (Mundo ${q.worldId})</h4>
                    <p>${q.desc}</p>
                    <span class="badge-pill">${isDone ? 'Honor Cumplido 🏆' : 'Misión de Región'}</span>
                  </div>
                </div>
                <div class="mission-reward-badge">+${q.reward} 💰</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeMissionTab === 'events') {
      container.innerHTML = `${boardHeader}
        <div class="events-cards-grid">
          ${localEvents.map(e => `
            <div class="event-banner-card">
              <span class="event-status-pill ${e.status === 'active' ? 'event-active' : 'event-upcoming'}">
                ${e.status === 'active' ? '🔥 Activo Ahora' : '⏳ Próximamente'}
              </span>
              <h4>${e.title}</h4>
              <p style="font-size:0.92rem;color:var(--text-muted);line-height:1.4;">${e.desc}</p>
              <span class="event-bonus-pill">${e.bonus}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      // Asegurar tablero superior si hubo otra pestaña
    }

    if (activeMissionTab !== 'events' && container.innerHTML && !container.innerHTML.includes('ef-quest-board-banner')) {
      container.innerHTML = boardHeader + container.innerHTML;
    }
  }

  function setMissionTab(tab) {
    activeMissionTab = tab;
    document.querySelectorAll('.mission-tab-btn').forEach(b => {
      b.classList.toggle('active', (b.dataset.tab || 'daily') === tab);
    });
    renderMissionsScreen();
  }

  window.AF.missions = {
    renderMissionsScreen,
    setMissionTab,
    claimMilestoneChest,
    recordLevelCompleted: checkWeeklyMissions,
    checkWeeklyMissions
  };

  // Globales para compatibilidad
  window.renderMissionsScreen = renderMissionsScreen;
})();
