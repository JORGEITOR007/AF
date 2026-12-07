/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MAP MANAGER (MAPA MUNDIAL, ARCHIPIÉLAGO Y REGIONES)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  function renderWorldHub() {
    const hubGrid = document.getElementById('worlds-carousel-grid');
    if (!hubGrid) return;

    const wm = window.AF.worldManager;
    const state = window.AF.gameState;

    hubGrid.innerHTML = Object.values(wm.worldsData).map(w => {
      const isUnlocked = wm.isWorldUnlocked(w.id);
      const completedCount = w.levels.filter(lvl => state.completedLevels.includes(lvl)).length;
      const progressPct = Math.round((completedCount / w.levelsCount) * 100);
      const isComplete = completedCount === w.levelsCount;

      return `
        <article class="world-card-entry ${isUnlocked ? '' : 'locked'}">
          <div class="world-card-banner">
            <img src="${w.banner}" alt="${w.title}">
            <span class="world-badge-floating">MUNDO ${w.id}</span>
            ${!isUnlocked ? `
              <div class="world-lock-overlay">
                <span class="world-lock-icon">🔒</span>
                <strong>Bloqueado</strong>
                <small style="font-size:0.75rem;padding:0 12px;text-align:center;">${w.unlockRequirement}</small>
              </div>
            ` : ''}
          </div>
          <div class="world-card-body">
            <div>
              <h3 class="world-card-title">${w.title}</h3>
              <p class="world-card-desc">${w.description}</p>
            </div>
            <div>
              <div class="world-card-stats">
                <span>🎯 Dificultad: ${w.difficulty}</span>
                <span>⭐ Progreso: ${progressPct}%</span>
              </div>
              <button class="btn world-card-btn ${isComplete ? 'btn-success' : ''}" 
                      ${isUnlocked ? '' : 'disabled'}
                      onclick="window.AF.worldManager.setActiveWorld(${w.id}); window.showScreen('screen-map');">
                ${!isUnlocked ? '🔒 Bloqueado' : isComplete ? 'Explorar (100% ⭐)' : 'Zarpar al Mundo ⛵'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderCurrentWorldMap() {
    const state = window.AF.gameState;
    const wm = window.AF.worldManager;
    const curWorldId = state.activeWorld || 1;
    const curWorld = wm.worldsData[curWorldId] || wm.worldsData[1];

    // Actualizar encabezado del mapa
    const titleEl = document.getElementById('map-world-title');
    const subEl = document.getElementById('map-world-subtitle');
    if (titleEl) titleEl.innerText = `Mundo ${curWorld.id}: ${curWorld.title}`;
    if (subEl) subEl.innerText = curWorld.subtitle;

    // Actualizar barra de selector de mundos
    renderWorldSwitcherBar();

    // Contenedor principal del mapa
    const mapContainer = document.querySelector('.world-map-container');
    if (mapContainer) {
      mapContainer.className = `world-map-container ${curWorld.themeClass}`;
    }
    if (window.AF.visualPolish && window.AF.visualPolish.renderWorldAtmosphere) {
      window.AF.visualPolish.renderWorldAtmosphere(curWorldId);
    }

    const grid = document.getElementById('map-islands-grid');
    if (!grid) return;

    // Sincronizar banda sonora dinámica al cambiar de mundo
    if (window.AF.dynamicAudio?.syncDynamicMusic) {
      window.AF.dynamicAudio.syncDynamicMusic();
    }

    // Renderizar niveles correspondientes al mundo activo (diseño original en cuadrícula con estrellas vectoriales)
    const firstTryWins = state.stats?.firstTryWins || [];
    const starSvg = (lit) => `<span class="island-star-dot"><svg width="15" height="15" viewBox="0 0 24 24" fill="${lit ? '#f59e0b' : '#cbd5e1'}" stroke="${lit ? '#b45309' : '#94a3b8'}" stroke-width="1.6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>`;

    grid.innerHTML = curWorld.levels.map((levelId, idx) => {
      const info = wm.allLevelsData[levelId];
      if (!info) return '';

      const isCompleted = state.completedLevels.includes(levelId);
      const isPlayable = wm.canPlayLevel(levelId);
      const curSub = state.levelProgress?.[levelId] || 1;
      const starsCount = isCompleted ? (firstTryWins.includes(levelId) ? 3 : 2) : 0;

      let statusText = '🔒 Bloqueada';
      let statusClass = 'locked';

      if (isCompleted) {
        statusText = '⭐ 100%';
        statusClass = 'completed';
      } else if (isPlayable) {
        if (curSub > 1) {
          statusText = `⏳ Subnivel ${curSub}/${info.sublevels}`;
          statusClass = 'in-progress';
        } else {
          statusText = '⚡ ¡Disponible!';
          statusClass = 'available';
        }
      }

      return `
        <button class="level-btn island-card stagger-enter ${statusClass}" 
                style="animation-delay:${(idx * 0.05).toFixed(2)}s;"
                data-level="${levelId}" 
                type="button"
                ${isPlayable || isCompleted ? '' : 'disabled'}
                onclick="window.AF.mapManager.openIslandModal(${levelId})">
          <div class="island-img-wrap">
            <img src="${info.icon}" alt="${info.title}" class="island-thumb">
          </div>
          <div class="island-info-badge">
            <span class="island-num">${curWorld.id === 1 ? 'Isla ' + info.num : 'Etapa ' + info.num}</span>
            <strong class="island-name">${info.title}</strong>
            ${isCompleted ? `<div class="island-stars-strip" aria-label="${starsCount} de 3 estrellas">${starSvg(starsCount >= 1)}${starSvg(starsCount >= 2)}${starSvg(starsCount >= 3)}</div>` : ''}
            <span class="island-status-pill">${statusText}</span>
          </div>
        </button>
      `;
    }).join('');

    if (typeof window.updateUI === 'function') window.updateUI();

    // Posicionar el Barquito y trazar el Camino Vectorial Dinámico conectado entre islas
    requestAnimationFrame(() => {
      initOrAnimateMapVessel(curWorld);
      if (window.AF.motion && window.AF.motion.drawDynamicMapRoute) {
        window.AF.motion.drawDynamicMapRoute();
      }
    });
  }

  let currentVesselLevelId = null;
  let voyageAnimInProgress = false;

  function getActiveVesselAvatarSrc() {
    const state = window.AF.gameState;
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
    const activePet = state?.pet?.activePet || 'pig';
    return petSvgs[activePet] || 'assets/mascots/pig.svg';
  }

  function getFrontierLevelForWorld(curWorld) {
    const state = window.AF.gameState;
    const wm = window.AF.worldManager;
    let target = curWorld.levels[0];
    for (const lvlId of curWorld.levels) {
      if (state.completedLevels.includes(lvlId) || wm.canPlayLevel(lvlId)) {
        target = lvlId;
      }
    }
    return target;
  }

  function ensureVesselElements(mapContainer) {
    let routeSvg = mapContainer.querySelector('.map-voyage-route-svg');
    if (!routeSvg) {
      routeSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      routeSvg.setAttribute('class', 'map-voyage-route-svg');
      mapContainer.appendChild(routeSvg);
    }

    let vessel = mapContainer.querySelector('.map-player-vessel');
    if (!vessel) {
      vessel = document.createElement('div');
      vessel.className = 'map-player-vessel docked';
      mapContainer.appendChild(vessel);
    }

    const avatarSrc = getActiveVesselAvatarSrc();
    const activePetKey = window.AF.gameState?.pet?.activePet || 'pig';
    const wearablesSvg = window.AF.inventory?.buildPetWearablesSvg
      ? window.AF.inventory.buildPetWearablesSvg(activePetKey)
      : '';
    vessel.innerHTML = `
      <div class="vessel-inner-wrap">
        <svg class="vessel-boat-svg" viewBox="0 0 80 72" aria-hidden="true">
          <defs>
            <linearGradient id="boatHullGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#D97706"/>
              <stop offset="100%" stop-color="#78350F"/>
            </linearGradient>
            <linearGradient id="boatSailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FEF3C7"/>
              <stop offset="100%" stop-color="#FDE68A"/>
            </linearGradient>
          </defs>
          <!-- Mástil y Vela -->
          <line x1="40" y1="8" x2="40" y2="50" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
          <path d="M40 9 Q62 22 56 42 L40 42 Z" fill="url(#boatSailGrad)" stroke="#F59E0B" stroke-width="1.5"/>
          <path d="M38 13 Q22 25 26 42 L38 42 Z" fill="#FFFFFF" opacity="0.9" stroke="#CBD5E1" stroke-width="1.2"/>
          <!-- Banderín Dorado -->
          <polygon points="40,6 52,10 40,14" fill="#FF6500"/>
          <!-- Casco del Barco -->
          <path d="M12 48 L68 48 L58 63 Q40 67 22 63 Z" fill="url(#boatHullGrad)" stroke="#FEF3C7" stroke-width="2"/>
          <path d="M18 53 L62 53" stroke="#FCD34D" stroke-width="2" stroke-linecap="round"/>
          <!-- Olas de Espuma en la Base -->
          <path d="M14 64 Q24 60 34 64 T54 64 T68 64" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <div class="vessel-avatar-box">
          <img src="${avatarSrc}" alt="Tu Barco" class="vessel-avatar-img">
          <div class="pet-wearable-overlay-host">${wearablesSvg}</div>
        </div>
      </div>
      <span class="vessel-here-tag">⛵ Tu Barco</span>
    `;

    return { routeSvg, vessel };
  }

  function getCardCenterInContainer(cardEl, containerEl) {
    const cRect = containerEl.getBoundingClientRect();
    const r = cardEl.getBoundingClientRect();
    return {
      x: (r.left - cRect.left) + r.width / 2,
      y: (r.top - cRect.top) + r.height * 0.36
    };
  }

  function positionVesselAtLevel(levelId) {
    const mapContainer = document.querySelector('.world-map-container');
    if (!mapContainer) return;
    const card = mapContainer.querySelector(`.island-card[data-level="${levelId}"]`);
    if (!card) return;

    const { vessel } = ensureVesselElements(mapContainer);
    const pos = getCardCenterInContainer(card, mapContainer);
    vessel.style.left = `${pos.x}px`;
    vessel.style.top = `${pos.y}px`;
    vessel.classList.add('docked');
    currentVesselLevelId = levelId;
  }

  function initOrAnimateMapVessel(curWorld) {
    const mapContainer = document.querySelector('.world-map-container');
    if (!mapContainer) return;

    const pending = window.AF.pendingMapUnlockAnim;
    if (pending && pending.worldId === curWorld.id && pending.fromLevel && pending.toLevel) {
      window.AF.pendingMapUnlockAnim = null;
      animateBoatVoyage(pending.fromLevel, pending.toLevel, true);
      return;
    }

    const frontier = getFrontierLevelForWorld(curWorld);
    positionVesselAtLevel(frontier);
  }

  function animateBoatVoyage(fromLevelId, toLevelId, isUnlockCinematic = false, onComplete = null) {
    const mapContainer = document.querySelector('.world-map-container');
    if (!mapContainer) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    const fromCard = mapContainer.querySelector(`.island-card[data-level="${fromLevelId}"]`);
    const toCard = mapContainer.querySelector(`.island-card[data-level="${toLevelId}"]`);
    if (!fromCard || !toCard || fromLevelId === toLevelId) {
      positionVesselAtLevel(toLevelId || fromLevelId);
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    voyageAnimInProgress = true;
    const { routeSvg, vessel } = ensureVesselElements(mapContainer);
    vessel.classList.remove('docked');

    // Si es cinemática de desbloqueo, colocar candado grande animado sobre la nueva isla mientras el barco viaja
    let lockOverlay = null;
    const statusPill = toCard.querySelector('.island-status-pill');
    const originalStatusText = statusPill ? statusPill.innerText : '⚡ ¡Disponible!';

    if (isUnlockCinematic) {
      if (statusPill) statusPill.innerText = '🔒 Desbloqueando...';
      lockOverlay = document.createElement('div');
      lockOverlay.className = 'island-lock-cinematic-overlay';
      lockOverlay.innerHTML = `<span class="cinematic-lock-icon">🔒</span>`;
      toCard.appendChild(lockOverlay);
    }

    const p1 = getCardCenterInContainer(fromCard, mapContainer);
    const p2 = getCardCenterInContainer(toCard, mapContainer);

    // Punto de control para la curva Bézier cuadrática (arco elevado)
    const midX = (p1.x + p2.x) / 2;
    const midY = Math.min(p1.y, p2.y) - Math.max(55, Math.abs(p2.x - p1.x) * 0.22);
    const pathData = `M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`;

    routeSvg.innerHTML = `
      <!-- Línea punteada de fondo entre las dos islas -->
      <path d="${pathData}" fill="none" stroke="rgba(255, 255, 255, 0.7)" stroke-width="6" stroke-dasharray="10,10" stroke-linecap="round"/>
      <!-- Estela dorada luminosa que crece con el barco -->
      <path id="voyage-active-path" d="${pathData}" fill="none" stroke="#FFD700" stroke-width="5" stroke-dasharray="10,8" stroke-linecap="round" style="filter:drop-shadow(0 0 8px #FF8E3B);"/>
    `;

    const duration = isUnlockCinematic ? 1650 : 520;
    const startTime = performance.now();
    let lastParticleTime = 0;

    // Sonido suave de navegación al zarpar
    if (window.AF.audio && window.AF.audio.playTone) {
      window.AF.audio.playTone(440, 80);
      setTimeout(() => window.AF.audio.playTone(554.37, 90), 160);
    }

    function stepFrame(now) {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      // Ease in-out cubic
      const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      // Posición en la curva Bézier cuadrática: B(t) = (1-t)^2 P1 + 2(1-t)t C + t^2 P2
      const invT = 1 - t;
      const x = (invT * invT * p1.x) + (2 * invT * t * midX) + (t * t * p2.x);
      const y = (invT * invT * p1.y) + (2 * invT * t * midY) + (t * t * p2.y);

      // Bamboleo marítimo en las olas
      const waveRock = Math.sin(elapsed * 0.016) * 8;
      vessel.style.left = `${x}px`;
      vessel.style.top = `${y}px`;
      vessel.style.transform = `rotate(${waveRock}deg) scale(1.08)`;

      // Generar partículas de espuma y estrellas en la estela
      if (now - lastParticleTime > (isUnlockCinematic ? 110 : 90) && rawT < 0.95) {
        lastParticleTime = now;
        const part = document.createElement('span');
        part.className = 'voyage-wake-particle';
        part.innerText = isUnlockCinematic ? (Math.random() > 0.4 ? '✨' : '🌊') : '🌊';
        part.style.left = `${x}px`;
        part.style.top = `${y + 12}px`;
        mapContainer.appendChild(part);
        setTimeout(() => part.remove(), 850);
      }

      if (rawT < 1) {
        requestAnimationFrame(stepFrame);
      } else {
        // Llegó a la isla destino
        vessel.style.transform = '';
        vessel.classList.add('docked');
        currentVesselLevelId = toLevelId;

        if (isUnlockCinematic && lockOverlay) {
          const lockIcon = lockOverlay.querySelector('.cinematic-lock-icon');
          if (lockIcon) {
            lockIcon.classList.add('shaking');
          }
          if (window.AF.audio && window.AF.audio.playTone) {
            window.AF.audio.playTone(587.33, 90);
          }

          // Tras vibrar 380ms, abrir el candado (🔓) con onda expansiva y estrellas
          setTimeout(() => {
            if (lockIcon) {
              lockIcon.classList.remove('shaking');
              lockIcon.innerText = '🔓';
              lockIcon.classList.add('popping');
            }

            // Onda expansiva dorada
            const ring = document.createElement('div');
            ring.className = 'unlock-shockwave-ring';
            ring.style.left = `${p2.x}px`;
            ring.style.top = `${p2.y}px`;
            mapContainer.appendChild(ring);
            setTimeout(() => ring.remove(), 800);

            // Explosión de estrellas doradas alrededor de la isla desbloqueada
            const starIcons = ['✨', '⭐', '🌟', '🪙', '✨', '⭐'];
            starIcons.forEach((st, idx) => {
              const star = document.createElement('span');
              star.className = 'voyage-wake-particle';
              star.innerText = st;
              const angle = (idx / starIcons.length) * Math.PI * 2;
              star.style.left = `${p2.x + Math.cos(angle) * 42}px`;
              star.style.top = `${p2.y + Math.sin(angle) * 42}px`;
              star.style.fontSize = '1.35rem';
              mapContainer.appendChild(star);
              setTimeout(() => star.remove(), 900);
            });

            if (window.AF.audio) {
              if (window.AF.audio.playCorrect) window.AF.audio.playCorrect();
            }

            toCard.classList.add('just-unlocked-bounce');
            if (statusPill) statusPill.innerText = originalStatusText;

            setTimeout(() => {
              if (lockOverlay) lockOverlay.remove();
              toCard.classList.remove('just-unlocked-bounce');
              routeSvg.innerHTML = '';
              voyageAnimInProgress = false;
              if (typeof onComplete === 'function') onComplete();
            }, 650);
          }, 380);
        } else {
          setTimeout(() => {
            routeSvg.innerHTML = '';
            voyageAnimInProgress = false;
            if (typeof onComplete === 'function') onComplete();
          }, 120);
        }
      }
    }

    requestAnimationFrame(stepFrame);
  }

  function replayUnlockVoyage() {
    if (voyageAnimInProgress) return;
    const state = window.AF.gameState;
    const wm = window.AF.worldManager;
    const curWorld = wm.worldsData[state.activeWorld || 1] || wm.worldsData[1];
    const frontier = getFrontierLevelForWorld(curWorld);
    const idx = curWorld.levels.indexOf(frontier);
    const fromLvl = idx > 0 ? curWorld.levels[idx - 1] : curWorld.levels[0];
    const toLvl = idx > 0 ? frontier : (curWorld.levels[1] || curWorld.levels[0]);
    animateBoatVoyage(fromLvl, toLvl, true);
  }

  window.addEventListener('resize', () => {
    if (!voyageAnimInProgress && currentVesselLevelId) {
      positionVesselAtLevel(currentVesselLevelId);
    }
  });

  function renderWorldSwitcherBar() {
    const navBar = document.getElementById('world-switcher-nav');
    if (!navBar) return;

    const state = window.AF.gameState;
    const wm = window.AF.worldManager;

    const curWorldId = Number(state.activeWorld) || 1;
    const nextWorldId = curWorldId < 5 && wm.isWorldUnlocked(curWorldId + 1) ? curWorldId + 1 : curWorldId;
    const nextLabel = nextWorldId > curWorldId
      ? `🎬 Ir a Mundo ${nextWorldId} ⛵`
      : `🎬 Repetir Cinemática M${curWorldId} ⛵`;

    navBar.innerHTML = Object.values(wm.worldsData).map(w => {
      const isUnlocked = wm.isWorldUnlocked(w.id);
      const isActive = state.activeWorld === w.id;
      return `
        <button class="world-switch-btn ${isActive ? 'active' : ''}" 
                ${isUnlocked ? '' : 'disabled'}
                type="button"
                title="${w.title}"
                onclick="window.AF.worldManager.setActiveWorld(${w.id})">
          ${w.id === 1 ? '🏝️' : w.id === 2 ? '🛍️' : w.id === 3 ? '🏦' : w.id === 4 ? '⚙️' : '🏙️'}
          Mundo ${w.id} ${!isUnlocked ? '🔒' : ''}
        </button>
      `;
    }).join('') + `
      <button class="world-switch-btn" type="button"
              onclick="window.AF.extraFeatures?.playWorldVoyageCinematic(${nextWorldId}, () => { window.AF.worldManager.setActiveWorld(${nextWorldId}); window.showScreen('screen-map'); })"
              style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#ffffff;border-color:#fde047;"
              title="Ver la cinemática de Pigcoin navegando en barco">
        ${nextLabel}
      </button>
      <button class="world-switch-btn" type="button" onclick="window.showScreen('screen-worlds')">
        🧭 Mapa General
      </button>
      <button class="world-switch-btn" type="button" onclick="window.AF.characters?.showWorldWelcome(window.AF.gameState?.activeWorld || 1, true)" style="border-color:var(--orange-accent);">
        💬 Hablar con el Mentor
      </button>
      <button class="world-switch-btn" type="button" onclick="window.AF.mapManager?.replayUnlockVoyage()" title="Ver viaje en barco hacia la isla actual">
        ⛵ Animar Barco
      </button>
    `;
  }

  function showIslandModalDirect(levelId) {
    const wm = window.AF.worldManager;
    const info = wm.allLevelsData[levelId];
    if (!info) return;

    const modal = document.getElementById('island-modal');
    if (!modal) return window.startGame(levelId);
    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    let modalTitle = info.title;
    let modalTheme = info.theme;
    let modalDesc = info.desc;
    if (isRural && levelId === 203) {
      modalTitle = 'Tiendita del Pueblo';
      modalDesc = 'Atiende el mostrador de la tiendita y entrega el cambio exacto usando monedas y billetes sencillos.';
    } else if (isRural && levelId === 505) {
      modalTheme = 'Presupuesto de una Feria Comunitaria Escolar';
      modalDesc = 'Administra un presupuesto de $600 para la feria escolar comunitaria (semillas, talleres, alimentos e imprevistos).';
    }

    document.getElementById('island-modal-img').src = info.icon;
    document.getElementById('island-modal-category').innerText = `Mundo ${info.worldId}: ${modalTheme}`;
    document.getElementById('island-modal-title').innerText = modalTitle;
    document.getElementById('island-modal-desc').innerText = `${modalDesc}\n\n💡 Qué aprenderás: ${info.learn}`;
    document.getElementById('island-modal-reward').innerText = info.reward;

    const isCompleted = window.AF.gameState.completedLevels.includes(levelId);
    const curSub = window.AF.gameState.levelProgress?.[levelId] || 1;

    document.getElementById('island-modal-sublevels').innerText = `${info.sublevels} ${info.sublevels === 1 ? 'Reto Integral' : 'Subniveles'}`;
    document.getElementById('island-modal-progress').innerText = isCompleted
      ? '100% Completado'
      : `${Math.round(((curSub - 1) / info.sublevels) * 100)}%`;

    const playBtn = document.getElementById('btn-island-modal-play');
    playBtn.innerText = isCompleted ? 'Repasar Nivel 🔁' : '¡Comenzar Nivel! 🌱';
    playBtn.onclick = () => {
      closeIslandModal();
      window.showLesson(levelId);
    };

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    playBtn.focus();
  }

  function openIslandModal(levelId) {
    if (voyageAnimInProgress) return;
    if (currentVesselLevelId && currentVesselLevelId !== levelId) {
      animateBoatVoyage(currentVesselLevelId, levelId, false, () => {
        showIslandModalDirect(levelId);
      });
      return;
    }
    showIslandModalDirect(levelId);
  }

  function closeIslandModal() {
    const modal = document.getElementById('island-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  window.AF.mapManager = {
    renderWorldHub,
    renderCurrentWorldMap,
    renderWorldSwitcherBar,
    openIslandModal,
    closeIslandModal,
    animateBoatVoyage,
    replayUnlockVoyage
  };

  // Globales para compatibilidad
  window.openIslandModal = openIslandModal;
  window.closeIslandModal = closeIslandModal;
  window.renderCurrentWorldMap = renderCurrentWorldMap;
})();
