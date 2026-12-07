/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MODO COMUNIDADES RURALES
 * ==============================================================================
 * Modo opcional activado únicamente al ingresar desde el botón inferior
 * "Aventura Financiera orientada a Comunidades Rurales" (o desde el interruptor
 * del menú). En Modo Estándar (predeterminado), el videojuego permanece 100% intacto.
 *
 * Cuando está activo:
 * - Adapta ejemplos urbanos o tecnológicos (videojuegos, controles, patinetas
 *   eléctricas, robótica, cine, skins, compras en línea, cupcakes, etc.) a
 *   conceptos cotidianos y respetuosos de la vida rural y comunitaria (trompos,
 *   feria del pueblo, milpa y cacao, huerto familiar, gallinero, bicicleta
 *   escolar, botas de lluvia, oficios y cooperativas comunitarias).
 * - Conserva intactas las matemáticas, reglas pedagógicas, puntajes y progreso.
 * - Funciona en armonía con el Modo Accesible y las Lenguas Originarias (i18n).
 */

window.AF = window.AF || {};

(function() {
  let ruralActive = false;

  function isRuralMode() {
    return Boolean(ruralActive);
  }

  function resetI18nCache(el) {
    if (!el) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      delete node._afOrigText;
    }
  }

  function adaptStaticScreens() {
    const active = isRuralMode();

    // 1. Pantalla Cultura Financiera (#screen-info): tarjeta de Deseos y Gustos
    const deseosTitle = document.getElementById('info-deseos-title');
    const deseosDesc = document.getElementById('info-deseos-desc');
    if (deseosTitle) {
      deseosTitle.textContent = active ? '🪀 Deseos y Gustos:' : '🎮 Deseos y Gustos:';
      resetI18nCache(deseosTitle);
    }
    if (deseosDesc) {
      deseosDesc.textContent = active
        ? 'Yoyos de la feria, papalotes, golosinas o paseos imprevistos. ¡Disfrútalos cuando tu presupuesto lo permita!'
        : 'Juguetes de moda, golosinas, skins de videojuegos o salidas imprevistas. ¡Disfrútalos cuando tu presupuesto lo permita!';
      resetI18nCache(deseosDesc);
    }

    // 2. Pantalla Sala de Minijuegos (#screen-arcade): ícono del encabezado
    const arcadeTitle = document.getElementById('arcade-screen-title');
    if (arcadeTitle) {
      arcadeTitle.textContent = active
        ? '🎯 Sala de Minijuegos, Concurso de TV & Mercado Comunitario'
        : '🕹️ Sala de Minijuegos, Concurso de TV & Arcade';
      resetI18nCache(arcadeTitle);
    }

    // 3. Subtítulo en el mapa (indica sutilmente el modo activo sin estorbar)
    const mapRuralPill = document.getElementById('map-rural-mode-banner');
    if (mapRuralPill) {
      mapRuralPill.classList.toggle('hidden', !active);
    }

    // 4. Pill del HUD superior
    const hudPill = document.getElementById('rural-mode-hud-badge');
    if (hudPill) {
      hudPill.classList.toggle('hidden', !active);
    }

    // 5. Botón del menú desplegable (permite alternar en cualquier momento)
    const menuToggle = document.getElementById('btn-rural-mode-toggle');
    if (menuToggle) {
      menuToggle.textContent = active ? '🌾 Modo Rural: ON' : '🌾 Modo Rural: OFF';
      menuToggle.setAttribute('aria-pressed', String(active));
      menuToggle.classList.toggle('rural-toggle-on', active);
      resetI18nCache(menuToggle);
    }

    // 6. Clase en body para acentos visuales sutiles
    document.body.classList.toggle('rural-mode-active', active);

    // 7. Reaplicar lengua originaria activa si el jugador eligió una (Yokot'an, Ch'ol, etc.)
    if (window.AF.i18n && window.AF.i18n.getLanguage && window.AF.i18n.getLanguage() !== 'es') {
      window.AF.i18n.setLanguage(window.AF.i18n.getLanguage(), false);
    }
  }

  function showRuralToast(message, isRural = true) {
    document.querySelectorAll('#af-rural-toast').forEach(el => el.remove());
    const toast = document.createElement('div');
    toast.id = 'af-rural-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      background: ${isRural ? 'linear-gradient(135deg, #15803d, #166534)' : 'linear-gradient(135deg, #0284c7, #0369a1)'};
      color: #ffffff;
      border: 2px solid ${isRural ? '#fde047' : 'rgba(255,255,255,0.5)'};
      border-radius: 18px;
      padding: 13px 22px;
      box-shadow: 0 12px 30px rgba(0,0,0,0.34);
      font-family: var(--font-game);
      font-size: 0.94rem;
      font-weight: 800;
      text-align: center;
      max-width: 92vw;
      animation: popIn 0.25s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 320);
    }, 3400);
  }

  function refreshActiveScreen() {
    const activeScr = document.querySelector('.screen.active');
    if (!activeScr) return;
    const id = activeScr.id;

    if (id === 'screen-map' && window.AF.mapManager?.renderCurrentWorldMap) {
      window.AF.mapManager.renderCurrentWorldMap();
    } else if (id === 'screen-worlds' && window.AF.mapManager?.renderWorldHub) {
      window.AF.mapManager.renderWorldHub();
    } else if (id === 'screen-budget' && typeof window.updateBudgetUI === 'function') {
      window.updateBudgetUI();
    } else if (id === 'screen-arcade' && window.AF.arcade?.renderArcadeHub) {
      window.AF.arcade.renderArcadeHub();
    } else if (id === 'screen-timelab' && window.AF.timeLab?.renderTimeLab) {
      window.AF.timeLab.renderTimeLab();
    } else if (id === 'screen-lesson' && typeof window.showLesson === 'function' && window.currentLevel) {
      window.showLesson(window.currentLevel);
    } else if (id === 'screen-game' && typeof window.loadLevel === 'function') {
      window.loadLevel();
    } else if (id === 'screen-pet' && window.AF.visualPolish?.renderPetRoom) {
      window.AF.visualPolish.renderPetRoom();
    } else if (id === 'screen-cards' && window.AF.collections?.renderCardAlbum) {
      window.AF.collections.renderCardAlbum();
    }
  }

  function setActive(enabled, announce = false) {
    ruralActive = Boolean(enabled);
    if (window.AF.gameState) {
      window.AF.gameState.settings = window.AF.gameState.settings || {};
      window.AF.gameState.settings.ruralMode = ruralActive;
    }

    adaptStaticScreens();

    if (announce) {
      if (ruralActive) {
        showRuralToast('🌾 Modo Comunidades Rurales activado — Niveles adaptados a la vida rural y comunitaria', true);
        if (window.AF.accessibility?.isAccessibleOn?.()) {
          window.AF.accessibility.speakAccessible('Modo Comunidades Rurales activado. Los retos y ejemplos se han adaptado a la vida cotidiana de las comunidades rurales.', true);
        }
      } else {
        showRuralToast('🌊 Modo Estándar activado — Versión original del juego', false);
        if (window.AF.accessibility?.isAccessibleOn?.()) {
          window.AF.accessibility.speakAccessible('Modo Estándar activado. Has regresado a la versión original del juego.', true);
        }
      }
    }
  }

  // Entrar desde el botón inferior de la pantalla principal
  function enterRuralAdventure() {
    setActive(true, true);
    if (typeof window.getAudioContext === 'function') {
      try { window.getAudioContext(); } catch (e) {}
    }
    if (window.AF.audio?.playTone) {
      window.AF.audio.playTone(523.25, 80);
      setTimeout(() => window.AF.audio.playTone(659.25, 95), 90);
    }

    const state = window.AF.gameState || {};
    const hasProgress = (state.completedLevels && state.completedLevels.length > 0) ||
      (window.AF.playerName && window.AF.playerName !== 'amigo');

    if (typeof window.showScreen === 'function') {
      window.showScreen(hasProgress ? 'screen-map' : 'screen-intro');
    }
  }

  // Entrar desde los botones normales de la pantalla principal (siempre Modo Estándar limpio)
  function enterStandardAdventure(targetScreen = 'screen-intro') {
    if (ruralActive) {
      setActive(false, false);
    } else {
      adaptStaticScreens();
    }
    if (typeof window.getAudioContext === 'function') {
      try { window.getAudioContext(); } catch (e) {}
    }
    if (typeof window.showScreen === 'function') {
      window.showScreen(targetScreen);
    }
  }

  function toggleRuralMode() {
    setActive(!ruralActive, true);
    refreshActiveScreen();
  }

  function openRuralStatusModal() {
    document.querySelectorAll('#rural-mode-status-modal').forEach(el => el.remove());

    const modal = document.createElement('div');
    modal.id = 'rural-mode-status-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:500px;text-align:center;">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:linear-gradient(135deg,#16a34a,#15803d);color:#fef08a;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(21,128,61,0.3);">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 22 16 8"/>
            <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/>
            <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/>
            <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/>
            <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"/>
          </svg>
        </div>
        <h3 style="font-family:var(--font-game);color:#15803d;font-size:1.45rem;margin:0 0 8px;">
          Modo Comunidades Rurales Activo
        </h3>
        <p style="font-size:0.94rem;color:var(--text-muted);line-height:1.5;margin:0 0 16px;">
          Los retos, ejemplos y proyectos de los 5 mundos están adaptados a la vida cotidiana rural y comunitaria (campo, feria del pueblo, huerto familiar, juguetes tradicionales y oficios). Tu progreso y monedas se conservan igual en ambos modos.
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn" type="button" onclick="this.closest('.modal-backdrop').remove()" style="background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;">
            Seguir en Modo Rural 🌾
          </button>
          <button class="btn small" type="button" onclick="window.AF.ruralMode.setActive(false, true); window.AF.ruralMode.refreshActiveScreen(); this.closest('.modal-backdrop').remove();">
            Cambiar a Modo Estándar
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  window.AF.isRuralMode = isRuralMode;
  window.AF.ruralMode = {
    isActive: isRuralMode,
    setActive,
    enterRuralAdventure,
    enterStandardAdventure,
    toggleRuralMode,
    openRuralStatusModal,
    refreshActiveScreen,
    adaptStaticScreens,
    showRuralToast
  };

  // Inicializar en modo estándar limpio al cargar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => adaptStaticScreens());
  } else {
    adaptStaticScreens();
  }
})();
