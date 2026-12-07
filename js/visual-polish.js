/**
 * ==============================================================================
 * AVENTURA FINANCIERA — VISUAL POLISH (7 SISTEMAS VISUALES DE ESTUDIO)
 * ==============================================================================
 * 1. Monedas volando en arco al marcador del HUD (Coin Fly Juice)
 * 2. Mascota viva interactiva con trucos y burbujas al tocarla
 * 3. Clima y atmósfera vectorial única por cada uno de los 5 Mundos (+ Rural)
 * 4. Transición tipo caricatura "Iris de Pigcoin" al cambiar de pantalla
 * 5. Pantalla de Victoria con 3 estrellas cayendo 1-2-3, mascota y barra XP
 * 6. Brillo holográfico 3D interactivo en cartas, logros, tienda y diplomas
 * 7. Guarida / Cuarto visual interactivo de tu mascota que crece con tu progreso
 */

window.AF = window.AF || {};

(function() {
  let lastCoinFlyAt = 0;
  let lastOrigin = { x: window.innerWidth / 2, y: window.innerHeight * 0.55 };
  let lastScreenId = 'screen-home';
  let irisTimeout = null;
  let holoActiveEl = null;

  const PET_SVGS = {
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

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function getActivePetMeta() {
    const key = window.AF.gameState?.pet?.activePet || 'pig';
    const meta = window.AF.inventory?.petMetadata?.[key];
    return {
      key,
      name: meta?.name || 'Pigcoin',
      icon: meta?.icon || PET_SVGS[key] || 'assets/mascots/pig.svg'
    };
  }

  // ============================================================================
  // 1. MONEDAS VOLANDO EN ARCO HACIA EL CONTADOR DEL HUD (COIN FLY JUICE)
  // ============================================================================
  function launchCoinsToHud(amount = 10, originX = null, originY = null) {
    if (prefersReducedMotion()) return;
    if (document.body.dataset.switchingProfile === '1') return;

    const header = document.getElementById('game-header');
    const pill = document.querySelector('.coins-pill');
    if (!header || header.classList.contains('hidden') || !pill) return;

    const now = performance.now();
    if (now - lastCoinFlyAt < 260) return;
    lastCoinFlyAt = now;

    const targetRect = pill.getBoundingClientRect();
    if (targetRect.width < 10 || targetRect.height < 10) return;

    const endX = targetRect.left + targetRect.width * 0.35;
    const endY = targetRect.top + targetRect.height * 0.5;

    const sx = (typeof originX === 'number' && originX > 0)
      ? originX
      : (lastOrigin.x > 0 && lastOrigin.y > 90 ? lastOrigin.x : window.innerWidth * 0.5);
    const sy = (typeof originY === 'number' && originY > 0)
      ? originY
      : (lastOrigin.y > 90 ? lastOrigin.y : window.innerHeight * 0.52);

    // Etiqueta flotante "+XX 🪙" en el punto de origen
    if (amount > 0) {
      const tag = document.createElement('div');
      tag.className = 'vp-coin-delta-pop';
      tag.textContent = `+${Math.round(amount)} 🪙`;
      tag.style.left = `${Math.max(50, Math.min(window.innerWidth - 90, sx))}px`;
      tag.style.top = `${Math.max(80, Math.min(window.innerHeight - 60, sy - 16))}px`;
      document.body.appendChild(tag);
      setTimeout(() => tag.remove(), 950);
    }

    const coinCount = Math.min(7, Math.max(3, Math.ceil(Math.abs(amount) / 10)));
    for (let i = 0; i < coinCount; i++) {
      const delay = i * 62;
      setTimeout(() => {
        const coin = document.createElement('div');
        coin.className = 'vp-fly-coin';
        coin.innerHTML = '<span>$</span>';
        document.body.appendChild(coin);

        const spreadX = (Math.random() - 0.5) * 90;
        const spreadY = (Math.random() - 0.5) * 44;
        const startX = sx + spreadX * 0.35;
        const startY = sy + spreadY * 0.35;

        // Punto de control elevado para una curva parabólica natural
        const ctrlX = (startX + endX) * 0.5 + spreadX * 1.4;
        const ctrlY = Math.min(startY, endY) - 60 - Math.random() * 65;

        const dur = 540 + Math.random() * 140;
        const t0 = performance.now();

        function frame(tNow) {
          const raw = Math.min(1, (tNow - t0) / dur);
          // Ease-in-out cúbico con aceleración al entrar al HUD
          const t = raw < 0.5
            ? 2 * raw * raw
            : 1 - Math.pow(-2 * raw + 2, 2) / 2;
          const inv = 1 - t;
          const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
          const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
          const scale = 0.72 + Math.sin(raw * Math.PI) * 0.45 - raw * 0.25;
          const rot = raw * 520;

          coin.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(2)}) rotate(${rot.toFixed(0)}deg)`;
          coin.style.opacity = raw > 0.88 ? String((1 - raw) / 0.12) : '1';

          if (raw < 1) {
            requestAnimationFrame(frame);
          } else {
            coin.remove();
            if (i === 0 || i === coinCount - 1) {
              pill.classList.remove('vp-coin-hit');
              void pill.offsetWidth;
              pill.classList.add('vp-coin-hit');
              if (i === 0 && window.AF.audio?.playTone) {
                window.AF.audio.playTone(1046.5, 65, 'sine', 0.11);
              }
            }
          }
        }
        requestAnimationFrame(frame);
      }, delay);
    }
  }

  // ============================================================================
  // 2. MASCOTA VIVA CON TRUCOS INTERACTIVOS AL TOCARLA
  // ============================================================================
  const TRICK_CLASSES = ['vp-trick-spin', 'vp-trick-hop', 'vp-trick-wiggle', 'vp-trick-flip'];
  const TRICK_PARTICLES = [
    ['✨', '⭐', '🌟'],
    ['💖', '💕', '✨'],
    ['🪙', '✨', '💰'],
    ['🎵', '🎶', '✨']
  ];

  function getMascotQuotes() {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const name = getActivePetMeta().name;
    if (isRural) {
      return [
        `¡Hola! ${name} te manda buena cosecha hoy 🌽`,
        '¡Cada monedita cuidada hace crecer tu ahorro! 🌱',
        '¡Choca esas patitas! Vamos paso a paso 🐾',
        '¡Guardar primero te da tranquilidad después! ✨',
        '¡Qué buen equipo hacemos en la comunidad! 🤝'
      ];
    }
    return [
      `¡Oink! ${name} está listo para ahorrar contigo 🪙`,
      '¡Choca esas pezuñas! ¡Tú puedes con todo! ✨',
      '¡Cada moneda que cuidas acerca tus sueños! 🌟',
      '¡Jeje, eso me hace cosquillas! 💖',
      '¡Ahorrar hoy es un superpoder para mañana! 🚀'
    ];
  }

  function triggerMascotTrick(targetEl, showFloatingQuote = true) {
    if (!targetEl) return;
    const idx = Math.floor(Math.random() * TRICK_CLASSES.length);
    const trickCls = TRICK_CLASSES[idx];

    const visualNode = targetEl.querySelector('img') || targetEl;
    TRICK_CLASSES.forEach(c => visualNode.classList.remove(c));
    void visualNode.offsetWidth;
    visualNode.classList.add(trickCls);
    setTimeout(() => visualNode.classList.remove(trickCls), 720);

    // Sonidito alegre
    if (window.AF.audio?.playTone) {
      const notes = [659.25, 783.99, 987.77, 880];
      const base = notes[idx % notes.length];
      window.AF.audio.playTone(base, 70, 'sine', 0.13);
      setTimeout(() => window.AF.audio.playTone(base * 1.25, 95, 'triangle', 0.14), 70);
    }

    // Partículas juguetonas alrededor de la mascota
    const rect = targetEl.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.4;
    const set = TRICK_PARTICLES[idx];

    set.forEach((sym, i) => {
      const p = document.createElement('span');
      p.className = 'vp-trick-particle';
      p.textContent = sym;
      p.style.left = `${cx + (i - 1) * 24 + (Math.random() * 12 - 6)}px`;
      p.style.top = `${cy + (Math.random() * 10 - 5)}px`;
      p.style.animationDelay = `${i * 0.06}s`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 950);
    });

    if (showFloatingQuote) {
      document.querySelectorAll('.vp-mascot-toast').forEach(el => el.remove());
      const quotes = getMascotQuotes();
      const toast = document.createElement('div');
      toast.className = 'vp-mascot-toast';
      toast.textContent = quotes[Math.floor(Math.random() * quotes.length)];
      const clampedX = Math.max(130, Math.min(window.innerWidth - 130, cx));
      const clampedY = rect.top > 90 ? rect.top - 14 : rect.bottom + 42;
      toast.style.left = `${clampedX}px`;
      toast.style.top = `${clampedY}px`;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2200);
    }
  }

  function initInteractiveMascots() {
    const selectors = [
      { sel: '.cine-hero-emblem', tip: '¡Toca a Pigcoin para verlo hacer un truco!' },
      { sel: '.mascot-img-wrap', tip: '¡Toca a tu mascota para saludarla!' },
      { sel: '#game-buddy-avatar-wrap', tip: '¡Toca a tu compañero para animarlo!' }
    ];
    selectors.forEach(({ sel, tip }) => {
      const el = document.querySelector(sel);
      if (el && !el.title) el.title = tip;
    });

    document.addEventListener('click', (e) => {
      lastOrigin.x = e.clientX;
      lastOrigin.y = e.clientY;

      const hero = e.target.closest('.cine-hero-emblem');
      if (hero) {
        triggerMascotTrick(hero, true);
        return;
      }
      const hudPet = e.target.closest('.mascot-img-wrap');
      if (hudPet) {
        triggerMascotTrick(hudPet, true);
        return;
      }
      const buddy = e.target.closest('#game-buddy-avatar-wrap');
      if (buddy) {
        triggerMascotTrick(buddy, true);
        return;
      }
      const petStage = e.target.closest('#pet-interactive-stage');
      if (petStage) {
        // Complementa cuddlePet() con un truco extra sin duplicar burbuja
        triggerMascotTrick(petStage, false);
      }
    }, true);
  }

  // ============================================================================
  // 3. CLIMA Y ATMÓSFERA VECTORIAL DISTINTA EN CADA MUNDO (+ MODO RURAL)
  // ============================================================================
  function buildAtmosphereMarkup(worldId, isRural) {
    const w = Number(worldId) || 1;
    let content = '';

    if (w === 1) {
      // Mundo 1: Archipiélago — Olitas suaves, gaviotas cruzando y burbujitas
      content = `
        <svg class="vp-atmo-svg" viewBox="0 0 1000 320" preserveAspectRatio="none">
          <g class="vp-seagull-flight" opacity="0.58" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round">
            <path d="M 80 54 Q 90 42 100 54 Q 110 42 120 54"/>
            <path d="M 145 72 Q 153 63 161 72 Q 169 63 177 72" stroke-width="2"/>
          </g>
          <g class="vp-seagull-flight-2" opacity="0.45" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round">
            <path d="M 520 42 Q 528 32 536 42 Q 544 32 552 42"/>
          </g>
          <path class="vp-atmo-wave-1" d="M -80 284 Q 20 264 120 284 T 320 284 T 520 284 T 720 284 T 920 284 T 1120 284 L 1120 330 L -80 330 Z" fill="rgba(56,189,248,0.16)"/>
          <path class="vp-atmo-wave-2" d="M -80 298 Q 30 280 140 298 T 360 298 T 580 298 T 800 298 T 1020 298 T 1240 298 L 1240 330 L -80 330 Z" fill="rgba(14,165,233,0.14)"/>
        </svg>
        <span class="vp-atmo-bubble" style="left:12%;animation-delay:0s;"></span>
        <span class="vp-atmo-bubble" style="left:36%;animation-delay:1.8s;"></span>
        <span class="vp-atmo-bubble" style="left:68%;animation-delay:0.9s;"></span>
        <span class="vp-atmo-bubble" style="left:86%;animation-delay:2.6s;"></span>
      `;
    } else if (w === 2) {
      // Mundo 2: Isla del Comercio — Hojitas flotando + luciérnagas doradas
      content = `
        <span class="vp-atmo-leaf" style="left:10%;animation-delay:0s;">🍃</span>
        <span class="vp-atmo-leaf" style="left:32%;animation-delay:2.1s;">🍂</span>
        <span class="vp-atmo-leaf" style="left:64%;animation-delay:1.1s;">🍃</span>
        <span class="vp-atmo-leaf" style="left:84%;animation-delay:3.3s;">🌿</span>
        <span class="vp-atmo-firefly" style="left:18%;top:28%;animation-delay:0s;"></span>
        <span class="vp-atmo-firefly" style="left:48%;top:64%;animation-delay:1.2s;"></span>
        <span class="vp-atmo-firefly" style="left:75%;top:35%;animation-delay:2.4s;"></span>
        <span class="vp-atmo-firefly" style="left:88%;top:72%;animation-delay:0.7s;"></span>
      `;
    } else if (w === 3) {
      // Mundo 3: Ciudad del Ahorro — Globitos suaves y destellos dorados de feria
      content = `
        <span class="vp-atmo-balloon" style="left:9%;animation-delay:0s;color:#fb7185;">🎈</span>
        <span class="vp-atmo-balloon" style="left:46%;animation-delay:2.5s;color:#38bdf8;">🎈</span>
        <span class="vp-atmo-balloon" style="left:82%;animation-delay:1.3s;color:#facc15;">🎈</span>
        <span class="vp-atmo-spark" style="left:22%;top:32%;animation-delay:0.4s;">✦</span>
        <span class="vp-atmo-spark" style="left:62%;top:24%;animation-delay:1.7s;">✦</span>
        <span class="vp-atmo-spark" style="left:78%;top:68%;animation-delay:2.8s;">✦</span>
      `;
    } else if (w === 4) {
      // Mundo 4: Puerto de las Oportunidades — Nubes suaves + brisa marina brillante
      content = `
        <svg class="vp-atmo-svg" viewBox="0 0 1000 320" preserveAspectRatio="none">
          <g class="vp-atmo-cloud-1" fill="rgba(255,255,255,0.45)">
            <ellipse cx="140" cy="52" rx="52" ry="16"/>
            <ellipse cx="168" cy="44" rx="34" ry="15"/>
            <ellipse cx="114" cy="49" rx="28" ry="13"/>
          </g>
          <g class="vp-atmo-cloud-2" fill="rgba(255,255,255,0.36)">
            <ellipse cx="760" cy="70" rx="64" ry="18"/>
            <ellipse cx="795" cy="60" rx="40" ry="16"/>
            <ellipse cx="728" cy="66" rx="32" ry="14"/>
          </g>
        </svg>
        <span class="vp-atmo-spark" style="left:26%;top:55%;animation-delay:0.2s;">✨</span>
        <span class="vp-atmo-spark" style="left:70%;top:42%;animation-delay:1.6s;">✨</span>
      `;
    } else {
      // Mundo 5: Metrópolis Financiera — Estrellitas parpadeando y cometa cruzando
      content = `
        <span class="vp-atmo-star" style="left:8%;top:16%;animation-delay:0s;">✦</span>
        <span class="vp-atmo-star" style="left:24%;top:34%;animation-delay:0.9s;">★</span>
        <span class="vp-atmo-star" style="left:45%;top:14%;animation-delay:1.6s;">✦</span>
        <span class="vp-atmo-star" style="left:66%;top:28%;animation-delay:0.5s;">★</span>
        <span class="vp-atmo-star" style="left:85%;top:18%;animation-delay:2.1s;">✦</span>
        <span class="vp-atmo-star" style="left:92%;top:58%;animation-delay:1.2s;">✦</span>
        <span class="vp-atmo-comet"></span>
      `;
    }

    if (isRural) {
      content += `
        <span class="vp-atmo-firefly" style="left:28%;top:22%;animation-delay:0.4s;"></span>
        <span class="vp-atmo-firefly" style="left:72%;top:62%;animation-delay:1.8s;"></span>
      `;
    }

    return content;
  }

  function renderWorldAtmosphere(worldId) {
    const mapContainer = document.querySelector('.world-map-container');
    if (!mapContainer) return;

    let layer = mapContainer.querySelector('.vp-world-atmosphere');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'vp-world-atmosphere';
      layer.setAttribute('aria-hidden', 'true');
      mapContainer.insertBefore(layer, mapContainer.firstChild);
    }

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    layer.dataset.world = String(worldId || 1);
    layer.innerHTML = buildAtmosphereMarkup(worldId, isRural);
  }

  // ============================================================================
  // 4. TRANSICIÓN TIPO CARICATURA "IRIS DE PIGCOIN" AL CAMBIAR DE PANTALLA
  // ============================================================================
  const IRIS_TARGET_SCREENS = new Set([
    'screen-map', 'screen-worlds', 'screen-game', 'screen-lesson',
    'screen-complete', 'screen-pet', 'screen-timelab', 'screen-arcade', 'screen-home'
  ]);

  function ensureIrisOverlay() {
    let el = document.getElementById('vp-iris-overlay');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vp-iris-overlay';
      el.className = 'vp-iris-overlay';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `
        <div class="vp-iris-curtain"></div>
        <div class="vp-iris-badge">
          <img id="vp-iris-mascot" src="assets/mascots/pig.svg" alt="" width="74" height="74">
        </div>
      `;
      document.body.appendChild(el);
    }
    return el;
  }

  function playCartoonIris(nextScreenId) {
    if (prefersReducedMotion()) {
      lastScreenId = nextScreenId;
      return;
    }
    const prev = lastScreenId;
    lastScreenId = nextScreenId;

    if (!prev || prev === nextScreenId) return;
    if (!IRIS_TARGET_SCREENS.has(nextScreenId)) return;

    const overlay = ensureIrisOverlay();
    const img = document.getElementById('vp-iris-mascot');
    if (img) img.src = getActivePetMeta().icon;

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    overlay.classList.toggle('is-rural', isRural);
    overlay.classList.remove('is-playing');
    void overlay.offsetWidth;
    overlay.classList.add('is-playing');

    clearTimeout(irisTimeout);
    irisTimeout = setTimeout(() => {
      overlay.classList.remove('is-playing');
    }, 460);
  }

  // ============================================================================
  // 5. PANTALLA DE VICTORIA CON 3 ESTRELLAS CAYENDO 1 → 2 → 3 + MASCOTA + XP
  // ============================================================================
  function playVictoryShowcase(levelId, earnedCoins, firstTime) {
    const starsBox = document.getElementById('vp-victory-stars');
    const petImg = document.getElementById('vp-complete-pet-img');
    const xpBox = document.getElementById('vp-victory-xp-box');

    // Estrellas ganadas según desempeño en la ronda
    const errs = Number(window.runErrors) || 0;
    const isBoss = [11, 206, 306, 406, 506].includes(Number(levelId));
    const starsEarned = (errs === 0 || isBoss) ? 3 : errs <= 2 ? 2 : 1;

    if (starsBox) {
      starsBox.innerHTML = [1, 2, 3].map(n => {
        const lit = n <= starsEarned;
        const size = n === 2 ? 66 : 52;
        return `
          <div class="vp-vstar-slot ${lit ? 'is-lit' : 'is-dim'}" style="--vstar-delay:${(0.14 + (n - 1) * 0.24).toFixed(2)}s;">
            <svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <linearGradient id="vpStarGrad${n}" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#fef08a"/>
                  <stop offset="50%" stop-color="#facc15"/>
                  <stop offset="100%" stop-color="#ea580c"/>
                </linearGradient>
              </defs>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                       fill="${lit ? `url(#vpStarGrad${n})` : '#cbd5e1'}"
                       stroke="${lit ? '#b45309' : '#94a3b8'}"
                       stroke-width="1.4"
                       stroke-linejoin="round"/>
            </svg>
            ${lit ? '<span class="vp-vstar-ring"></span>' : ''}
          </div>
        `;
      }).join('');

      // Acorde ascendente mientras cae cada estrella
      if (window.AF.audio?.playTone) {
        const starNotes = [523.25, 659.25, 783.99];
        for (let i = 0; i < starsEarned; i++) {
          setTimeout(() => {
            window.AF.audio.playTone(starNotes[i], 110, 'triangle', 0.16);
          }, 160 + i * 240);
        }
        if (starsEarned === 3) {
          setTimeout(() => window.AF.audio.playTone(1046.5, 220, 'sine', 0.18), 860);
        }
      }
    }

    // Mascota activa celebrando junto al trofeo
    if (petImg) {
      const pet = getActivePetMeta();
      petImg.src = pet.icon;
      petImg.alt = pet.name;
      if (window.AF.inventory?.syncWearablesOnImage) {
        window.AF.inventory.syncWearablesOnImage(petImg, pet.key);
      }
    }

    // Barra de XP animada
    if (xpBox && window.AF.economy?.getPlayerLevelInfo) {
      const state = window.AF.gameState || { xp: 0 };
      const xp = state.xp || 0;
      const lvl = window.AF.economy.getPlayerLevelInfo(xp);
      const span = Math.max(1, (lvl.nextXp || 100) - (lvl.minXp || 0));
      const pct = Math.min(100, Math.max(8, Math.round(((xp - (lvl.minXp || 0)) / span) * 100)));

      xpBox.innerHTML = `
        <div class="vp-vxp-top">
          <span>⚡ Rango: <strong>${lvl.title}</strong> (Nv. ${lvl.level})</span>
          <span class="vp-vxp-num">${xp} / ${lvl.nextXp} XP</span>
        </div>
        <div class="vp-vxp-track">
          <div class="vp-vxp-fill" id="vp-vxp-fill-bar" style="width:0%;"></div>
        </div>
      `;
      requestAnimationFrame(() => {
        setTimeout(() => {
          const fill = document.getElementById('vp-vxp-fill-bar');
          if (fill) fill.style.width = `${pct}%`;
        }, 220);
      });
    }

    // Lluvia de confeti de celebración
    if (window.AF.economy?.launchConfetti) {
      window.AF.economy.launchConfetti(starsEarned === 3 ? 65 : 38);
    }
  }

  // ============================================================================
  // 6. BRILLO HOLOGRÁFICO 3D INTERACTIVO EN CARTAS, LOGROS, TIENDA Y DIPLOMAS
  // ============================================================================
  const HOLO_SELECTOR = '.card-tile.unlocked, .card-reveal-panel, .store-item-card, .achievement-card, .world-card-entry, .diploma-landscape-frame';

  function resetHoloCard(el) {
    if (!el) return;
    el.classList.remove('vp-holo-active');
    el.style.removeProperty('--vp-rx');
    el.style.removeProperty('--vp-ry');
    el.style.removeProperty('--vp-gx');
    el.style.removeProperty('--vp-gy');
  }

  function initHoloCards() {
    if (prefersReducedMotion()) return;

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const card = e.target.closest(HOLO_SELECTOR);
      if (card !== holoActiveEl) {
        resetHoloCard(holoActiveEl);
        holoActiveEl = card;
      }
      if (!card) return;

      const rect = card.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;

      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const isLarge = card.classList.contains('diploma-landscape-frame');
      const maxTilt = isLarge ? 2.4 : 6.5;

      const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);
      const rx = (-(py - 0.5) * 2 * maxTilt).toFixed(2);

      card.classList.add('vp-holo-active');
      card.style.setProperty('--vp-rx', `${rx}deg`);
      card.style.setProperty('--vp-ry', `${ry}deg`);
      card.style.setProperty('--vp-gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--vp-gy', `${(py * 100).toFixed(1)}%`);
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      resetHoloCard(holoActiveEl);
      holoActiveEl = null;
    });
  }

  // ============================================================================
  // 7. HABITACIÓN VIVA INTERACTIVA DE PIGCOIN (CAMINA, REACCIONA, DECORA Y BONO)
  // ============================================================================
  const ROOM_DECOR_ITEMS = [
    {
      id: 'piggy_gold', name: 'Alcancía Dorada', xPct: 22, left: '16%', bottom: '12%', w: 54,
      quote: '¡Mi alcancía dorada brilla! Cada moneda cuenta.',
      svg: '<svg viewBox="0 0 56 56" fill="none"><ellipse cx="28" cy="34" rx="19" ry="13" fill="#facc15" stroke="#92400e" stroke-width="2.4"/><circle cx="46" cy="32" r="5" fill="#fde047" stroke="#92400e" stroke-width="2"/><rect x="21" y="22" width="12" height="3.5" rx="1.6" fill="#78350f"/><circle cx="27" cy="12" r="6.5" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/><circle cx="37" cy="31" r="2.2" fill="#0f172a"/><path d="M18 45v5M37 45v5" stroke="#92400e" stroke-width="3.2" stroke-linecap="round"/></svg>'
    },
    {
      id: 'star_rug', name: 'Alfombra Estelar', xPct: 50, left: '34%', bottom: '5%', w: 196,
      quote: '¡Qué suave y elegante quedó esta alfombra estelar!',
      svg: '<svg viewBox="0 0 200 44" fill="none"><ellipse cx="100" cy="22" rx="94" ry="18" fill="#1e3a8a" stroke="#facc15" stroke-width="3"/><ellipse cx="100" cy="22" rx="74" ry="12" fill="#0284c7" opacity="0.65" stroke="#7dd3fc" stroke-width="1.5" stroke-dasharray="6 4"/><polygon points="100,10 104,18 113,19 106,24 108,32 100,27 92,32 94,24 87,19 96,18" fill="#fde047"/></svg>'
    },
    {
      id: 'rainbow_lamp', name: 'Lámpara Estrella', xPct: 33, left: '29%', bottom: '18%', w: 46,
      quote: '¡Esta lámpara estrella ilumina toda mi habitación!',
      svg: '<svg viewBox="0 0 48 86" fill="none"><ellipse cx="24" cy="80" rx="14" ry="4.5" fill="#78350f"/><rect x="22" y="34" width="4" height="46" fill="#f59e0b"/><path d="M8 36L14 14h20l6 22H8z" fill="#fef08a" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/><circle cx="24" cy="25" r="16" fill="#fde047" opacity="0.22"/><polygon points="24,18 26,23 31,23.5 27,26.5 28,31 24,28.5 20,31 21,26.5 17,23.5 22,23" fill="#f97316"/></svg>'
    },
    {
      id: 'coin_bonsai', name: 'Bonsái de Monedas', xPct: 72, left: '68%', bottom: '13%', w: 62,
      quote: '¡Mira cómo crece mi Bonsái de Monedas con paciencia!',
      svg: '<svg viewBox="0 0 64 68" fill="none"><polygon points="18,48 46,48 41,62 23,62" fill="#ea580c" stroke="#9a3412" stroke-width="2.2"/><path d="M32 48V28" stroke="#78350f" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="26" r="11" fill="#16a34a"/><circle cx="42" cy="26" r="11" fill="#16a34a"/><circle cx="32" cy="18" r="14" fill="#22c55e"/><circle cx="22" cy="24" r="4.5" fill="#facc15" stroke="#b45309" stroke-width="1.2"/><circle cx="41" cy="23" r="4.5" fill="#fde047" stroke="#b45309" stroke-width="1.2"/><circle cx="32" cy="14" r="5" fill="#fef08a" stroke="#b45309" stroke-width="1.2"/></svg>'
    },
    {
      id: 'titan_throne', name: 'Cojín Real Titán', xPct: 84, left: '79%', bottom: '12%', w: 68,
      quote: '¡Un descanso digno de un verdadero Titán Financiero!',
      svg: '<svg viewBox="0 0 72 52" fill="none"><rect x="8" y="24" width="56" height="22" rx="11" fill="#7e22ce" stroke="#fde047" stroke-width="2.6"/><rect x="14" y="18" width="44" height="12" rx="6" fill="#a855f7" stroke="#fef08a" stroke-width="1.8"/><path d="M24 18l3-10 5 5 4-7 4 7 5-5 3 10H24z" fill="#fde047" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/></svg>'
    }
  ];

  const IDLE_LINES = [
    '¡Hoy es un gran día para ahorrar!',
    '¡Haz clic en el piso y caminaré hacia ti!',
    '¡Cuidarme con constancia da +25 monedas!',
    '¡Presupuesto 50/30/20 siempre en mente!',
    '¡Me encanta explorar mi habitación!'
  ];

  let petWalkTimer = null;
  let petBubbleTimer = null;
  let currentPetX = 50;

  function getTodayKeyLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function ensureLivingPetState() {
    const state = window.AF.gameState;
    if (!state) return { happiness: 90, energy: 95, careActions: 0, careBonusDate: '', roomDecor: ['piggy_gold', 'star_rug', 'rainbow_lamp'] };
    if (!state.pet) state.pet = {};
    if (typeof state.pet.happiness !== 'number') state.pet.happiness = 90;
    if (typeof state.pet.energy !== 'number') state.pet.energy = 95;
    if (typeof state.pet.careActions !== 'number') state.pet.careActions = 0;
    if (!Array.isArray(state.pet.roomDecor)) state.pet.roomDecor = ['piggy_gold', 'star_rug', 'rainbow_lamp'];
    return state.pet;
  }

  function showPetBubble(text) {
    const b = document.getElementById('pl-pet-bubble');
    if (!b) return;
    b.textContent = text;
    b.classList.add('is-visible');
    if (petBubbleTimer) clearTimeout(petBubbleTimer);
    petBubbleTimer = setTimeout(() => b.classList.remove('is-visible'), 3200);
  }

  function spawnRoomParticles(stage, xPct, symbols, color) {
    if (!stage) return;
    symbols.forEach((sym, i) => {
      const p = document.createElement('span');
      p.className = 'pl-fx-particle';
      p.textContent = sym;
      p.style.left = `${xPct + (Math.random() * 10 - 5)}%`;
      p.style.bottom = `${30 + Math.random() * 14}%`;
      p.style.color = color || '#fde047';
      p.style.fontSize = `${14 + Math.round(Math.random() * 7)}px`;
      p.style.setProperty('--px', `${Math.round((i - symbols.length / 2) * 18)}px`);
      stage.appendChild(p);
      setTimeout(() => p.remove(), 980);
    });
  }

  function walkPetTo(targetPct, reactQuote = null, excitedAfter = false) {
    const walker = document.getElementById('pl-pet-walker');
    if (!walker) return;
    const clamped = Math.max(12, Math.min(86, Number(targetPct) || 50));
    const goingLeft = clamped < currentPetX;
    walker.classList.toggle('facing-left', goingLeft);
    walker.classList.add('is-walking');
    walker.style.left = `${clamped}%`;
    currentPetX = clamped;

    setTimeout(() => {
      if (!document.body.contains(walker)) return;
      walker.classList.remove('is-walking');
      if (excitedAfter) {
        walker.classList.add('is-excited');
        setTimeout(() => walker.classList.remove('is-excited'), 1100);
      }
      if (reactQuote) showPetBubble(reactQuote);
    }, 1250);
  }

  function startPetAutonomy() {
    const IDLE_LINES_RURAL = [
      '¡A cuidar la cosecha y el ahorro familiar!',
      '¡Haz clic en el piso y caminaré hacia ti!',
      '¡Cuidarme con constancia da +25 monedas!',
      '¡Qué bonito paisaje del campo por la ventana!',
      '¡Ahorrar tras vender en la plaza da tranquilidad!'
    ];
    if (petWalkTimer) clearInterval(petWalkTimer);
    petWalkTimer = setInterval(() => {
      const petScr = document.getElementById('screen-pet');
      const walker = document.getElementById('pl-pet-walker');
      if (!petScr || !petScr.classList.contains('active') || !walker) return;
      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      const pool = isRural ? IDLE_LINES_RURAL : IDLE_LINES;
      const nextX = 16 + Math.floor(Math.random() * 68);
      const quote = Math.random() < 0.45 ? pool[Math.floor(Math.random() * pool.length)] : null;
      walkPetTo(nextX, quote, false);
    }, 3900);
  }

  function updatePetRoomBars() {
    const petState = ensureLivingPetState();
    const today = getTodayKeyLocal();
    const claimedToday = petState.careBonusDate === today;
    const careProg = Math.min(4, petState.careActions || 0);

    const moodVal = document.getElementById('pl-mood-val');
    const moodBar = document.getElementById('pl-mood-bar');
    const engVal = document.getElementById('pl-energy-val');
    const engBar = document.getElementById('pl-energy-bar');
    const careVal = document.getElementById('pl-care-val');
    const careBar = document.getElementById('pl-care-bar');
    const bonusBtn = document.getElementById('pl-claim-bonus-btn');

    if (moodVal) moodVal.textContent = `${Math.round(petState.happiness)}%`;
    if (moodBar) moodBar.style.width = `${Math.round(petState.happiness)}%`;
    if (engVal) engVal.textContent = `${Math.round(petState.energy)}%`;
    if (engBar) engBar.style.width = `${Math.round(petState.energy)}%`;
    if (careVal) careVal.textContent = claimedToday ? '¡Bono recibido!' : `${careProg} / 4 cuidados`;
    if (careBar) careBar.style.width = `${claimedToday ? 100 : Math.round((careProg / 4) * 100)}%`;

    if (bonusBtn) {
      if (claimedToday) {
        bonusBtn.disabled = true;
        bonusBtn.textContent = '✓ Bono +25 🪙 Reclamado Hoy';
      } else if (careProg >= 4) {
        bonusBtn.disabled = false;
        bonusBtn.textContent = '🎁 Reclamar Bono Constancia (+25 🪙)';
      } else {
        bonusBtn.disabled = true;
        bonusBtn.textContent = `Constancia (${careProg}/4 → +25 🪙)`;
      }
    }
  }

  function petRoomAction(action, ev) {
    if (ev) ev.stopPropagation();
    const petState = ensureLivingPetState();
    const stage = document.getElementById('pl-live-stage');
    const walker = document.getElementById('pl-pet-walker');
    const toast = document.getElementById('vp-room-toast');
    const pet = getActivePetMeta();

    const today = getTodayKeyLocal();
    if (petState.careBonusDate !== today) {
      petState.careActions = Math.min(4, (petState.careActions || 0) + 1);
    }

    if (action === 'cuddle') {
      petState.happiness = Math.min(100, (petState.happiness || 85) + 12);
      if (walker) {
        walker.classList.add('is-excited');
        setTimeout(() => walker.classList.remove('is-excited'), 1050);
      }
      spawnRoomParticles(stage, currentPetX, ['♥', '★', '♥', '+12%'], '#f472b6');
      showPetBubble('¡Wiii! ¡Me encantan tus caricias!');
      if (toast) toast.textContent = `♥ Acariciaste a ${pet.name}: +12% Ánimo. ¡Cuídala 4 veces hoy para tu bono de +25 monedas!`;
      if (window.AF.audio?.playTone) {
        window.AF.audio.playTone(660, 70, 'triangle', 0.14);
        setTimeout(() => window.AF.audio.playTone(880, 100, 'triangle', 0.14), 75);
      }
    } else if (action === 'snack') {
      petState.happiness = Math.min(100, (petState.happiness || 85) + 15);
      petState.energy = Math.min(100, (petState.energy || 85) + 22);
      const dropX = currentPetX > 50 ? 28 : 74;
      if (stage) {
        const snack = document.createElement('div');
        snack.className = 'pl-tossed-prop';
        snack.style.left = `${dropX}%`;
        snack.innerHTML = '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="20" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><path d="M18 8c1-4 5-5 7-4-1 3-3 5-7 4z" fill="#4ade80"/><circle cx="14" cy="16" r="2.5" fill="rgba(255,255,255,0.55)"/></svg>';
        stage.appendChild(snack);
        setTimeout(() => {
          snack.remove();
          spawnRoomParticles(stage, dropX, ['★', '+22% E', '♥'], '#4ade80');
        }, 1250);
      }
      walkPetTo(dropX, '¡Ñam ñam! ¡Qué fruta tan rica y saludable!', true);
      if (toast) toast.textContent = `🍎 ${pet.name} corrió por su snack saludable: +22% Energía y +15% Ánimo.`;
      if (window.AF.audio?.playCoinSound) window.AF.audio.playCoinSound();
    } else if (action === 'ball') {
      petState.happiness = Math.min(100, (petState.happiness || 85) + 20);
      petState.energy = Math.max(15, (petState.energy || 85) - 10);
      const ballX = currentPetX > 50 ? 22 : 78;
      if (stage) {
        const ball = document.createElement('div');
        ball.className = 'pl-tossed-prop';
        ball.style.left = `${ballX}%`;
        ball.innerHTML = '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="14" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/><path d="M6 18h24M18 4a14 14 0 0 1 0 28" stroke="#fef08a" stroke-width="2.4"/></svg>';
        stage.appendChild(ball);
        setTimeout(() => {
          ball.remove();
          spawnRoomParticles(stage, ballX, ['★', '¡GOL!', '+20%'], '#38bdf8');
        }, 1350);
      }
      walkPetTo(ballX, '¡Atrapé la pelota! ¡Qué divertido!', true);
      if (toast) toast.textContent = `⚽ ¡${pet.name} persiguió la pelota por toda su habitación! +20% Ánimo.`;
      if (window.AF.audio?.playTone) window.AF.audio.playTone(760, 90, 'triangle', 0.14);
    } else if (action === 'nap') {
      petState.energy = 100;
      petState.happiness = Math.min(100, (petState.happiness || 85) + 8);
      if (stage) {
        stage.classList.add('is-napping');
        spawnRoomParticles(stage, currentPetX, ['Zzz', '✦', '100% E'], '#bae6fd');
        setTimeout(() => stage.classList.remove('is-napping'), 1600);
      }
      showPetBubble('Zzz... ¡Energía recargada al 100%!');
      if (toast) toast.textContent = `🌙 Siesta reparadora: ¡${pet.name} recuperó su Energía al 100%!`;
      if (window.AF.audio?.playTone) window.AF.audio.playTone(440, 180, 'sine', 0.11);
    }

    if (window.AF.saveSystem?.saveState) window.AF.saveSystem.saveState();
    else if (window.AF.saveState) window.AF.saveState();
    updatePetRoomBars();
    if (typeof window.updateUI === 'function') window.updateUI();
  }

  function toggleRoomDecor(decorId) {
    const petState = ensureLivingPetState();
    const item = ROOM_DECOR_ITEMS.find(d => d.id === decorId);
    if (!item) return;

    const list = Array.isArray(petState.roomDecor) ? petState.roomDecor : [];
    const idx = list.indexOf(decorId);
    let placed = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(decorId);
      placed = true;
      petState.happiness = Math.min(100, (petState.happiness || 85) + 6);
    }
    petState.roomDecor = list;

    if (window.AF.saveSystem?.saveState) window.AF.saveSystem.saveState();
    else if (window.AF.saveState) window.AF.saveState();

    renderPetRoom();
    if (placed) {
      setTimeout(() => {
        walkPetTo(item.xPct, item.quote, true);
        spawnRoomParticles(document.getElementById('pl-live-stage'), item.xPct, ['★', '✦', '♥'], '#fde047');
        if (window.AF.audio?.playCoinSound) window.AF.audio.playCoinSound();
      }, 80);
    }
  }

  function claimCareBonus() {
    const state = window.AF.gameState;
    const petState = ensureLivingPetState();
    const today = getTodayKeyLocal();
    if (!state || petState.careBonusDate === today || (petState.careActions || 0) < 4) return;

    petState.careBonusDate = today;
    state.coins = (state.coins || 0) + 25;
    state.totalCoinsEarned = (state.totalCoinsEarned || 0) + 25;
    window.AF.economy?.recordTransaction?.('earned', 25, `Bono de Constancia en la Habitación de ${getActivePetMeta().name}`);
    window.AF.economy?.launchConfetti?.(70);
    if (window.AF.audio?.playFanfare) window.AF.audio.playFanfare();
    if (window.AF.saveSystem?.saveState) window.AF.saveSystem.saveState();
    if (typeof window.updateUI === 'function') window.updateUI();

    showPetBubble('¡Gracias por cuidarme! ¡Aquí tienes +25 monedas!');
    spawnRoomParticles(document.getElementById('pl-live-stage'), currentPetX, ['+25 🪙', '★', '♥'], '#fde047');
    const toast = document.getElementById('vp-room-toast');
    if (toast) toast.textContent = '🎁 ¡Bono de Constancia recibido (+25 monedas)! Cuidar con disciplina siempre trae recompensas.';
    updatePetRoomBars();
  }

  function inspectRoomItem(itemType) {
    const state = window.AF.gameState || {};
    const msgEl = document.getElementById('vp-room-toast');
    if (!msgEl) return;

    const totalWealth = (state.coins || 0) + (state.pigcoinBank?.balance || 0);
    const doneCount = (state.completedLevels || []).length;
    const worldsDone = [11, 206, 306, 406, 506].filter(id => (state.completedLevels || []).includes(id)).length;
    const cardsCount = state.cards?.owned?.length || 0;

    let msg = '';
    if (itemType === 'chest') {
      msg = `💰 Tesoro de la habitación: $${totalWealth} totales ($${state.coins || 0} en bolsillo + $${state.pigcoinBank?.balance || 0} en el Banco).`;
      walkPetTo(20, '¡Mi tesoro sigue creciendo!', true);
    } else if (itemType === 'shelf') {
      msg = worldsDone > 0
        ? `🏆 Repisa de Honor: ¡Ya brillas con ${worldsDone} de 5 trofeos de mundo conquistados!`
        : '🏆 Repisa de Honor: Completa el examen final de cada mundo para iluminar tus 5 trofeos dorados.';
      walkPetTo(26, '¡Mira esos trofeos!', false);
    } else if (itemType === 'plant') {
      msg = `🌱 Planta del Progreso: Has superado ${doneCount} de 35 islas. ¡Cada isla hace florecer más tu habitación!`;
      walkPetTo(82, '¡Mi planta financiera crece!', true);
    } else if (itemType === 'frame') {
      msg = `🃏 Galería del Cuarto: Llevas ${cardsCount}/42 cartas coleccionables holográficas.`;
      walkPetTo(72, '¡Qué colección de cartas!', false);
    } else {
      petRoomAction('cuddle');
      return;
    }

    msgEl.textContent = msg;
    if (window.AF.audio?.playTone) window.AF.audio.playTone(720, 60, 'sine', 0.12);
  }

  function renderPetRoom() {
    const container = document.getElementById('vp-pet-room-container');
    if (!container) return;

    const state = window.AF.gameState || {};
    const petState = ensureLivingPetState();
    const pet = getActivePetMeta();
    const isDark = document.body.classList.contains('dark-theme');
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());

    const totalWealth = (state.coins || 0) + (state.pigcoinBank?.balance || 0);
    const doneCount = (state.completedLevels || []).length;
    const worldsDone = [11, 206, 306, 406, 506].filter(id => (state.completedLevels || []).includes(id)).length;
    const cardsCount = state.cards?.owned?.length || 0;
    const placedDecor = new Set(petState.roomDecor || []);

    const wallTop = isDark ? '#1e293b' : isRural ? '#fef3c7' : '#bae6fd';
    const wallBot = isDark ? '#0f172a' : isRural ? '#fde68a' : '#e0f2fe';
    const floorTop = isDark ? '#3b2516' : '#c2691e';
    const floorBot = isDark ? '#24150c' : '#854210';
    const skyFill = isDark ? '#0b1530' : isRural ? '#7dd3fc' : '#38bdf8';

    let trophiesSvg = '';
    for (let i = 0; i < 5; i++) {
      const tx = 66 + i * 32;
      const earned = i < worldsDone;
      trophiesSvg += earned ? `
        <g transform="translate(${tx}, 42)">
          <path d="M 4 4 L 18 4 L 15 16 Q 11 20 7 16 Z" fill="#facc15" stroke="#b45309" stroke-width="1.3"/>
          <rect x="9" y="18" width="4" height="5" fill="#d97706"/>
          <rect x="5" y="22" width="12" height="3.5" rx="1.5" fill="#92400e"/>
        </g>
      ` : `
        <g transform="translate(${tx}, 46)" opacity="0.28">
          <rect x="6" y="6" width="10" height="14" rx="3" fill="#64748b"/>
          <rect x="4" y="19" width="14" height="3" rx="1" fill="#475569"/>
        </g>
      `;
    }

    container.innerHTML = `
      <div class="pl-room-shell">
        <div class="pl-room-head">
          <div>
            <strong>HABITACIÓN VIVA DE ${pet.name.toUpperCase()}</strong>
            <small>Haz clic en el piso para que camine, acaríciala o coloca decoraciones • Mantén su constancia para ganar +25 monedas</small>
          </div>
          <div class="vp-room-badges">
            <span class="vp-room-mini-pill">🏆 ${worldsDone}/5 Mundos</span>
            <span class="vp-room-mini-pill">💰 $${totalWealth}</span>
            <button type="button" class="btn small" onclick="window.AF.extraFeatures?.capturePostcard('pet')" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;padding:4px 10px;font-size:0.76rem;">📸 Postal</button>
          </div>
        </div>

        <div class="pl-status-grid">
          <div class="pl-stat-card">
            <div class="pl-stat-top"><span>ÁNIMO Y FELICIDAD</span><strong id="pl-mood-val">${Math.round(petState.happiness)}%</strong></div>
            <div class="pl-bar-track"><div class="pl-bar-fill is-mood" id="pl-mood-bar" style="width:${Math.round(petState.happiness)}%;"></div></div>
          </div>
          <div class="pl-stat-card">
            <div class="pl-stat-top"><span>ENERGÍA ACTIVA</span><strong id="pl-energy-val">${Math.round(petState.energy)}%</strong></div>
            <div class="pl-bar-track"><div class="pl-bar-fill is-energy" id="pl-energy-bar" style="width:${Math.round(petState.energy)}%;"></div></div>
          </div>
          <div class="pl-stat-card">
            <div class="pl-stat-top"><span>CONSTANCIA DIARIA</span><strong id="pl-care-val">0 / 4 cuidados</strong></div>
            <div class="pl-bar-track"><div class="pl-bar-fill is-care" id="pl-care-bar" style="width:0%;"></div></div>
          </div>
        </div>

        <div class="pl-live-stage" id="pl-live-stage" title="Haz clic en el piso para que tu mascota camine hasta ahí">
          <svg viewBox="0 0 680 260" preserveAspectRatio="xMidYMid slice" class="pl-room-svg-bg" aria-hidden="true">
            <defs>
              <linearGradient id="plWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${wallTop}"/><stop offset="100%" stop-color="${wallBot}"/></linearGradient>
              <linearGradient id="plFloorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${floorTop}"/><stop offset="100%" stop-color="${floorBot}"/></linearGradient>
            </defs>
            <rect width="680" height="178" fill="url(#plWallG)"/>
            <rect y="178" width="680" height="82" fill="url(#plFloorG)"/>
            <line x1="0" y1="178" x2="680" y2="178" stroke="rgba(0,0,0,0.22)" stroke-width="3"/>
            <line x1="0" y1="205" x2="680" y2="205" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
            <line x1="0" y1="232" x2="680" y2="232" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>

            <!-- Ventana Panorámica del Archipiélago -->
            <g transform="translate(274, 22)">
              <rect width="132" height="92" rx="12" fill="${skyFill}" stroke="#ffffff" stroke-width="6"/>
              ${isDark ? `
                <circle cx="96" cy="28" r="13" fill="#fef08a"/><circle cx="101" cy="24" r="11" fill="#0b1530"/>
                <circle cx="30" cy="26" r="2.2" fill="#ffffff"/><circle cx="56" cy="18" r="2.4" fill="#fde047"/>
              ` : `
                <circle cx="98" cy="28" r="14" fill="#fde047"/>
                <ellipse cx="42" cy="34" rx="22" ry="9" fill="#ffffff" opacity="0.92"/>
              `}
              <path d="M 3 89 Q 42 66 80 78 Q 108 66 129 89 Z" fill="${isRural ? '#22c55e' : '#0284c7'}" opacity="0.8"/>
              <line x1="66" y1="3" x2="66" y2="89" stroke="#ffffff" stroke-width="4"/>
              <line x1="3" y1="46" x2="129" y2="46" stroke="#ffffff" stroke-width="4"/>
            </g>

            <!-- Repisa de Trofeos -->
            <g class="vp-room-click" onclick="event.stopPropagation(); window.AF.visualPolish?.inspectRoomItem('shelf')">
              <rect x="54" y="68" width="176" height="9" rx="4" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
              ${trophiesSvg}
            </g>

            <!-- Cuadro del Álbum y Diplomado -->
            <g transform="translate(476, 38)" class="vp-room-click" onclick="event.stopPropagation(); window.AF.visualPolish?.inspectRoomItem('frame')">
              <rect width="62" height="44" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="3"/>
              <line x1="12" y1="15" x2="50" y2="15" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="16" y1="24" x2="46" y2="24" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
              <circle cx="48" cy="34" r="6" fill="#facc15" stroke="#b45309" stroke-width="1.4"/>
            </g>
            ${state.reyDeudaDefeated ? `
              <g transform="translate(556, 38)">
                <rect width="58" height="44" rx="6" fill="#1e1b4b" stroke="#fde047" stroke-width="2.6"/>
                <path d="M16 32h26l-3-14-6 6-4-8-4 8-6-6-3 14z" fill="#fde047"/>
              </g>
            ` : ''}

            <!-- Cofre de Monedas en Esquina Izquierda -->
            <g class="vp-room-click" onclick="event.stopPropagation(); window.AF.visualPolish?.inspectRoomItem('chest')">
              <rect x="34" y="168" width="60" height="36" rx="7" fill="#b45309" stroke="#78350f" stroke-width="2.4"/>
              <rect x="34" y="182" width="60" height="6" fill="#facc15"/>
              <rect x="59" y="177" width="10" height="14" rx="3" fill="#fde047" stroke="#92400e" stroke-width="1.5"/>
            </g>
          </svg>

          <!-- Capa de Decoraciones Colocables -->
          <div class="pl-decor-layer">
            ${ROOM_DECOR_ITEMS.filter(d => placedDecor.has(d.id)).map(d => `
              <div class="pl-decor-prop" style="left:${d.left};bottom:${d.bottom};width:${d.w}px;"
                   title="${d.name} (clic para que ${pet.name} la mire)"
                   onclick="event.stopPropagation(); window.AF.visualPolish?.walkPetTo(${d.xPct}, '${d.quote.replace(/'/g, '')}', true);">
                ${d.svg}
              </div>
            `).join('')}
          </div>

          <!-- Actor Mascota Viva que Camina Sola por la Habitación -->
          <div class="pl-pet-walker" id="pl-pet-walker" style="left:${currentPetX}%;"
               onclick="window.AF.visualPolish?.petRoomAction('cuddle', event)" title="¡Toca a ${pet.name} para acariciarla!">
            <div class="pl-pet-bubble is-visible" id="pl-pet-bubble">¡Hola! ¡Haz clic en el piso y caminaré hacia ti!</div>
            <div class="pl-pet-shadow"></div>
            <div class="pl-pet-sprite-wrap">
              <img src="${pet.icon}" alt="${pet.name}">
            </div>
          </div>
        </div>

        <div class="pl-actions-bar">
          <div class="pl-action-btns">
            <button type="button" class="pl-act-btn" onclick="window.AF.visualPolish?.petRoomAction('cuddle')">♥ Acariciar</button>
            <button type="button" class="pl-act-btn" onclick="window.AF.visualPolish?.petRoomAction('snack')">🍎 Dar Snack (+Energía)</button>
            <button type="button" class="pl-act-btn" onclick="window.AF.visualPolish?.petRoomAction('ball')">⚽ Lanzar Pelota</button>
            <button type="button" class="pl-act-btn" onclick="window.AF.visualPolish?.petRoomAction('nap')">🌙 Siesta (100% E)</button>
          </div>
          <button type="button" class="pl-act-btn is-bonus" id="pl-claim-bonus-btn" onclick="window.AF.visualPolish?.claimCareBonus()" disabled>
            Constancia (0/4 → +25 🪙)
          </button>
        </div>

        <div class="pl-decor-dock">
          <span class="pl-decor-label">Decorar Habitación:</span>
          ${ROOM_DECOR_ITEMS.map(d => {
            const on = placedDecor.has(d.id);
            return `
              <button type="button" class="pl-decor-chip ${on ? 'is-placed' : ''}" onclick="window.AF.visualPolish?.toggleRoomDecor('${d.id}')">
                ${on ? '✓ ' : '+ '}${d.name}
              </button>
            `;
          }).join('')}
        </div>

        <p id="vp-room-toast" class="vp-room-toast" style="margin-top:10px;background:${isDark ? 'rgba(6,22,48,0.82)' : 'rgba(255,255,255,0.9)'};color:${isDark ? '#bae6fd' : '#0369a1'};border-color:${isDark ? 'rgba(56,189,248,0.36)' : '#7dd3fc'};">
          ✨ ${isRural ? `Modo Rural activo · Haz clic en el piso para guiar a ${pet.name}, decora su casita o realiza 4 cuidados hoy para ganar +25 monedas.` : `Haz clic en el piso para guiar a ${pet.name}, cambia los muebles de su cuarto o realiza 4 cuidados hoy para ganar +25 monedas de constancia.`}
        </p>
      </div>
    `;

    // Clic en el piso para caminar hacia el punto tocado
    const liveStage = document.getElementById('pl-live-stage');
    if (liveStage) {
      liveStage.onclick = (e) => {
        const rect = liveStage.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / rect.width) * 100;
        walkPetTo(pct, '¡Voy para allá!', false);
      };
    }

    updatePetRoomBars();
    startPetAutonomy();
  }

  // ============================================================================
  // INICIALIZACIÓN
  // ============================================================================
  function initVisualPolish() {
    initInteractiveMascots();
    initHoloCards();
    setTimeout(() => {
      renderWorldAtmosphere(window.AF.gameState?.activeWorld || 1);
      renderPetRoom();
    }, 120);

    // Sincronizar automáticamente ventana de la guarida y clima al cambiar Tema Claro/Oscuro o Modo Rural
    if (typeof MutationObserver === 'function' && document.body) {
      let lastThemeKey = `${document.body.classList.contains('dark-theme')}|${document.body.classList.contains('rural-mode-active')}`;
      const obs = new MutationObserver(() => {
        const curKey = `${document.body.classList.contains('dark-theme')}|${document.body.classList.contains('rural-mode-active')}`;
        if (curKey === lastThemeKey) return;
        lastThemeKey = curKey;
        renderWorldAtmosphere(window.AF.gameState?.activeWorld || 1);
        renderPetRoom();
        const invScr = document.getElementById('screen-inventory');
        if (invScr && invScr.classList.contains('active') && window.AF.inventory?.renderDecorativePlaza) {
          window.AF.inventory.renderDecorativePlaza();
        }
        if (window.AF.screenVisuals) {
          window.AF.screenVisuals.renderIntroHarbor?.();
          window.AF.screenVisuals.renderVocabFlashcards?.();
        }
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  window.AF.visualPolish = {
    launchCoinsToHud,
    triggerMascotTrick,
    renderWorldAtmosphere,
    playCartoonIris,
    playVictoryShowcase,
    renderPetRoom,
    inspectRoomItem,
    petRoomAction,
    toggleRoomDecor,
    claimCareBonus,
    walkPetTo
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisualPolish);
  } else {
    initVisualPolish();
  }
})();
