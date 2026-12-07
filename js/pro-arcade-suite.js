/**
 * ==============================================================================
 * AVENTURA FINANCIERA — PRO ARCADE SUITE (NIVEL COMPETENCIA MUNDIAL)
 * ==============================================================================
 * 1. Concurso de TV 2 Jugadores con Voz de Pigcoin (reemplaza al 1 vs 1 anterior)
 *    - Teclado compartido (J1: A/S/D vs J2: J/K/L) + 2 Controles USB/Xbox.
 *    - Cronómetro SVG 15s, luces de estudio, comodines 50/50 y Mentor con voz.
 * 2. Inspector Anti-Estafas (Escritorio con Lupa Interactiva y Sellos Físicos)
 *    - 6 expedientes Estándar + 6 expedientes Modo Rural (feria y comunidad).
 * 3. Supermercado Interactivo con Carrito y Caja Registradora
 *    - 12 productos SVG en 3 pasillos, lista de compras, ofertas falsas y ticket.
 */

window.AF = window.AF || {};

(function() {
  let activeCleanup = null;

  function cleanupProArcade() {
    if (typeof activeCleanup === 'function') {
      const fn = activeCleanup;
      activeCleanup = null;
      fn();
    }
    window.AF.audio?.stopSpeaking?.();
  }

  function isRural() {
    return Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
  }

  function speakHost(charKey, text, muted) {
    if (muted || !text) return;
    if (window.AF.storyMode?.speakCharacter) {
      window.AF.storyMode.speakCharacter(charKey, text, null, true);
    }
  }

  function playSfx(kind) {
    const au = window.AF.audio;
    if (!au?.playTone) return;
    if (kind === 'buzz_ok') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => au.playTone(f, 120, 'triangle', 0.14), i * 65));
    } else if (kind === 'buzz_err') {
      au.playTone(210, 180, 'sawtooth', 0.12);
      setTimeout(() => au.playTone(155, 220, 'sawtooth', 0.12), 140);
    } else if (kind === 'stamp_ok') {
      au.playTone(320, 75, 'square', 0.11);
      setTimeout(() => au.playTone(660, 140, 'triangle', 0.14), 70);
    } else if (kind === 'stamp_scam') {
      au.playTone(190, 90, 'sawtooth', 0.13);
      setTimeout(() => au.playTone(480, 140, 'triangle', 0.12), 85);
    } else if (kind === 'beep') {
      au.playTone(880, 65, 'sine', 0.11);
    } else if (kind === 'tick') {
      au.playTone(620, 40, 'triangle', 0.06);
    } else if (kind === 'fanfare') {
      if (au.playFanfare) au.playFanfare();
    }
  }

  function awardCoins(amount, label, grantBonusPack = false) {
    const state = window.AF.gameState;
    if (!state) return;
    state.coins = (state.coins || 0) + amount;
    state.totalCoinsEarned = (state.totalCoinsEarned || 0) + amount;
    state.xp = (state.xp || 0) + Math.round(amount * 0.7);
    window.AF.economy?.recordTransaction?.('earned', amount, label);
    if (grantBonusPack) window.AF.collections?.grantPack?.('basic', 1);
    window.AF.saveSystem?.saveState?.();
    if (typeof window.updateUI === 'function') window.updateUI();
  }

  // ============================================================================
  // 1. CONCURSO DE TV EN VIVO: DUELO 2 JUGADORES CON VOZ DE PIGCOIN
  // ============================================================================
  const TV_QUESTIONS_STD = [
    {
      cat: 'NECESIDADES Y DESEOS', mentor: 'pig',
      q: '¿Cuál de estas opciones representa una NECESIDAD vital prioritaria?',
      opts: ['Agua potable, comida y útiles escolares', 'Una skin brillante de videojuego', 'Dulces y refrescos todos los días'],
      ok: 0,
      hint: 'Piensa en aquello sin lo cual no podemos cuidar nuestra salud ni estudiar.'
    },
    {
      cat: 'PRESUPUESTO 50/30/20', mentor: 'mateo',
      q: 'En la Regla de Oro 50/30/20, ¿qué porcentaje mínimo se recomienda para AHORRO?',
      opts: ['Solo 5% si sobra', 'Al menos el 20% de tus ingresos', 'El 90% en deudas'],
      ok: 1,
      hint: 'Recuerda los tres sobres de Ciudad del Ahorro: cincuenta, treinta y veinte.'
    },
    {
      cat: 'PRECIO UNITARIO', mentor: 'clara',
      q: 'Un paquete de 2 kilos cuesta $40 y uno de 1 kilo cuesta $25. ¿Cuál conviene más por kilo?',
      opts: ['El de 1 kilo ($25 por kilo)', 'El de 2 kilos ($20 por kilo)', 'Cuestan exactamente lo mismo'],
      ok: 1,
      hint: 'Divide el precio total entre los kilos: cuarenta entre dos da veinte pesos por kilo.'
    },
    {
      cat: 'EMPRENDIMIENTO', mentor: 'lucas',
      q: 'Si vendes limonadas a $15 y cada vaso te cuesta $6 en insumos, ¿cuál es tu GANANCIA NETA por vaso?',
      opts: ['$9 de ganancia neta', '$21 por vaso', '$15 libres sin restar nada'],
      ok: 0,
      hint: 'La ganancia neta siempre se calcula restando tus costos al precio de venta.'
    },
    {
      cat: 'INTERÉS COMPUESTO', mentor: 'sofia',
      q: '¿Cuál es el verdadero superpoder del INTERÉS COMPUESTO a largo plazo?',
      opts: ['Hacer que todo cueste el doble', 'Tus ganancias generan nuevas ganancias con el tiempo', 'Esconder monedas sin invertirlas'],
      ok: 1,
      hint: 'Es como una bola de nieve: el rendimiento se suma al capital y vuelve a crecer.'
    },
    {
      cat: 'FONDO DE EMERGENCIA', mentor: 'mateo',
      q: '¿Para qué sirve principalmente construir un Fondo de Emergencia?',
      opts: ['Comprar golosinas todos los viernes', 'Resolver imprevistos urgentes sin pedir préstamos caros', 'Apostar en rifas callejeras'],
      ok: 1,
      hint: 'Es tu escudo financiero para reparar una urgencia o cuidar la salud sin endeudarte.'
    },
    {
      cat: 'CONSUMO INTELIGENTE', mentor: 'clara',
      q: 'Ves "50% de descuento" en un artículo de $200 que NO necesitas. ¿Qué decisión cuida mejor tu dinero?',
      opts: ['Comprarlo solo porque tiene letrero rojo', 'No comprarlo y conservar tus $100 ahorrados', 'Pedir prestado para llevar dos'],
      ok: 1,
      hint: 'Un descuento en algo innecesario sigue siendo dinero que sale de tu bolsillo.'
    },
    {
      cat: 'SEGURIDAD DIGITAL', mentor: 'sofia',
      q: 'Un mensaje promete "duplicar tus monedas en 5 minutos" si envías tu contraseña o NIP. ¿Qué debes hacer?',
      opts: ['Enviar el NIP rápido antes de que expire', 'Ignorarlo y avisar a un adulto: es una estafa segura', 'Compartirlo con tus amigos'],
      ok: 1,
      hint: 'Jamás compartas contraseñas ni creas en fórmulas mágicas para duplicar dinero.'
    },
    {
      cat: 'GASTOS HORMIGA', mentor: 'pig',
      q: 'Si gastas $15 diarios en antojos durante 20 días de escuela, ¿cuánto se fuga en gastos hormiga?',
      opts: ['$300 en total', '$35 en total', '$15 nada más'],
      ok: 0,
      hint: 'Multiplica quince por veinte: pequeños gastos diarios forman una fuga enorme.'
    },
    {
      cat: 'DIVERSIFICACIÓN', mentor: 'sofia',
      q: '¿Qué significa DIVERSIFICAR tus ahorros e inversiones?',
      opts: ['Apostar el 100% en una sola idea riesgosa', 'Repartir tu dinero en distintas opciones seguras para bajar el riesgo', 'Gastar todo hoy mismo'],
      ok: 1,
      hint: 'Recuerda el dicho clásico: no pongas todos los huevos en una sola canasta.'
    }
  ];

  function adaptTvQuestionRural(q) {
    if (!isRural()) return q;
    if (q.cat === 'NECESIDADES Y DESEOS') {
      return { ...q, opts: ['Agua potable, frijoles, tortillas y cuadernos', 'Un yoyo llamativo extra de la feria', 'Dulces y refrescos todos los días'] };
    }
    if (q.cat === 'EMPRENDIMIENTO') {
      return { ...q, q: 'En tu puesto de aguas frescas vendes cada vaso a $15 y tus insumos cuestan $6. ¿Cuál es tu GANANCIA NETA por vaso?' };
    }
    if (q.cat === 'SEGURIDAD DIGITAL') {
      return {
        ...q,
        cat: 'PREVENCIÓN DE ENGAÑOS',
        q: 'Un desconocido en la feria promete "duplicar tus ahorros en 5 minutos" si le entregas tu alcancía. ¿Qué debes hacer?',
        opts: ['Entregarle tus ahorros de inmediato', 'Rechazarlo y avisar a tu familia: es un engaño seguro', 'Pedir prestado para darle el doble']
      };
    }
    return q;
  }

  function startTvDuel() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupProArcade();

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const pool = TV_QUESTIONS_STD.map(adaptTvQuestionRural)
      .sort(() => Math.random() - 0.5)
      .slice(0, 7);

    let qIdx = 0;
    let p1Score = 0;
    let p2Score = 0;
    let p1Streak = 0;
    let p2Streak = 0;
    let voiceMuted = window.AF.gameState?.settings?.voice === false;
    let roundLocked = false;
    let timeLeft = 15;
    let timerInterval = null;
    let gpRaf = null;
    let eliminatedIdx = -1;
    let mentorShown = false;

    const lifelines = {
      1: { fifty: true, mentor: true },
      2: { fifty: true, mentor: true }
    };

    const prevGp = [
      { b0: false, b1: false, b2: false, b3: false, b4: false, b5: false },
      { b0: false, b1: false, b2: false, b3: false, b4: false, b5: false }
    ];

    function stopTimers() {
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
      if (gpRaf) { cancelAnimationFrame(gpRaf); gpRaf = null; }
    }

    function onKeyDown(e) {
      if (!document.getElementById('tv-duel-shell')) return;
      const k = e.key.toLowerCase();
      if (k === 'a') answerRound(1, 0);
      else if (k === 's') answerRound(1, 1);
      else if (k === 'd') answerRound(1, 2);
      else if (k === 'q') useLifeline(1, 'fifty');
      else if (k === 'e') useLifeline(1, 'mentor');
      else if (k === 'j') answerRound(2, 0);
      else if (k === 'k') answerRound(2, 1);
      else if (k === 'l') answerRound(2, 2);
      else if (k === 'u') useLifeline(2, 'fifty');
      else if (k === 'o') useLifeline(2, 'mentor');
    }
    window.addEventListener('keydown', onKeyDown);

    function pollGamepads() {
      if (!document.getElementById('tv-duel-shell')) return;
      const gps = navigator.getGamepads ? navigator.getGamepads() : [];
      [0, 1].forEach(slot => {
        const gp = gps[slot];
        if (!gp) return;
        const pNum = slot + 1;
        const down = (idx) => Boolean(gp.buttons?.[idx]?.pressed);
        const cur = { b1: down(1), b2: down(2), b3: down(3), b4: down(4), b5: down(5) };
        const pr = prevGp[slot];
        if (!roundLocked) {
          if (cur.b2 && !pr.b2) answerRound(pNum, 0); // X/Cuadrado -> Opt 1
          else if (cur.b3 && !pr.b3) answerRound(pNum, 1); // Y/Triángulo -> Opt 2
          else if (cur.b1 && !pr.b1) answerRound(pNum, 2); // B/Círculo -> Opt 3
          else if (cur.b4 && !pr.b4) useLifeline(pNum, 'fifty'); // LB
          else if (cur.b5 && !pr.b5) useLifeline(pNum, 'mentor'); // RB
        }
        prevGp[slot] = cur;
      });
      gpRaf = requestAnimationFrame(pollGamepads);
    }
    gpRaf = requestAnimationFrame(pollGamepads);

    activeCleanup = () => {
      stopTimers();
      window.removeEventListener('keydown', onKeyDown);
    };

    function updateTimerVisual() {
      const ring = document.getElementById('tv-ring-progress');
      const lbl = document.getElementById('tv-timer-badge');
      const circ = 2 * Math.PI * 42;
      const stressFree = Boolean(window.AF.isStressFreeMode && window.AF.isStressFreeMode());
      if (ring) {
        const pct = stressFree ? 1 : Math.max(0, timeLeft / 15);
        ring.style.strokeDasharray = `${circ}`;
        ring.style.strokeDashoffset = `${circ * (1 - pct)}`;
        ring.setAttribute('stroke', stressFree ? '#38bdf8' : (timeLeft <= 5 ? '#ef4444' : '#f97316'));
      }
      if (lbl) {
        lbl.textContent = stressFree ? '∞ Calma' : `${timeLeft}s`;
        lbl.classList.toggle('is-urgent', !stressFree && timeLeft <= 5);
      }
    }

    function useLifeline(playerNum, kind) {
      if (roundLocked || !lifelines[playerNum]?.[kind]) return;
      const item = pool[qIdx];
      if (!item) return;

      if (kind === 'fifty') {
        if (eliminatedIdx !== -1) return;
        const wrongs = [0, 1, 2].filter(i => i !== item.ok);
        eliminatedIdx = wrongs[Math.floor(Math.random() * wrongs.length)];
        lifelines[playerNum].fifty = false;
        playSfx('beep');
        document.querySelectorAll(`.tv-buzzer-btn[data-opt="${eliminatedIdx}"]`).forEach(b => b.classList.add('is-eliminated'));
        const btn = document.getElementById(`tv-ll-${playerNum}-fifty`);
        if (btn) btn.disabled = true;
        const st = document.getElementById('tv-status-banner');
        if (st) st.textContent = `✂ ¡Jugador ${playerNum} activó Comodín 50/50! Se eliminó una opción incorrecta.`;
        speakHost('pig', `¡Comodín cincuenta cincuenta activado por el Jugador ${playerNum}!`, voiceMuted);
      } else if (kind === 'mentor') {
        if (mentorShown) return;
        mentorShown = true;
        lifelines[playerNum].mentor = false;
        playSfx('beep');
        const btn = document.getElementById(`tv-ll-${playerNum}-mentor`);
        if (btn) btn.disabled = true;
        const mp = window.AF.storyMode?.VOICE_PROFILES?.[item.mentor] || { name: 'Pigcoin', avatar: 'assets/mascots/pig.svg' };
        const tipHost = document.getElementById('tv-mentor-tip-host');
        if (tipHost) {
          tipHost.innerHTML = `
            <div class="tv-mentor-tip-bar">
              <img src="${mp.avatar}" alt="${mp.name}">
              <div><strong>CONSEJO DE ${mp.name.toUpperCase()}:</strong> ${item.hint}</div>
            </div>
          `;
        }
        speakHost(item.mentor, item.hint, voiceMuted);
      }
    }

    function answerRound(playerNum, optIdx) {
      if (roundLocked || optIdx === eliminatedIdx) return;
      roundLocked = true;
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }

      const item = pool[qIdx];
      const led = document.getElementById(`tv-led-p${playerNum}`);
      if (led) led.classList.add('is-buzzed');

      const st = document.getElementById('tv-status-banner');
      document.querySelectorAll(`.tv-buzzer-btn[data-opt="${item.ok}"]`).forEach(b => b.classList.add('is-correct'));

      if (optIdx === item.ok) {
        const speedBonus = timeLeft >= 9 ? 25 : 0;
        const pts = 100 + speedBonus;
        if (playerNum === 1) { p1Score += pts; p1Streak++; p2Streak = 0; }
        else { p2Score += pts; p2Streak++; p1Streak = 0; }
        playSfx('buzz_ok');
        const msg = `¡TIMBRE CORRECTO PARA JUGADOR ${playerNum}! +${pts} pts${speedBonus ? ' (¡Bono Rapidez!)' : ''}`;
        if (st) { st.textContent = msg; st.style.borderColor = '#16a34a'; }
        speakHost('pig', `¡Excelente respuesta rápida del Jugador ${playerNum}! Suma ${pts} puntos.`, voiceMuted);
      } else {
        const rival = playerNum === 1 ? 2 : 1;
        document.querySelectorAll(`.tv-console-box.is-p${playerNum} .tv-buzzer-btn[data-opt="${optIdx}"]`).forEach(b => b.classList.add('is-wrong'));
        if (rival === 1) { p1Score += 50; p2Streak = 0; }
        else { p2Score += 50; p1Streak = 0; }
        playSfx('buzz_err');
        const msg = `¡Jugador ${playerNum} se apresuró! Robo de +50 pts para Jugador ${rival}. Correcta: "${item.opts[item.ok]}"`;
        if (st) { st.textContent = msg; st.style.borderColor = '#dc2626'; }
        speakHost('pig', `¡Uy, se adelantó el Jugador ${playerNum}! Punto de rebote para el Jugador ${rival}.`, voiceMuted);
      }

      const s1 = document.getElementById('tv-score-p1');
      const s2 = document.getElementById('tv-score-p2');
      if (s1) s1.textContent = String(p1Score);
      if (s2) s2.textContent = String(p2Score);

      setTimeout(() => {
        qIdx++;
        renderRound();
      }, 2400);
    }

    function renderFinale() {
      stopTimers();
      const winnerTitle = p1Score > p2Score
        ? '¡CAMPEÓN EN VIVO: JUGADOR 1 (CELESTE)!'
        : p2Score > p1Score
          ? '¡CAMPEÓN EN VIVO: JUGADOR 2 (NARANJA)!'
          : '¡EMPATE HISTÓRICO DE CAMPEONES!';
      const reward = 55;
      awardCoins(reward, 'Concurso de TV 2 Jugadores con Pigcoin', true);
      playSfx('fanfare');
      window.AF.economy?.launchConfetti?.(100);
      speakHost('pig', `¡Aplausos en el estudio! ${winnerTitle}. Ganaron cincuenta y cinco monedas y un sobre holográfico.`, voiceMuted);

      container.innerHTML = `
        <div class="pas-shell" id="tv-duel-shell">
          <div class="pas-topbar">
            <div class="pas-title-group">
              <span class="pas-live-dot"><i></i> GRAN FINAL</span>
              <h3>CONCURSO DE TV · PODIO OFICIAL</h3>
            </div>
            <button type="button" class="pas-mini-btn" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
          </div>
          <div class="tv-studio-stage" style="text-align:center;padding:28px 20px;">
            <img src="assets/mascots/pig.svg" alt="Pigcoin Presentador" width="110" height="110" style="filter:drop-shadow(0 8px 18px rgba(250,204,21,0.5));margin-bottom:8px;">
            <h2 style="font-family:'Bahnschrift','Segoe UI',sans-serif;color:#fef08a;font-size:1.75rem;margin:4px 0 14px;">${winnerTitle}</h2>
            <div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-bottom:18px;">
              <div class="tv-player-led" style="min-width:210px;text-align:center;">
                <div class="tv-p-name">JUGADOR 1 (CELESTE)</div>
                <div class="tv-p-score" style="margin-top:6px;">${p1Score} PTS</div>
              </div>
              <div class="tv-player-led is-p2" style="min-width:210px;text-align:center;">
                <div class="tv-p-name">JUGADOR 2 (NARANJA)</div>
                <div class="tv-p-score" style="margin-top:6px;">${p2Score} PTS</div>
              </div>
            </div>
            <p style="color:#bae6fd;font-weight:700;margin-bottom:18px;">Premio del Estudio: <strong>+${reward} monedas</strong> y <strong>+1 Sobre Holográfico Básico</strong> para tu Álbum.</p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn large pulse-anim" id="tv-rematch-btn">Revancha en Vivo (7 Rondas)</button>
              <button type="button" class="btn" onclick="window.AF.arcade.renderArcadeHub()">Volver a Minijuegos</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#tv-rematch-btn').onclick = () => startTvDuel();
    }

    function renderRound() {
      if (qIdx >= pool.length) {
        renderFinale();
        return;
      }

      const item = pool[qIdx];
      roundLocked = false;
      timeLeft = 15;
      eliminatedIdx = -1;
      mentorShown = false;

      container.innerHTML = `
        <div class="pas-shell" id="tv-duel-shell">
          <div class="pas-topbar">
            <div class="pas-title-group">
              <span class="pas-live-dot"><i></i> EN VIVO</span>
              <h3>CONCURSO DE TV · DUELO 2 JUGADORES</h3>
            </div>
            <div class="pas-top-btns">
              <button type="button" class="pas-mini-btn" id="tv-voice-btn">${voiceMuted ? 'Voz OFF' : 'Voz Pigcoin ON'}</button>
              <button type="button" class="pas-mini-btn" id="tv-repeat-btn">Repetir Pregunta</button>
              <button type="button" class="pas-mini-btn" onclick="window.AF.arcade.renderArcadeHub()">← Salir</button>
            </div>
          </div>

          <div class="tv-studio-stage">
            <svg class="tv-spotlights-svg" viewBox="0 0 960 280" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="140,0 0,280 280,280" fill="rgba(56,189,248,0.28)"/>
              <polygon points="820,0 680,280 960,280" fill="rgba(249,115,22,0.28)"/>
              <polygon points="480,0 340,280 620,280" fill="rgba(250,204,21,0.16)"/>
            </svg>

            <div class="tv-scoreboard-row">
              <div class="tv-player-led" id="tv-led-p1">
                <div class="tv-led-head">
                  <span class="tv-p-name">JUGADOR 1 · CELESTE</span>
                  <span class="tv-p-score" id="tv-score-p1">${p1Score}</span>
                </div>
                <div class="tv-lifelines-row">
                  <button type="button" class="tv-lifeline-btn" id="tv-ll-1-fifty" ${!lifelines[1].fifty ? 'disabled' : ''}>✂ 50/50 (Q)</button>
                  <button type="button" class="tv-lifeline-btn" id="tv-ll-1-mentor" ${!lifelines[1].mentor ? 'disabled' : ''}>🎓 Mentor (E)</button>
                </div>
              </div>

              <div class="tv-host-hub">
                <div class="tv-timer-ring-wrap">
                  <svg class="tv-timer-svg" viewBox="0 0 96 96">
                    <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="6"/>
                    <circle id="tv-ring-progress" cx="48" cy="48" r="42" fill="none" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>
                  </svg>
                  <div class="tv-host-avatar"><img src="assets/mascots/pig.svg" alt="Pigcoin Host"></div>
                </div>
                <span class="tv-timer-badge" id="tv-timer-badge">15s</span>
                <span class="tv-round-chip">RONDA ${qIdx + 1} DE ${pool.length}</span>
              </div>

              <div class="tv-player-led is-p2" id="tv-led-p2">
                <div class="tv-led-head">
                  <span class="tv-p-name">JUGADOR 2 · NARANJA</span>
                  <span class="tv-p-score" id="tv-score-p2">${p2Score}</span>
                </div>
                <div class="tv-lifelines-row">
                  <button type="button" class="tv-lifeline-btn" id="tv-ll-2-fifty" ${!lifelines[2].fifty ? 'disabled' : ''}>✂ 50/50 (U)</button>
                  <button type="button" class="tv-lifeline-btn" id="tv-ll-2-mentor" ${!lifelines[2].mentor ? 'disabled' : ''}>🎓 Mentor (O)</button>
                </div>
              </div>
            </div>

            <div class="tv-jumbotron">
              <span class="tv-cat-tag">${item.cat}</span>
              <h4 class="tv-question-text">${item.q}</h4>
              <div id="tv-mentor-tip-host"></div>
            </div>
          </div>

          <div class="tv-consoles-grid">
            <div class="tv-console-box is-p1">
              <div class="tv-console-head">
                <span>TIMBRE JUGADOR 1</span>
                <span>Teclas A · S · D | Control 1</span>
              </div>
              <div class="tv-buzzer-list">
                ${item.opts.map((opt, idx) => `
                  <button type="button" class="tv-buzzer-btn" data-p="1" data-opt="${idx}">
                    <span class="tv-keycap">${['A', 'S', 'D'][idx]}</span>
                    <span>${opt}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="tv-console-box is-p2">
              <div class="tv-console-head">
                <span>TIMBRE JUGADOR 2</span>
                <span>Teclas J · K · L | Control 2</span>
              </div>
              <div class="tv-buzzer-list">
                ${item.opts.map((opt, idx) => `
                  <button type="button" class="tv-buzzer-btn" data-p="2" data-opt="${idx}">
                    <span class="tv-keycap">${['J', 'K', 'L'][idx]}</span>
                    <span>${opt}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="tv-status-banner" id="tv-status-banner">
            ¡Presiona tu timbre antes que tu rival! Responder rápido en los primeros 6 segundos otorga +25 pts extra.
          </div>
        </div>
      `;

      container.querySelectorAll('.tv-buzzer-btn').forEach(btn => {
        btn.onclick = () => answerRound(Number(btn.dataset.p), Number(btn.dataset.opt));
      });
      container.querySelector('#tv-ll-1-fifty').onclick = () => useLifeline(1, 'fifty');
      container.querySelector('#tv-ll-1-mentor').onclick = () => useLifeline(1, 'mentor');
      container.querySelector('#tv-ll-2-fifty').onclick = () => useLifeline(2, 'fifty');
      container.querySelector('#tv-ll-2-mentor').onclick = () => useLifeline(2, 'mentor');

      const vBtn = container.querySelector('#tv-voice-btn');
      vBtn.onclick = () => {
        voiceMuted = !voiceMuted;
        vBtn.textContent = voiceMuted ? 'Voz OFF' : 'Voz Pigcoin ON';
        if (voiceMuted) window.AF.audio?.stopSpeaking?.();
        else speakHost('pig', item.q, false);
      };
      container.querySelector('#tv-repeat-btn').onclick = () => {
        voiceMuted = false;
        vBtn.textContent = 'Voz Pigcoin ON';
        speakHost('pig', item.q, false);
      };

      updateTimerVisual();
      speakHost('pig', `Ronda ${qIdx + 1}. ${item.q}`, voiceMuted);

      if (timerInterval) clearInterval(timerInterval);
      if (window.AF.isStressFreeMode && window.AF.isStressFreeMode()) {
        const stCalm = document.getElementById('tv-status-banner');
        if (stCalm) stCalm.textContent = '🧘 Modo Sin Cronómetro activo: tómense todo el tiempo que necesiten para responder.';
      } else {
        timerInterval = setInterval(() => {
          if (roundLocked || !document.getElementById('tv-duel-shell')) return;
          timeLeft--;
          updateTimerVisual();
          if (timeLeft <= 5 && timeLeft > 0) playSfx('tick');
          if (timeLeft <= 0) {
            roundLocked = true;
            clearInterval(timerInterval);
            timerInterval = null;
            playSfx('buzz_err');
            const st = document.getElementById('tv-status-banner');
            if (st) st.textContent = `⏱ ¡Tiempo agotado! La respuesta correcta era: "${item.opts[item.ok]}"`;
            document.querySelectorAll(`.tv-buzzer-btn[data-opt="${item.ok}"]`).forEach(b => b.classList.add('is-correct'));
            setTimeout(() => { qIdx++; renderRound(); }, 2200);
          }
        }, 1000);
      }
    }

    renderRound();
  }

  // ============================================================================
  // 2. INSPECTOR ANTI-ESTAFAS (ESCRITORIO CON LUPA INTERACTIVA Y SELLOS)
  // ============================================================================
  const INSPECTOR_CASES_STD = [
    {
      docType: 'MENSAJE URGENTE', from: 'De: premio-gratis-999@desconocido',
      title: '¡FELICIDADES! GANASTE 10,000 MONEDAS GRATIS',
      body: 'Has sido seleccionado hoy. Para depositar tu premio en 2 minutos, responde este mensaje con el NIP y foto de la tarjeta de tus papás.',
      isScam: true,
      clues: [
        { text: '"Responde con el NIP y foto de la tarjeta"', redFlag: true, note: '⚠️ Ningún premio real pide NIP, contraseñas ni datos bancarios.' },
        { text: '"Ganaste 10,000 monedas sin haber participado"', redFlag: true, note: '⚠️ Premio mágico sin concurso previo = señal clásica de estafa.' }
      ],
      verdict: '¡Estafa clásica de phishing! Jamás entregues NIP, contraseñas ni datos de tarjetas a desconocidos.'
    },
    {
      docType: 'TICKET OFICIAL', from: 'Papelería Escolar La Estrella · Folio #4821',
      title: 'COMPRA VERIFICADA: MOCHILA ESCOLAR (-25% REAL)',
      body: 'Precio habitual comprobado: $160. Descuento real de regreso a clases (25%): -$40. Total a pagar: $120 con garantía escrita de 1 año.',
      isScam: false,
      clues: [
        { text: 'Cálculo exacto: $160 − $40 (25%) = $120', redFlag: false, note: '✓ Las cuentas cuadran y el precio habitual es transparente.' },
        { text: 'Garantía escrita de 1 año y folio oficial', redFlag: false, note: '✓ Comercio establecido con ticket claro y sin cargos ocultos.' }
      ],
      verdict: 'Documento 100% seguro: el porcentaje está bien calculado, no hay letra chica abusiva y ofrece garantía real.'
    },
    {
      docType: 'CUPÓN DE TIENDA', from: 'Bazar Relámpago · Oferta Solo Hoy',
      title: '¡MEGA REBAJA 50% OFF EN TENIS!',
      body: 'Etiqueta pegada hoy: "Antes $400 → AHORA $200". Al levantar la esquina con la lupa aparece el precio real de ayer: $200.',
      isScam: true,
      clues: [
        { text: 'Etiqueta oculta debajo: "Precio de ayer: $200"', redFlag: true, note: '⚠️ Inflaron el precio original al doble para fingir 50% de descuento.' },
        { text: '"Solo hoy — ¡Compra ya sin pensar!"', redFlag: true, note: '⚠️ Presión artificial para que compres por impulso sin comparar.' }
      ],
      verdict: '¡Falsa oferta detectada! Subir el precio antes de anunciar 50% de rebaja es una trampa para consumidores distraídos.'
    },
    {
      docType: 'FOLLETO PRÉSTAMO', from: 'Crédito Express Don Rápido',
      title: '¡TE PRESTAMOS $100 HOY SIN PREGUNTAS!',
      body: 'Llévate $100 ahora mismo para tus antojos. *Letra chiquita al fondo: Interés semanal del 90% (devuelves $190 en 7 días).*',
      isScam: true,
      clues: [
        { text: 'Letra chiquita: "90% de interés semanal ($190 en 7 días)"', redFlag: true, note: '⚠️ Interés abusivo que casi duplica tu deuda en una sola semana.' },
        { text: '"Pide prestado para antojos sin presupuesto"', redFlag: true, note: '⚠️ Endeudarse por gustos innecesarios destruye tus ahorros.' }
      ],
      verdict: '¡Préstamo abusivo rechazado! Leer siempre la letra chiquita evita caer en intereses del 90%.'
    },
    {
      docType: 'LIBRETA DE AHORRO', from: 'Banco Escolar Pigcoin · Registro Familiar',
      title: 'CUENTA DE AHORRO METAS SEGURAS',
      body: 'Ahorro voluntario con permiso de tus papás. $0 comisiones ocultas, rendimiento claro de +5% anual y registro impreso de cada depósito.',
      isScam: false,
      clues: [
        { text: '$0 comisiones ocultas y +5% anual explicado', redFlag: false, note: '✓ Condiciones claras, realistas y sin promesas mágicas.' },
        { text: 'Acompañamiento familiar y recibo de cada depósito', redFlag: false, note: '✓ Seguridad total y transparencia en tus ahorros.' }
      ],
      verdict: '¡Aprobado! El ahorro formal y transparente protege tu dinero y lo hace crecer con calma.'
    },
    {
      docType: 'AVISO DE APP', from: 'Juego Súper Cofres · Suscripción',
      title: '¡PRUEBA GRATIS DE 3 DÍAS! (ACEPTA YA)',
      body: 'Toca aceptar para recibir 1 caja sorpresa. *Condición oculta: al día 4 cobra automáticamente $250 cada mes sin avisarte.*',
      isScam: true,
      clues: [
        { text: 'Cobro automático oculto de $250 cada mes', redFlag: true, note: '⚠️ Trampa de suscripción silenciosa escondida en letra chica.' },
        { text: 'Caja sorpresa al azar sin mostrar qué compras', redFlag: true, note: '⚠️ Incita a gastar sin saber qué recibirás a cambio.' }
      ],
      verdict: '¡Trampa bloqueada! Nunca aceptes "pruebas gratis" con cobros automáticos sin revisarlo con un adulto.'
    }
  ];

  const INSPECTOR_CASES_RURAL = [
    {
      docType: 'VOLANTE EN LA FERIA', from: 'Promotor Desconocido · Sin Registro',
      title: '¡RIFA MÁGICA: DUPLICA TUS AHORROS EN 5 MINUTOS!',
      body: 'Entrega $50 de tu alcancía hoy mismo y mañana te prometo devolverte $500 garantizados. ¡No le digas a tu familia!',
      isScam: true,
      clues: [
        { text: '"Te devuelvo $500 mañana garantizados"', redFlag: true, note: '⚠️ Promesa imposible de dinero mágico = engaño seguro.' },
        { text: '"No le digas a tu familia"', redFlag: true, note: '⚠️ Quien pide guardar secretos con tu dinero intenta engañarte.' }
      ],
      verdict: '¡Estafa detenida! Nadie real multiplica dinero en minutos ni te pide ocultárselo a tu familia.'
    },
    {
      docType: 'RECIBO COOPERATIVA', from: 'Cooperativa Agrícola del Pueblo · Folio #109',
      title: 'COMPRA JUSTA DE MAÍZ Y CAMBIO EXACTO',
      body: '3 kilos de maíz criollo a $24 por kilo = $72 total. Pagaste con billete de $100. Cambio entregado y contado: $28 exactos.',
      isScam: false,
      clues: [
        { text: 'Multiplicación correcta: 3 × $24 = $72', redFlag: false, note: '✓ Precio por kilo transparente y bien calculado.' },
        { text: 'Cambio exacto revisado: $100 − $72 = $28', redFlag: false, note: '✓ Trato honesto de comercio justo comunitario.' }
      ],
      verdict: '¡Recibo 100% seguro! Revisar precio por kilo y cambio exacto fortalece el comercio justo.'
    },
    {
      docType: 'CARTEL DE PUESTO', from: 'Puesto Visitante · Solo Hoy',
      title: '¡OFERTA 50% OFF EN COSTAL DE FRIJOL!',
      body: 'Cartel nuevo: "Antes $140 → Hoy $70". Al revisar con lupa el cartel viejo de ayer decía: "$70 precio normal".',
      isScam: true,
      clues: [
        { text: 'Cartel viejo debajo: "Precio normal ayer: $70"', redFlag: true, note: '⚠️ Falso descuento: duplicó el precio original para fingir rebaja.' },
        { text: 'No permite pesar el costal en báscula', redFlag: true, note: '⚠️ Un vendedor honesto siempre muestra peso y precio real.' }
      ],
      verdict: '¡Falsa oferta detectada! Comparar precios reales evita pagar de más en anuncios engañosos.'
    },
    {
      docType: 'PAGARÉ ABUSIVO', from: 'Prestamista Callejero',
      title: '¡PRÉSTAMO RÁPIDO DE $100 PARA LA FERIA!',
      body: 'Te presto $100 hoy para juguetes y dulces. *Letra chiquita: el próximo domingo debes devolver $190 (90% de interés).*',
      isScam: true,
      clues: [
        { text: 'Letra chiquita: "Devuelves $190 en 7 días (90% interés)"', redFlag: true, note: '⚠️ Interés abusivo que casi duplica la deuda en una semana.' },
        { text: 'Préstamo para dulces y antojos', redFlag: true, note: '⚠️ Endeudarse por antojos pone en riesgo el ahorro familiar.' }
      ],
      verdict: '¡Préstamo abusivo rechazado! Ahorrar con paciencia siempre vence a las deudas caras.'
    },
    {
      docType: 'AVISO COMUNITARIO', from: 'Caja de Ahorro Escolar y Familiar',
      title: 'LIBRETA DE AHORRO SEMANAL TRANSPARENTE',
      body: 'Guarda $20 cada semana con firma de tu familia y recibo sellado. Sin multas ocultas y disponible para útiles o cosecha.',
      isScam: false,
      clues: [
        { text: 'Libreta sellada y respaldo familiar', redFlag: false, note: '✓ Cuentas claras y supervisadas en comunidad.' },
        { text: 'Sin cobros ni multas escondidas', redFlag: false, note: '✓ Transparencia total para cumplir tus metas.' }
      ],
      verdict: '¡Aprobado! Ahorrar con constancia y registros claros protege el esfuerzo de toda la familia.'
    },
    {
      docType: 'CAJA SORPRESA', from: 'Vendedor Ambulante de Azar',
      title: '¡COMPRA ESTA CAJA CERRADA POR $80!',
      body: 'No puedes ver qué hay adentro. "Tal vez traiga un premio gigante" (en realidad trae 2 dulces de $5).',
      isScam: true,
      clues: [
        { text: 'Pagas $80 sin saber qué contiene la caja', redFlag: true, note: '⚠️ Pagar a ciegas por azar suele hacerte perder tu dinero.' },
        { text: 'Sin devolución ni valor real comprobable', redFlag: true, note: '⚠️ Siempre revisa calidad y valor antes de pagar.' }
      ],
      verdict: '¡Engaño bloqueado! Un comprador inteligente siempre conoce el producto y su valor real antes de pagar.'
    }
  ];

  function startScamInspector() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupProArcade();

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const rural = isRural();
    const cases = (rural ? INSPECTOR_CASES_RURAL : INSPECTOR_CASES_STD).slice();
    let idx = 0;
    let correctCount = 0;
    let shields = 3;
    let streak = 0;
    let lupaOn = true;
    let locked = false;

    activeCleanup = () => {};

    function renderCase() {
      if (idx >= cases.length || shields <= 0) {
        const pct = Math.round((correctCount / cases.length) * 100);
        const stars = pct >= 95 ? 3 : pct >= 65 ? 2 : 1;
        const reward = 40 + correctCount * 12;
        awardCoins(reward, 'Inspector Anti-Estafas', pct === 100);
        playSfx('fanfare');
        window.AF.economy?.launchConfetti?.(pct === 100 ? 100 : 55);
        speakHost('sofia', `¡Gran inspección! Detectaste ${correctCount} de ${cases.length} expedientes con ${pct} por ciento de precisión.`, window.AF.gameState?.settings?.voice === false);

        container.innerHTML = `
          <div class="pas-shell">
            <div class="pas-topbar">
              <div class="pas-title-group">
                <h3>INFORME FINAL · INSPECTOR ANTI-ESTAFAS</h3>
              </div>
              <button type="button" class="pas-mini-btn" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
            </div>
            <div style="padding:28px 20px;text-align:center;">
              <img src="assets/characters/sofia-architect.svg" alt="Licenciada María Paula" width="96" height="96" style="margin-bottom:8px;">
              <h2 style="font-family:'Bahnschrift','Segoe UI',sans-serif;color:#0284c7;font-size:1.75rem;margin:0 0 8px;">
                ${pct === 100 ? '¡INSPECTOR SUPREMO 100%!' : shields <= 0 ? '¡ENTRENAMIENTO COMPLETADO!' : '¡BUEN OJO DE INSPECTOR!'}
              </h2>
              <div style="font-size:1.6rem;color:#f97316;margin-bottom:10px;">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
              <p style="font-size:1rem;font-weight:700;margin-bottom:16px;">
                Expedientes acertados: <strong>${correctCount} / ${cases.length} (${pct}%)</strong> • Recompensa: <strong style="color:#ea580c;">+${reward} monedas</strong>${pct === 100 ? ' + 1 Sobre Holográfico' : ''}
              </p>
              <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
                <button type="button" class="btn large pulse-anim" id="ins-replay-btn">Inspeccionar Nuevos Casos</button>
                <button type="button" class="btn" onclick="window.AF.arcade.renderArcadeHub()">Volver a Minijuegos</button>
              </div>
            </div>
          </div>
        `;
        container.querySelector('#ins-replay-btn').onclick = () => startScamInspector();
        return;
      }

      const c = cases[idx];
      locked = false;
      const foundNotes = [];

      container.innerHTML = `
        <div class="pas-shell" id="ins-desk-shell">
          <div class="pas-topbar">
            <div class="pas-title-group">
              <h3>INSPECTOR ANTI-ESTAFAS ${rural ? '· MODO RURAL' : '· OFICINA DE SEGURIDAD'}</h3>
            </div>
            <div class="pas-top-btns">
              <button type="button" class="pas-mini-btn" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
            </div>
          </div>

          <div class="ins-hud-row">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="w1-tag-pill">EXPEDIENTE ${idx + 1} / ${cases.length}</span>
              <span class="w1-tag-pill is-gold">ACIERTOS: ${correctCount}</span>
              <span class="w1-tag-pill is-green">RACHA: ×${streak}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;font-weight:900;color:#0284c7;">
              <span>ESCUDOS:</span>
              <span style="font-size:1.1rem;">${'🛡️'.repeat(shields)}${'▫️'.repeat(3 - shields)}</span>
            </div>
          </div>

          <div class="ins-desk-grid">
            <div class="ins-clipboard">
              <div class="ins-clip-metal"></div>
              <div class="ins-paper ${lupaOn ? 'lupa-on' : ''}" id="ins-paper">
                <div class="ins-stamp-ink" id="ins-stamp-ink">SEGURO</div>
                <div class="ins-paper-head">
                  <span class="ins-doc-badge">${c.docType}</span>
                  <span class="ins-doc-from">${c.from}</span>
                </div>
                <h4 class="ins-doc-title">${c.title}</h4>
                <p class="ins-doc-body">${c.body}</p>
                <div style="font-size:0.74rem;font-weight:900;color:#ea580c;text-transform:uppercase;margin-bottom:6px;">
                  🔍 Toca las pistas resaltadas con la lupa para analizarlas:
                </div>
                <div class="ins-clues-list">
                  ${c.clues.map((cl, ci) => `
                    <button type="button" class="ins-clue-hotspot" data-ci="${ci}">
                      <span>${cl.text}</span>
                      <span class="ins-clue-tag" id="ins-ctag-${ci}">INSPECCIONAR</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="ins-tools-col">
              <div class="ins-notebook">
                <h4>HERRAMIENTAS DEL INSPECTOR</h4>
                <button type="button" class="ins-lupa-toggle ${lupaOn ? 'is-active' : ''}" id="ins-lupa-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  <span>${lupaOn ? 'Lupa de Pistas: ACTIVA' : 'Activar Lupa de Pistas'}</span>
                </button>
                <ul class="ins-notes-log" id="ins-notes-log">
                  <li style="color:#64748b;">Toca las pistas del documento para anotar evidencias antes de sellar...</li>
                </ul>
              </div>

              <div class="ins-stamps-pad">
                <button type="button" class="ins-stamp-btn" id="ins-btn-safe">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>SEGURO</span>
                </button>
                <button type="button" class="ins-stamp-btn is-scam" id="ins-btn-scam">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  <span>ESTAFA</span>
                </button>
              </div>

              <div id="ins-verdict-host"></div>
            </div>
          </div>
        </div>
      `;

      const paper = container.querySelector('#ins-paper');
      const lupaBtn = container.querySelector('#ins-lupa-btn');
      const notesLog = container.querySelector('#ins-notes-log');

      lupaBtn.onclick = () => {
        lupaOn = !lupaOn;
        lupaBtn.classList.toggle('is-active', lupaOn);
        lupaBtn.querySelector('span').textContent = lupaOn ? 'Lupa de Pistas: ACTIVA' : 'Activar Lupa de Pistas';
        paper.classList.toggle('lupa-on', lupaOn);
        playSfx('beep');
      };

      container.querySelectorAll('.ins-clue-hotspot').forEach(btn => {
        btn.onclick = () => {
          const ci = Number(btn.dataset.ci);
          const clue = c.clues[ci];
          if (!clue || btn.classList.contains('is-inspected')) return;
          btn.classList.add('is-inspected', clue.redFlag ? 'is-redflag' : 'is-safeclue');
          const tag = container.querySelector(`#ins-ctag-${ci}`);
          if (tag) tag.textContent = clue.redFlag ? 'FOCO ROJO' : 'DATO CLARO';
          playSfx('beep');
          foundNotes.push(clue.note);
          notesLog.innerHTML = foundNotes.map(n => `<li>${n}</li>`).join('');
        };
      });

      function stampDecision(chosenScam) {
        if (locked) return;
        locked = true;
        container.querySelector('#ins-btn-safe').disabled = true;
        container.querySelector('#ins-btn-scam').disabled = true;

        const ink = container.querySelector('#ins-stamp-ink');
        ink.textContent = chosenScam ? '¡ESTAFA!' : 'APROBADO';
        ink.classList.toggle('is-scam', chosenScam);
        ink.classList.add('is-slammed');
        paper.classList.add('is-stamped');

        const isCorrect = chosenScam === c.isScam;
        if (window.AF.adaptive?.recordPillarEvent) window.AF.adaptive.recordPillarEvent('seguridad', isCorrect);
        if (isCorrect) {
          correctCount++;
          streak++;
          playSfx('stamp_ok');
        } else {
          shields = Math.max(0, shields - 1);
          streak = 0;
          playSfx('stamp_scam');
        }

        const vHost = container.querySelector('#ins-verdict-host');
        vHost.innerHTML = `
          <div class="ins-verdict-box ${isCorrect ? 'is-ok' : 'is-bad'}">
            <strong>${isCorrect ? '✓ ¡SELLO ACERTADO!' : '✕ ¡OJO, INSPECTOR!'}</strong><br>
            ${c.verdict}
            <div style="margin-top:8px;">
              <button type="button" class="btn small" id="ins-next-case" style="width:100%;">
                ${idx + 1 >= cases.length || shields <= 0 ? 'Ver Informe Final' : 'Siguiente Expediente →'}
              </button>
            </div>
          </div>
        `;
        vHost.querySelector('#ins-next-case').onclick = () => { idx++; renderCase(); };
      }

      container.querySelector('#ins-btn-safe').onclick = () => stampDecision(false);
      container.querySelector('#ins-btn-scam').onclick = () => stampDecision(true);
    }

    renderCase();
  }

  // ============================================================================
  // 3. SUPERMERCADO INTERACTIVO CON CARRITO (MERCADO COMUNITARIO EN MODO RURAL)
  // ============================================================================
  const MKT_SVG = {
    beans: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 12h20l-4 8H26l-4-8z" fill="#d97706" stroke="#78350f" stroke-width="2"/><path d="M14 48c0-16 8-26 18-26s18 10 18 26c0 6-6 10-18 10s-18-4-18-10z" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/><text x="32" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#78350f">1 KG</text></svg>',
    corn: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="30" rx="11" ry="20" fill="#facc15" stroke="#b45309" stroke-width="2.4"/><path d="M21 34c-6 4-7 13-1 19 6-3 10-8 12-13M43 34c6 4 7 13 1 19-6-3-10-8-12-13" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/></svg>',
    fruit: '<svg viewBox="0 0 64 64" fill="none"><circle cx="25" cy="36" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/><circle cx="41" cy="38" r="12" fill="#4ade80" stroke="#15803d" stroke-width="2.2"/><path d="M25 23c1-5 5-6 8-5" stroke="#15803d" stroke-width="3" stroke-linecap="round"/></svg>',
    water: '<svg viewBox="0 0 64 64" fill="none"><rect x="24" y="10" width="16" height="7" rx="3" fill="#0284c7"/><path d="M22 20h20l3 32a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5l3-32z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/><rect x="21" y="31" width="22" height="12" fill="#38bdf8"/></svg>',
    notebook: '<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="10" width="36" height="44" rx="6" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.5"/><rect x="21" y="18" width="22" height="12" rx="3" fill="#ffffff"/><line x1="12" y1="20" x2="17" y2="20" stroke="#f97316" stroke-width="3"/><line x1="12" y1="32" x2="17" y2="32" stroke="#f97316" stroke-width="3"/><line x1="12" y1="44" x2="17" y2="44" stroke="#f97316" stroke-width="3"/></svg>',
    backpack: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 18c0-7 20-7 20 0" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><rect x="14" y="18" width="36" height="38" rx="11" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.5"/><rect x="20" y="34" width="24" height="16" rx="5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2"/></svg>',
    candy: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="26" r="15" fill="#ec4899" stroke="#9d174d" stroke-width="2.4"/><path d="M22 26c4-6 16-6 20 0" stroke="#fef08a" stroke-width="2.8" stroke-linecap="round"/><line x1="32" y1="41" x2="32" y2="56" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/></svg>',
    toy: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="20" width="44" height="24" rx="12" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/><circle cx="24" cy="32" r="4" fill="#fef08a"/><circle cx="42" cy="32" r="4" fill="#38bdf8"/></svg>'
  };

  function startSupermarketGame() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    cleanupProArcade();

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const rural = isRural();
    const BUDGET = 120;

    const products = [
      { id: 'food_smart', aisle: 'alimentos', category: 'basico',   name: rural ? 'Maíz y Frijol (2 kg)' : 'Frijol y Arroz (2 kg)', meta: '$15 por kilo · Ahorro real', price: 30, sticker: 'MEJOR PRECIO', goodSticker: true,  isTrap: false, isImpulse: false, svg: rural ? MKT_SVG.corn : MKT_SVG.beans },
      { id: 'food_trap',  aisle: 'alimentos', category: 'basico',   name: rural ? 'Costal "50% OFF" (1 kg)' : 'Cereal "50% OFF" (1 kg)', meta: 'Precio inflado de $96 → $48/kg', price: 48, fakeOld: 96, sticker: '50% OFF', goodSticker: false, isTrap: true,  isImpulse: false, svg: MKT_SVG.beans },
      { id: 'fruit_ok',   aisle: 'alimentos', category: 'salud',    name: rural ? 'Canasta de Fruta Fresca' : 'Frutas y Agua Natural', meta: 'Nutritivo para la semana', price: 22, sticker: 'SALUDABLE', goodSticker: true,  isTrap: false, isImpulse: false, svg: MKT_SVG.fruit },
      { id: 'drink_ok',   aisle: 'alimentos', category: 'salud',    name: 'Agua Fresca Natural (2 L)', meta: '$10 por litro · Sin azúcar', price: 20, sticker: 'PRECIO JUSTO', goodSticker: true,  isTrap: false, isImpulse: false, svg: MKT_SVG.water },
      { id: 'school_ok',  aisle: 'escuela',   category: 'utiles',   name: 'Cuaderno + Estuche Lápices', meta: 'Útiles completos duraderos', price: 28, sticker: 'LISTA ESCOLAR', goodSticker: true,  isTrap: false, isImpulse: false, svg: MKT_SVG.notebook },
      { id: 'school_hi',  aisle: 'escuela',   category: 'utiles',   name: 'Cuaderno Edición Lujo', meta: 'Mismas hojas, cuesta el doble', price: 54, fakeOld: 108, sticker: 'OFERTA LOCA', goodSticker: false, isTrap: true,  isImpulse: false, svg: MKT_SVG.notebook },
      { id: 'bag_ok',     aisle: 'escuela',   category: 'equipo',   name: 'Mochila Resistente (1 Año)', meta: 'Alta durabilidad comprobada', price: 34, sticker: 'CALIDAD', goodSticker: true,  isTrap: false, isImpulse: false, svg: MKT_SVG.backpack },
      { id: 'bag_trap',   aisle: 'escuela',   category: 'equipo',   name: 'Mochila Barata Desechable', meta: 'Se rompe en 1 mes (sale cara)', price: 26, sticker: 'SIN GARANTÍA', goodSticker: false, isTrap: true,  isImpulse: false, svg: MKT_SVG.backpack },
      { id: 'imp_candy',  aisle: 'ofertas',   category: 'antojo',   name: rural ? 'Bolsa Gigante de Paletas' : 'Combo Golosinas y Refresco', meta: 'NO está en tu lista escolar', price: 25, sticker: '¡ANTOJO YA!', goodSticker: false, isTrap: false, isImpulse: true,  svg: MKT_SVG.candy },
      { id: 'imp_toy',    aisle: 'ofertas',   category: 'antojo',   name: rural ? 'Juguete Relámpago de Feria' : 'Juguete de Moda por Impulso', meta: 'Gasto impulsivo fuera de lista', price: 45, fakeOld: 90, sticker: '50% HOY', goodSticker: false, isTrap: true,  isImpulse: true,  svg: MKT_SVG.toy }
    ];

    const checklistDefs = [
      { cat: 'basico', label: rural ? 'Alimento básico (Maíz / Frijol)' : 'Alimento básico (Frijol / Arroz)' },
      { cat: 'salud',  label: 'Fruta o Agua saludable' },
      { cat: 'utiles', label: 'Útiles escolares (Cuaderno/Lápices)' },
      { cat: 'equipo', label: 'Mochila resistente escolar' }
    ];

    let activeAisle = 'todos';
    let cartIds = [];

    activeCleanup = () => {};

    function renderCheckout() {
      const bought = cartIds.map(id => products.find(p => p.id === id)).filter(Boolean);
      const total = bought.reduce((s, p) => s + p.price, 0);
      const saved = BUDGET - total;
      const catsCovered = checklistDefs.filter(cl => bought.some(p => p.category === cl.cat)).length;
      const trapsBought = bought.filter(p => p.isTrap);
      const impulsesBought = bought.filter(p => p.isImpulse);
      const withinBudget = total <= BUDGET;

      let stars = 1;
      if (withinBudget && catsCovered === 4 && trapsBought.length === 0 && impulsesBought.length === 0) stars = 3;
      else if (withinBudget && catsCovered >= 3) stars = 2;

      const reward = stars === 3 ? 110 : stars === 2 ? 65 : 30;
      awardCoins(reward, rural ? 'Mercado Comunitario con Carrito' : 'Supermercado Interactivo con Carrito', stars === 3);
      playSfx(stars >= 2 ? 'fanfare' : 'beep');
      if (stars >= 2) window.AF.economy?.launchConfetti?.(stars === 3 ? 95 : 50);
      speakHost('clara', stars === 3
        ? `¡Compra magistral! Cumpliste tu lista completa, ahorraste ${saved} pesos y esquivaste todas las ofertas falsas.`
        : `¡Buen intento en la caja! Revisa tu ticket para perfeccionar tu próxima compra inteligente.`, window.AF.gameState?.settings?.voice === false);

      container.innerHTML = `
        <div class="pas-shell">
          <div class="pas-topbar">
            <div class="pas-title-group"><h3>CAJA REGISTRADORA · TICKET DE COMPRA</h3></div>
            <button type="button" class="pas-mini-btn" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
          </div>
          <div class="mkt-awning"></div>
          <div style="padding:18px 20px 24px;">
            <div class="mkt-receipt-card">
              <div style="font-size:0.78rem;font-weight:900;color:#0284c7;letter-spacing:0.08em;">${rural ? 'MERCADO COMUNITARIO PIGCOIN' : 'SUPERMERCADO PIGCOIN · CAJA 1'}</div>
              <h2 style="font-family:'Bahnschrift','Segoe UI',sans-serif;color:#ea580c;margin:4px 0;">
                ${stars === 3 ? '¡COMPRA PERFECTA 3 ESTRELLAS!' : stars === 2 ? '¡BUENA COMPRA INTELIGENTE!' : '¡REVISA TU PRESUPUESTO!'}
              </h2>
              <div style="font-size:1.75rem;color:#f59e0b;margin-bottom:10px;">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>

              <div style="text-align:left;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px;margin-bottom:12px;font-size:0.86rem;">
                ${bought.map(p => `
                  <div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dotted #cbd5e1;">
                    <span>${p.name} ${p.isTrap ? '<strong style="color:#dc2626;">(Trampa)</strong>' : p.isImpulse ? '<strong style="color:#ea580c;">(Impulso)</strong>' : '<strong style="color:#16a34a;">✓</strong>'}</span>
                    <strong>$${p.price}</strong>
                  </div>
                `).join('')}
                <div style="display:flex;justify-content:space-between;padding-top:8px;font-size:1.06rem;font-weight:900;color:${withinBudget ? '#15803d' : '#dc2626'};">
                  <span>TOTAL PAGADO (Presupuesto $${BUDGET})</span>
                  <span>$${total} (${withinBudget ? `Ahorraste $${saved}` : `Faltan $${Math.abs(saved)}`})</span>
                </div>
              </div>

              <div style="text-align:left;font-size:0.84rem;font-weight:700;margin-bottom:14px;display:flex;flex-direction:column;gap:4px;">
                <div>${catsCovered === 4 ? '✅' : '⚠️'} Lista de compras: ${catsCovered} de 4 categorías cubiertas.</div>
                <div>${trapsBought.length === 0 ? '✅ Esquivaste todas las ofertas falsas y productos desechables.' : `❌ Caíste en ${trapsBought.length} oferta(s) falsa(s) o baja calidad.`}</div>
                <div>${impulsesBought.length === 0 ? '✅ Cero compras por impulso fuera de lista.' : `⚠️ Agregaste ${impulsesBought.length} compra(s) por impulso.`}</div>
              </div>

              <p style="font-weight:900;color:#0284c7;margin-bottom:14px;">Premio ganado: +${reward} monedas${stars === 3 ? ' + 1 Sobre Holográfico Básico' : ''}</p>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button type="button" class="btn large pulse-anim" id="mkt-again-btn">Hacer Nueva Compra</button>
                <button type="button" class="btn" onclick="window.AF.arcade.renderArcadeHub()">Volver a Minijuegos</button>
              </div>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#mkt-again-btn').onclick = () => startSupermarketGame();
    }

    function renderStore() {
      const cartProds = cartIds.map(id => products.find(p => p.id === id)).filter(Boolean);
      const total = cartProds.reduce((s, p) => s + p.price, 0);
      const left = BUDGET - total;
      const pct = Math.min(100, Math.round((total / BUDGET) * 100));
      const shown = activeAisle === 'todos' ? products : products.filter(p => p.aisle === activeAisle);

      container.innerHTML = `
        <div class="pas-shell" id="mkt-store-shell">
          <div class="pas-topbar">
            <div class="pas-title-group">
              <h3>${rural ? 'MERCADO COMUNITARIO INTERACTIVO CON CARRITO' : 'SUPERMERCADO INTERACTIVO CON CARRITO'}</h3>
            </div>
            <button type="button" class="pas-mini-btn" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
          </div>
          <div class="mkt-awning"></div>

          <div class="mkt-budget-strip">
            <div class="mkt-aisle-tabs">
              <button type="button" class="mkt-aisle-tab ${activeAisle === 'todos' ? 'is-active' : ''}" data-aisle="todos">Todos los Pasillos</button>
              <button type="button" class="mkt-aisle-tab ${activeAisle === 'alimentos' ? 'is-active' : ''}" data-aisle="alimentos">Pasillo 1: Alimentos</button>
              <button type="button" class="mkt-aisle-tab ${activeAisle === 'escuela' ? 'is-active' : ''}" data-aisle="escuela">Pasillo 2: Escuela</button>
              <button type="button" class="mkt-aisle-tab ${activeAisle === 'ofertas' ? 'is-active' : ''}" data-aisle="ofertas">Pasillo 3: Tentaciones</button>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="w1-tag-pill">PRESUPUESTO: $${BUDGET}</span>
              <span class="w1-tag-pill ${left < 0 ? '' : 'is-gold'}" style="${left < 0 ? 'background:#dc2626;border-color:#fecaca;' : ''}">
                CARRITO: $${total} (${left >= 0 ? `Sobran $${left}` : `¡Pasado $${Math.abs(left)}!`})
              </span>
            </div>
          </div>

          <div class="mkt-layout">
            <div class="mkt-shelves-grid">
              ${shown.map(p => {
                const inC = cartIds.includes(p.id);
                return `
                  <article class="mkt-product-card ${inC ? 'in-cart' : ''}">
                    <span class="mkt-sticker ${p.goodSticker ? 'is-good' : ''}">${p.sticker}</span>
                    <div class="mkt-prod-svg">${p.svg}</div>
                    <div class="mkt-prod-name">${p.name}</div>
                    <div class="mkt-prod-meta">${p.meta}</div>
                    <div class="mkt-prod-price">${p.fakeOld ? `<s>$${p.fakeOld}</s>` : ''}$${p.price}</div>
                    <button type="button" class="mkt-add-btn" data-pid="${p.id}">
                      ${inC ? '✓ En el Carrito (Quitar)' : '+ Agregar al Carrito'}
                    </button>
                  </article>
                `;
              }).join('')}
            </div>

            <aside class="mkt-cart-panel">
              <div class="mkt-cart-title">
                <span>MI LISTA Y CARRITO</span>
                <span>${cartProds.length} art.</span>
              </div>
              <div class="w1-meter-track" style="margin:0 0 10px;">
                <div class="w1-meter-fill" style="width:${pct}%;${left < 0 ? 'background:#dc2626;' : ''}"></div>
              </div>
              <ul class="mkt-checklist">
                ${checklistDefs.map(cl => {
                  const done = cartProds.some(p => p.category === cl.cat);
                  return `<li class="${done ? 'is-done' : ''}"><span>${done ? '✓' : '○'}</span><span>${cl.label}</span></li>`;
                }).join('')}
              </ul>
              <div class="mkt-cart-items">
                ${cartProds.length === 0
                  ? '<div style="text-align:center;color:#64748b;font-size:0.78rem;padding:12px 4px;">Tu carrito está vacío. Elige 4 productos inteligentes sin pasarte de $120.</div>'
                  : cartProds.map(p => `
                    <div class="mkt-cart-row">
                      <span>${p.name} ($${p.price})</span>
                      <button type="button" data-rm="${p.id}" title="Quitar">×</button>
                    </div>
                  `).join('')}
              </div>
              <button type="button" class="mkt-checkout-btn" id="mkt-checkout-btn" ${cartProds.length === 0 ? 'disabled' : ''}>
                🧾 Pasar a Caja Registradora ($${total})
              </button>
            </aside>
          </div>
        </div>
      `;

      container.querySelectorAll('.mkt-aisle-tab').forEach(tab => {
        tab.onclick = () => { activeAisle = tab.dataset.aisle; playSfx('tick'); renderStore(); };
      });
      container.querySelectorAll('.mkt-add-btn').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.pid;
          if (cartIds.includes(id)) cartIds = cartIds.filter(x => x !== id);
          else cartIds.push(id);
          playSfx('beep');
          renderStore();
        };
      });
      container.querySelectorAll('[data-rm]').forEach(btn => {
        btn.onclick = () => {
          cartIds = cartIds.filter(x => x !== btn.dataset.rm);
          playSfx('tick');
          renderStore();
        };
      });
      const chk = container.querySelector('#mkt-checkout-btn');
      if (chk) chk.onclick = renderCheckout;
    }

    renderStore();
  }

  window.AF.proArcade = {
    startTvDuel,
    startScamInspector,
    startSupermarketGame,
    cleanupProArcade
  };
})();
