/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MINIJUEGOS EXTRA + MODO PANTALLA COMPLETA UNIVERSAL
 * ==============================================================================
 * 1. Motor de Pantalla Completa (⛶) para TODOS los minijuegos de la Sala.
 * 2. Cruza el Río Pixel (estilo Frogger / Crossy Road con Pigcoin pixelado).
 * 3. Defensor Espacial de Monedas (Space Invaders Pixel).
 * 4. Ping-Pong de Pigcoin (1 Jugador vs Bot o 2 Jugadores local).
 * 5. 2048 de Monedas (Rompecabezas de combinación financiera).
 */

window.AF = window.AF || {};

(function() {
  let exRafId = null;
  let exIntervalId = null;
  let exKeyDown = null;
  let exKeyUp = null;
  let exMouseMove = null;
  let activeExGame = null;
  let isArcadeFullscreen = false;

  function cleanupExtraArcade() {
    activeExGame = null;
    if (exRafId) { cancelAnimationFrame(exRafId); exRafId = null; }
    if (exIntervalId) { clearInterval(exIntervalId); exIntervalId = null; }
    if (exKeyDown) { window.removeEventListener('keydown', exKeyDown); exKeyDown = null; }
    if (exKeyUp) { window.removeEventListener('keyup', exKeyUp); exKeyUp = null; }
    if (exMouseMove) { window.removeEventListener('mousemove', exMouseMove); exMouseMove = null; }
  }

  function getBest(key) {
    if (window.AF.arcade?.getBestScore) return window.AF.arcade.getBestScore(key);
    try {
      const map = JSON.parse(localStorage.getItem('af_arcade_bests') || '{}');
      return Number(map[key]) || 0;
    } catch (e) { return 0; }
  }

  function saveBest(key, score) {
    try {
      const map = JSON.parse(localStorage.getItem('af_arcade_bests') || '{}');
      const prev = Number(map[key]) || 0;
      if (score > prev) {
        map[key] = score;
        localStorage.setItem('af_arcade_bests', JSON.stringify(map));
        return true;
      }
      return false;
    } catch (e) { return false; }
  }

  function awardCoins(amount, label) {
    const coins = Math.max(0, Math.min(45, Math.floor(amount)));
    if (coins <= 0 || !window.AF.gameState) return 0;
    const state = window.AF.gameState;
    state.coins += coins;
    state.totalCoinsEarned = (state.totalCoinsEarned || 0) + coins;
    window.AF.economy?.recordTransaction?.('earned', coins, label);
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (typeof window.updateUI === 'function') window.updateUI();
    return coins;
  }

  // ============================================================================
  // MOTOR DE PANTALLA COMPLETA UNIVERSAL PARA TODOS LOS MINIJUEGOS
  // ============================================================================
  function syncFullscreenButtonLabels() {
    document.querySelectorAll('.btn-arcade-fullscreen').forEach(btn => {
      btn.textContent = isArcadeFullscreen ? '✕ Salir Pantalla Completa' : '⛶ Pantalla Completa';
      btn.setAttribute('aria-pressed', String(isArcadeFullscreen));
      btn.classList.toggle('is-fullscreen', isArcadeFullscreen);
    });
  }

  function syncCanvasAspectVar() {
    const container = document.getElementById('arcade-main-container');
    if (!container) return;
    const cv = container.querySelector('canvas');
    if (cv && cv.width > 0 && cv.height > 0) {
      container.style.setProperty('--arcade-canvas-ratio', (cv.width / cv.height).toFixed(4));
    } else {
      container.style.removeProperty('--arcade-canvas-ratio');
    }
  }

  function enterArcadeFullscreen() {
    const container = document.getElementById('arcade-main-container');
    if (!container) return;
    isArcadeFullscreen = true;
    syncCanvasAspectVar();
    container.classList.add('arcade-fullscreen-stage');
    document.body.classList.add('arcade-fs-lock');
    syncFullscreenButtonLabels();

    // Intentar también pantalla completa nativa del navegador/WebView (si falla, el modo CSS ya llena toda la ventana)
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement) {
        if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      }
    } catch (e) {}
  }

  function exitArcadeFullscreen() {
    const container = document.getElementById('arcade-main-container');
    isArcadeFullscreen = false;
    if (container) container.classList.remove('arcade-fullscreen-stage');
    document.body.classList.remove('arcade-fs-lock');
    syncFullscreenButtonLabels();

    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (e) {}
  }

  function toggleArcadeFullscreen() {
    if (isArcadeFullscreen) exitArcadeFullscreen();
    else enterArcadeFullscreen();
  }

  // Inyectar botón "⛶ Pantalla Completa" automáticamente en la barra superior de CUALQUIER minijuego abierto
  function injectFullscreenControl() {
    const container = document.getElementById('arcade-main-container');
    if (!container) return;
    // Solo inyectar cuando hay un minijuego activo (no en la cuadrícula del hub)
    const isHub = Boolean(container.querySelector('article'));
    if (isHub) {
      if (isArcadeFullscreen) exitArcadeFullscreen();
      return;
    }
    if (container.querySelector('.btn-arcade-fullscreen')) {
      syncFullscreenButtonLabels();
      return;
    }

    const backBtn = Array.from(container.querySelectorAll('button')).find(b =>
      (b.getAttribute('onclick') || '').includes('renderArcadeHub')
    );
    if (!backBtn || !backBtn.parentElement) return;

    const fsBtn = document.createElement('button');
    fsBtn.type = 'button';
    fsBtn.className = 'btn small btn-arcade-fullscreen';
    fsBtn.onclick = toggleArcadeFullscreen;
    fsBtn.textContent = isArcadeFullscreen ? '✕ Salir Pantalla Completa' : '⛶ Pantalla Completa';
    fsBtn.title = 'Expandir minijuego a pantalla completa (ESC para salir)';

    // Envolver los botones derechos juntos si hay espacio, o insertar justo antes de Volver
    backBtn.parentElement.insertBefore(fsBtn, backBtn);
    syncCanvasAspectVar();
    syncFullscreenButtonLabels();
  }

  // Observador automático para que cada vez que se abra un minijuego tenga su botón de Pantalla Completa
  function initFullscreenObserver() {
    const container = document.getElementById('arcade-main-container');
    if (container && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        injectFullscreenControl();
      });
      obs.observe(container, { childList: true });
    }

    // Sincronizar si el usuario sale con ESC de la pantalla completa nativa
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && isArcadeFullscreen) {
        exitArcadeFullscreen();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isArcadeFullscreen) {
        exitArcadeFullscreen();
      }
    });
  }

  // ============================================================================
  // 1. CRUZA EL RÍO PIXEL (FROGGER / CROSSY PIXEL CON PIGCOIN)
  // ============================================================================
  function startRiverCrosser() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtraArcade();
    activeExGame = 'river_crosser';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBest('river_crosser');

    container.innerHTML = `
      <div style="max-width:600px;margin:10px auto;background:var(--surface-card);border:3px solid #14b8a6;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#0f766e;font-size:1.05rem;">🐸 Cruza el Río Pixel</span>
          <span style="color:#d97706;">Vidas: <strong id="rc-lives">❤️❤️❤️</strong> • Pts: <strong id="rc-score">0</strong> • 🏆 <strong id="rc-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Cruza el camino esquivando carritos y salta sobre los <strong>troncos flotantes</strong> en el río para llegar a la meta dorada arriba. (Flechas / WASD o botones).
        </p>
        <canvas id="river-crosser-canvas" width="480" height="360"
                style="width:100%;max-width:480px;height:auto;border-radius:16px;border:3px solid #2dd4bf;image-rendering:pixelated;display:block;margin:0 auto;background:#0f172a;"></canvas>
        <div id="rc-status" style="margin-top:8px;font-weight:800;min-height:22px;color:var(--navy-dark);">
          ¡Lleva a Pigcoin hasta la orilla dorada superior!
        </div>
        <div style="margin-top:8px;display:flex;flex-direction:column;align-items:center;gap:5px;">
          <button class="btn small" type="button" id="rc-up" style="min-width:54px;">⬆️</button>
          <div style="display:flex;gap:8px;">
            <button class="btn small" type="button" id="rc-left" style="min-width:54px;">⬅️</button>
            <button class="btn small" type="button" id="rc-down" style="min-width:54px;">⬇️</button>
            <button class="btn small" type="button" id="rc-right" style="min-width:54px;">➡️</button>
          </div>
          <button id="btn-rc-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startRiverCrosser()" style="margin-top:4px;">🔁 Jugar de Nuevo</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('river-crosser-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const scoreEl = document.getElementById('rc-score');
    const bestEl = document.getElementById('rc-best');
    const livesEl = document.getElementById('rc-lives');
    const statusEl = document.getElementById('rc-status');
    const restartBtn = document.getElementById('btn-rc-restart');

    const ROW_H = 40; // 9 filas * 40 = 360px
    const COLS = 12;  // 12 * 40 = 480px
    // Filas: 0=Meta dorada, 1..3=Río con troncos, 4=Pasto seguro medio, 5..7=Camino con carritos, 8=Salida segura
    let lives = 3;
    let score = 0;
    let level = 1;
    let gameOver = false;

    const player = { x: 220, row: 8, highestRow: 8 };
    let midCoin = { x: 200, row: 4, taken: false };

    function buildLanes(spdMult) {
      return [
        // Río (filas 1, 2, 3) - troncos
        { row: 1, type: 'river', speed: 1.5 * spdMult, items: [{ x: 20, w: 112 }, { x: 220, w: 112 }, { x: 400, w: 96 }] },
        { row: 2, type: 'river', speed: -1.8 * spdMult, items: [{ x: 60, w: 100 }, { x: 260, w: 120 }] },
        { row: 3, type: 'river', speed: 1.35 * spdMult, items: [{ x: 0, w: 124 }, { x: 210, w: 112 }, { x: 390, w: 100 }] },
        // Camino (filas 5, 6, 7) - carritos
        { row: 5, type: 'road', speed: -2.1 * spdMult, color: '#ef4444', items: [{ x: 60, w: 54 }, { x: 280, w: 54 }] },
        { row: 6, type: 'road', speed: 1.75 * spdMult, color: '#f59e0b', items: [{ x: 30, w: 68 }, { x: 250, w: 68 }] },
        { row: 7, type: 'road', speed: -1.55 * spdMult, color: '#38bdf8', items: [{ x: 100, w: 54 }, { x: 320, w: 54 }] }
      ];
    }

    let lanes = buildLanes(1);

    function resetPlayer() {
      player.x = 220;
      player.row = 8;
      player.highestRow = 8;
    }

    function loseLife(msg) {
      lives--;
      if (livesEl) livesEl.innerText = '❤️'.repeat(Math.max(0, lives)) || '💔';
      window.AF.audio?.playWrong?.();
      if (lives <= 0) {
        gameOver = true;
        const isNew = saveBest('river_crosser', score);
        if (isNew && bestEl) bestEl.innerText = score;
        const reward = awardCoins(Math.max(4, Math.floor(score / 15)), 'Minijuego Cruza el Río Pixel');
        if (restartBtn) restartBtn.classList.remove('hidden');
        if (statusEl) {
          statusEl.style.color = isNew ? '#15803d' : '#dc2626';
          statusEl.innerText = isNew
            ? `🏆 ¡NUEVO RÉCORD (${score} pts)! Ganaste +${reward} monedas reales.`
            : `🐷 ¡Fin del cruce! Puntaje: ${score} pts • Ganaste +${reward} monedas.`;
        }
      } else {
        if (statusEl) {
          statusEl.style.color = '#d97706';
          statusEl.innerText = `${msg} ¡Te quedan ${lives} vida(s)!`;
        }
        resetPlayer();
      }
    }

    function movePlayer(dx, dRow) {
      if (gameOver) return;
      const nx = Math.max(8, Math.min(canvas.width - 36, player.x + dx * 40));
      const nRow = Math.max(0, Math.min(8, player.row + dRow));
      player.x = nx;
      player.row = nRow;
      window.AF.audio?.playTone?.(560, 40);

      if (nRow < player.highestRow) {
        player.highestRow = nRow;
        score += 10;
        if (scoreEl) scoreEl.innerText = score;
      }

      // Moneda bonus en pasto medio
      if (!midCoin.taken && player.row === midCoin.row && Math.abs(player.x - midCoin.x) < 32) {
        midCoin.taken = true;
        score += 30;
        if (scoreEl) scoreEl.innerText = score;
        window.AF.audio?.playCoinSound?.();
      }

      // ¡Llegó a la meta!
      if (player.row === 0) {
        level++;
        score += 100;
        if (scoreEl) scoreEl.innerText = score;
        window.AF.audio?.playCorrect?.();
        lanes = buildLanes(1 + (level - 1) * 0.16);
        midCoin = { x: 40 + Math.floor(Math.random() * 10) * 40, row: 4, taken: false };
        if (statusEl) {
          statusEl.style.color = '#15803d';
          statusEl.innerText = `🎉 ¡Cruzaste el río! +100 pts • Nivel ${level} (más rápido)`;
        }
        resetPlayer();
      }
    }

    function drawPigPixelTop(x, y) {
      // Pigcoin pixelado compacto 28x28
      ctx.fillStyle = '#be185d';
      ctx.fillRect(Math.round(x + 2), Math.round(y + 4), 24, 22);
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(Math.round(x + 4), Math.round(y + 6), 20, 18);
      ctx.fillStyle = '#be185d';
      ctx.fillRect(Math.round(x + 4), Math.round(y + 2), 6, 5);
      ctx.fillRect(Math.round(x + 18), Math.round(y + 2), 6, 5);
      // Hocico
      ctx.fillStyle = '#fbcfe8';
      ctx.fillRect(Math.round(x + 8), Math.round(y + 13), 12, 7);
      // Ojitos
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(Math.round(x + 7), Math.round(y + 9), 3, 3);
      ctx.fillRect(Math.round(x + 18), Math.round(y + 9), 3, 3);
      // Ranura dorada
      ctx.fillStyle = '#facc15';
      ctx.fillRect(Math.round(x + 11), Math.round(y + 6), 6, 2);
    }

    function loop() {
      if (activeExGame !== 'river_crosser') return;

      // Dibujar zonas del mapa pixelado
      // Fila 0: Meta dorada
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, canvas.width, ROW_H);
      ctx.fillStyle = '#facc15';
      for (let c = 0; c < COLS; c += 2) {
        ctx.fillRect(c * 40 + 10, 8, 20, 24);
      }

      // Filas 1..3: Río pixelado
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(0, ROW_H, canvas.width, ROW_H * 3);
      ctx.fillStyle = '#38bdf8';
      for (let r = 1; r <= 3; r++) {
        for (let c = 0; c < 8; c++) {
          ctx.fillRect(((c * 70 + r * 20) % canvas.width), r * ROW_H + 16, 18, 4);
        }
      }

      // Fila 4: Pasto seguro intermedio
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, ROW_H * 4, canvas.width, ROW_H);

      // Filas 5..7: Camino
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, ROW_H * 5, canvas.width, ROW_H * 3);
      ctx.fillStyle = '#fef08a';
      for (let r = 5; r <= 6; r++) {
        for (let x = 10; x < canvas.width; x += 48) {
          ctx.fillRect(x, (r + 1) * ROW_H - 2, 24, 4);
        }
      }

      // Fila 8: Orilla de inicio
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, ROW_H * 8, canvas.width, ROW_H);

      // Moneda bonus en pasto medio
      if (!midCoin.taken) {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(midCoin.x + 8, midCoin.row * ROW_H + 8, 22, 22);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(midCoin.x + 11, midCoin.row * ROW_H + 11, 16, 16);
      }

      // Actualizar y dibujar troncos y carritos
      let onLog = false;
      lanes.forEach(lane => {
        lane.items.forEach(it => {
          if (!gameOver) {
            it.x += lane.speed;
            if (lane.speed > 0 && it.x > canvas.width + 20) it.x = -it.w - 10;
            if (lane.speed < 0 && it.x + it.w < -20) it.x = canvas.width + 10;
          }
          const ly = lane.row * ROW_H;
          if (lane.type === 'river') {
            // Tronco pixelado
            ctx.fillStyle = '#78350f';
            ctx.fillRect(Math.round(it.x), ly + 6, it.w, 28);
            ctx.fillStyle = '#b45309';
            ctx.fillRect(Math.round(it.x + 4), ly + 9, it.w - 8, 12);
            ctx.fillStyle = '#92400e';
            ctx.fillRect(Math.round(it.x + 14), ly + 22, it.w - 28, 6);

            // Checar si Pigcoin va encima del tronco
            if (!gameOver && player.row === lane.row && player.x + 22 > it.x && player.x + 6 < it.x + it.w) {
              onLog = true;
              player.x += lane.speed;
            }
          } else {
            // Carrito pixelado
            ctx.fillStyle = lane.color;
            ctx.fillRect(Math.round(it.x), ly + 7, it.w, 26);
            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(Math.round(it.x + 10), ly + 11, it.w - 20, 10);
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(Math.round(it.x + 6), ly + 4, 10, 4);
            ctx.fillRect(Math.round(it.x + it.w - 16), ly + 4, 10, 4);
            ctx.fillRect(Math.round(it.x + 6), ly + 32, 10, 4);
            ctx.fillRect(Math.round(it.x + it.w - 16), ly + 32, 10, 4);

            // Colisión con carrito
            if (!gameOver && player.row === lane.row && player.x + 24 > it.x + 3 && player.x + 4 < it.x + it.w - 3) {
              loseLife('🚗 ¡Cuidado con los carritos!');
            }
          }
        });
      });

      // Checar caída al agua
      if (!gameOver && player.row >= 1 && player.row <= 3) {
        if (!onLog || player.x < -14 || player.x > canvas.width - 14) {
          loseLife('🌊 ¡Chapuzón en el río! Salta sobre los troncos.');
        }
      }

      // Dibujar Pigcoin
      drawPigPixelTop(player.x, player.row * ROW_H + 6);

      extRafId = requestAnimationFrame(loop);
    }

    document.getElementById('rc-up').onclick = () => movePlayer(0, -1);
    document.getElementById('rc-down').onclick = () => movePlayer(0, 1);
    document.getElementById('rc-left').onclick = () => movePlayer(-1, 0);
    document.getElementById('rc-right').onclick = () => movePlayer(1, 0);

    exKeyDown = (e) => {
      if (activeExGame !== 'river_crosser') return;
      if (e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); movePlayer(0, -1); }
      else if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); movePlayer(0, 1); }
      else if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); movePlayer(-1, 0); }
      else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); movePlayer(1, 0); }
    };
    window.addEventListener('keydown', exKeyDown);
    loop();
  }

  // ============================================================================
  // 2. DEFENSOR ESPACIAL DE MONEDAS (SPACE INVADERS PIXEL)
  // ============================================================================
  function startSpaceDefender() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtraArcade();
    activeExGame = 'space_defender';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBest('space_defender');

    container.innerHTML = `
      <div style="max-width:600px;margin:10px auto;background:var(--surface-card);border:3px solid #6366f1;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#4338ca;font-size:1.05rem;">🚀 Defensor Espacial</span>
          <span style="color:#d97706;">Vidas: <strong id="sd-lives">❤️❤️❤️</strong> • Pts: <strong id="sd-score">0</strong> • 🏆 <strong id="sd-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Mueve la nave de Pigcoin con <strong>← → / A D</strong> (o el mouse) y dispara rayos dorados con <strong>ESPACIO / Clic</strong> contra las oleadas de gastos invasores.
        </p>
        <canvas id="space-defender-canvas" width="480" height="350"
                style="width:100%;max-width:480px;height:auto;border-radius:16px;border:3px solid #818cf8;image-rendering:pixelated;cursor:crosshair;display:block;margin:0 auto;background:#070b1a;"></canvas>
        <div id="sd-status" style="margin-top:8px;font-weight:800;min-height:22px;color:var(--navy-dark);">
          ¡Defiende la alcancía galáctica!
        </div>
        <div style="margin-top:8px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button id="btn-sd-fire" class="btn" type="button" style="background:linear-gradient(135deg,#6366f1,#4338ca);color:#fff;">⚡ Disparar (ESPACIO)</button>
          <button id="btn-sd-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startSpaceDefender()">🔁 Nueva Misión</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('space-defender-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const scoreEl = document.getElementById('sd-score');
    const bestEl = document.getElementById('sd-best');
    const livesEl = document.getElementById('sd-lives');
    const statusEl = document.getElementById('sd-status');
    const restartBtn = document.getElementById('btn-sd-restart');
    const fireBtn = document.getElementById('btn-sd-fire');

    let score = 0;
    let lives = 3;
    let wave = 1;
    let gameOver = false;
    let leftP = false;
    let rightP = false;
    let fireCooldown = 0;

    const ship = { x: 222, y: 308, w: 36, h: 20 };
    const bullets = [];
    const enemyBullets = [];
    const sparks = [];
    const stars = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 97 + 19) % 480,
      y: (i * 53 + 11) % 350,
      s: i % 3 === 0 ? 3 : 2
    }));

    let enemies = [];
    let enemyDir = 1;
    let enemySpeed = 0.85;

    function spawnWave(wNum) {
      enemies = [];
      enemyDir = 1;
      enemySpeed = 0.85 + (wNum - 1) * 0.22;
      const colors = ['#f43f5e', '#f97316', '#facc15'];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 7; c++) {
          enemies.push({
            x: 42 + c * 56,
            y: 34 + r * 36,
            w: 30,
            h: 20,
            color: colors[r],
            pts: (3 - r) * 10,
            alive: true
          });
        }
      }
    }
    spawnWave(1);

    function fireLaser() {
      if (gameOver || fireCooldown > 0) return;
      bullets.push({ x: ship.x + ship.w / 2 - 2, y: ship.y - 8, w: 4, h: 12 });
      fireCooldown = 14;
      window.AF.audio?.playTone?.(820, 40);
    }

    function addExplosion(x, y, color) {
      for (let i = 0; i < 8; i++) {
        sparks.push({
          x, y,
          vx: (Math.random() - 0.5) * 4.5,
          vy: (Math.random() - 0.5) * 4.5,
          life: 16,
          color
        });
      }
    }

    function endSpace() {
      gameOver = true;
      const isNew = saveBest('space_defender', score);
      if (isNew && bestEl) bestEl.innerText = score;
      const reward = awardCoins(Math.max(4, Math.floor(score / 18)), 'Minijuego Defensor Espacial');
      window.AF.audio?.playWrong?.();
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = isNew ? '#15803d' : '#dc2626';
        statusEl.innerText = isNew
          ? `🏆 ¡NUEVO RÉCORD (${score} pts • Oleada ${wave})! Ganaste +${reward} monedas.`
          : `🚀 ¡Misión terminada! ${score} pts (Oleada ${wave}) • Ganaste +${reward} monedas.`;
      }
    }

    function loop() {
      if (activeExGame !== 'space_defender') return;

      // Fondo espacial estrellado
      ctx.fillStyle = '#070b1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      stars.forEach(st => {
        if (!gameOver) {
          st.y += 0.35;
          if (st.y > canvas.height) st.y = 0;
        }
        ctx.fillStyle = 'rgba(254,249,195,0.65)';
        ctx.fillRect(Math.round(st.x), Math.round(st.y), st.s, st.s);
      });

      if (!gameOver) {
        if (leftP) ship.x -= 5.2;
        if (rightP) ship.x += 5.2;
        ship.x = Math.max(10, Math.min(canvas.width - ship.w - 10, ship.x));
        if (fireCooldown > 0) fireCooldown--;

        // Mover enemigos en formación
        let hitEdge = false;
        let aliveEnemies = [];
        enemies.forEach(en => {
          if (!en.alive) return;
          en.x += enemyDir * enemySpeed;
          if (en.x <= 10 || en.x + en.w >= canvas.width - 10) hitEdge = true;
          aliveEnemies.push(en);
        });

        if (hitEdge) {
          enemyDir *= -1;
          aliveEnemies.forEach(en => {
            en.y += 14;
            if (en.y + en.h >= ship.y) endSpace();
          });
        }

        // Disparo enemigo aleatorio
        if (aliveEnemies.length > 0 && Math.random() < 0.022 + wave * 0.004) {
          const shooter = aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
          enemyBullets.push({ x: shooter.x + shooter.w / 2 - 2, y: shooter.y + shooter.h, w: 4, h: 10 });
        }

        // Siguiente oleada
        if (aliveEnemies.length === 0) {
          wave++;
          score += 50;
          if (scoreEl) scoreEl.innerText = score;
          window.AF.audio?.playCorrect?.();
          if (statusEl) {
            statusEl.style.color = '#15803d';
            statusEl.innerText = `🌟 ¡Oleada ${wave - 1} despejada (+50 pts)! ¡Aquí viene la Oleada ${wave}!`;
          }
          spawnWave(wave);
        }

        // Balas del jugador
        for (let i = bullets.length - 1; i >= 0; i--) {
          const b = bullets[i];
          b.y -= 7.2;
          let hit = false;
          for (const en of enemies) {
            if (!en.alive) continue;
            if (b.x + b.w > en.x && b.x < en.x + en.w && b.y < en.y + en.h && b.y + b.h > en.y) {
              en.alive = false;
              hit = true;
              score += en.pts;
              if (scoreEl) scoreEl.innerText = score;
              addExplosion(en.x + en.w / 2, en.y + en.h / 2, en.color);
              window.AF.audio?.playTone?.(620, 45);
              break;
            }
          }
          if (hit || b.y < -16) bullets.splice(i, 1);
        }

        // Balas enemigas
        for (let i = enemyBullets.length - 1; i >= 0; i--) {
          const eb = enemyBullets[i];
          eb.y += 3.6;
          if (eb.x + eb.w > ship.x && eb.x < ship.x + ship.w && eb.y + eb.h > ship.y && eb.y < ship.y + ship.h) {
            enemyBullets.splice(i, 1);
            lives--;
            if (livesEl) livesEl.innerText = '❤️'.repeat(Math.max(0, lives)) || '💔';
            addExplosion(ship.x + ship.w / 2, ship.y + 8, '#f472b6');
            window.AF.audio?.playWrong?.();
            if (lives <= 0) endSpace();
            continue;
          }
          if (eb.y > canvas.height + 10) enemyBullets.splice(i, 1);
        }
      }

      // Dibujar invasores pixelados
      enemies.forEach(en => {
        if (!en.alive) return;
        const x = Math.round(en.x);
        const y = Math.round(en.y);
        ctx.fillStyle = en.color;
        ctx.fillRect(x + 4, y + 4, 22, 12);
        ctx.fillRect(x, y + 8, 30, 8);
        ctx.fillRect(x + 6, y, 4, 4);
        ctx.fillRect(x + 20, y, 4, 4);
        ctx.fillStyle = '#070b1a';
        ctx.fillRect(x + 8, y + 8, 4, 4);
        ctx.fillRect(x + 18, y + 8, 4, 4);
      });

      // Dibujar balas
      ctx.fillStyle = '#facc15';
      bullets.forEach(b => ctx.fillRect(Math.round(b.x), Math.round(b.y), b.w, b.h));
      ctx.fillStyle = '#fb7185';
      enemyBullets.forEach(eb => ctx.fillRect(Math.round(eb.x), Math.round(eb.y), eb.w, eb.h));

      // Dibujar nave pixelada de Pigcoin
      const sx = Math.round(ship.x);
      const sy = Math.round(ship.y);
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(sx + 4, sy + 8, 28, 12);
      ctx.fillRect(sx + 12, sy + 2, 12, 8);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(sx + 16, sy - 2, 4, 6);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(sx + 14, sy + 9, 8, 5);

      // Chispas
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life--;
        ctx.fillStyle = sp.color;
        ctx.fillRect(Math.round(sp.x), Math.round(sp.y), 4, 4);
        if (sp.life <= 0) sparks.splice(i, 1);
      }

      exRafId = requestAnimationFrame(loop);
    }

    canvas.onclick = fireLaser;
    if (fireBtn) fireBtn.onclick = fireLaser;

    exMouseMove = (e) => {
      if (activeExGame !== 'space_defender' || gameOver) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top - 40 && e.clientY <= rect.bottom + 40) {
        const relX = ((e.clientX - rect.left) / rect.width) * canvas.width;
        ship.x = Math.max(10, Math.min(canvas.width - ship.w - 10, relX - ship.w / 2));
      }
    };
    window.addEventListener('mousemove', exMouseMove);

    exKeyDown = (e) => {
      if (activeExGame !== 'space_defender') return;
      if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); leftP = true; }
      else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); rightP = true; }
      else if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); fireLaser(); }
    };
    exKeyUp = (e) => {
      if (activeExGame !== 'space_defender') return;
      if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') leftP = false;
      else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') rightP = false;
    };
    window.addEventListener('keydown', exKeyDown);
    window.addEventListener('keyup', exKeyUp);

    loop();
  }

  // ============================================================================
  // 3. PING-PONG DE PIGCOIN (1 JUGADOR VS BOT O 2 JUGADORES LOCAL)
  // ============================================================================
  function startPigPong(mode = '1p') {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtraArcade();
    activeExGame = 'pig_pong';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const is2P = mode === '2p';

    container.innerHTML = `
      <div style="max-width:640px;margin:10px auto;background:var(--surface-card);border:3px solid #eab308;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#a16207;font-size:1.05rem;">🏓 Ping-Pong de Pigcoin</span>
          <div style="display:flex;gap:6px;">
            <button class="btn small" type="button" onclick="window.AF.arcade.startPigPong('1p')" style="${!is2P ? 'background:#0284c7;color:#fff;' : ''}">🤖 1 Jugador</button>
            <button class="btn small" type="button" onclick="window.AF.arcade.startPigPong('2p')" style="${is2P ? 'background:#ea580c;color:#fff;' : ''}">👥 2 Jugadores</button>
          </div>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          ${is2P
            ? '<strong>Jugador 1: Teclas W / S</strong> vs <strong>Jugador 2: Flechas ↑ / ↓</strong>. ¡El primero en llegar a 5 puntos gana!'
            : 'Mueve tu paleta izquierda con el <strong>mouse, dedo o teclas W / S / ↑ / ↓</strong>. ¡Gana 5 puntos contra Pigcoin Bot!'}
        </p>
        <canvas id="pig-pong-canvas" width="540" height="320"
                style="width:100%;max-width:540px;height:auto;border-radius:16px;border:3px solid #facc15;display:block;margin:0 auto;background:#0b132b;"></canvas>
        <div id="pg-status" style="margin-top:8px;font-weight:800;min-height:22px;color:var(--navy-dark);">
          Primero en anotar 5 puntos gana monedas reales
        </div>
        <div style="margin-top:8px;">
          <button id="btn-pg-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startPigPong('${mode}')">🔁 Revancha</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('pig-pong-canvas');
    const ctx = canvas.getContext('2d');
    const statusEl = document.getElementById('pg-status');
    const restartBtn = document.getElementById('btn-pg-restart');

    let p1Score = 0;
    let p2Score = 0;
    let gameOver = false;
    const p1 = { x: 18, y: 120, w: 12, h: 78, up: false, dn: false };
    const p2 = { x: 510, y: 120, w: 12, h: 78, up: false, dn: false };
    const ball = { x: 270, y: 160, vx: 4.2, vy: 2.6, r: 8 };

    function resetBall(dir) {
      ball.x = canvas.width / 2;
      ball.y = canvas.height / 2;
      ball.vx = dir * 4.2;
      ball.vy = (Math.random() - 0.5) * 4.6;
    }

    function finishPong(winner) {
      gameOver = true;
      const wonByP1 = winner === 1;
      const reward = awardCoins(wonByP1 || is2P ? 22 : 8, 'Minijuego Ping-Pong de Pigcoin');
      window.AF.audio?.playCorrect?.();
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = '#15803d';
        statusEl.innerText = is2P
          ? `🏆 ¡Gana el Jugador ${winner} (${p1Score} - ${p2Score})! +${reward} monedas reales.`
          : wonByP1
            ? `🏆 ¡Le ganaste a Pigcoin Bot (${p1Score} - ${p2Score})! Ganaste +${reward} monedas reales.`
            : `🤖 ¡Ganó Pigcoin Bot (${p1Score} - ${p2Score})! Recibes +${reward} monedas por jugar.`;
      }
    }

    function loop() {
      if (activeExGame !== 'pig_pong') return;

      if (!gameOver) {
        // Control J1
        if (p1.up) p1.y -= 5.8;
        if (p1.dn) p1.y += 5.8;
        p1.y = Math.max(8, Math.min(canvas.height - p1.h - 8, p1.y));

        // Control J2 o Bot
        if (is2P) {
          if (p2.up) p2.y -= 5.8;
          if (p2.dn) p2.y += 5.8;
        } else {
          const botTarget = ball.y - p2.h / 2;
          const diff = botTarget - p2.y;
          p2.y += Math.max(-3.6, Math.min(3.6, diff * 0.095));
        }
        p2.y = Math.max(8, Math.min(canvas.height - p2.h - 8, p2.y));

        // Mover pelota
        ball.x += ball.vx;
        ball.y += ball.vy;

        if (ball.y - ball.r <= 0) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
        if (ball.y + ball.r >= canvas.height) { ball.y = canvas.height - ball.r; ball.vy = -Math.abs(ball.vy); }

        // Rebote paleta 1
        if (ball.vx < 0 && ball.x - ball.r <= p1.x + p1.w && ball.x > p1.x && ball.y + ball.r >= p1.y && ball.y - ball.r <= p1.y + p1.h) {
          const hit = (ball.y - (p1.y + p1.h / 2)) / (p1.h / 2);
          ball.vx = Math.min(7.8, Math.abs(ball.vx) * 1.06);
          ball.vy = hit * 5.2;
          window.AF.audio?.playTone?.(540, 45);
        }

        // Rebote paleta 2
        if (ball.vx > 0 && ball.x + ball.r >= p2.x && ball.x < p2.x + p2.w && ball.y + ball.r >= p2.y && ball.y - ball.r <= p2.y + p2.h) {
          const hit = (ball.y - (p2.y + p2.h / 2)) / (p2.h / 2);
          ball.vx = -Math.min(7.8, Math.abs(ball.vx) * 1.06);
          ball.vy = hit * 5.2;
          window.AF.audio?.playTone?.(680, 45);
        }

        // Goles
        if (ball.x < -12) {
          p2Score++;
          window.AF.audio?.playTone?.(360, 90);
          if (p2Score >= 5) finishPong(2);
          else resetBall(1);
        } else if (ball.x > canvas.width + 12) {
          p1Score++;
          window.AF.audio?.playCoinSound?.();
          if (p1Score >= 5) finishPong(1);
          else resetBall(-1);
        }
      }

      // Dibujar cancha
      ctx.fillStyle = '#0b132b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Red central punteada
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      for (let y = 12; y < canvas.height; y += 22) {
        ctx.fillRect(canvas.width / 2 - 2, y, 4, 12);
      }

      // Marcador grande
      ctx.font = 'bold 42px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(56,189,248,0.65)';
      ctx.fillText(String(p1Score), canvas.width * 0.32, 54);
      ctx.fillStyle = 'rgba(251,146,60,0.65)';
      ctx.fillText(String(p2Score), canvas.width * 0.68, 54);

      // Paletas
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.roundRect(p1.x, p1.y, p1.w, p1.h, 6); ctx.fill();
      ctx.fillStyle = '#fb923c';
      ctx.beginPath(); ctx.roundRect(p2.x, p2.y, p2.w, p2.h, 6); ctx.fill();

      // Pelota moneda dorada
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      exRafId = requestAnimationFrame(loop);
    }

    if (!is2P) {
      exMouseMove = (e) => {
        if (activeExGame !== 'pig_pong' || gameOver) return;
        const rect = canvas.getBoundingClientRect();
        if (e.clientX >= rect.left - 40 && e.clientX <= rect.right + 40) {
          const relY = ((e.clientY - rect.top) / rect.height) * canvas.height;
          p1.y = Math.max(8, Math.min(canvas.height - p1.h - 8, relY - p1.h / 2));
        }
      };
      window.addEventListener('mousemove', exMouseMove);
      canvas.ontouchmove = (e) => {
        if (e.touches[0]) {
          e.preventDefault();
          const rect = canvas.getBoundingClientRect();
          const relY = ((e.touches[0].clientY - rect.top) / rect.height) * canvas.height;
          p1.y = Math.max(8, Math.min(canvas.height - p1.h - 8, relY - p1.h / 2));
        }
      };
    }

    exKeyDown = (e) => {
      if (activeExGame !== 'pig_pong') return;
      if (e.key === 'w' || e.key === 'W') { e.preventDefault(); p1.up = true; }
      if (e.key === 's' || e.key === 'S') { e.preventDefault(); p1.dn = true; }
      if (e.code === 'ArrowUp') { e.preventDefault(); if (is2P) p2.up = true; else p1.up = true; }
      if (e.code === 'ArrowDown') { e.preventDefault(); if (is2P) p2.dn = true; else p1.dn = true; }
    };
    exKeyUp = (e) => {
      if (activeExGame !== 'pig_pong') return;
      if (e.key === 'w' || e.key === 'W') p1.up = false;
      if (e.key === 's' || e.key === 'S') p1.dn = false;
      if (e.code === 'ArrowUp') { if (is2P) p2.up = false; else p1.up = false; }
      if (e.code === 'ArrowDown') { if (is2P) p2.dn = false; else p1.dn = false; }
    };
    window.addEventListener('keydown', exKeyDown);
    window.addEventListener('keyup', exKeyUp);
    loop();
  }

  // ============================================================================
  // 4. 2048 DE MONEDAS (ROMPECABEZAS DE COMBINACIÓN FINANCIERA)
  // ============================================================================
  function startCoin2048() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtraArcade();
    activeExGame = 'coin_2048';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBest('coin_2048');

    container.innerHTML = `
      <div style="max-width:560px;margin:10px auto;background:var(--surface-card);border:3px solid #d97706;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#b45309;font-size:1.05rem;">🧩 2048 de Monedas</span>
          <span style="color:#0284c7;">Pts: <strong id="c2048-score">0</strong> • 🏆 <strong id="c2048-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Desliza con <strong>Flechas / WASD</strong> o los botones para juntar monedas del mismo valor ($2 + $2 = $4) y llegar lo más alto posible.
        </p>

        <div id="c2048-board" style="display:grid;grid-template-columns:repeat(4, 1fr);gap:8px;max-width:340px;margin:0 auto 12px;background:#cbd5e1;padding:10px;border-radius:18px;"></div>

        <div id="c2048-status" style="font-weight:800;min-height:22px;color:var(--navy-dark);margin-bottom:8px;">
          ¡Combina monedas iguales para multiplicar tu tesoro!
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;gap:5px;">
          <button class="btn small" type="button" id="c2048-up" style="min-width:54px;">⬆️</button>
          <div style="display:flex;gap:8px;">
            <button class="btn small" type="button" id="c2048-left" style="min-width:54px;">⬅️</button>
            <button class="btn small" type="button" id="c2048-down" style="min-width:54px;">⬇️</button>
            <button class="btn small" type="button" id="c2048-right" style="min-width:54px;">➡️</button>
          </div>
          <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;justify-content:center;">
            <button id="btn-c2048-cashout" class="btn small" type="button" style="background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;">🪙 Cobrar Premio y Reiniciar</button>
          </div>
        </div>
      </div>
    `;

    const boardEl = document.getElementById('c2048-board');
    const scoreEl = document.getElementById('c2048-score');
    const bestEl = document.getElementById('c2048-best');
    const statusEl = document.getElementById('c2048-status');
    const cashBtn = document.getElementById('btn-c2048-cashout');

    const tilePalette = {
      0:    { bg: '#e2e8f0', fg: '#94a3b8' },
      2:    { bg: '#fef3c7', fg: '#78350f' },
      4:    { bg: '#fde68a', fg: '#78350f' },
      8:    { bg: '#fdba74', fg: '#ffffff' },
      16:   { bg: '#fb923c', fg: '#ffffff' },
      32:   { bg: '#f97316', fg: '#ffffff' },
      64:   { bg: '#ef4444', fg: '#ffffff' },
      128:  { bg: '#facc15', fg: '#78350f' },
      256:  { bg: '#38bdf8', fg: '#ffffff' },
      512:  { bg: '#0284c7', fg: '#ffffff' },
      1024: { bg: '#8b5cf6', fg: '#ffffff' },
      2048: { bg: '#16a34a', fg: '#fef08a' }
    };

    let grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    let score = 0;
    let finished = false;

    function addRandomTile() {
      const empties = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) if (grid[r][c] === 0) empties.push([r, c]);
      }
      if (!empties.length) return;
      const [r, c] = empties[Math.floor(Math.random() * empties.length)];
      grid[r][c] = Math.random() < 0.85 ? 2 : 4;
    }

    function renderBoard() {
      if (!boardEl) return;
      boardEl.innerHTML = grid.flat().map(val => {
        const pal = tilePalette[val] || { bg: '#0f172a', fg: '#fef08a' };
        const fontSz = val >= 1024 ? '1rem' : val >= 128 ? '1.15rem' : '1.3rem';
        return `
          <div style="aspect-ratio:1/1;border-radius:12px;background:${pal.bg};color:${pal.fg};display:flex;align-items:center;justify-content:center;font-family:var(--font-game);font-weight:900;font-size:${fontSz};box-shadow:${val ? '0 3px 8px rgba(0,0,0,0.14)' : 'none'};">
            ${val ? `$${val}` : ''}
          </div>
        `;
      }).join('');
      if (scoreEl) scoreEl.innerText = score;
    }

    function slideRowLeft(row) {
      const nonZero = row.filter(v => v !== 0);
      const out = [];
      let gained = 0;
      for (let i = 0; i < nonZero.length; i++) {
        if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
          const merged = nonZero[i] * 2;
          out.push(merged);
          gained += merged;
          i++;
        } else {
          out.push(nonZero[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return { row: out, gained };
    }

    function canMove() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (grid[r][c] === 0) return true;
          if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
          if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
        }
      }
      return false;
    }

    function cashOutAndEnd(reasonText) {
      if (finished) return;
      finished = true;
      const isNew = saveBest('coin_2048', score);
      if (isNew && bestEl) bestEl.innerText = score;
      const reward = awardCoins(Math.max(4, Math.floor(score / 45)), 'Minijuego 2048 de Monedas');
      window.AF.audio?.playCorrect?.();
      if (statusEl) {
        statusEl.style.color = '#15803d';
        statusEl.innerText = isNew
          ? `🏆 ¡NUEVO RÉCORD (${score} pts)! ${reasonText} Ganaste +${reward} monedas reales.`
          : `🎉 ${reasonText} Puntaje: ${score} pts • Ganaste +${reward} monedas reales.`;
      }
      if (cashBtn) {
        cashBtn.innerText = '🔁 Jugar Nueva Partida';
        cashBtn.onclick = () => window.AF.arcade.startCoin2048();
      }
    }

    function move(dir) {
      if (finished) return;
      const before = JSON.stringify(grid);
      let totalGained = 0;

      if (dir === 'left' || dir === 'right') {
        for (let r = 0; r < 4; r++) {
          const src = dir === 'right' ? [...grid[r]].reverse() : [...grid[r]];
          const res = slideRowLeft(src);
          grid[r] = dir === 'right' ? res.row.reverse() : res.row;
          totalGained += res.gained;
        }
      } else {
        for (let c = 0; c < 4; c++) {
          let col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
          if (dir === 'down') col.reverse();
          const res = slideRowLeft(col);
          const finalCol = dir === 'down' ? res.row.reverse() : res.row;
          for (let r = 0; r < 4; r++) grid[r][c] = finalCol[r];
          totalGained += res.gained;
        }
      }

      if (JSON.stringify(grid) !== before) {
        score += totalGained;
        if (totalGained > 0) {
          window.AF.audio?.playTone?.(Math.min(1040, 440 + totalGained * 2), 60);
        } else {
          window.AF.audio?.playTone?.(380, 30);
        }
        addRandomTile();
        renderBoard();

        if (!canMove()) {
          cashOutAndEnd('¡Tablero lleno!');
        }
      }
    }

    document.getElementById('c2048-up').onclick = () => move('up');
    document.getElementById('c2048-down').onclick = () => move('down');
    document.getElementById('c2048-left').onclick = () => move('left');
    document.getElementById('c2048-right').onclick = () => move('right');
    if (cashBtn) {
      cashBtn.onclick = () => {
        if (score < 20) {
          window.AF.arcade.startCoin2048();
        } else {
          cashOutAndEnd('¡Premio cobrado!');
        }
      };
    }

    exKeyDown = (e) => {
      if (activeExGame !== 'coin_2048') return;
      if (e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); move('up'); }
      else if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); move('down'); }
      else if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); move('left'); }
      else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); move('right'); }
    };
    window.addEventListener('keydown', exKeyDown);

    addRandomTile();
    addRandomTile();
    renderBoard();
  }

  // Registrar en window.AF.arcade y encadenar cleanup
  window.AF.arcade = window.AF.arcade || {};
  const prevCleanup = window.AF.arcade.cleanupArcadeListeners;
  window.AF.arcade.cleanupArcadeListeners = function() {
    if (typeof prevCleanup === 'function') prevCleanup();
    cleanupExtraArcade();
  };

  window.AF.arcade.startRiverCrosser = startRiverCrosser;
  window.AF.arcade.startSpaceDefender = startSpaceDefender;
  window.AF.arcade.startPigPong = startPigPong;
  window.AF.arcade.startCoin2048 = startCoin2048;
  window.AF.arcade.toggleFullscreen = toggleArcadeFullscreen;
  window.AF.arcade.exitFullscreen = exitArcadeFullscreen;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFullscreenObserver);
  } else {
    initFullscreenObserver();
  }
})();
