/**
 * ==============================================================================
 * AVENTURA FINANCIERA — STUDIO MOTION (ANIMACIONES, SONIDO POP UI Y CAMINO REAL)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  let lastCoinDisplayed = null;
  let coinAnimFrame = null;

  // 1. Sonido sutil "Pop" de madera/burbuja al tocar botones de interfaz
  function playUiPop(pitch = 680) {
    if (window.AF.gameState?.settings?.effects === false) return;
    const ctx = window.AF.audio?.getAudioContext ? window.AF.audio.getAudioContext() : null;
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch * 0.72, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.18, now + 0.045);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {}
  }

  // 2. Animación suave de contador de monedas (sube/baja número por número)
  function animateCoinsCounter(targetValue) {
    const el = document.getElementById('coin-count');
    if (!el) return;
    const target = Math.max(0, Number(targetValue) || 0);
    if (lastCoinDisplayed === null) {
      lastCoinDisplayed = target;
      el.innerText = String(target);
      return;
    }
    if (lastCoinDisplayed === target) return;

    const startVal = lastCoinDisplayed;
    const diff = target - startVal;
    const startTime = performance.now();
    const duration = Math.min(620, Math.max(240, Math.abs(diff) * 9));

    if (coinAnimFrame) cancelAnimationFrame(coinAnimFrame);
    const pill = document.querySelector('.coins-pill');
    if (pill && diff > 0) {
      pill.classList.remove('coin-tick-pop');
      void pill.offsetWidth;
      pill.classList.add('coin-tick-pop');
      if (window.AF.visualPolish && window.AF.visualPolish.launchCoinsToHud) {
        window.AF.visualPolish.launchCoinsToHud(diff);
      }
    }

    function step(now) {
      const t = Math.max(0, Math.min(1, (now - startTime) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = Math.max(0, Math.round(startVal + diff * eased));
      el.innerText = String(cur);
      if (t < 1) {
        coinAnimFrame = requestAnimationFrame(step);
      } else {
        lastCoinDisplayed = target;
        el.innerText = String(target);
      }
    }
    coinAnimFrame = requestAnimationFrame(step);
  }

  // 3. Dibujar camino SVG dinámico real conectando el centro exacto de cada isla en orden
  function drawDynamicMapRoute() {
    const mapContainer = document.querySelector('.world-map-container');
    if (!mapContainer) return;
    const cards = Array.from(mapContainer.querySelectorAll('.island-card'));
    if (cards.length < 2) return;

    let routeSvg = mapContainer.querySelector('.map-dynamic-route-svg');
    if (!routeSvg) {
      routeSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      routeSvg.setAttribute('class', 'map-dynamic-route-svg');
      routeSvg.setAttribute('aria-hidden', 'true');
      mapContainer.insertBefore(routeSvg, mapContainer.firstChild);
    }

    const cRect = mapContainer.getBoundingClientRect();
    if (cRect.width < 50 || cRect.height < 50) return;

    const completed = window.AF.gameState?.completedLevels || [];
    const points = cards.map(card => {
      const r = card.getBoundingClientRect();
      return {
        x: (r.left - cRect.left) + r.width / 2,
        y: (r.top - cRect.top) + r.height * 0.42,
        levelId: Number(card.dataset.level)
      };
    });

    const segments = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2 + (i % 2 === 0 ? -18 : 18);
      const isDone = completed.includes(p1.levelId);
      segments.push(`<path class="${isDone ? 'map-route-seg-done' : 'map-route-seg-todo'}" d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}" />`);
    }

    routeSvg.innerHTML = segments.join('');
    mapContainer.classList.add('has-dynamic-route');
  }

  // 4. Barra de progreso por pasos (estilo Duolingo) + Mascota SVG viva en el tablero de juego
  function updateGameTopCompanion(reaction = 'idle', customMsg = '') {
    const row = document.getElementById('game-top-companion-row');
    if (!row) return;

    const maxSubs = Math.max(1, Number(window.maxSublevels) || 3);
    const curSub = Math.min(maxSubs, Math.max(1, Number(window.currentSublevel) || 1));

    const barsEl = document.getElementById('game-steps-bars');
    const stepTextEl = document.getElementById('game-steps-text');
    if (stepTextEl) {
      stepTextEl.innerText = maxSubs === 1 ? 'Desafío Especial' : `Paso ${curSub} de ${maxSubs}`;
    }
    if (barsEl) {
      barsEl.innerHTML = Array.from({ length: maxSubs }, (_, idx) => {
        const n = idx + 1;
        const cls = n < curSub ? 'done' : n === curSub ? 'current' : '';
        return `<span class="game-step-pill ${cls}"></span>`;
      }).join('');
    }

    const activePet = window.AF.gameState?.pet?.activePet || 'pig';
    const petInfo = window.AF.inventory?.petMetadata?.[activePet] || { name: 'Pigcoin', icon: 'assets/mascots/pig.svg' };
    const petImg = document.getElementById('game-buddy-img');
    const petBubble = document.getElementById('game-buddy-bubble');
    const petAvatarWrap = document.getElementById('game-buddy-avatar-wrap');

    if (petImg) {
      petImg.src = petInfo.icon;
      petImg.alt = petInfo.name;
      if (window.AF.inventory?.syncWearablesOnImage) {
        window.AF.inventory.syncWearablesOnImage(petImg, activePet);
      }
    }

    if (petAvatarWrap) {
      petAvatarWrap.classList.remove('pet-react-happy', 'pet-react-encourage');
      if (reaction === 'happy') {
        void petAvatarWrap.offsetWidth;
        petAvatarWrap.classList.add('pet-react-happy');
      } else if (reaction === 'encourage') {
        void petAvatarWrap.offsetWidth;
        petAvatarWrap.classList.add('pet-react-encourage');
      }
    }

    if (petBubble) {
      if (customMsg) {
        petBubble.innerText = customMsg;
      } else if (reaction === 'happy') {
        const cheers = ['¡Excelente jugada!', '¡Así se ahorra!', '¡Brillante decisión!', '¡Lo lograste!'];
        petBubble.innerText = cheers[Math.floor(Math.random() * cheers.length)];
      } else if (reaction === 'encourage') {
        const tips = ['¡Tú puedes, inténtalo otra vez!', 'Lee la pista con calma.', '¡Aprender es parte del viaje!'];
        petBubble.innerText = tips[Math.floor(Math.random() * tips.length)];
      } else {
        petBubble.innerText = `${petInfo.name} te acompaña`;
      }
    }

    if (window.AF.extraFeatures && window.AF.extraFeatures.updateGameStreakFire) {
      window.AF.extraFeatures.updateGameStreakFire();
    }
  }

  // 5. Efectos Pop, Shake y Anillo Verde al responder
  function triggerPopRing(x, y) {
    if (!x && !y) return;
    const ring = document.createElement('div');
    ring.className = 'ui-pop-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 520);
  }

  function triggerGameAreaReaction(type) {
    const area = document.getElementById('game-area');
    if (type === 'success') {
      updateGameTopCompanion('happy');
      if (lastClickCoords.x || lastClickCoords.y) {
        triggerPopRing(lastClickCoords.x, lastClickCoords.y);
      }
    } else if (type === 'error') {
      updateGameTopCompanion('encourage');
      if (area) {
        area.classList.remove('ui-shake-error');
        void area.offsetWidth;
        area.classList.add('ui-shake-error');
        setTimeout(() => area.classList.remove('ui-shake-error'), 450);
      }
    }
  }

  const lastClickCoords = { x: 0, y: 0 };

  function initStudioMotion() {
    document.addEventListener('click', (e) => {
      lastClickCoords.x = e.clientX;
      lastClickCoords.y = e.clientY;
      const btn = e.target.closest('button, .inv-item-chip, .store-tab, .world-switcher-btn, .mission-tab-btn, .inv-tab-btn, .menu-svg-btn, .cine-util-btn');
      if (!btn || btn.disabled) return;

      // Sonido Pop sutil y tacto visual en botones de UI
      if (btn.classList.contains('menu-svg-btn') || btn.classList.contains('store-tab') || btn.classList.contains('inv-tab-btn') || btn.classList.contains('world-switcher-btn') || btn.classList.contains('pet-modern-card-btn')) {
        playUiPop(740);
      } else {
        playUiPop(620);
      }

      if (btn.classList.contains('btn')) {
        btn.classList.remove('btn-pop-anim');
        void btn.offsetWidth;
        btn.classList.add('btn-pop-anim');
      }
    }, true);

    // Recalcular el camino dinámico del mapa cuando se cambia el tamaño de ventana
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const mapScr = document.getElementById('screen-map');
        if (mapScr && mapScr.classList.contains('active')) {
          drawDynamicMapRoute();
        }
      }, 140);
    });
  }

  window.AF.motion = {
    playUiPop,
    animateCoinsCounter,
    drawDynamicMapRoute,
    updateGameTopCompanion,
    triggerGameAreaReaction
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudioMotion);
  } else {
    initStudioMotion();
  }
})();
