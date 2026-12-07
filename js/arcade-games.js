/**
 * ==============================================================================
 * AVENTURA FINANCIERA — SALA DE MINIJUEGOS EXTENDIDA (ARCADE PIXEL & CLÁSICOS)
 * ==============================================================================
 * Añade 5 minijuegos interactivos 100% Canvas/Vectorial con récords guardados:
 *  1. Carrera Pixel de Pigcoin (estilo dinosaurio de Google con mapa pixelado)
 *  2. Serpiente de Monedas (Snake Pixel Retro)
 *  3. Rompe-Gastos (Breakout / Arkanoid de Pigcoin)
 *  4. Vuelo de Pigcoin (Flappy Pixel con alitas)
 *  5. ¡Atrapa al Gasto Hormiga! (Reflejos 30 segundos)
 */

window.AF = window.AF || {};

(function() {
  let extRafId = null;
  let extIntervalId = null;
  let extKeyDown = null;
  let extKeyUp = null;
  let extMouseMove = null;
  let activeExtGame = null;

  function cleanupExtendedArcade() {
    activeExtGame = null;
    if (extRafId) {
      cancelAnimationFrame(extRafId);
      extRafId = null;
    }
    if (extIntervalId) {
      clearInterval(extIntervalId);
      extIntervalId = null;
    }
    if (extKeyDown) {
      window.removeEventListener('keydown', extKeyDown);
      extKeyDown = null;
    }
    if (extKeyUp) {
      window.removeEventListener('keyup', extKeyUp);
      extKeyUp = null;
    }
    if (extMouseMove) {
      window.removeEventListener('mousemove', extMouseMove);
      extMouseMove = null;
    }
  }

  // Persistencia limpia de récords por minijuego
  function getBestScore(key) {
    try {
      const raw = localStorage.getItem('af_arcade_bests');
      const map = raw ? JSON.parse(raw) : {};
      return Number(map[key]) || 0;
    } catch (e) {
      return 0;
    }
  }

  function saveBestScore(key, score) {
    try {
      const raw = localStorage.getItem('af_arcade_bests');
      const map = raw ? JSON.parse(raw) : {};
      const prev = Number(map[key]) || 0;
      if (score > prev) {
        map[key] = score;
        localStorage.setItem('af_arcade_bests', JSON.stringify(map));
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  function awardArcadeCoins(amount, label) {
    const coins = Math.max(0, Math.min(45, Math.floor(amount)));
    if (coins <= 0) return 0;
    const state = window.AF.gameState;
    if (!state) return 0;
    state.coins += coins;
    state.totalCoinsEarned = (state.totalCoinsEarned || 0) + coins;
    window.AF.economy?.recordTransaction?.('earned', coins, label);
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (typeof window.updateUI === 'function') window.updateUI();
    return coins;
  }

  // Helper para dibujar sprites pixel-art a partir de matrices de caracteres
  function drawPixelSprite(ctx, matrix, palette, x, y, scale) {
    for (let r = 0; r < matrix.length; r++) {
      const row = matrix[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.' || !palette[ch]) continue;
        ctx.fillStyle = palette[ch];
        ctx.fillRect(Math.round(x + c * scale), Math.round(y + r * scale), scale, scale);
      }
    }
  }

  // ============================================================================
  // 1. CARRERA PIXEL DE PIGCOIN (ESTILO DINOSAURIO DE GOOGLE CON MAPA PIXELADO)
  // ============================================================================
  function startPixelRunner() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtendedArcade();
    activeExtGame = 'pixel_runner';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBestScore('pixel_runner');

    container.innerHTML = `
      <div style="max-width:680px;margin:10px auto;background:var(--surface-card);border:3px solid #ec4899;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#be185d;font-size:1.05rem;">🐷 Carrera Pixel de Pigcoin</span>
          <span style="color:#d97706;font-size:0.95rem;">🏆 Récord: <strong id="pr-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Presiona <strong>ESPACIO / ↑</strong> (o toca el mapa) para <strong>saltar</strong> obstáculos y <strong>↓</strong> para <strong>agacharte</strong> bajo las gaviotas. ¡Recoge monedas pixeladas!
        </p>
        <canvas id="pig-pixel-runner-canvas" width="600" height="270"
                style="width:100%;max-width:600px;height:auto;border-radius:16px;border:3px solid #f472b6;image-rendering:pixelated;cursor:pointer;display:block;margin:0 auto;background:#bae6fd;"></canvas>
        <div id="pr-status-msg" style="margin-top:10px;font-weight:800;min-height:24px;color:var(--navy-dark);">
          Presiona ESPACIO o haz clic en el mapa para empezar a correr
        </div>
        <div style="margin-top:10px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button id="btn-pr-jump" class="btn" type="button" style="background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;">⬆️ Saltar (ESPACIO)</button>
          <button id="btn-pr-duck" class="btn small" type="button">⬇️ Agacharse (↓)</button>
          <button id="btn-pr-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startPixelRunner()">🔁 Correr de Nuevo</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('pig-pixel-runner-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const statusEl = document.getElementById('pr-status-msg');
    const bestEl = document.getElementById('pr-best');
    const restartBtn = document.getElementById('btn-pr-restart');
    const jumpBtn = document.getElementById('btn-pr-jump');
    const duckBtn = document.getElementById('btn-pr-duck');

    const PAL = {
      P: '#f472b6', // rosa pig
      L: '#fbcfe8', // luz rosa
      D: '#be185d', // sombra rosa
      S: '#f9a8d4', // hocico
      E: '#0f172a', // ojos / contorno
      W: '#ffffff', // brillo ojo
      G: '#facc15', // moneda / ranura
      O: '#d97706', // sombra moneda
      C: '#15803d', // cactus oscuro
      V: '#22c55e', // cactus claro
      R: '#dc2626', // gasto rojo
      K: '#7f1d1d', // sombra roja
      B: '#f8fafc', // gaviota blanca
      A: '#f59e0b', // pico amarillo
      T: '#94a3b8'  // ala gris
    };

    // Pigcoin corriendo frame 1 (14x11)
    const PIG_RUN_1 = [
      '....DD..DD....',
      '...DPPPPPPD...',
      '..DPPLGGPPPD..',
      '.DPPLPPPPWESD.',
      'DDPPPPPPPESSSD',
      '.DPPPPPPPSSESD',
      '.DPPPPPPPSSSD.',
      '..DPPPPPPPPD..',
      '...DD....DD...',
      '..DD......DD..',
      '..............'
    ];

    // Pigcoin corriendo frame 2
    const PIG_RUN_2 = [
      '....DD..DD....',
      '...DPPPPPPD...',
      '..DPPLGGPPPD..',
      '.DPPLPPPPWESD.',
      'DDPPPPPPPESSSD',
      '.DPPPPPPPSSESD',
      '.DPPPPPPPSSSD.',
      '..DPPPPPPPPD..',
      '....DD..DD....',
      '....DD..DD....',
      '..............'
    ];

    // Pigcoin agachado (15x7)
    const PIG_DUCK = [
      '....DD...DD....',
      '..DDPPLGGPPDD..',
      'DDPPLPPPPPWESSD',
      '.DPPPPPPPPSSESD',
      '..DPPPPPPPSSSD.',
      '...DD......DD..',
      '...............'
    ];

    // Cactus pixelado (9x13)
    const CACTUS_TALL = [
      '...CCC...',
      '...CVC...',
      '.C.CVC...',
      'CVC.VC.C.',
      'CVC.VCCVC',
      'CVCCVCCVC',
      '.CCCCVCCC',
      '...CVC...',
      '...CVC...',
      '...CVC...',
      '...CVC...',
      '..CCCCC..',
      '.........'
    ];

    // Caja de Gasto Hormiga pixelada (10x10)
    const EXPENSE_BOX = [
      '.KKKKKKKK.',
      'KRRRRRRRRK',
      'KRWWKKWWRK',
      'KRWKKKKWRK',
      'KRRKKKKRRK',
      'KRRRRRRRRK',
      'KRWWKKWWRK',
      'KRRRRRRRRK',
      '.KKKKKKKK.',
      '..........'
    ];

    // Gaviota pixelada frame 1 & 2 (12x8)
    const BIRD_1 = [
      '..TT........',
      '...TTT......',
      '....BBBB....',
      '.BBBBBBEAA..',
      'BBBBBBBBBA..',
      '....TTT.....',
      '............',
      '............'
    ];
    const BIRD_2 = [
      '............',
      '....BBBB....',
      '.BBBBBBEAA..',
      'BBBBBBBBBA..',
      '...TTTT.....',
      '..TTT.......',
      '............',
      '............'
    ];

    // Moneda pixelada (7x7)
    const COIN_SPR = [
      '..OOO..',
      '.OGGGO.',
      'OGWGGGO',
      'OGGOGGO',
      'OGGGGOO',
      '.OGGGO.',
      '..OOO..'
    ];

    const GROUND_Y = 216;
    const SCALE = 3;

    let started = false;
    let gameOver = false;
    let frame = 0;
    let speed = 4.6;
    let distance = 0;
    let bonusCoins = 0;
    let currentBest = hiScore;

    const pig = {
      x: 68,
      y: GROUND_Y - 11 * SCALE,
      vy: 0,
      ducking: false,
      onGround: true
    };

    const clouds = [
      { x: 90, y: 36, w: 48 },
      { x: 280, y: 54, w: 60 },
      { x: 470, y: 28, w: 42 }
    ];

    const hills = [
      { x: 40, w: 120, h: 48 },
      { x: 240, w: 150, h: 64 },
      { x: 450, w: 130, h: 44 },
      { x: 640, w: 140, h: 56 }
    ];

    const pebbles = Array.from({ length: 22 }, (_, i) => ({
      x: i * 30 + (i % 3) * 7,
      y: GROUND_Y + 8 + (i % 4) * 9,
      w: (i % 2 === 0) ? 6 : 3
    }));

    const obstacles = [];
    const coinsList = [];
    const particles = [];
    let spawnCooldown = 55;
    let coinCooldown = 90;

    function spawnDust(x, y, count, color) {
      for (let i = 0; i < count; i++) {
        particles.push({
          x,
          y,
          vx: -1.5 - Math.random() * 2.5,
          vy: -0.6 - Math.random() * 2.2,
          life: 16 + Math.floor(Math.random() * 10),
          color: color || '#d97706',
          size: 4
        });
      }
    }

    function doJump() {
      if (gameOver) {
        window.AF.arcade.startPixelRunner();
        return;
      }
      if (!started) {
        started = true;
        if (statusEl) statusEl.innerText = '¡Corre, Pigcoin! Salta obstáculos y junta monedas pixeladas.';
      }
      if (pig.onGround) {
        pig.vy = -10.8;
        pig.onGround = false;
        pig.ducking = false;
        spawnDust(pig.x + 12, GROUND_Y, 5, '#fef08a');
        window.AF.audio?.playTone?.(540, 65);
      }
    }

    function setDuck(down) {
      if (gameOver) return;
      if (!started && down) {
        started = true;
      }
      pig.ducking = down;
      if (down && !pig.onGround) {
        pig.vy = Math.max(pig.vy, 7.5); // caída rápida estilo Dino
      }
    }

    function finishRun() {
      gameOver = true;
      window.AF.audio?.playWrong?.();
      const totalScore = Math.floor(distance) + bonusCoins * 25;
      const isNewRecord = saveBestScore('pixel_runner', totalScore);
      if (isNewRecord) {
        currentBest = totalScore;
        if (bestEl) bestEl.innerText = currentBest;
      }
      const reward = awardArcadeCoins(Math.max(4, Math.floor(totalScore / 35) + bonusCoins), 'Minijuego Carrera Pixel de Pigcoin');
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = isNewRecord ? '#15803d' : '#be185d';
        statusEl.innerText = isNewRecord
          ? `🏆 ¡NUEVO RÉCORD (${totalScore} pts)! Ganaste +${reward} monedas reales.`
          : `🐷 ¡Buena carrera! Puntaje: ${totalScore} pts (${bonusCoins} monedas pixel) • Ganaste +${reward} monedas.`;
      }
    }

    function loop() {
      if (activeExtGame !== 'pixel_runner') return;
      frame++;

      // Ciclo Día -> Atardecer -> Noche cada 280 pts
      const totalScore = Math.floor(distance) + bonusCoins * 25;
      const phase = Math.floor(totalScore / 280) % 3;
      const skyColor = phase === 0 ? '#bae6fd' : phase === 1 ? '#fed7aa' : '#0f172a';
      const hillColor = phase === 0 ? '#34d399' : phase === 1 ? '#fb923c' : '#1e293b';
      const hillDark = phase === 0 ? '#059669' : phase === 1 ? '#c2410c' : '#334155';
      const groundTop = phase === 0 ? '#22c55e' : phase === 1 ? '#eab308' : '#334155';
      const groundBody = phase === 0 ? '#fde68a' : phase === 1 ? '#fdba74' : '#1e293b';

      // Fondo cielo pixelado
      ctx.fillStyle = skyColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sol o Luna pixelada + estrellas en noche
      if (phase === 2) {
        ctx.fillStyle = '#fef9c3';
        for (let i = 0; i < 18; i++) {
          const sx = (i * 89 + 25) % canvas.width;
          const sy = (i * 37 + 14) % 110;
          ctx.fillRect(sx, sy, (i % 3 === 0) ? 4 : 2, (i % 3 === 0) ? 4 : 2);
        }
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(510, 26, 28, 28);
        ctx.fillStyle = skyColor;
        ctx.fillRect(522, 26, 16, 16);
      } else {
        ctx.fillStyle = phase === 0 ? '#fde047' : '#f97316';
        ctx.fillRect(510, 24, 30, 30);
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(516, 30, 18, 18);
      }

      // Nubes pixeladas
      clouds.forEach(cl => {
        if (started && !gameOver) {
          cl.x -= speed * 0.22;
          if (cl.x + cl.w < -10) cl.x = canvas.width + 20;
        }
        ctx.fillStyle = phase === 2 ? 'rgba(148,163,184,0.3)' : '#ffffff';
        ctx.fillRect(Math.round(cl.x), cl.y, cl.w, 12);
        ctx.fillRect(Math.round(cl.x + 8), cl.y - 8, cl.w - 16, 8);
      });

      // Colinas / islas pixeladas (parallax medio)
      hills.forEach(h => {
        if (started && !gameOver) {
          h.x -= speed * 0.42;
          if (h.x + h.w < -10) h.x = canvas.width + 40;
        }
        ctx.fillStyle = hillColor;
        ctx.fillRect(Math.round(h.x), GROUND_Y - h.h, h.w, h.h);
        ctx.fillRect(Math.round(h.x + 14), GROUND_Y - h.h - 14, h.w - 28, 14);
        ctx.fillStyle = hillDark;
        ctx.fillRect(Math.round(h.x + h.w - 18), GROUND_Y - h.h, 18, h.h);
      });

      // Suelo pixelado
      ctx.fillStyle = groundTop;
      ctx.fillRect(0, GROUND_Y, canvas.width, 8);
      ctx.fillStyle = groundBody;
      ctx.fillRect(0, GROUND_Y + 8, canvas.width, canvas.height - GROUND_Y - 8);

      pebbles.forEach(pb => {
        if (started && !gameOver) {
          pb.x -= speed;
          if (pb.x < -12) pb.x = canvas.width + Math.random() * 20;
        }
        ctx.fillStyle = phase === 2 ? '#475569' : '#d97706';
        ctx.fillRect(Math.round(pb.x), pb.y, pb.w, 4);
      });

      // Física de Pigcoin
      if (started && !gameOver) {
        distance += speed * 0.11;
        speed = Math.min(9.0, 4.6 + distance * 0.0042);

        const targetH = pig.ducking ? 7 * SCALE : 11 * SCALE;
        pig.vy += 0.56;
        pig.y += pig.vy;

        if (pig.y >= GROUND_Y - targetH) {
          pig.y = GROUND_Y - targetH;
          pig.vy = 0;
          pig.onGround = true;
        } else {
          pig.onGround = false;
        }

        // Generar obstáculos
        spawnCooldown--;
        if (spawnCooldown <= 0) {
          const roll = Math.random();
          if (distance > 75 && roll < 0.30) {
            // Gaviota voladora (altura para agacharse o saltar)
            const highBird = Math.random() > 0.38;
            obstacles.push({
              type: 'bird',
              x: canvas.width + 20,
              y: highBird ? GROUND_Y - 52 : GROUND_Y - 28,
              w: 12 * SCALE,
              h: 7 * SCALE
            });
          } else if (roll < 0.65) {
            obstacles.push({
              type: 'cactus',
              x: canvas.width + 20,
              y: GROUND_Y - 12 * SCALE,
              w: 9 * SCALE,
              h: 12 * SCALE
            });
          } else {
            obstacles.push({
              type: 'expense',
              x: canvas.width + 20,
              y: GROUND_Y - 9 * SCALE,
              w: 10 * SCALE,
              h: 9 * SCALE
            });
          }
          spawnCooldown = Math.max(46, Math.floor(92 - speed * 4.5 + Math.random() * 38));
        }

        // Generar monedas pixeladas
        coinCooldown--;
        if (coinCooldown <= 0) {
          coinsList.push({
            x: canvas.width + 20,
            y: GROUND_Y - (Math.random() > 0.5 ? 64 : 30),
            w: 7 * SCALE,
            h: 7 * SCALE,
            taken: false
          });
          coinCooldown = 70 + Math.floor(Math.random() * 65);
        }
      }

      // Dibujar y actualizar monedas pixeladas
      const pigW = (pig.ducking ? 15 : 14) * SCALE;
      const pigH = (pig.ducking ? 7 : 11) * SCALE;
      const hitPadX = 8;
      const hitPadY = 6;

      for (let i = coinsList.length - 1; i >= 0; i--) {
        const cn = coinsList[i];
        if (started && !gameOver) cn.x -= speed;
        if (!cn.taken) {
          const bob = Math.sin(frame * 0.15 + i) * 3;
          drawPixelSprite(ctx, COIN_SPR, PAL, cn.x, cn.y + bob, SCALE);

          // Colisión con moneda
          if (
            !gameOver &&
            pig.x + pigW - 4 > cn.x &&
            pig.x + 4 < cn.x + cn.w &&
            pig.y + pigH - 4 > cn.y &&
            pig.y + 4 < cn.y + cn.h
          ) {
            cn.taken = true;
            bonusCoins++;
            window.AF.audio?.playCoinSound?.();
            spawnDust(cn.x + 8, cn.y + 8, 6, '#facc15');
          }
        }
        if (cn.x < -30 || cn.taken) coinsList.splice(i, 1);
      }

      // Dibujar y actualizar obstáculos
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        if (started && !gameOver) ob.x -= speed * (ob.type === 'bird' ? 1.12 : 1);

        if (ob.type === 'cactus') {
          drawPixelSprite(ctx, CACTUS_TALL, PAL, ob.x, ob.y, SCALE);
        } else if (ob.type === 'expense') {
          drawPixelSprite(ctx, EXPENSE_BOX, PAL, ob.x, ob.y, SCALE);
        } else {
          const birdSpr = (Math.floor(frame / 10) % 2 === 0) ? BIRD_1 : BIRD_2;
          drawPixelSprite(ctx, birdSpr, PAL, ob.x, ob.y, SCALE);
        }

        // Colisión justa (hitbox ligeramente más pequeña que el sprite)
        if (
          started && !gameOver &&
          pig.x + pigW - hitPadX > ob.x + 5 &&
          pig.x + hitPadX < ob.x + ob.w - 5 &&
          pig.y + pigH - hitPadY > ob.y + 4 &&
          pig.y + hitPadY < ob.y + ob.h - 4
        ) {
          finishRun();
        }

        if (ob.x < -50) obstacles.splice(i, 1);
      }

      // Partículas pixeladas
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.14;
        pt.life--;
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
        if (pt.life <= 0) particles.splice(i, 1);
      }

      // Dibujar Pigcoin Pixelado
      const spr = pig.ducking
        ? PIG_DUCK
        : (!pig.onGround ? PIG_RUN_1 : (Math.floor(frame / 7) % 2 === 0 ? PIG_RUN_1 : PIG_RUN_2));
      drawPixelSprite(ctx, spr, PAL, pig.x, pig.y, SCALE);

      // Marcador retro estilo Chrome Dino arriba a la derecha
      const scoreStr = String(totalScore).padStart(5, '0');
      const hiStr = String(Math.max(currentBest, totalScore)).padStart(5, '0');
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = phase === 2 ? '#fef08a' : '#0f172a';
      ctx.fillText(`HI ${hiStr}   ${scoreStr}`, canvas.width - 14, 24);
      ctx.textAlign = 'left';
      ctx.fillStyle = phase === 2 ? '#fde047' : '#b45309';
      ctx.fillText(`🪙 ${bonusCoins}`, 14, 24);

      if (!started) {
        ctx.fillStyle = 'rgba(15,23,42,0.72)';
        ctx.fillRect(150, 95, 300, 52);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 3;
        ctx.strokeRect(150, 95, 300, 52);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TOCA O PULSA ESPACIO', canvas.width / 2, 126);
      } else if (gameOver) {
        ctx.fillStyle = 'rgba(15,23,42,0.78)';
        ctx.fillRect(155, 86, 290, 68);
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 3;
        ctx.strokeRect(155, 86, 290, 68);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('¡FIN DE LA CARRERA!', canvas.width / 2, 114);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('PULSA ESPACIO PARA REINTENTAR', canvas.width / 2, 138);
      }

      extRafId = requestAnimationFrame(loop);
    }

    canvas.onclick = doJump;
    if (jumpBtn) jumpBtn.onclick = doJump;
    if (duckBtn) {
      duckBtn.onmousedown = () => setDuck(true);
      duckBtn.onmouseup = () => setDuck(false);
      duckBtn.onmouseleave = () => setDuck(false);
      duckBtn.ontouchstart = (e) => { e.preventDefault(); setDuck(true); };
      duckBtn.ontouchend = () => setDuck(false);
    }

    extKeyDown = (e) => {
      if (activeExtGame !== 'pixel_runner') return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        doJump();
      } else if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setDuck(true);
      }
    };
    extKeyUp = (e) => {
      if (activeExtGame !== 'pixel_runner') return;
      if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setDuck(false);
      }
    };
    window.addEventListener('keydown', extKeyDown);
    window.addEventListener('keyup', extKeyUp);

    loop();
  }

  // ============================================================================
  // 2. SERPIENTE DE MONEDAS (SNAKE PIXEL RETRO)
  // ============================================================================
  function startCoinSnake() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtendedArcade();
    activeExtGame = 'coin_snake';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBestScore('coin_snake');

    container.innerHTML = `
      <div style="max-width:600px;margin:10px auto;background:var(--surface-card);border:3px solid #10b981;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#047857;font-size:1.05rem;">🐍 Serpiente de Monedas</span>
          <span style="color:#d97706;">Puntos: <strong id="sn-score">0</strong> • 🏆 <strong id="sn-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Usa las <strong>Flechas (↑ ↓ ← →)</strong>, <strong>W A S D</strong> o los botones de abajo para comer monedas doradas sin chocar con las paredes ni contigo mismo.
        </p>
        <canvas id="coin-snake-canvas" width="480" height="336"
                style="width:100%;max-width:480px;height:auto;border-radius:16px;border:3px solid #34d399;image-rendering:pixelated;display:block;margin:0 auto;background:#064e3b;"></canvas>
        <div id="sn-status" style="margin-top:8px;font-weight:800;min-height:22px;color:var(--navy-dark);">
          ¡Atrapa monedas doradas (+1) y gemas azules (+3)!
        </div>
        <div style="margin-top:10px;display:flex;flex-direction:column;align-items:center;gap:6px;">
          <button class="btn small" type="button" id="sn-up" style="min-width:56px;">⬆️</button>
          <div style="display:flex;gap:8px;">
            <button class="btn small" type="button" id="sn-left" style="min-width:56px;">⬅️</button>
            <button class="btn small" type="button" id="sn-down" style="min-width:56px;">⬇️</button>
            <button class="btn small" type="button" id="sn-right" style="min-width:56px;">➡️</button>
          </div>
          <button id="btn-sn-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startCoinSnake()" style="margin-top:6px;">🔁 Jugar de Nuevo</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('coin-snake-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const scoreEl = document.getElementById('sn-score');
    const bestEl = document.getElementById('sn-best');
    const statusEl = document.getElementById('sn-status');
    const restartBtn = document.getElementById('btn-sn-restart');

    const CELL = 24;
    const COLS = 20;
    const ROWS = 14;

    let snake = [{ x: 8, y: 7 }, { x: 7, y: 7 }, { x: 6, y: 7 }];
    let dir = { x: 1, y: 0 };
    let nextDir = { x: 1, y: 0 };
    let food = { x: 14, y: 7 };
    let gem = null;
    let gemTicks = 0;
    let score = 0;
    let gameOver = false;

    function placeFreeCell() {
      for (let tries = 0; tries < 80; tries++) {
        const fx = Math.floor(Math.random() * COLS);
        const fy = Math.floor(Math.random() * ROWS);
        const hitSnake = snake.some(s => s.x === fx && s.y === fy);
        const hitFood = food && food.x === fx && food.y === fy;
        if (!hitSnake && !hitFood) return { x: fx, y: fy };
      }
      return { x: 2, y: 2 };
    }

    function setDirection(nx, ny) {
      if (gameOver) return;
      if (nx === -dir.x && ny === -dir.y) return; // evitar giro de 180 grados
      nextDir = { x: nx, y: ny };
    }

    function drawBoard() {
      // Cuadrícula de jardín pixelado
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? '#064e3b' : '#065f46';
          ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
        }
      }

      // Moneda dorada pixelada
      const fx = food.x * CELL;
      const fy = food.y * CELL;
      ctx.fillStyle = '#d97706';
      ctx.fillRect(fx + 4, fy + 4, CELL - 8, CELL - 8);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(fx + 6, fy + 6, CELL - 12, CELL - 12);
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(fx + 8, fy + 8, 4, 4);

      // Gema bonus temporal (+3)
      if (gem) {
        const gx = gem.x * CELL;
        const gy = gem.y * CELL;
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(gx + 5, gy + 5, CELL - 10, CELL - 10);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(gx + 8, gy + 7, CELL - 16, CELL - 14);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(gx + 9, gy + 8, 4, 4);
      }

      // Serpiente pixelada
      snake.forEach((seg, idx) => {
        const sx = seg.x * CELL;
        const sy = seg.y * CELL;
        if (idx === 0) {
          ctx.fillStyle = '#fde047';
          ctx.fillRect(sx + 2, sy + 2, CELL - 4, CELL - 4);
          ctx.fillStyle = '#0f172a';
          // Ojitos mirando en dirección actual
          const ex1 = dir.x === -1 ? sx + 5 : sx + 14;
          const ey1 = dir.y === 1 ? sy + 14 : sy + 6;
          const ex2 = dir.y !== 0 ? sx + 6 : ex1;
          const ey2 = dir.x !== 0 ? sy + 14 : ey1;
          ctx.fillRect(ex1, ey1, 4, 4);
          ctx.fillRect(ex2, ey2, 4, 4);
        } else {
          ctx.fillStyle = idx % 2 === 0 ? '#22c55e' : '#16a34a';
          ctx.fillRect(sx + 3, sy + 3, CELL - 6, CELL - 6);
          ctx.fillStyle = '#86efac';
          ctx.fillRect(sx + 6, sy + 6, 4, 4);
        }
      });
    }

    function step() {
      if (activeExtGame !== 'coin_snake' || gameOver) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      if (
        head.x < 0 || head.x >= COLS ||
        head.y < 0 || head.y >= ROWS ||
        snake.some(s => s.x === head.x && s.y === head.y)
      ) {
        gameOver = true;
        if (extIntervalId) { clearInterval(extIntervalId); extIntervalId = null; }
        window.AF.audio?.playWrong?.();
        const isNew = saveBestScore('coin_snake', score);
        if (isNew && bestEl) bestEl.innerText = score;
        const reward = awardArcadeCoins(Math.max(4, score * 2), 'Minijuego Serpiente de Monedas');
        if (restartBtn) restartBtn.classList.remove('hidden');
        if (statusEl) {
          statusEl.style.color = isNew ? '#15803d' : '#b45309';
          statusEl.innerText = isNew
            ? `🏆 ¡NUEVO RÉCORD (${score} pts)! Ganaste +${reward} monedas reales.`
            : `🐍 ¡Fin del recorrido! Conseguiste ${score} puntos y ganaste +${reward} monedas.`;
        }
        drawBoard();
        return;
      }

      snake.unshift(head);

      let grew = false;
      if (head.x === food.x && head.y === food.y) {
        score += 1;
        grew = true;
        food = placeFreeCell();
        window.AF.audio?.playCoinSound?.();
        if (score % 4 === 0 && !gem) {
          gem = placeFreeCell();
          gemTicks = 35;
        }
      } else if (gem && head.x === gem.x && head.y === gem.y) {
        score += 3;
        grew = true;
        gem = null;
        window.AF.audio?.playCorrect?.();
      }

      if (!grew) snake.pop();

      if (gem) {
        gemTicks--;
        if (gemTicks <= 0) gem = null;
      }

      if (scoreEl) scoreEl.innerText = score;
      drawBoard();
    }

    document.getElementById('sn-up').onclick = () => setDirection(0, -1);
    document.getElementById('sn-down').onclick = () => setDirection(0, 1);
    document.getElementById('sn-left').onclick = () => setDirection(-1, 0);
    document.getElementById('sn-right').onclick = () => setDirection(1, 0);

    extKeyDown = (e) => {
      if (activeExtGame !== 'coin_snake') return;
      if (e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); setDirection(0, -1); }
      else if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); setDirection(0, 1); }
      else if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); setDirection(-1, 0); }
      else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); setDirection(1, 0); }
    };
    window.addEventListener('keydown', extKeyDown);

    drawBoard();
    extIntervalId = setInterval(step, 145);
  }

  // ============================================================================
  // 3. ROMPE-GASTOS (BREAKOUT / ARKANOID DE PIGCOIN)
  // ============================================================================
  function startPigBreakout() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtendedArcade();
    activeExtGame = 'pig_breakout';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBestScore('pig_breakout');

    container.innerHTML = `
      <div style="max-width:600px;margin:10px auto;background:var(--surface-card);border:3px solid #f97316;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#c2410c;font-size:1.05rem;">🧱 Rompe-Gastos</span>
          <span style="color:#d97706;">Vidas: <strong id="bk-lives">❤️❤️❤️</strong> • Pts: <strong id="bk-score">0</strong> • 🏆 <strong id="bk-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Mueve la barra con el <strong>mouse, tu dedo o las flechas ← →</strong> para rebotar la moneda y romper todos los bloques de gastos innecesarios.
        </p>
        <canvas id="pig-breakout-canvas" width="480" height="340"
                style="width:100%;max-width:480px;height:auto;border-radius:16px;border:3px solid #fb923c;cursor:none;display:block;margin:0 auto;background:#0f172a;"></canvas>
        <div id="bk-status" style="margin-top:8px;font-weight:800;min-height:22px;color:var(--navy-dark);">
          ¡Destruye los bloques y atrapa los premios dorados que caen!
        </div>
        <div style="margin-top:8px;">
          <button id="btn-bk-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startPigBreakout()">🔁 Jugar Otra Partida</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('pig-breakout-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('bk-score');
    const bestEl = document.getElementById('bk-best');
    const livesEl = document.getElementById('bk-lives');
    const statusEl = document.getElementById('bk-status');
    const restartBtn = document.getElementById('btn-bk-restart');

    let score = 0;
    let lives = 3;
    let gameOver = false;
    let leftPressed = false;
    let rightPressed = false;

    const paddle = { w: 96, h: 14, x: (480 - 96) / 2, y: 312, wideTimer: 0 };
    const ball = { x: 240, y: 294, vx: 3.2, vy: -3.6, r: 8, trail: [] };
    const drops = [];

    const rowColors = ['#ef4444', '#f97316', '#facc15', '#38bdf8'];
    const rowLabels = ['IMPULSO', 'ANTOJO', 'TESORO', 'AHORRO'];
    const bricks = [];
    const cols = 7;
    const rows = 4;
    const bw = 58;
    const bh = 22;
    const padX = 8;
    const padY = 8;
    const offsetX = 13;
    const offsetY = 32;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bricks.push({
          x: offsetX + c * (bw + padX),
          y: offsetY + r * (bh + padY),
          w: bw,
          h: bh,
          color: rowColors[r],
          isGold: r === 2 && (c === 1 || c === 3 || c === 5),
          alive: true
        });
      }
    }

    function finishBreakout(won) {
      gameOver = true;
      if (extRafId) { cancelAnimationFrame(extRafId); extRafId = null; }
      const isNew = saveBestScore('pig_breakout', score);
      if (isNew && bestEl) bestEl.innerText = score;
      const reward = awardArcadeCoins(Math.max(5, Math.floor(score / 12) + (won ? 10 : 0)), 'Minijuego Rompe-Gastos');
      if (won) window.AF.audio?.playCorrect?.();
      else window.AF.audio?.playWrong?.();
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = won ? '#15803d' : '#c2410c';
        statusEl.innerText = won
          ? `🏆 ¡TABLERO LIMPIO! Puntaje: ${score} pts • Ganaste +${reward} monedas reales.`
          : `🧱 ¡Buen intento! Puntaje: ${score} pts • Ganaste +${reward} monedas reales.`;
      }
    }

    function loop() {
      if (activeExtGame !== 'pig_breakout' || gameOver) return;

      // Teclado
      if (leftPressed) paddle.x -= 6.5;
      if (rightPressed) paddle.x += 6.5;
      if (paddle.wideTimer > 0) {
        paddle.wideTimer--;
        if (paddle.wideTimer === 0) paddle.w = 96;
      }
      paddle.x = Math.max(6, Math.min(canvas.width - paddle.w - 6, paddle.x));

      // Mover bola
      ball.trail.push({ x: ball.x, y: ball.y });
      if (ball.trail.length > 7) ball.trail.shift();

      ball.x += ball.vx;
      ball.y += ball.vy;

      // Rebote paredes
      if (ball.x - ball.r <= 0) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
      if (ball.x + ball.r >= canvas.width) { ball.x = canvas.width - ball.r; ball.vx = -Math.abs(ball.vx); }
      if (ball.y - ball.r <= 0) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }

      // Rebote barra
      if (
        ball.vy > 0 &&
        ball.y + ball.r >= paddle.y &&
        ball.y - ball.r <= paddle.y + paddle.h &&
        ball.x >= paddle.x - 4 &&
        ball.x <= paddle.x + paddle.w + 4
      ) {
        const hitPos = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
        ball.vx = hitPos * 4.8;
        ball.vy = -Math.max(3.5, Math.min(5.2, Math.abs(ball.vy) * 1.02));
        window.AF.audio?.playTone?.(520, 50);
      }

      // Caída abajo
      if (ball.y - ball.r > canvas.height) {
        lives--;
        if (livesEl) livesEl.innerText = '❤️'.repeat(Math.max(0, lives)) || '💔';
        window.AF.audio?.playWrong?.();
        if (lives <= 0) {
          finishBreakout(false);
          return;
        }
        ball.x = paddle.x + paddle.w / 2;
        ball.y = paddle.y - 16;
        ball.vx = (Math.random() > 0.5 ? 1 : -1) * 3.0;
        ball.vy = -3.6;
        ball.trail = [];
      }

      // Colisión ladrillos
      let aliveCount = 0;
      for (const b of bricks) {
        if (!b.alive) continue;
        aliveCount++;
        if (
          ball.x + ball.r > b.x &&
          ball.x - ball.r < b.x + b.w &&
          ball.y + ball.r > b.y &&
          ball.y - ball.r < b.y + b.h
        ) {
          b.alive = false;
          aliveCount--;
          ball.vy = -ball.vy;
          score += b.isGold ? 25 : 10;
          if (scoreEl) scoreEl.innerText = score;
          window.AF.audio?.playTone?.(b.isGold ? 880 : 660, 55);
          if (b.isGold || Math.random() < 0.16) {
            drops.push({
              x: b.x + b.w / 2,
              y: b.y + b.h / 2,
              kind: Math.random() > 0.45 ? 'coin' : 'wide'
            });
          }
          break;
        }
      }

      if (aliveCount === 0) {
        finishBreakout(true);
        return;
      }

      // Power-ups cayendo
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.y += 2.6;
        if (
          d.y + 10 >= paddle.y &&
          d.y - 10 <= paddle.y + paddle.h &&
          d.x >= paddle.x &&
          d.x <= paddle.x + paddle.w
        ) {
          if (d.kind === 'coin') {
            score += 20;
            if (scoreEl) scoreEl.innerText = score;
            window.AF.audio?.playCoinSound?.();
          } else {
            paddle.w = 136;
            paddle.wideTimer = 420;
            window.AF.audio?.playTone?.(780, 90);
          }
          drops.splice(i, 1);
          continue;
        }
        if (d.y > canvas.height + 20) drops.splice(i, 1);
      }

      // Dibujar escena
      const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bg.addColorStop(0, '#0f172a');
      bg.addColorStop(1, '#1e293b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Ladrillos
      bricks.forEach(b => {
        if (!b.alive) return;
        ctx.fillStyle = b.isGold ? '#facc15' : b.color;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 5);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(b.x + 4, b.y + 3, b.w - 8, 5);
        if (b.isGold) {
          ctx.fillStyle = '#78350f';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('★', b.x + b.w / 2, b.y + 15);
        }
      });

      // Drops
      drops.forEach(d => {
        ctx.fillStyle = d.kind === 'coin' ? '#facc15' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(d.x, d.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(d.kind === 'coin' ? '$' : '↔', d.x, d.y + 4);
      });

      // Estela de moneda
      ball.trail.forEach((t, idx) => {
        ctx.fillStyle = `rgba(250, 204, 21, ${(idx + 1) * 0.08})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, ball.r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      });

      // Moneda bola
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Barra dorada
      const pg = ctx.createLinearGradient(paddle.x, paddle.y, paddle.x, paddle.y + paddle.h);
      pg.addColorStop(0, '#fb923c');
      pg.addColorStop(1, '#ea580c');
      ctx.fillStyle = pg;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 7);
      ctx.fill();
      ctx.stroke();

      extRafId = requestAnimationFrame(loop);
    }

    const moveToClientX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * canvas.width;
      paddle.x = Math.max(6, Math.min(canvas.width - paddle.w - 6, relX - paddle.w / 2));
    };

    extMouseMove = (e) => {
      if (activeExtGame === 'pig_breakout') moveToClientX(e.clientX);
    };
    window.addEventListener('mousemove', extMouseMove);
    canvas.ontouchmove = (e) => {
      if (e.touches[0]) { e.preventDefault(); moveToClientX(e.touches[0].clientX); }
    };

    extKeyDown = (e) => {
      if (activeExtGame !== 'pig_breakout') return;
      if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); leftPressed = true; }
      if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); rightPressed = true; }
    };
    extKeyUp = (e) => {
      if (activeExtGame !== 'pig_breakout') return;
      if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') leftPressed = false;
      if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') rightPressed = false;
    };
    window.addEventListener('keydown', extKeyDown);
    window.addEventListener('keyup', extKeyUp);

    loop();
  }

  // ============================================================================
  // 4. VUELO DE PIGCOIN (FLAPPY PIXEL CON ALITAS)
  // ============================================================================
  function startFlappyPig() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtendedArcade();
    activeExtGame = 'flappy_pig';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBestScore('flappy_pig');

    container.innerHTML = `
      <div style="max-width:600px;margin:10px auto;background:var(--surface-card);border:3px solid #0ea5e9;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#0369a1;font-size:1.05rem;">🪽 Vuelo de Pigcoin</span>
          <span style="color:#d97706;">Puntos: <strong id="fp-score">0</strong> • 🏆 <strong id="fp-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Toca el cielo o presiona <strong>ESPACIO / ↑</strong> para que Pigcoin aletee y cruce entre las columnas recogiendo monedas.
        </p>
        <canvas id="flappy-pig-canvas" width="480" height="330"
                style="width:100%;max-width:480px;height:auto;border-radius:16px;border:3px solid #38bdf8;image-rendering:pixelated;cursor:pointer;display:block;margin:0 auto;background:#7dd3fc;"></canvas>
        <div id="fp-status" style="margin-top:8px;font-weight:800;min-height:22px;color:var(--navy-dark);">
          Toca el tablero o pulsa ESPACIO para despegar
        </div>
        <div style="margin-top:8px;display:flex;gap:10px;justify-content:center;">
          <button id="btn-fp-flap" class="btn" type="button" style="background:linear-gradient(135deg,#0ea5e9,#0284c7);color:#fff;">🪽 ¡Aletear!</button>
          <button id="btn-fp-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startFlappyPig()">🔁 Volar de Nuevo</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('flappy-pig-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const scoreEl = document.getElementById('fp-score');
    const bestEl = document.getElementById('fp-best');
    const statusEl = document.getElementById('fp-status');
    const restartBtn = document.getElementById('btn-fp-restart');
    const flapBtn = document.getElementById('btn-fp-flap');

    const PAL = {
      P: '#f472b6', L: '#fbcfe8', D: '#be185d', S: '#f9a8d4',
      E: '#0f172a', W: '#ffffff', G: '#facc15', O: '#d97706'
    };

    const PIG_WING_UP = [
      '..WW..DD....',
      '.WWWWPPPPD..',
      '..WWPLGPPPD.',
      '.DPPLPPPWESD',
      'DDPPPPPPESSD',
      '.DPPPPPPPSSD',
      '..DDDDDDDD..'
    ];
    const PIG_WING_DN = [
      '......DD....',
      '....DPPPPD..',
      '..DPPLGPPPD.',
      '.DPPLPPPWESD',
      'DDWWPPPPESSD',
      '.WWWWPPPPSSD',
      '..WWDDDDDD..'
    ];

    let started = false;
    let gameOver = false;
    let score = 0;
    let frame = 0;
    const bird = { x: 110, y: 145, vy: 0, flapTick: 0 };
    const pipes = [];
    const feathers = [];
    const GAP = 112;
    const PIPE_W = 48;

    function spawnPipe() {
      const topH = 44 + Math.floor(Math.random() * 124);
      pipes.push({
        x: canvas.width + 20,
        topH,
        passed: false,
        coinTaken: false
      });
    }

    function flap() {
      if (gameOver) {
        window.AF.arcade.startFlappyPig();
        return;
      }
      if (!started) {
        started = true;
        spawnPipe();
        if (statusEl) statusEl.innerText = '¡Vuela suave y pasa por los huecos!';
      }
      bird.vy = -5.4;
      bird.flapTick = 8;
      for (let i = 0; i < 4; i++) {
        feathers.push({
          x: bird.x + 6,
          y: bird.y + 14,
          vx: -1.5 - Math.random() * 1.4,
          vy: (Math.random() - 0.5) * 2,
          life: 16
        });
      }
      window.AF.audio?.playTone?.(600, 50);
    }

    function endFlappy() {
      gameOver = true;
      window.AF.audio?.playWrong?.();
      const isNew = saveBestScore('flappy_pig', score);
      if (isNew && bestEl) bestEl.innerText = score;
      const reward = awardArcadeCoins(Math.max(4, score * 2), 'Minijuego Vuelo de Pigcoin');
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = isNew ? '#15803d' : '#0369a1';
        statusEl.innerText = isNew
          ? `🏆 ¡NUEVO RÉCORD (${score} pts)! Ganaste +${reward} monedas reales.`
          : `🪽 ¡Gran vuelo! Lograste ${score} puntos y ganaste +${reward} monedas.`;
      }
    }

    function loop() {
      if (activeExtGame !== 'flappy_pig') return;
      frame++;

      // Cielo y nubes pixeladas
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(0, 180, canvas.width, 150);

      // Nubes
      ctx.fillStyle = '#ffffff';
      const cx1 = ((canvas.width - frame * 0.4) % (canvas.width + 80) + canvas.width + 80) % (canvas.width + 80) - 40;
      const cx2 = ((canvas.width - frame * 0.3 + 250) % (canvas.width + 80) + canvas.width + 80) % (canvas.width + 80) - 40;
      ctx.fillRect(Math.round(cx1), 40, 54, 14);
      ctx.fillRect(Math.round(cx1 + 10), 32, 34, 8);
      ctx.fillRect(Math.round(cx2), 78, 46, 12);
      ctx.fillRect(Math.round(cx2 + 8), 70, 28, 8);

      // Mar pixelado abajo
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(0, 304, canvas.width, 26);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, 304, canvas.width, 6);

      if (started && !gameOver) {
        bird.vy += 0.25;
        bird.y += bird.vy;
        if (bird.flapTick > 0) bird.flapTick--;

        if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width - 195) {
          spawnPipe();
        }

        if (bird.y < 0) { bird.y = 0; bird.vy = 0; }
        if (bird.y + 21 >= 304) {
          endFlappy();
        }
      } else if (!started) {
        bird.y = 145 + Math.sin(frame * 0.08) * 7;
      }

      // Columnas y monedas en el hueco
      for (let i = pipes.length - 1; i >= 0; i--) {
        const p = pipes[i];
        if (started && !gameOver) p.x -= 2.4;

        // Columna superior
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(Math.round(p.x), 0, PIPE_W, p.topH);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(Math.round(p.x + 6), 0, 10, p.topH);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(Math.round(p.x - 4), p.topH - 14, PIPE_W + 8, 14);

        // Columna inferior
        const botY = p.topH + GAP;
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(Math.round(p.x), botY, PIPE_W, 304 - botY);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(Math.round(p.x + 6), botY, 10, 304 - botY);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(Math.round(p.x - 4), botY, PIPE_W + 8, 14);

        // Moneda en el hueco
        const coinX = p.x + PIPE_W / 2 - 7;
        const coinY = p.topH + GAP / 2 - 7;
        if (!p.coinTaken) {
          ctx.fillStyle = '#d97706';
          ctx.fillRect(Math.round(coinX), Math.round(coinY), 14, 14);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(Math.round(coinX + 2), Math.round(coinY + 2), 10, 10);
          if (
            started && !gameOver &&
            bird.x + 32 > coinX && bird.x < coinX + 14 &&
            bird.y + 20 > coinY && bird.y < coinY + 14
          ) {
            p.coinTaken = true;
            score += 2;
            if (scoreEl) scoreEl.innerText = score;
            window.AF.audio?.playCoinSound?.();
          }
        }

        // Pasar columna
        if (!p.passed && p.x + PIPE_W < bird.x) {
          p.passed = true;
          score += 1;
          if (scoreEl) scoreEl.innerText = score;
          window.AF.audio?.playTone?.(740, 45);
        }

        // Colisión justa con columna
        if (
          started && !gameOver &&
          bird.x + 30 > p.x + 3 && bird.x + 6 < p.x + PIPE_W - 3 &&
          (bird.y + 4 < p.topH || bird.y + 18 > botY)
        ) {
          endFlappy();
        }

        if (p.x + PIPE_W < -20) pipes.splice(i, 1);
      }

      // Plumitas pixeladas
      for (let i = feathers.length - 1; i >= 0; i--) {
        const ft = feathers[i];
        ft.x += ft.vx;
        ft.y += ft.vy;
        ft.life--;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(ft.x), Math.round(ft.y), 4, 4);
        if (ft.life <= 0) feathers.splice(i, 1);
      }

      // Pigcoin alado pixelado
      const pigSpr = bird.flapTick > 0 ? PIG_WING_DN : PIG_WING_UP;
      drawPixelSprite(ctx, pigSpr, PAL, bird.x, bird.y, 3);

      extRafId = requestAnimationFrame(loop);
    }

    canvas.onclick = flap;
    if (flapBtn) flapBtn.onclick = flap;
    extKeyDown = (e) => {
      if (activeExtGame !== 'flappy_pig') return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        flap();
      }
    };
    window.addEventListener('keydown', extKeyDown);

    loop();
  }

  // ============================================================================
  // 5. ¡ATRAPA AL GASTO HORMIGA! (REFLEJOS RÁPIDOS — 30 SEGUNDOS)
  // ============================================================================
  function startAntWhack() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupExtendedArcade();
    activeExtGame = 'ant_whack';

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const hiScore = getBestScore('ant_whack');

    container.innerHTML = `
      <div style="max-width:580px;margin:10px auto;background:var(--surface-card);border:3px solid #ef4444;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;font-weight:900;">
          <span style="color:#dc2626;font-size:1.05rem;">🐜 ¡Atrapa al Gasto Hormiga!</span>
          <span style="color:#0284c7;">⏱️ <strong id="aw-time">30</strong>s • Pts: <strong id="aw-score">0</strong> • 🏆 <strong id="aw-best">${hiScore}</strong></span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 12px;">
          Toca rápido las <strong>🐜 Hormigas (+10)</strong> y <strong>🪙 Monedas (+25)</strong> que asomen. <strong>¡NO toques a 🐷 Pigcoin (-10)!</strong> (También puedes usar teclas 1 al 9).
        </p>

        <div id="aw-grid" style="display:grid;grid-template-columns:repeat(3, 1fr);gap:12px;max-width:360px;margin:0 auto 12px;">
          ${Array.from({ length: 9 }, (_, idx) => `
            <button type="button" class="aw-hole-btn" data-hole="${idx}"
                    style="height:92px;border-radius:18px;border:3px solid var(--border-highlight);background:var(--surface-subtle);font-size:2.3rem;cursor:pointer;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:transform 0.12s, background 0.15s;">
              <span style="position:absolute;top:5px;left:8px;font-size:0.7rem;font-weight:800;opacity:0.45;">${idx + 1}</span>
              <span class="aw-hole-face">🕳️</span>
            </button>
          `).join('')}
        </div>

        <div id="aw-status" style="font-weight:800;min-height:24px;color:var(--navy-dark);">
          ¡Listo! Atrapa todos los gastos hormiga en 30 segundos.
        </div>
        <div style="margin-top:8px;">
          <button id="btn-aw-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startAntWhack()">🔁 Jugar Otra Ronda</button>
        </div>
      </div>
    `;

    const timeEl = document.getElementById('aw-time');
    const scoreEl = document.getElementById('aw-score');
    const bestEl = document.getElementById('aw-best');
    const statusEl = document.getElementById('aw-status');
    const restartBtn = document.getElementById('btn-aw-restart');
    const holes = Array.from(document.querySelectorAll('.aw-hole-btn'));

    let timeLeft = 30;
    let score = 0;
    let combo = 0;
    let ended = false;
    const holeState = Array(9).fill(null); // null | 'ant' | 'coin' | 'pig'

    function renderHole(idx) {
      const btn = holes[idx];
      if (!btn) return;
      const face = btn.querySelector('.aw-hole-face');
      const kind = holeState[idx];
      if (kind === 'ant') {
        face.textContent = '🐜';
        btn.style.background = '#fee2e2';
        btn.style.borderColor = '#ef4444';
        btn.style.transform = 'scale(1.04)';
      } else if (kind === 'coin') {
        face.textContent = '🪙';
        btn.style.background = '#fef3c7';
        btn.style.borderColor = '#f59e0b';
        btn.style.transform = 'scale(1.06)';
      } else if (kind === 'pig') {
        face.textContent = '🐷';
        btn.style.background = '#fce7f3';
        btn.style.borderColor = '#ec4899';
        btn.style.transform = 'scale(1.03)';
      } else {
        face.textContent = '🕳️';
        btn.style.background = 'var(--surface-subtle)';
        btn.style.borderColor = 'var(--border-highlight)';
        btn.style.transform = 'scale(1)';
      }
    }

    function hitHole(idx) {
      if (ended || !holeState[idx]) return;
      const kind = holeState[idx];
      holeState[idx] = null;
      renderHole(idx);

      if (kind === 'ant') {
        combo++;
        const pts = 10 + (combo >= 4 ? 5 : 0);
        score += pts;
        window.AF.audio?.playTone?.(680, 55);
        if (statusEl) {
          statusEl.style.color = '#15803d';
          statusEl.innerText = combo >= 4 ? `🔥 ¡Racha x${combo}! +${pts} pts por atrapar Gasto Hormiga` : `✅ ¡Gasto Hormiga atrapado! +${pts} pts`;
        }
      } else if (kind === 'coin') {
        combo++;
        score += 25;
        window.AF.audio?.playCoinSound?.();
        if (statusEl) {
          statusEl.style.color = '#d97706';
          statusEl.innerText = '🪙 ¡Moneda Dorada! +25 pts extra';
        }
      } else if (kind === 'pig') {
        combo = 0;
        score = Math.max(0, score - 10);
        window.AF.audio?.playWrong?.();
        if (statusEl) {
          statusEl.style.color = '#dc2626';
          statusEl.innerText = '😅 ¡Ups, era Pigcoin! -10 pts (solo toca 🐜 y 🪙)';
        }
      }
      if (scoreEl) scoreEl.innerText = score;
    }

    holes.forEach((btn, idx) => {
      btn.onclick = () => hitHole(idx);
    });

    extKeyDown = (e) => {
      if (activeExtGame !== 'ant_whack') return;
      const n = Number(e.key);
      if (n >= 1 && n <= 9) {
        hitHole(n - 1);
      }
    };
    window.addEventListener('keydown', extKeyDown);

    function spawnWave() {
      if (ended || activeExtGame !== 'ant_whack') return;
      // Limpiar aleatoriamente algunos huecos viejos y sacar 1 o 2 nuevos
      const count = timeLeft < 12 ? 2 : 1;
      for (let k = 0; k < count; k++) {
        const empty = [];
        for (let i = 0; i < 9; i++) if (!holeState[i]) empty.push(i);
        if (!empty.length) break;
        const pick = empty[Math.floor(Math.random() * empty.length)];
        const r = Math.random();
        holeState[pick] = r < 0.64 ? 'ant' : (r < 0.84 ? 'coin' : 'pig');
        renderHole(pick);
        const stayMs = timeLeft < 12 ? 850 : 1100;
        setTimeout(() => {
          if (activeExtGame === 'ant_whack' && !ended && holeState[pick]) {
            holeState[pick] = null;
            renderHole(pick);
          }
        }, stayMs);
      }
    }

    spawnWave();
    let tickCount = 0;
    extIntervalId = setInterval(() => {
      if (activeExtGame !== 'ant_whack') return;
      tickCount++;
      if (tickCount % 2 === 0) {
        timeLeft--;
        if (timeEl) timeEl.innerText = Math.max(0, timeLeft);
      }
      if (timeLeft <= 0) {
        ended = true;
        clearInterval(extIntervalId);
        extIntervalId = null;
        for (let i = 0; i < 9; i++) { holeState[i] = null; renderHole(i); }
        const isNew = saveBestScore('ant_whack', score);
        if (isNew && bestEl) bestEl.innerText = score;
        const reward = awardArcadeCoins(Math.max(5, Math.floor(score / 10)), 'Minijuego Atrapa al Gasto Hormiga');
        window.AF.audio?.playCorrect?.();
        if (restartBtn) restartBtn.classList.remove('hidden');
        if (statusEl) {
          statusEl.style.color = '#15803d';
          statusEl.innerText = isNew
            ? `🏆 ¡NUEVO RÉCORD (${score} pts)! Ganaste +${reward} monedas reales.`
            : `🎉 ¡Tiempo! Lograste ${score} puntos y ganaste +${reward} monedas reales.`;
        }
        return;
      }
      spawnWave();
    }, 500);
  }

  // Integrar limpiamente en window.AF.arcade
  window.AF.arcade = window.AF.arcade || {};
  const origCleanup = window.AF.arcade.cleanupArcadeListeners;
  window.AF.arcade.cleanupArcadeListeners = function() {
    if (typeof origCleanup === 'function') origCleanup();
    cleanupExtendedArcade();
  };

  window.AF.arcade.startPixelRunner = startPixelRunner;
  window.AF.arcade.startCoinSnake = startCoinSnake;
  window.AF.arcade.startPigBreakout = startPigBreakout;
  window.AF.arcade.startFlappyPig = startFlappyPig;
  window.AF.arcade.startAntWhack = startAntWhack;
  window.AF.arcade.getBestScore = getBestScore;
})();
