/**
 * ==============================================================================
 * AVENTURA FINANCIERA — CENTRO DE ACCESIBILIDAD WCAG AAA (MULTI-PERFIL)
 * ==============================================================================
 * Al pulsar "Modo accesible" (#btn-accessibility), abre un selector interactivo
 * donde el alumno, maestro o familia elige y combina libremente los apoyos:
 *  1. Narrador Automático + Alto Contraste (reparado con SAPI + lectura de retos)
 *  2. Modo Lectura para Dislexia (tipografía abierta, espaciado + regla de lectura)
 *  3. Filtros de Daltonismo (Protanopía, Deuteranopía, Tritanopía) + símbolos
 *  4. Modo Sin Cronómetro / Sin Estrés (desactiva relojes y presión de tiempo)
 */

window.AF = window.AF || {};

(function() {
  const ACC_PREFS_KEY = 'af_accessibility_prefs_v2';
  let hoverTimer = null;
  let lastSpokenEl = null;
  let lastAnnouncementText = '';
  let gameAreaObserver = null;
  let modalObserver = null;
  let rulerEl = null;
  let rulerBound = false;

  const DEFAULT_PREFS = {
    accessible: false,
    dyslexia: false,
    colorblind: 'none', // 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia'
    stressFree: false
  };

  function loadPrefs() {
    const prefs = { ...DEFAULT_PREFS };
    try {
      const raw = localStorage.getItem(ACC_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          prefs.accessible = Boolean(parsed.accessible);
          prefs.dyslexia = Boolean(parsed.dyslexia);
          prefs.colorblind = ['none', 'protanopia', 'deuteranopia', 'tritanopia'].includes(parsed.colorblind)
            ? parsed.colorblind
            : 'none';
          prefs.stressFree = Boolean(parsed.stressFree);
        }
      }
    } catch (_) {}
    const st = window.AF.gameState?.settings;
    if (st) {
      if (typeof st.accessible === 'boolean') prefs.accessible = st.accessible;
      if (typeof st.dyslexia === 'boolean') prefs.dyslexia = st.dyslexia;
      if (typeof st.colorblind === 'string') prefs.colorblind = st.colorblind;
      if (typeof st.stressFree === 'boolean') prefs.stressFree = st.stressFree;
    }
    return prefs;
  }

  function savePrefs(prefs) {
    try { localStorage.setItem(ACC_PREFS_KEY, JSON.stringify(prefs)); } catch (_) {}
    const state = window.AF.gameState;
    if (state) {
      state.settings = state.settings || {};
      state.settings.accessible = Boolean(prefs.accessible);
      state.settings.dyslexia = Boolean(prefs.dyslexia);
      state.settings.colorblind = prefs.colorblind || 'none';
      state.settings.stressFree = Boolean(prefs.stressFree);
      if (prefs.accessible) {
        state.settings.voice = true;
        const btnVoz = document.getElementById('btn-voice');
        if (btnVoz) btnVoz.innerText = '🗣️ Voz ON';
      }
      if (prefs.stressFree) {
        state.settings.speedChallenges = false;
        window.speedChallengesEnabled = false;
      }
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    }
    window.accessibilityMode = Boolean(prefs.accessible);
  }

  function getPrefs() {
    return loadPrefs();
  }

  function isAccessibleOn() {
    return Boolean(getPrefs().accessible);
  }

  function isStressFreeMode() {
    return Boolean(getPrefs().stressFree);
  }

  function countActiveModes(prefs) {
    let n = 0;
    if (prefs.accessible) n++;
    if (prefs.dyslexia) n++;
    if (prefs.colorblind && prefs.colorblind !== 'none') n++;
    if (prefs.stressFree) n++;
    return n;
  }

  function cleanForSpeech(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ')
      .replace(/[•|➔←→✓✕▼▲★✦]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Motor de voz accesible reparado: usa Windows SAPI (/api/tts) + WebSpeech multilingüe
  function speakAccessible(text, interrupt = true) {
    if (!isAccessibleOn()) return;
    const activeLang = window.AF.i18n?.getLanguage ? window.AF.i18n.getLanguage() : 'es';
    const localized = (activeLang !== 'es' && window.AF.i18n?.translateText)
      ? window.AF.i18n.translateText(String(text || ''), activeLang)
      : String(text || '');
    const clean = cleanForSpeech(localized);
    if (!clean) return;
    lastAnnouncementText = clean;

    if (window.AF.audio && typeof window.AF.audio.speakText === 'function') {
      if (interrupt && window.AF.audio.stopSpeaking) window.AF.audio.stopSpeaking();
      window.AF.audio.speakText(clean, {
        gender: 'female',
        rate: 0.94,
        pitch: 1.03,
        force: true
      });
      return;
    }

    if (!('speechSynthesis' in window)) return;
    try {
      if (interrupt) window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(clean);
      utt.lang = window.AF.i18n?.getSpeechLang ? window.AF.i18n.getSpeechLang() : 'es-ES';
      utt.rate = 0.94;
      utt.pitch = 1.04;
      window.speechSynthesis.speak(utt);
    } catch (_) {}
  }

  function getScreenExplanation(screenId) {
    const state = window.AF.gameState || {};
    const coins = state.coins || 0;
    const worldNum = state.activeWorld || 1;
    const worldTitle = document.getElementById('map-world-title')?.innerText || `Mundo ${worldNum}`;

    const mapDesc = {
      'screen-home': 'Bienvenido a Aventura Financiera. Aquí puedes elegir tu perfil de jugador, presionar Comenzar la Aventura para el modo normal, o activar Aventura Financiera orientada a Comunidades Rurales.',
      'screen-intro': 'Pantalla de bienvenida con Pigcoin. Escribe tu nombre y presiona Siguiente paso para iniciar el tutorial.',
      'screen-map': `Estás en el Mapa de ${cleanForSpeech(worldTitle)}. Tienes ${coins} monedas. Toca cualquier isla disponible para aprender y ganar monedas, o abre el Menú arriba a la izquierda.`,
      'screen-worlds': 'Mapa de los 5 Mundos. Elige entre el Archipiélago, Comercio, Ahorro, Puerto de Jorge o Metrópolis de la Licenciada María Paula.',
      'screen-store': `Estás en la Tienda Financiera con ${coins} monedas. Puedes adoptar mascotas, comprar accesorios, sobres holográficos de cartas y decoraciones.`,
      'screen-inventory': 'Estás en tu Inventario y Mi Plaza. Coloca decoraciones que generan monedas y ahorra en el Banco de Pigcoin.',
      'screen-missions': 'Estás en Misiones y Eventos. Revisa los retos diarios y semanales para ganar monedas extra.',
      'screen-cards': 'Estás en tu Álbum Holográfico de 42 Cartas Financieras. Abre sobres brillantes, toca cada carta para escuchar su lección o juega el Reto Relámpago.',
      'screen-pet': 'Estás en la Habitación Viva de tu Mascota. Toca el piso para que camine, coloca decoraciones, cuida su energía y ánimo y gana monedas bonus.',
      'screen-budget': 'Estás en el Centro Maestro de Presupuesto 50, 30, 20. Equilibra necesidades, gustos y ahorro.',
      'screen-arcade': 'Estás en la Sala de Minijuegos Pro. Puedes jugar Concurso de TV para 2 jugadores con la voz de Pigcoin, Inspector Anti-Estafas, Supermercado Interactivo con Carrito y retos arcade.',
      'screen-timelab': 'Estás en el Laboratorio El Viaje del Dinero en el Tiempo. Mueve el deslizador de cero a diez años para ver el efecto de la inflación y el interés compuesto.',
      'screen-vocabulary': 'Estás en el Diccionario del Joven Financiero. Pasa el cursor sobre cada tarjeta para escuchar su significado.',
      'screen-profile': 'Estás en tu Perfil y Logros. Consulta tu Radar de Competencias OCDE, entrenamiento adaptativo, medallas, diplomas y boleta PDF.',
      'screen-music': 'Estás en Ambiente Musical. Elige la melodía de fondo que más te guste.',
      'screen-info': 'Estás en Cultura Financiera. Escucha consejos prácticos sobre necesidades, deseos y ahorro.',
      'screen-challenge': 'Estás en el Desafío Diario Especial. Presiona Iniciar Reto Diario para ganar un premio de monedas.',
      'screen-complete': '¡Felicidades! Completaste el nivel. Escucha tus recompensas y presiona continuar.'
    };

    if (screenId === 'screen-lesson') {
      const title = document.getElementById('lesson-title')?.innerText || '';
      const text = document.getElementById('lesson-text')?.innerText || '';
      const tips = Array.from(document.querySelectorAll('#lesson-tips li')).map(li => li.innerText).join('. ');
      return `Lección antes de jugar: ${cleanForSpeech(title)}. ${cleanForSpeech(text)}. Consejos clave: ${cleanForSpeech(tips)}. Presiona Comenzar desafío cuando estés listo.`;
    }

    if (screenId === 'screen-game') {
      return readActiveGamePrompt();
    }

    return mapDesc[screenId] || '';
  }

  // Reparado: ahora lee #game-instructions + los nuevos componentes visuales 3D
  function readActiveGamePrompt() {
    const tag = document.getElementById('level-indicator-tag')?.innerText || '';
    const title = document.getElementById('game-title')?.innerText || '';
    const instr = document.getElementById('game-instructions')?.innerText || '';
    const area = document.getElementById('game-area');

    const parts = [];
    if (title || tag) parts.push(`${cleanForSpeech(title || tag)}.`);
    if (instr) parts.push(cleanForSpeech(instr));

    if (area) {
      const nodes = area.querySelectorAll('h2, h3, h4, p, .w1-showcase-caption, .w1-showcase-sub, .game-instruction, .scenario-box, .question-text, .budget-status');
      const seen = new Set(parts.map(p => p.toLowerCase()));
      nodes.forEach(n => {
        if (n.closest('button') || n.offsetParent === null) return;
        const t = cleanForSpeech(n.innerText);
        if (t && t.length > 2 && !seen.has(t.toLowerCase())) {
          seen.add(t.toLowerCase());
          parts.push(t);
        }
      });
    }

    parts.push('Pasa el mouse o usa el teclado sobre las opciones para escucharlas antes de elegir.');
    return parts.join(' ');
  }

  function announceCurrentScreen(screenId) {
    if (!isAccessibleOn()) return;
    const activeId = screenId || document.querySelector('.screen.active')?.id || 'screen-home';
    const text = getScreenExplanation(activeId);
    if (text) {
      setTimeout(() => speakAccessible(text, true), 220);
    }
  }

  // Filtros SVG científicos para daltonismo (Protanopía, Deuteranopía, Tritanopía)
  function ensureColorblindSvgFilters() {
    if (document.getElementById('af-cb-svg-filters')) return;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.id = 'af-cb-svg-filters';
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    svg.innerHTML = `
      <defs>
        <filter id="af-cb-protanopia">
          <feColorMatrix type="matrix" values="
            0.567, 0.433, 0,     0, 0
            0.558, 0.442, 0,     0, 0
            0,     0.242, 0.758, 0, 0
            0,     0,     0,     1, 0"/>
        </filter>
        <filter id="af-cb-deuteranopia">
          <feColorMatrix type="matrix" values="
            0.625, 0.375, 0,   0, 0
            0.700, 0.300, 0,   0, 0
            0,     0.300, 0.7, 0, 0
            0,     0,     0,   1, 0"/>
        </filter>
        <filter id="af-cb-tritanopia">
          <feColorMatrix type="matrix" values="
            0.950, 0.050, 0,     0, 0
            0,     0.433, 0.567, 0, 0
            0,     0.475, 0.525, 0, 0
            0,     0,     0,     1, 0"/>
        </filter>
      </defs>
    `;
    document.body.appendChild(svg);
  }

  // Regla visual flotante de lectura para dislexia
  function syncReadingRuler(enabled) {
    if (!enabled) {
      if (rulerEl) rulerEl.classList.add('hidden');
      return;
    }
    if (!rulerEl) {
      rulerEl = document.createElement('div');
      rulerEl.id = 'af-reading-ruler';
      rulerEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(rulerEl);
    }
    rulerEl.classList.remove('hidden');
    if (!rulerBound) {
      rulerBound = true;
      const moveRuler = (y) => {
        if (!rulerEl || rulerEl.classList.contains('hidden')) return;
        rulerEl.style.top = `${Math.max(0, y - 24)}px`;
      };
      document.addEventListener('pointermove', (e) => moveRuler(e.clientY), { passive: true });
      document.addEventListener('focusin', (e) => {
        if (!e.target || typeof e.target.getBoundingClientRect !== 'function') return;
        const r = e.target.getBoundingClientRect();
        if (r.height > 0) moveRuler(r.top + r.height / 2);
      }, true);
    }
  }

  function syncAccessibleUI() {
    const prefs = getPrefs();
    ensureColorblindSvgFilters();

    document.body.classList.toggle('accessible-mode-active', prefs.accessible);
    document.body.classList.toggle('acc-dyslexia-mode', prefs.dyslexia);
    document.body.classList.toggle('acc-stress-free', prefs.stressFree);

    // Filtros de daltonismo (aplicados sobre #game-container y #game-header para no romper fixed modals)
    document.body.classList.remove('acc-cb-protanopia', 'acc-cb-deuteranopia', 'acc-cb-tritanopia', 'acc-colorblind-symbols');
    if (prefs.colorblind && prefs.colorblind !== 'none') {
      document.body.classList.add(`acc-cb-${prefs.colorblind}`, 'acc-colorblind-symbols');
    }

    syncReadingRuler(prefs.dyslexia);

    const activeCount = countActiveModes(prefs);
    const btnAcc = document.getElementById('btn-accessibility');
    if (btnAcc) {
      btnAcc.setAttribute('aria-pressed', String(activeCount > 0));
      btnAcc.classList.toggle('active', activeCount > 0);
      btnAcc.innerText = activeCount > 0
        ? `🦮 Accesible (${activeCount})`
        : '🦮 Modo accesible';
    }

    // Botón flotante para repetir lectura (solo si el Narrador está activo)
    let repeatBtn = document.getElementById('btn-acc-repeat-read');
    if (prefs.accessible) {
      if (!repeatBtn) {
        repeatBtn = document.createElement('button');
        repeatBtn.id = 'btn-acc-repeat-read';
        repeatBtn.type = 'button';
        repeatBtn.className = 'btn small';
        repeatBtn.style.cssText = 'position:fixed;top:58px;left:14px;z-index:1000;background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;box-shadow:0 4px 14px rgba(2,132,199,0.45);border:2px solid #bae6fd;';
        repeatBtn.innerText = '🔊 Leer pantalla (R)';
        repeatBtn.onclick = () => {
          const modal = document.querySelector('.modal-backdrop:not(.hidden)');
          if (modal) speakAccessible(readModalText(modal), true);
          else announceCurrentScreen();
        };
        document.body.appendChild(repeatBtn);
      }
      repeatBtn.classList.remove('hidden');
    } else if (repeatBtn) {
      repeatBtn.classList.add('hidden');
    }

    // Pastilla discreta cuando Modo Sin Estrés está activo
    let calmBadge = document.getElementById('af-stress-free-pill');
    if (prefs.stressFree) {
      if (!calmBadge) {
        calmBadge = document.createElement('div');
        calmBadge.id = 'af-stress-free-pill';
        calmBadge.className = 'acc-calm-pill';
        calmBadge.textContent = '🧘 Sin Cronómetro';
        document.body.appendChild(calmBadge);
      }
      calmBadge.classList.remove('hidden');
    } else if (calmBadge) {
      calmBadge.classList.add('hidden');
    }

    if (window.AF.i18n?.translateDom) {
      const lang = window.AF.i18n.getLanguage?.() || 'es';
      if (lang !== 'es') window.AF.i18n.translateDom(document.body, lang);
    }
  }

  // ============================================================================
  // HUB MULTI-PERFIL DE ACCESIBILIDAD WCAG AAA (AL PULSAR #btn-accessibility)
  // ============================================================================
  function openAccessibilityHub() {
    document.getElementById('af-accessibility-hub-modal')?.remove();
    const prefs = getPrefs();

    const overlay = document.createElement('div');
    overlay.id = 'af-accessibility-hub-modal';
    overlay.className = 'modal-backdrop acc-hub-backdrop';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Centro de Accesibilidad WCAG AAA');

    function renderHub() {
      const cur = getPrefs();
      const totalOn = countActiveModes(cur);
      overlay.innerHTML = `
        <div class="acc-hub-card">
          <div class="acc-hub-head">
            <div>
              <span class="acc-hub-kicker">INCLUSIÓN MUNDIAL · WCAG AAA</span>
              <h3>Centro de Accesibilidad</h3>
              <p>Elige y combina los modos de apoyo que necesites. Se guardan automáticamente.</p>
            </div>
            <button type="button" class="acc-hub-close" id="acc-hub-x" aria-label="Cerrar">✕</button>
          </div>

          <div class="acc-hub-grid">
            <button type="button" class="acc-mode-tile ${cur.accessible ? 'is-on' : ''}" id="acc-toggle-narrator" aria-pressed="${cur.accessible}">
              <div class="acc-tile-top">
                <span class="acc-tile-ico">🔊</span>
                <span class="acc-tile-state">${cur.accessible ? 'ACTIVADO' : 'DESACTIVADO'}</span>
              </div>
              <h4>Narrador Automático + Alto Contraste</h4>
              <p>Lee pantallas, preguntas, respuestas y botones al pasar el cursor (tecla R repite lectura) y refuerza contrastes.</p>
            </button>

            <button type="button" class="acc-mode-tile ${cur.dyslexia ? 'is-on' : ''}" id="acc-toggle-dyslexia" aria-pressed="${cur.dyslexia}">
              <div class="acc-tile-top">
                <span class="acc-tile-ico">📖</span>
                <span class="acc-tile-state">${cur.dyslexia ? 'ACTIVADO' : 'DESACTIVADO'}</span>
              </div>
              <h4>Modo Lectura para Dislexia</h4>
              <p>Tipografía abierta de alta legibilidad, mayor espaciado entre letras/líneas y regla visual guía de renglón.</p>
            </button>

            <button type="button" class="acc-mode-tile ${cur.stressFree ? 'is-on' : ''}" id="acc-toggle-stressfree" aria-pressed="${cur.stressFree}">
              <div class="acc-tile-top">
                <span class="acc-tile-ico">🧘</span>
                <span class="acc-tile-state">${cur.stressFree ? 'ACTIVADO' : 'DESACTIVADO'}</span>
              </div>
              <h4>Modo Sin Cronómetro / Sin Estrés</h4>
              <p>Pausa relojes en Concurso de TV, retos de velocidad y actividades para jugar con calma a tu propio ritmo.</p>
            </button>

            <div class="acc-mode-tile acc-cb-tile ${cur.colorblind !== 'none' ? 'is-on' : ''}">
              <div class="acc-tile-top">
                <span class="acc-tile-ico">👁️</span>
                <span class="acc-tile-state">${cur.colorblind === 'none' ? 'SIN FILTRO' : cur.colorblind.toUpperCase()}</span>
              </div>
              <h4>Filtros de Daltonismo + Símbolos</h4>
              <p>Ajusta colores científicamente y agrega símbolos diferenciadores en botones y alertas.</p>
              <div class="acc-cb-pills">
                ${[
                  { id: 'none', label: 'Normal' },
                  { id: 'protanopia', label: 'Protanopía' },
                  { id: 'deuteranopia', label: 'Deuteranopía' },
                  { id: 'tritanopia', label: 'Tritanopía' }
                ].map(opt => `
                  <button type="button" class="acc-cb-pill ${cur.colorblind === opt.id ? 'is-active' : ''}" data-cb="${opt.id}">${opt.label}</button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="acc-hub-foot">
            <button type="button" class="btn small btn-outline-soft" id="acc-reset-all" ${totalOn === 0 ? 'disabled' : ''}>Desactivar todos</button>
            <button type="button" class="btn small" id="acc-hub-done" style="background:linear-gradient(135deg,#0ea5e9,#0284c7);color:#fff;">Guardar y Cerrar ✓</button>
          </div>
        </div>
      `;

      overlay.querySelector('#acc-toggle-narrator').onclick = () => {
        const next = { ...getPrefs(), accessible: !cur.accessible };
        savePrefs(next);
        syncAccessibleUI();
        renderHub();
        if (next.accessible) {
          speakAccessible('Narrador automático y alto contraste activados. Presiona la tecla R en cualquier momento para escuchar la pantalla.', true);
        } else {
          window.AF.audio?.stopSpeaking?.();
        }
      };

      overlay.querySelector('#acc-toggle-dyslexia').onclick = () => {
        const next = { ...getPrefs(), dyslexia: !cur.dyslexia };
        savePrefs(next);
        syncAccessibleUI();
        renderHub();
        if (next.accessible) speakAccessible(next.dyslexia ? 'Modo lectura para dislexia activado.' : 'Modo dislexia desactivado.', true);
      };

      overlay.querySelector('#acc-toggle-stressfree').onclick = () => {
        const next = { ...getPrefs(), stressFree: !cur.stressFree };
        savePrefs(next);
        syncAccessibleUI();
        renderHub();
        if (next.accessible) speakAccessible(next.stressFree ? 'Modo sin cronómetro activado.' : 'Modo sin cronómetro desactivado.', true);
      };

      overlay.querySelectorAll('[data-cb]').forEach(btn => {
        btn.onclick = () => {
          const next = { ...getPrefs(), colorblind: btn.dataset.cb };
          savePrefs(next);
          syncAccessibleUI();
          renderHub();
          if (next.accessible) speakAccessible(`Filtro de daltonismo: ${btn.textContent}.`, true);
        };
      });

      overlay.querySelector('#acc-reset-all').onclick = () => {
        savePrefs({ ...DEFAULT_PREFS });
        window.AF.audio?.stopSpeaking?.();
        syncAccessibleUI();
        renderHub();
      };

      const closeHub = () => {
        document.removeEventListener('keydown', onEsc);
        overlay.remove();
      };
      overlay.querySelector('#acc-hub-x').onclick = closeHub;
      overlay.querySelector('#acc-hub-done').onclick = closeHub;
      overlay.onclick = (e) => { if (e.target === overlay) closeHub(); };

      if (window.AF.i18n?.translateDom) {
        const lang = window.AF.i18n.getLanguage?.() || 'es';
        if (lang !== 'es') window.AF.i18n.translateDom(overlay, lang);
      }
    }

    const onEsc = (e) => {
      if (e.key === 'Escape') {
        document.removeEventListener('keydown', onEsc);
        overlay.remove();
      }
    };
    document.addEventListener('keydown', onEsc);

    renderHub();
    document.body.appendChild(overlay);
    if (prefs.accessible) {
      speakAccessible('Centro de Accesibilidad abierto. Elige entre Narrador, Lectura para Dislexia, Daltonismo o Modo Sin Cronómetro.', true);
    }
  }

  function readModalText(modalEl) {
    if (!modalEl) return '';
    const title = modalEl.querySelector('h2, h3, h4')?.innerText || '';
    const bodyParts = Array.from(modalEl.querySelectorAll('p, li, .detail-box'))
      .filter(el => el.offsetParent !== null)
      .map(el => cleanForSpeech(el.innerText))
      .filter(Boolean);
    return `Ventana abierta: ${cleanForSpeech(title)}. ${bodyParts.slice(0, 5).join('. ')}`;
  }

  function describeElement(target) {
    if (!target) return '';
    let label = target.getAttribute('aria-label') || target.getAttribute('data-speech') || '';

    if (!label) {
      if (target.classList.contains('level-btn')) {
        const islandName = target.querySelector('.island-name')?.innerText || '';
        const status = target.querySelector('.island-status-pill')?.innerText || '';
        const num = target.querySelector('.island-num')?.innerText || '';
        label = `${num}: ${islandName}. Estado: ${status}`;
      } else if (target.tagName === 'INPUT') {
        label = target.type === 'range'
          ? `Control deslizable. Valor actual: ${target.value}`
          : `Cuadro para escribir: ${target.placeholder || target.value || 'texto'}`;
      } else if (target.tagName === 'SELECT') {
        const selText = target.options?.[target.selectedIndex]?.text || '';
        label = `Lista de opciones. Seleccionado: ${selText}`;
      } else {
        label = target.innerText || target.textContent || target.title || '';
      }
    }

    if (!label && target.querySelector('img')) {
      label = target.querySelector('img').getAttribute('alt') || 'Elemento interactivo';
    }

    label = cleanForSpeech(label);
    if (!label) return '';

    const tag = target.tagName.toLowerCase();
    const isBtn = tag === 'button' || target.getAttribute('role') === 'button' || target.classList.contains('btn') || target.classList.contains('w1-choice-card') || target.classList.contains('inv-item-chip');
    if (isBtn && !label.toLowerCase().startsWith('botón')) {
      return `Botón: ${label}`;
    }
    return label;
  }

  function handlePointerOrFocus(el) {
    if (!isAccessibleOn()) return;
    if (!el || el === lastSpokenEl || el.id === 'btn-accessibility' || el.id === 'btn-acc-repeat-read') return;

    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      lastSpokenEl = el;
      const text = describeElement(el);
      if (text) speakAccessible(text, true);
    }, 160);
  }

  function initAccessibilityEngine() {
    const btnAcc = document.getElementById('btn-accessibility');
    if (btnAcc) {
      btnAcc.onclick = () => openAccessibilityHub();
    }

    const readableSelector = [
      'button',
      '[role="button"]',
      'a.btn',
      '.level-btn',
      '.w1-choice-card',
      '.w1-shelf-tag',
      '.store-item-card',
      '.inv-item-chip',
      '.card-tile',
      '.vocab-card',
      '.info-point',
      '.home-card',
      '.rules-box',
      '.achievement-card',
      '.world-card-entry',
      '.pet-avatar-stage',
      '.tv-buzzer-btn',
      '.insp-stamp-btn',
      '.mkt-shelf-card',
      'input',
      'select'
    ].join(', ');

    document.addEventListener('mouseover', (e) => {
      if (!isAccessibleOn()) return;
      const target = e.target.closest(readableSelector);
      if (target) handlePointerOrFocus(target);
    }, true);

    document.addEventListener('focusin', (e) => {
      if (!isAccessibleOn()) return;
      const target = e.target.closest(readableSelector);
      if (target) handlePointerOrFocus(target);
    }, true);

    document.addEventListener('mouseout', (e) => {
      if (lastSpokenEl && !lastSpokenEl.contains(e.relatedTarget)) {
        lastSpokenEl = null;
      }
    }, true);

    document.addEventListener('keydown', (e) => {
      if (!isAccessibleOn()) return;
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;
      if (e.key.toLowerCase() === 'r') {
        const modal = document.querySelector('.modal-backdrop:not(.hidden)');
        if (modal) speakAccessible(readModalText(modal), true);
        else announceCurrentScreen();
      }
    });

    const gameArea = document.getElementById('game-area');
    if (gameArea && typeof MutationObserver !== 'undefined') {
      let areaTimer = null;
      gameAreaObserver = new MutationObserver(() => {
        if (!isAccessibleOn()) return;
        const gameScr = document.getElementById('screen-game');
        if (!gameScr || !gameScr.classList.contains('active')) return;
        clearTimeout(areaTimer);
        areaTimer = setTimeout(() => {
          const prompt = readActiveGamePrompt();
          if (prompt) speakAccessible(prompt, true);
        }, 380);
      });
      gameAreaObserver.observe(gameArea, { childList: true });
    }

    if (typeof MutationObserver !== 'undefined') {
      modalObserver = new MutationObserver((mutations) => {
        if (!isAccessibleOn()) return;
        for (const m of mutations) {
          if (m.type === 'childList') {
            m.addedNodes.forEach(node => {
              if (node.nodeType === 1 && node.classList?.contains('modal-backdrop') && !node.classList.contains('hidden')) {
                setTimeout(() => speakAccessible(readModalText(node), true), 220);
              }
            });
          } else if (m.type === 'attributes' && m.attributeName === 'class') {
            const el = m.target;
            if (el.classList?.contains('modal-backdrop') && !el.classList.contains('hidden')) {
              setTimeout(() => speakAccessible(readModalText(el), true), 220);
            }
          }
        }
      });
      modalObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    syncAccessibleUI();
  }

  window.AF.isStressFreeMode = isStressFreeMode;
  window.AF.accessibility = {
    isOn: isAccessibleOn,
    isStressFree: isStressFreeMode,
    getPrefs,
    openHub: openAccessibilityHub,
    openAccessibilityHub,
    speak: speakAccessible,
    announceScreen: announceCurrentScreen,
    readActiveGamePrompt,
    syncUI: syncAccessibleUI,
    init: initAccessibilityEngine
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccessibilityEngine);
  } else {
    initAccessibilityEngine();
  }
})();
