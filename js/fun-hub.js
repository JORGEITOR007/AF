/**
 * ==============================================================================
 * AVENTURA FINANCIERA — FUN HUB (MASCOTA VIVA, RULETA, DUELO 1v1, MINIJUEGOS NUEVOS)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  function getTodayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function playCuteSound(type) {
    if (!window.AF.audio || !window.AF.audio.playTone) return;
    if (type === 'cuddle') {
      window.AF.audio.playTone(659.25, 70);
      setTimeout(() => window.AF.audio.playTone(880, 95), 75);
    } else if (type === 'feed') {
      window.AF.audio.playTone(523.25, 70);
      setTimeout(() => window.AF.audio.playTone(659.25, 70), 75);
      setTimeout(() => window.AF.audio.playTone(783.99, 110), 150);
    } else if (type === 'play') {
      window.AF.audio.playTone(587.33, 60);
      setTimeout(() => window.AF.audio.playTone(783.99, 60), 70);
      setTimeout(() => window.AF.audio.playTone(1046.5, 100), 140);
    }
  }

  // ============================================================================
  // 1. INTERACCIÓN VIVA CON LA MASCOTA (ACARICIAR, ALIMENTAR Y JUGAR)
  // ============================================================================
  function spawnPetParticles(symbols) {
    const stage = document.getElementById('pet-interactive-stage');
    if (!stage) return;

    const wrap = stage.querySelector('.pet-fitted-wearable-box') || stage.querySelector('#pet-stage-img');
    if (wrap) {
      wrap.classList.remove('pet-happy-hop');
      void wrap.offsetWidth;
      wrap.classList.add('pet-happy-hop');
      setTimeout(() => wrap.classList.remove('pet-happy-hop'), 700);
    }

    symbols.forEach((sym, i) => {
      const p = document.createElement('span');
      p.className = 'pet-floating-heart';
      p.innerText = sym;
      p.style.left = `${30 + Math.random() * 40}%`;
      p.style.top = `${25 + Math.random() * 25}%`;
      p.style.animationDelay = `${i * 0.08}s`;
      stage.appendChild(p);
      setTimeout(() => p.remove(), 1100);
    });
  }

  function setPetCareMsg(msg, isError = false) {
    const el = document.getElementById('pet-care-feedback');
    if (!el) return;
    el.style.color = isError ? '#dc2626' : 'var(--green-dark)';
    el.innerText = msg;
  }

  function cuddlePet() {
    const state = window.AF.gameState;
    if (!state || !state.pet) return;
    state.pet.happiness = Math.min(100, (typeof state.pet.happiness === 'number' ? state.pet.happiness : 80) + 10);
    spawnPetParticles(['💕', '💖', '✨', '💕']);
    playCuteSound('cuddle');

    const quotes = [
      '¡A tu mascota le encantaron tus caricias! (+10% Felicidad)',
      '¡Qué alegría! Tu compañero está moviendo la colita de felicidad. (+10%)',
      '¡Se siente súper querido y listo para ahorrar contigo! (+10%)'
    ];
    setPetCareMsg(quotes[Math.floor(Math.random() * quotes.length)]);
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (typeof window.updatePetUI === 'function') window.updatePetUI();
  }

  function feedPet() {
    const state = window.AF.gameState;
    if (!state || !state.pet) return;
    if (state.coins < 5) {
      setPetCareMsg('Necesitas 5 monedas para comprar un Snack Saludable. ¡Puedes acariciarla o jugar gratis!', true);
      if (window.AF.audio?.playWrong) window.AF.audio.playWrong();
      return;
    }

    state.coins -= 5;
    state.pet.happiness = Math.min(100, (typeof state.pet.happiness === 'number' ? state.pet.happiness : 80) + 25);
    const activeKey = state.pet.activePet || 'pig';
    state.pet.growthByPet = state.pet.growthByPet || {};
    state.pet.growthByPet[activeKey] = Math.min(25, (state.pet.growthByPet[activeKey] || 0) + 1);
    state.pet.growthXp = state.pet.growthByPet[activeKey];

    if (window.AF.economy?.recordTransaction) {
      window.AF.economy.recordTransaction('spent', 5, 'Snack saludable para tu mascota');
    }

    spawnPetParticles(['🍎', '🥕', '⭐', '💖']);
    playCuteSound('feed');
    setPetCareMsg('¡Ñam ñam! Qué rico snack saludable: +25% Felicidad y +1 XP de crecimiento.');
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (typeof window.updateUI === 'function') window.updateUI();
  }

  function playWithPet() {
    const state = window.AF.gameState;
    if (!state || !state.pet) return;
    state.pet.happiness = Math.min(100, (typeof state.pet.happiness === 'number' ? state.pet.happiness : 80) + 20);
    spawnPetParticles(['🎾', '⚽', '🌟', '😄']);
    playCuteSound('play');
    setPetCareMsg('¡Atrapó la pelota en el aire! +20% Felicidad. Con 80%+ te regala +5 monedas por isla.');
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (typeof window.updatePetUI === 'function') window.updatePetUI();
  }

  window.AF.petCare = { cuddlePet, feedPet, playWithPet };

  // ============================================================================
  // 2. RULETA DIARIA DE LA FORTUNA DE PIGCOIN (SVG ANIMADA + IMPREVISTOS)
  // ============================================================================
  const wheelSlices = [
    { id: 'dividends', label: 'Dividendos +40 🪙', short: '+40 🪙', color: '#10b981', text: '#fff', desc: '¡Tus activos de Mi Plaza rindieron dividendos! Ganaste +40 monedas.' },
    { id: 'rain',      label: 'Imprevisto -10 🪙', short: '🌧️ -10', color: '#ef4444', text: '#fff', desc: '¡Lluvia inesperada! Costaría 10 monedas, pero si tienes ahorro en el Banco de Pigcoin, tu Fondo de Emergencia te cubre ($0).' },
    { id: 'card',      label: 'Carta Sorpresa',    short: '🃏 Carta', color: '#8b5cf6', text: '#fff', desc: '¡Encontraste un sobre brillante! Desbloqueaste una carta coleccionable nueva.' },
    { id: 'xp',        label: 'Bono +60 XP',       short: '⚡ +60 XP', color: '#0284c7', text: '#fff', desc: '¡Entrenamiento financiero intensivo! Ganaste +60 XP para subir de rango.' },
    { id: 'coins25',   label: 'Ahorro +25 🪙',     short: '+25 🪙', color: '#f59e0b', text: '#fff', desc: '¡Buena racha comercial! Ganaste +25 monedas directas a tu alcancía.' },
    { id: 'happy',     label: 'Mascota 100% 💖',   short: '💖 100%', color: '#ec4899', text: '#fff', desc: '¡Día de spa para tu compañero! Tu mascota recuperó 100% de Felicidad y +15 monedas.' }
  ];

  let wheelSpinning = false;

  function canSpinWheel() {
    const state = window.AF.gameState;
    state.fortuneWheel = state.fortuneWheel || { lastSpinDate: null, lastIslandsMilestone: 0, totalSpins: 0 };
    const today = getTodayStr();
    const dailyReady = state.fortuneWheel.lastSpinDate !== today;
    const completedCount = (state.completedLevels || []).length;
    const milestoneReady = completedCount >= (state.fortuneWheel.lastIslandsMilestone || 0) + 3;
    return {
      allowed: dailyReady || milestoneReady,
      reason: dailyReady
        ? '🎁 ¡Tienes tu giro GRATIS de hoy disponible!'
        : milestoneReady
          ? '🏝️ ¡Ganaste un giro extra por completar 3 islas más!'
          : `Vuelve mañana o completa ${(state.fortuneWheel.lastIslandsMilestone || 0) + 3 - completedCount} isla(s) más para ganar otro giro.`,
      isDaily: dailyReady
    };
  }

  function buildWheelSvg() {
    const count = wheelSlices.length;
    const angleStep = 360 / count;
    const cx = 140, cy = 140, r = 130;

    const slicesSvg = wheelSlices.map((s, i) => {
      const startDeg = i * angleStep - 90;
      const endDeg = (i + 1) * angleStep - 90;
      const startRad = (startDeg * Math.PI) / 180;
      const endRad = (endDeg * Math.PI) / 180;
      const x1 = cx + r * Math.cos(startRad);
      const y1 = cy + r * Math.sin(startRad);
      const x2 = cx + r * Math.cos(endRad);
      const y2 = cy + r * Math.sin(endRad);

      const midDeg = startDeg + angleStep / 2;
      const midRad = (midDeg * Math.PI) / 180;
      const tx = cx + (r * 0.64) * Math.cos(midRad);
      const ty = cy + (r * 0.64) * Math.sin(midRad);

      return `
        <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
              fill="${s.color}" stroke="#ffffff" stroke-width="3"/>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${s.text}" font-size="13" font-weight="900"
              font-family="Fredoka, sans-serif" text-anchor="middle" dominant-baseline="middle"
              transform="rotate(${midDeg + 90}, ${tx.toFixed(1)}, ${ty.toFixed(1)})">${s.short}</text>
      `;
    }).join('');

    return `
      <div style="position:relative;width:280px;height:280px;margin:10px auto;">
        <div style="position:absolute;top:-12px;left:50%;transform:translateX(-50%);z-index:10;width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-top:26px solid #dc2626;filter:drop-shadow(0 3px 4px rgba(0,0,0,0.35));"></div>
        <svg id="pigcoin-fortune-wheel-svg" viewBox="0 0 280 280" style="width:100%;height:100%;transition:transform 4s cubic-bezier(0.17, 0.67, 0.14, 1);filter:drop-shadow(0 8px 18px rgba(0,0,0,0.22));">
          ${slicesSvg}
          <circle cx="140" cy="140" r="24" fill="#fef3c7" stroke="#f59e0b" stroke-width="5"/>
          <text x="140" y="145" text-anchor="middle" font-size="18">🐷</text>
        </svg>
      </div>
    `;
  }

  function openFortuneWheelModal() {
    document.querySelectorAll('#fortune-wheel-modal').forEach(el => el.remove());
    const status = canSpinWheel();

    const modal = document.createElement('div');
    modal.id = 'fortune-wheel-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:520px;text-align:center;">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <h3 style="font-family:var(--font-game);color:var(--orange-accent);font-size:1.5rem;margin-bottom:4px;">
          🎡 Ruleta de la Fortuna de Pigcoin
        </h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:8px;">
          Aprende sobre la suerte, los dividendos y cómo tu <strong>Banco de Pigcoin</strong> te protege de imprevistos.
        </p>
        <div style="background:var(--surface-subtle);border:1.5px solid var(--border-highlight);border-radius:12px;padding:7px 12px;font-size:0.85rem;font-weight:800;color:var(--navy-dark);margin-bottom:10px;">
          ${status.reason}
        </div>

        ${buildWheelSvg()}

        <div id="fortune-wheel-result" style="min-height:46px;font-size:0.92rem;font-weight:700;color:var(--text-main);margin:10px 0;"></div>

        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button id="btn-spin-fortune-wheel" class="btn large" type="button" ${status.allowed ? '' : 'disabled'}>
            🎲 ¡Girar Ruleta!
          </button>
          <button class="btn small" type="button" onclick="this.closest('.modal-backdrop').remove()">Cerrar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const spinBtn = document.getElementById('btn-spin-fortune-wheel');
    if (spinBtn) {
      spinBtn.onclick = () => executeFortuneSpin(status.isDaily);
    }
  }

  function executeFortuneSpin(isDaily) {
    if (wheelSpinning) return;
    const state = window.AF.gameState;
    const status = canSpinWheel();
    if (!status.allowed) return;

    wheelSpinning = true;
    const spinBtn = document.getElementById('btn-spin-fortune-wheel');
    const wheelSvg = document.getElementById('pigcoin-fortune-wheel-svg');
    const resultEl = document.getElementById('fortune-wheel-result');
    if (spinBtn) spinBtn.disabled = true;

    const chosenIdx = Math.floor(Math.random() * wheelSlices.length);
    const sliceAngle = 360 / wheelSlices.length;
    const sliceCenter = chosenIdx * sliceAngle + sliceAngle / 2;
    const finalRotation = 360 * 5 + (360 - sliceCenter);

    if (wheelSvg) {
      wheelSvg.style.transform = `rotate(${finalRotation}deg)`;
    }

    if (window.AF.audio?.playTone) {
      [0, 180, 380, 620, 900, 1250, 1700, 2250, 2900].forEach((delay, idx) => {
        setTimeout(() => window.AF.audio.playTone(420 + (idx % 3) * 110, 45), delay);
      });
    }

    setTimeout(() => {
      const prize = wheelSlices[chosenIdx];
      state.fortuneWheel = state.fortuneWheel || { lastSpinDate: null, lastIslandsMilestone: 0, totalSpins: 0 };
      if (isDaily) {
        state.fortuneWheel.lastSpinDate = getTodayStr();
      } else {
        state.fortuneWheel.lastIslandsMilestone = (state.completedLevels || []).length;
      }
      state.fortuneWheel.totalSpins = (state.fortuneWheel.totalSpins || 0) + 1;

      let finalMsg = prize.desc;

      if (prize.id === 'dividends') {
        state.coins += 40;
        state.totalCoinsEarned += 40;
        window.AF.economy?.recordTransaction?.('earned', 40, 'Ruleta de Pigcoin: Dividendos de Mi Plaza');
        window.AF.audio?.playCorrect?.();
      } else if (prize.id === 'rain') {
        const bankBal = state.pigcoinBank?.balance || 0;
        if (bankBal >= 10) {
          finalMsg = '🛡️ ¡Imprevisto Climático neutralizado! Como tienes ahorro en tu Banco de Pigcoin, tu Fondo de Emergencia te protegió y pagaste $0 monedas. ¡Gran lección financiera!';
          window.AF.audio?.playCorrect?.();
        } else {
          const loss = Math.min(10, state.coins);
          state.coins -= loss;
          window.AF.economy?.recordTransaction?.('spent', loss, 'Ruleta: Imprevisto climático sin fondo de emergencia');
          finalMsg = `🌧️ ¡Imprevisto Climático! Perdiste ${loss} monedas. 💡 Consejo: Deposita al menos 10 monedas en el Banco de Pigcoin (en Inventario) para tener un Fondo de Emergencia que te proteja gratis.`;
          window.AF.audio?.playWrong?.();
        }
      } else if (prize.id === 'card') {
        const pool = window.AF.collections?.cardPool || window.AF.collections?.cardsData || [];
        state.cards = state.cards || { owned: [] };
        state.cards.owned = Array.isArray(state.cards.owned) ? state.cards.owned : [];
        const missing = pool.filter(c => !state.cards.owned.includes(c.id));
        if (missing.length > 0) {
          const picked = missing[Math.floor(Math.random() * missing.length)];
          state.cards.owned.push(picked.id);
          finalMsg = `🃏 ¡Increíble! Desbloqueaste la carta #${String(picked.num || '').padStart(2, '0')} "${picked.name}" (${picked.rarity}) para tu álbum.`;
        } else {
          state.coins += 35;
          state.totalCoinsEarned += 35;
          finalMsg = '🃏 ¡Ya tienes las 36 cartas! Recibes +35 monedas de bono por colección completa.';
        }
        window.AF.audio?.playCorrect?.();
      } else if (prize.id === 'xp') {
        state.xp = (state.xp || 0) + 60;
        window.AF.audio?.playCorrect?.();
      } else if (prize.id === 'coins25') {
        state.coins += 25;
        state.totalCoinsEarned += 25;
        window.AF.economy?.recordTransaction?.('earned', 25, 'Ruleta de Pigcoin: Bono de Ahorro');
        window.AF.audio?.playCorrect?.();
      } else if (prize.id === 'happy') {
        state.pet.happiness = 100;
        state.coins += 15;
        state.totalCoinsEarned += 15;
        window.AF.economy?.recordTransaction?.('earned', 15, 'Ruleta de Pigcoin: Día de Spa para tu Mascota');
        window.AF.audio?.playCorrect?.();
      }

      if (resultEl) {
        resultEl.innerHTML = `<div style="background:var(--surface-subtle);border:2px solid ${prize.color};border-radius:14px;padding:10px 14px;">${finalMsg}</div>`;
      }

      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      if (typeof window.updateUI === 'function') window.updateUI();
      wheelSpinning = false;
    }, 4100);
  }

  window.AF.openFortuneWheelModal = openFortuneWheelModal;

  // ============================================================================
  // 3. SALA DE MINIJUEGOS ORIGINALES + DUELO 1 VS 1 + RULETA
  // ============================================================================
  let activeArcadeMode = 'hub';
  let duelKeyHandler = null;
  let activeRafId = null;

  function cleanupArcadeListeners() {
    if (duelKeyHandler) {
      window.removeEventListener('keydown', duelKeyHandler);
      duelKeyHandler = null;
    }
    if (activeRafId) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
    window.AF.proArcade?.cleanupProArcade?.();
  }

  function renderArcadeHub() {
    if (window.AF.arcade && window.AF.arcade.cleanupArcadeListeners) {
      window.AF.arcade.cleanupArcadeListeners();
    } else {
      cleanupArcadeListeners();
    }
    activeArcadeMode = 'hub';
    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const getBest = (k) => (window.AF.arcade?.getBestScore ? window.AF.arcade.getBestScore(k) : 0);
    const bestBadge = (k) => {
      const b = getBest(k);
      return b > 0 ? `<span style="display:inline-block;margin-top:6px;padding:2px 10px;border-radius:999px;background:#fef3c7;color:#92400e;font-size:0.74rem;font-weight:800;">🏆 Tu Récord: ${b}</span>` : '';
    };

    container.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(265px, 1fr));gap:18px;max-width:1060px;margin:12px auto;">
        <!-- DESTACADO 1: Concurso de TV 2 Jugadores con Voz de Pigcoin (Reemplaza 1 vs 1) -->
        <article style="background:var(--surface-card);border:3px solid #0284c7;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:linear-gradient(135deg,#e0f2fe,#ffedd5);border:2px solid #fb923c;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><polyline points="17 2 12 7 7 2"/><circle cx="8" cy="14" r="2" fill="#0284c7"/><circle cx="16" cy="14" r="2" fill="#f97316"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#0284c7;font-size:1.3rem;margin-bottom:6px;">
              Concurso de TV: Duelo 2 Jugadores
            </h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Programa en vivo conducido con la <strong>voz de Pigcoin</strong>: <strong>J1 (A/S/D)</strong> vs. <strong>J2 (J/K/L)</strong> o 2 controles USB, cronómetro 15s, luces de estudio y comodines <strong>50/50 y Mentor</strong>.
            </p>
          </div>
          <button class="btn pulse-anim" type="button" onclick="window.AF.arcade.startDuel()" style="background:linear-gradient(135deg,#0284c7,#f97316);color:#fff;">
            📺 Iniciar Concurso de TV 2P
          </button>
        </article>

        <!-- DESTACADO 2: Inspector Anti-Estafas (Lupa Interactiva + Sellos Físicos) -->
        <article style="background:var(--surface-card);border:3px solid #f97316;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:linear-gradient(135deg,#fff7ed,#e0f2fe);border:2px solid #38bdf8;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><path d="M8 11l2 2 4-4" stroke="#0284c7"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#ea580c;font-size:1.3rem;margin-bottom:6px;">
              Inspector Anti-Estafas
            </h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Revisa mensajes, cupones y folletos en tu escritorio con <strong>Lupa de Pistas</strong> y estampa el sello físico de <strong>SEGURO</strong> o <strong>ESTAFA</strong>. ${window.AF.isRuralMode && window.AF.isRuralMode() ? '(Adaptado a feria y comunidad)' : ''}
            </p>
          </div>
          <button class="btn pulse-anim" type="button" onclick="window.AF.proArcade?.startScamInspector()" style="background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;">
            🔍 Abrir Oficina de Inspector
          </button>
        </article>

        <!-- DESTACADO 3: Supermercado Interactivo con Carrito y Caja Registradora -->
        <article style="background:var(--surface-card);border:3px solid #0ea5e9;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:linear-gradient(135deg,#e0f2fe,#fff7ed);border:2px solid #0284c7;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#0369a1;font-size:1.3rem;margin-bottom:6px;">
              ${window.AF.isRuralMode && window.AF.isRuralMode() ? 'Mercado Comunitario con Carrito' : 'Supermercado Interactivo'}
            </h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Recorre 3 pasillos ilustrados llenando tu <strong>carrito con presupuesto de $120</strong>, esquiva falsas ofertas 50% y compras por impulso, y recibe tu ticket en caja.
            </p>
          </div>
          <button class="btn pulse-anim" type="button" onclick="window.AF.proArcade?.startSupermarketGame()" style="background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff;">
            🛒 Entrar con Carrito ($120)
          </button>
        </article>

        <!-- Tarjeta Especial: Torneo de Salón (Estilo Kahoot Offline 2-4 Equipos) -->
        <article style="background:var(--surface-card);border:3px solid #7c3aed;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#f3e8ff;display:flex;align-items:center;justify-content:center;font-size:2rem;">
              🏟️
            </div>
            <h3 style="font-family:var(--font-game);color:#6d28d9;font-size:1.3rem;margin-bottom:6px;">
              Torneo de Salón (2–4 Equipos)
            </h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Estilo Kahoot sin internet para proyectar en clase o jugar en familia: cronómetro en vivo, comodines (<strong>50/50, ×2, Mentor</strong>), teclas 1–4 y podio animado.
            </p>
          </div>
          <button class="btn pulse-anim" type="button" onclick="window.AF.proFeatures?.openClassroomTournament()" style="background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;">
            🏟️ Abrir Torneo de Salón
          </button>
        </article>

        <!-- Tarjeta 1: Tu Primer Negocio (Simulador Visual de Limonadas / Aguas Frescas) -->
        <article style="background:var(--surface-card);border:3px solid #84cc16;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#ecfccb;display:flex;align-items:center;justify-content:center;font-size:2rem;">
              ${window.AF.isRuralMode && window.AF.isRuralMode() ? '🍉' : '🍋'}
            </div>
            <h3 style="font-family:var(--font-game);color:#4d7c0f;font-size:1.3rem;margin-bottom:6px;">
              ${window.AF.isRuralMode && window.AF.isRuralMode() ? 'Tu Primer Negocio: Aguas Frescas' : 'Tu Primer Negocio: Limonadas'}
            </h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Revisa el clima del día, decide cuántos vasos preparar, pon tu precio en el cartel y mira llegar clientes animados a tu puesto para calcular tu <strong>ganancia neta</strong>.
            </p>
            ${bestBadge('lemonade_biz')}
          </div>
          <button class="btn pulse-anim" type="button" onclick="window.AF.arcade.startFirstBusiness()" style="background:linear-gradient(135deg,#65a30d,#15803d);color:#fff;">
            Abrir Mi Puesto (5 Días)
          </button>
        </article>

        <!-- Tarjeta 2: Carrera Pixel de Pigcoin (Estilo Dinosaurio Pixelado) -->
        <article style="background:var(--surface-card);border:3px solid #ec4899;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#fce7f3;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#db2777" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="14" height="9" rx="2"/><rect x="17" y="10" width="4" height="5" rx="1"/><rect x="6" y="17" width="3" height="3"/><rect x="12" y="17" width="3" height="3"/><line x1="8" y1="5" x2="12" y2="5"/><circle cx="14" cy="11" r="1" fill="#db2777"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#be185d;font-size:1.3rem;margin-bottom:6px;">Carrera Pixel de Pigcoin</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Corre con Pigcoin por un <strong>mapa pixelado</strong> que cambia de día a noche. Salta cactus y gastos, agáchate bajo las gaviotas y atrapa monedas pixeladas.
            </p>
            ${bestBadge('pixel_runner')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startPixelRunner()" style="background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;">
            Jugar Carrera Pixel
          </button>
        </article>

        <!-- Tarjeta 2: Cruza el Río Pixel (Frogger / Crossy Pixel) -->
        <article style="background:var(--surface-card);border:3px solid #14b8a6;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#ccfbf1;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><rect x="6" y="7" width="12" height="5" rx="2"/><circle cx="12" cy="5" r="2"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#0f766e;font-size:1.3rem;margin-bottom:6px;">Cruza el Río Pixel</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Esquiva carritos pixelados en el camino y salta sobre troncos flotantes en el río para llevar a Pigcoin hasta la orilla dorada y subir de nivel.
            </p>
            ${bestBadge('river_crosser')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startRiverCrosser()" style="background:linear-gradient(135deg,#14b8a6,#0f766e);color:#fff;">
            Jugar Cruza el Río
          </button>
        </article>

        <!-- Tarjeta 3: Defensor Espacial (Space Invaders Pixel) -->
        <article style="background:var(--surface-card);border:3px solid #6366f1;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#e0e7ff;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L8 10h8L12 2z"/><rect x="6" y="10" width="12" height="6" rx="2"/><line x1="8" y1="16" x2="6" y2="21"/><line x1="16" y1="16" x2="18" y2="21"/><line x1="12" y1="16" x2="12" y2="20"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#4338ca;font-size:1.3rem;margin-bottom:6px;">Defensor Espacial</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Pilota la nave pixelada de Pigcoin y dispara rayos dorados contra oleadas de gastos invasores en el espacio mientras esquivas sus disparos.
            </p>
            ${bestBadge('space_defender')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startSpaceDefender()" style="background:linear-gradient(135deg,#6366f1,#4338ca);color:#fff;">
            Jugar Defensor Espacial
          </button>
        </article>

        <!-- Tarjeta 4: Ping-Pong de Pigcoin (1P o 2P) -->
        <article style="background:var(--surface-card);border:3px solid #eab308;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#fef9c3;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="4" y2="18"/><line x1="20" y1="6" x2="20" y2="18"/><circle cx="12" cy="12" r="2.5" fill="#ca8a04"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#a16207;font-size:1.3rem;margin-bottom:6px;">Ping-Pong de Pigcoin</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Clásico partido de reflejos: juega <strong>1 Jugador contra Pigcoin Bot</strong> o reta a un amigo en modo <strong>2 Jugadores (W/S vs ↑/↓)</strong> a 5 puntos.
            </p>
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startPigPong('1p')" style="background:linear-gradient(135deg,#eab308,#ca8a04);color:#fff;">
            Jugar Ping-Pong
          </button>
        </article>

        <!-- Tarjeta 5: 2048 de Monedas (Rompecabezas) -->
        <article style="background:var(--surface-card);border:3px solid #d97706;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#fef3c7;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#b45309;font-size:1.3rem;margin-bottom:6px;">2048 de Monedas</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Rompecabezas numérico relajante: desliza y combina monedas iguales ($2, $4, $8, $16…) para multiplicar tu tesoro hasta $2048.
            </p>
            ${bestBadge('coin_2048')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startCoin2048()" style="background:linear-gradient(135deg,#d97706,#b45309);color:#fff;">
            Jugar 2048 de Monedas
          </button>
        </article>

        <!-- Tarjeta 2: Vuelo de Pigcoin (Flappy Pixel) -->
        <article style="background:var(--surface-card);border:3px solid #0ea5e9;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#e0f2fe;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19c-4 0-7-2-7-6 0-3 2-5 5-6l2-3 2 3c3 1 5 3 5 6 0 4-3 6-7 6z"/><path d="M4 11c-1.5 0-2.5-1-2.5-2.5S3 6 5 6"/><path d="M20 11c1.5 0 2.5-1 2.5-2.5S21 6 19 6"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#0369a1;font-size:1.3rem;margin-bottom:6px;">Vuelo de Pigcoin</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Aletea con Pigcoin pixelado por el cielo del archipiélago, cruza entre columnas verdes y recoge monedas flotantes con un solo toque.
            </p>
            ${bestBadge('flappy_pig')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startFlappyPig()" style="background:linear-gradient(135deg,#0ea5e9,#0284c7);color:#fff;">
            Jugar Vuelo de Pigcoin
          </button>
        </article>

        <!-- Tarjeta 3: Serpiente de Monedas (Snake Pixel) -->
        <article style="background:var(--surface-card);border:3px solid #10b981;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#d1fae5;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18h6a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h11"/><circle cx="19" cy="6" r="1.5" fill="#059669"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#047857;font-size:1.3rem;margin-bottom:6px;">Serpiente de Monedas</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Clásico tablero pixel retro: guía a la serpiente con las flechas o botones en pantalla para recoger monedas doradas y gemas bonus sin chocar.
            </p>
            ${bestBadge('coin_snake')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startCoinSnake()" style="background:linear-gradient(135deg,#10b981,#047857);color:#fff;">
            Jugar Serpiente Pixel
          </button>
        </article>

        <!-- Tarjeta 4: Rompe-Gastos (Breakout) -->
        <article style="background:var(--surface-card);border:3px solid #f97316;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#ffedd5;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="4" rx="1"/><rect x="14" y="4" width="7" height="4" rx="1"/><rect x="8" y="10" width="8" height="4" rx="1"/><circle cx="12" cy="17" r="1.5" fill="#ea580c"/><line x1="6" y1="21" x2="18" y2="21" stroke-width="3"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#c2410c;font-size:1.3rem;margin-bottom:6px;">Rompe-Gastos</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Rebota la moneda brillante con tu barra dorada para romper todos los bloques de gastos por impulso y atrapa potenciadores que caen.
            </p>
            ${bestBadge('pig_breakout')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startPigBreakout()" style="background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;">
            Jugar Rompe-Gastos
          </button>
        </article>

        <!-- Tarjeta 5: ¡Atrapa al Gasto Hormiga! (Reflejos 30s) -->
        <article style="background:var(--surface-card);border:3px solid #ef4444;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#fee2e2;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#b91c1c;font-size:1.3rem;margin-bottom:6px;">¡Atrapa al Gasto Hormiga!</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Reto rápido de reflejos de 30 segundos: toca rápido las hormigas y monedas doradas que asomen, pero evita tocar a tu amigo Pigcoin.
            </p>
            ${bestBadge('ant_whack')}
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startAntWhack()" style="background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;">
            Jugar Atrapa Hormigas
          </button>
        </article>

        <!-- Tarjeta 6: Pesca del Tesoro con Pigcoin (Péndulo y Gancho) -->
        <article style="background:var(--surface-card);border:3px solid #16a34a;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#dcfce7;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v12"/><path d="M12 14a4 4 0 1 0 4 4"/><path d="M16 18l-2-2"/><path d="M4 21c2-2 4-2 6 0s4 2 6 0 4-2 4 0"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#15803d;font-size:1.3rem;margin-bottom:6px;">Pesca del Tesoro Marino</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Lanza el ancla desde el barco de Pigcoin cuando apunte a perlas, cofres y gemas del fondo marino. ¡Evita pescar botas viejas y suma monedas!
            </p>
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startTreasureFishing()" style="background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;">
            Jugar Pesca del Tesoro
          </button>
        </article>

        <!-- Tarjeta 7: Torre de Monedas (Timing / Precisión estilo Stacker) -->
        <article style="background:var(--surface-card);border:3px solid #0284c7;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#e0f2fe;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="16" width="16" height="4" rx="1.5"/><rect x="6" y="10" width="12" height="4" rx="1.5"/><rect x="8" y="4" width="8" height="4" rx="1.5"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#0369a1;font-size:1.3rem;margin-bottom:6px;">Torre del Tesoro</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Minijuego de precisión y calma: detén cada lingote dorado justo encima del anterior para construir la torre de ahorro más alta posible y ganar monedas.
            </p>
          </div>
          <button class="btn" type="button" onclick="window.AF.arcade.startCoinTower()" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
            Jugar Torre del Tesoro
          </button>
        </article>

        <!-- Tarjeta 9: Ruleta Diaria de Pigcoin -->
        <article style="background:var(--surface-card);border:3px solid #f59e0b;border-radius:22px;padding:22px;text-align:center;box-shadow:var(--shadow-md);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="width:62px;height:62px;margin:0 auto 10px;border-radius:18px;background:#fef3c7;display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>
            </div>
            <h3 style="font-family:var(--font-game);color:#b45309;font-size:1.3rem;margin-bottom:6px;">Ruleta de la Fortuna</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.45;">
              Gira la ruleta cada día o cada 3 islas completadas para ganar dividendos, cartas sorpresa, XP o poner a prueba tu Fondo de Emergencia.
            </p>
          </div>
          <button class="btn" type="button" onclick="window.AF.openFortuneWheelModal()" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;">
            Abrir Ruleta de Pigcoin
          </button>
        </article>
      </div>
    `;
  }

  // --- MINIJUEGO 1: DUELO FINANCIERO 1 VS 1 ---
  const duelQuestions = [
    { q: '¿Cuál de estos es una NECESIDAD vital prioritaria?', opts: ['Agua potable y comida', 'Skin legendaria de juego', 'Dulces coleccionables'], ok: 0 },
    { q: 'En la regla 50/30/20, ¿qué porcentaje mínimo va al AHORRO?', opts: ['5%', '20%', '80%'], ok: 1 },
    { q: 'Un paquete de 2 kg cuesta $40 y uno de 1 kg cuesta $25. ¿Cuál sale más barato por kilo?', opts: ['El de 1 kg ($25/kg)', 'El de 2 kg ($20/kg)', 'Cuestan igual'], ok: 1 },
    { q: 'Si vendes limonadas a $15 y cada una te cuesta $6 en limones y vasos, ¿cuál es tu ganancia?', opts: ['$9 por vaso', '$21 por vaso', '$15 por vaso'], ok: 0 },
    { q: '¿Cuál es el superpoder del INTERÉS COMPUESTO?', opts: ['Gastar más rápido', 'Tus intereses generan nuevos intereses', 'Esconder monedas bajo la cama'], ok: 1 },
    { q: '¿Para qué sirve un Fondo de Emergencia?', opts: ['Para comprar dulces hoy', 'Para cubrir imprevistos sin endeudarse', 'Para regalar monedas'], ok: 1 },
    { q: 'Si ves "50% de descuento" en algo que NO necesitas y cuesta $200, ¿qué es mejor?', opts: ['Comprarlo por si acaso', 'No comprarlo y ahorrar tus $100', 'Pedir prestado'], ok: 1 },
    { q: '¿Qué significa "Diversificar" tus inversiones?', opts: ['No poner todos los huevos en una canasta', 'Apostar todo a una sola cosa', 'No ahorrar nada'], ok: 0 }
  ];

  function startDuel() {
    if (window.AF.proArcade?.startTvDuel) {
      activeArcadeMode = 'duel';
      window.AF.proArcade.startTvDuel();
      return;
    }
    window.AF.arcade?.cleanupArcadeListeners?.();
    activeArcadeMode = 'duel';
    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const adaptedQuestions = duelQuestions.map((dq, i) => {
      if (isRural && i === 0) {
        return {
          q: dq.q,
          opts: ['Agua potable y comida', 'Yoyo brillante de lujo', 'Dulces de la feria'],
          ok: 0
        };
      }
      return dq;
    });
    const picked = [...adaptedQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
    let qIdx = 0;
    let p1Score = 0;
    let p2Score = 0;
    let roundLocked = false;

    const renderRound = () => {
      if (qIdx >= picked.length) {
        cleanupArcadeListeners();
        const winner = p1Score > p2Score ? '🏆 ¡Gana el Jugador 1!' : p2Score > p1Score ? '🏆 ¡Gana el Jugador 2!' : '🤝 ¡Empate Épico!';
        const reward = 25;
        const state = window.AF.gameState;
        state.coins += reward;
        state.totalCoinsEarned += reward;
        window.AF.economy?.recordTransaction?.('earned', reward, 'Premio Duelo Financiero 1 vs 1');
        if (window.AF.saveSystem) window.AF.saveSystem.saveState();
        if (typeof window.updateUI === 'function') window.updateUI();
        window.AF.audio?.playCorrect?.();

        container.innerHTML = `
          <div style="max-width:620px;margin:16px auto;background:var(--surface-card);border:3px solid #7c3aed;border-radius:24px;padding:28px;text-align:center;box-shadow:var(--shadow-lg);">
            <div style="font-size:3.2rem;margin-bottom:6px;">🏆⚔️</div>
            <h3 style="font-family:var(--font-game);font-size:1.75rem;color:#5b21b6;">${winner}</h3>
            <div style="display:flex;justify-content:center;gap:24px;margin:16px 0;font-size:1.15rem;font-weight:900;">
              <span style="color:#0284c7;">🔵 Jugador 1: ${p1Score} pts</span>
              <span style="color:#ea580c;">🟠 Jugador 2: ${p2Score} pts</span>
            </div>
            <p style="font-weight:700;color:var(--green-dark);margin-bottom:18px;">
              ¡Ambos demostraron gran agilidad financiera! El perfil activo gana +${reward} monedas 🪙.
            </p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="btn" type="button" onclick="window.AF.arcade.startDuel()">🔁 Revancha 1 vs 1</button>
              <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver a Minijuegos</button>
            </div>
          </div>
        `;
        return;
      }

      const item = picked[qIdx];
      roundLocked = false;

      container.innerHTML = `
        <div style="max-width:780px;margin:10px auto;background:var(--surface-card);border:3px solid #7c3aed;border-radius:24px;padding:22px;box-shadow:var(--shadow-lg);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <span style="background:#e0f2fe;color:#0369a1;padding:6px 14px;border-radius:999px;font-weight:900;">🔵 Jugador 1: ${p1Score} pts (Teclas A / S / D)</span>
            <span class="badge-pill">Ronda ${qIdx + 1} / ${picked.length}</span>
            <span style="background:#ffedd5;color:#c2410c;padding:6px 14px;border-radius:999px;font-weight:900;">🟠 Jugador 2: ${p2Score} pts (Teclas J / K / L)</span>
          </div>

          <h3 style="font-family:var(--font-game);text-align:center;font-size:1.35rem;color:var(--navy-dark);margin:14px 0 18px;">
            ${item.q}
          </h3>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div style="background:rgba(2,132,199,0.08);border:2px solid #38bdf8;border-radius:16px;padding:14px;">
              <strong style="display:block;text-align:center;color:#0369a1;margin-bottom:10px;">🔵 JUGADOR 1</strong>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${item.opts.map((opt, idx) => `
                  <button class="btn small" type="button" onclick="window.AF.arcade._answerDuel(1, ${idx})" style="justify-content:flex-start;background:#0284c7;color:#fff;">
                    <span style="background:rgba(255,255,255,0.25);padding:2px 7px;border-radius:6px;margin-right:6px;">${['A','S','D'][idx]}</span> ${opt}
                  </button>
                `).join('')}
              </div>
            </div>

            <div style="background:rgba(234,88,12,0.08);border:2px solid #fb923c;border-radius:16px;padding:14px;">
              <strong style="display:block;text-align:center;color:#c2410c;margin-bottom:10px;">🟠 JUGADOR 2</strong>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${item.opts.map((opt, idx) => `
                  <button class="btn small" type="button" onclick="window.AF.arcade._answerDuel(2, ${idx})" style="justify-content:flex-start;background:#ea580c;color:#fff;">
                    <span style="background:rgba(255,255,255,0.25);padding:2px 7px;border-radius:6px;margin-right:6px;">${['J','K','L'][idx]}</span> ${opt}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="duel-round-msg" style="text-align:center;font-weight:800;font-size:1rem;min-height:28px;margin-top:14px;"></div>
          <div style="text-align:center;margin-top:8px;">
            <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Salir del Duelo</button>
          </div>
        </div>
      `;
    };

    window.AF.arcade._answerDuel = (playerNum, optIdx) => {
      if (roundLocked) return;
      roundLocked = true;
      const item = picked[qIdx];
      const msgEl = document.getElementById('duel-round-msg');

      if (optIdx === item.ok) {
        if (playerNum === 1) p1Score++;
        else p2Score++;
        window.AF.audio?.playCorrect?.();
        if (msgEl) {
          msgEl.style.color = '#15803d';
          msgEl.innerText = `✅ ¡Punto rápido para el Jugador ${playerNum}! Respuesta correcta: "${item.opts[item.ok]}"`;
        }
      } else {
        const other = playerNum === 1 ? 2 : 1;
        if (other === 1) p1Score++;
        else p2Score++;
        window.AF.audio?.playWrong?.();
        if (msgEl) {
          msgEl.style.color = '#dc2626';
          msgEl.innerText = `❌ Jugador ${playerNum} se apresuró. ¡Punto para el Jugador ${other}! Correcta: "${item.opts[item.ok]}"`;
        }
      }

      setTimeout(() => {
        qIdx++;
        renderRound();
      }, 1500);
    };

    duelKeyHandler = (e) => {
      if (activeArcadeMode !== 'duel' || roundLocked) return;
      const k = e.key.toLowerCase();
      if (k === 'a') window.AF.arcade._answerDuel(1, 0);
      else if (k === 's') window.AF.arcade._answerDuel(1, 1);
      else if (k === 'd') window.AF.arcade._answerDuel(1, 2);
      else if (k === 'j') window.AF.arcade._answerDuel(2, 0);
      else if (k === 'k') window.AF.arcade._answerDuel(2, 1);
      else if (k === 'l') window.AF.arcade._answerDuel(2, 2);
    };
    window.addEventListener('keydown', duelKeyHandler);

    renderRound();
  }

  // --- MINIJUEGO 2 (NUEVO): TORRE DEL TESORO (APILAR LINGOTES DE ORO CON PRECISIÓN) ---
  function startCoinTower() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    activeArcadeMode = 'tower';
    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:600px;margin:10px auto;background:var(--surface-card);border:3px solid #0284c7;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:900;">
          <span style="color:#0369a1;font-size:1.05rem;">🏗️ Pisos apilados: <strong id="tower-floors">0</strong> / 10</span>
          <span style="color:#d97706;font-size:1.05rem;">Premio actual: <strong id="tower-reward">0</strong> 🪙</span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Haz clic en el tablero (o presiona <strong>ESPACIO</strong>) para soltar el lingote dorado justo sobre la torre.
        </p>
        <canvas id="coin-tower-canvas" width="460" height="340" style="width:100%;max-width:460px;height:auto;border-radius:16px;border:2px solid #7dd3fc;background:linear-gradient(180deg,#0f172a 0%,#1e3a8a 60%,#0284c7 100%);cursor:pointer;display:block;margin:0 auto;"></canvas>
        <div id="tower-status-msg" style="margin-top:10px;font-weight:800;min-height:24px;color:var(--navy-dark);"></div>
        <div style="margin-top:10px;display:flex;gap:10px;justify-content:center;">
          <button id="btn-tower-drop" class="btn" type="button">⬇️ ¡Soltar Lingote!</button>
          <button id="btn-tower-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startCoinTower()">🔁 Construir Otra Torre</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('coin-tower-canvas');
    const ctx = canvas.getContext('2d');
    const floorsEl = document.getElementById('tower-floors');
    const rewardEl = document.getElementById('tower-reward');
    const statusEl = document.getElementById('tower-status-msg');
    const dropBtn = document.getElementById('btn-tower-drop');
    const restartBtn = document.getElementById('btn-tower-restart');

    const blockH = 26;
    const maxFloors = 10;
    const baseY = canvas.height - 28;
    const blocks = [{ x: 140, w: 180, y: baseY }];
    let current = { x: 40, w: 180, y: baseY - blockH, vx: 3.1 };
    let gameOver = false;

    const finishTower = (won) => {
      gameOver = true;
      if (activeRafId) cancelAnimationFrame(activeRafId);
      const floors = blocks.length - 1;
      const earned = Math.min(35, floors * 3 + (won ? 5 : 0));
      if (earned > 0) {
        const state = window.AF.gameState;
        state.coins += earned;
        state.totalCoinsEarned += earned;
        window.AF.economy?.recordTransaction?.('earned', earned, `Minijuego Torre del Tesoro (${floors} pisos)`);
        if (window.AF.saveSystem) window.AF.saveSystem.saveState();
        if (typeof window.updateUI === 'function') window.updateUI();
      }
      if (dropBtn) dropBtn.classList.add('hidden');
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = won ? '#15803d' : '#b45309';
        statusEl.innerText = won
          ? `🏆 ¡Torre perfecta de 10 pisos! Ganaste +${earned} monedas.`
          : `✨ ¡Buen intento! Apilaste ${floors} piso(s) y ganaste +${earned} monedas.`;
      }
    };

    const dropBlock = () => {
      if (gameOver) return;
      const prev = blocks[blocks.length - 1];
      const left = Math.max(prev.x, current.x);
      const right = Math.min(prev.x + prev.w, current.x + current.w);
      const overlap = right - left;

      if (overlap < 10) {
        window.AF.audio?.playWrong?.();
        finishTower(false);
        return;
      }

      // Ajuste generoso si fue casi perfecto
      const isPerfect = Math.abs(current.x - prev.x) < 7;
      const placedX = isPerfect ? prev.x : left;
      const placedW = isPerfect ? prev.w : overlap;

      blocks.push({ x: placedX, w: placedW, y: current.y, perfect: isPerfect });
      const floors = blocks.length - 1;
      if (floorsEl) floorsEl.innerText = floors;
      if (rewardEl) rewardEl.innerText = floors * 3;
      if (statusEl) {
        statusEl.style.color = isPerfect ? '#16a34a' : '#0369a1';
        statusEl.innerText = isPerfect ? '🌟 ¡Alineación PERFECTA!' : `👍 ¡Piso ${floors} asegurado!`;
      }
      window.AF.audio?.playTone?.(520 + floors * 45, 70);

      if (floors >= maxFloors) {
        window.AF.audio?.playCorrect?.();
        finishTower(true);
        return;
      }

      current = {
        x: Math.random() > 0.5 ? 20 : canvas.width - placedW - 20,
        w: placedW,
        y: baseY - (floors + 1) * blockH,
        vx: (3.1 + floors * 0.28) * (Math.random() > 0.5 ? 1 : -1)
      };
    };

    const drawLoop = () => {
      if (activeArcadeMode !== 'tower') return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Estrellas de fondo
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 16; i++) {
        ctx.fillRect((i * 73) % canvas.width, (i * 41) % 180, 2, 2);
      }

      // Dibujar torre apilada
      blocks.forEach((b, idx) => {
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + blockH);
        if (idx === 0) {
          grad.addColorStop(0, '#475569');
          grad.addColorStop(1, '#1e293b');
        } else {
          grad.addColorStop(0, '#fde047');
          grad.addColorStop(0.5, '#f59e0b');
          grad.addColorStop(1, '#b45309');
        }
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#fffbeb';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, blockH - 2, 5);
        ctx.fill();
        ctx.stroke();
      });

      // Mover y dibujar lingote activo
      if (!gameOver) {
        current.x += current.vx;
        if (current.x <= 8) { current.x = 8; current.vx = Math.abs(current.vx); }
        if (current.x + current.w >= canvas.width - 8) {
          current.x = canvas.width - 8 - current.w;
          current.vx = -Math.abs(current.vx);
        }

        const grad = ctx.createLinearGradient(current.x, current.y, current.x, current.y + blockH);
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(1, '#eab308');
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(current.x, current.y, current.w, blockH - 2, 5);
        ctx.fill();
        ctx.stroke();

        activeRafId = requestAnimationFrame(drawLoop);
      }
    };

    canvas.onclick = dropBlock;
    if (dropBtn) dropBtn.onclick = dropBlock;
    duelKeyHandler = (e) => {
      if (activeArcadeMode === 'tower' && e.code === 'Space') {
        e.preventDefault();
        dropBlock();
      }
    };
    window.addEventListener('keydown', duelKeyHandler);
    drawLoop();
  }

  // --- MINIJUEGO 3 (NUEVO): PESCA DEL TESORO MARINO (PÉNDULO Y GANCHO EN CANVAS) ---
  function startTreasureFishing() {
    window.AF.arcade?.cleanupArcadeListeners?.();
    activeArcadeMode = 'fishing';
    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:640px;margin:10px auto;background:var(--surface-card);border:3px solid #16a34a;border-radius:24px;padding:18px;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:900;">
          <span style="color:#15803d;font-size:1.05rem;">⚓ Tiros restantes: <strong id="fish-casts">6</strong></span>
          <span style="color:#d97706;font-size:1.05rem;">Tesoro pescado: <strong id="fish-score">0</strong> 🪙</span>
          <button class="btn small" type="button" onclick="window.AF.arcade.renderArcadeHub()">← Volver</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 10px;">
          Haz clic en el agua (o presiona <strong>ESPACIO</strong>) para lanzar el ancla y pescar perlas (+6), cofres (+10) y gemas (+8). ¡Evita las botas viejas (-2)!
        </p>
        <canvas id="treasure-fish-canvas" width="520" height="330" style="width:100%;max-width:520px;height:auto;border-radius:16px;border:2px solid #86efac;cursor:pointer;display:block;margin:0 auto;"></canvas>
        <div id="fish-status-msg" style="margin-top:10px;font-weight:800;min-height:24px;color:var(--navy-dark);"></div>
        <div style="margin-top:10px;display:flex;gap:10px;justify-content:center;">
          <button id="btn-fish-cast" class="btn" type="button" style="background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;">⚓ ¡Lanzar Ancla!</button>
          <button id="btn-fish-restart" class="btn small hidden" type="button" onclick="window.AF.arcade.startTreasureFishing()">🔁 Pescar Otra Vez</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('treasure-fish-canvas');
    const ctx = canvas.getContext('2d');
    const castsEl = document.getElementById('fish-casts');
    const scoreEl = document.getElementById('fish-score');
    const statusEl = document.getElementById('fish-status-msg');
    const castBtn = document.getElementById('btn-fish-cast');
    const restartBtn = document.getElementById('btn-fish-restart');

    const anchorOrigin = { x: canvas.width / 2, y: 54 };
    let angle = -0.9;
    let angleDir = 1;
    let hookLen = 36;
    let stateMode = 'swing'; // swing, extend, retract, done
    let caughtItem = null;
    let castsLeft = 6;
    let score = 0;

    // Generar tesoros en el fondo marino
    const items = [
      { x: 95,  y: 255, r: 19, pts: 10, color: '#f59e0b', label: 'Cofre',  symbol: '🧰' },
      { x: 185, y: 205, r: 16, pts: 8,  color: '#06b6d4', label: 'Gema',   symbol: '💎' },
      { x: 265, y: 280, r: 18, pts: 10, color: '#eab308', label: 'Cofre',  symbol: '🧰' },
      { x: 350, y: 215, r: 15, pts: 6,  color: '#f8fafc', label: 'Perla',  symbol: '🦪' },
      { x: 430, y: 265, r: 17, pts: 8,  color: '#a855f7', label: 'Gema',   symbol: '💎' },
      { x: 145, y: 285, r: 15, pts: -2, color: '#78716c', label: 'Bota',   symbol: '🥾' },
      { x: 390, y: 285, r: 15, pts: -2, color: '#78716c', label: 'Bota',   symbol: '🥾' },
      { x: 240, y: 185, r: 14, pts: 6,  color: '#f8fafc', label: 'Perla',  symbol: '🦪' }
    ];

    const finishFishing = () => {
      stateMode = 'done';
      if (activeRafId) cancelAnimationFrame(activeRafId);
      const earned = Math.min(35, Math.max(5, score));
      const state = window.AF.gameState;
      state.coins += earned;
      state.totalCoinsEarned += earned;
      window.AF.economy?.recordTransaction?.('earned', earned, 'Minijuego Pesca del Tesoro Marino');
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
      if (typeof window.updateUI === 'function') window.updateUI();
      window.AF.audio?.playCorrect?.();

      if (castBtn) castBtn.classList.add('hidden');
      if (restartBtn) restartBtn.classList.remove('hidden');
      if (statusEl) {
        statusEl.style.color = '#15803d';
        statusEl.innerText = `🎉 ¡Gran jornada de pesca! Sumaste +${earned} monedas reales a tu alcancía.`;
      }
    };

    const launchHook = () => {
      if (stateMode !== 'swing' || castsLeft <= 0) return;
      stateMode = 'extend';
      window.AF.audio?.playTone?.(440, 60);
    };

    const drawLoop = () => {
      if (activeArcadeMode !== 'fishing') return;

      // Cielo y mar
      const sky = ctx.createLinearGradient(0, 0, 0, 72);
      sky.addColorStop(0, '#7dd3fc');
      sky.addColorStop(1, '#bae6fd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, canvas.width, 72);

      const sea = ctx.createLinearGradient(0, 72, 0, canvas.height);
      sea.addColorStop(0, '#0284c7');
      sea.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = sea;
      ctx.fillRect(0, 72, canvas.width, canvas.height - 72);

      // Arena del fondo
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(0, canvas.height - 26, canvas.width, 26);

      // Barco arriba en el centro
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.moveTo(anchorOrigin.x - 42, 52);
      ctx.lineTo(anchorOrigin.x + 42, 52);
      ctx.lineTo(anchorOrigin.x + 28, 72);
      ctx.lineTo(anchorOrigin.x - 28, 72);
      ctx.closePath();
      ctx.fill();
      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🐷', anchorOrigin.x, 48);

      // Física del péndulo / gancho
      if (stateMode === 'swing') {
        angle += 0.024 * angleDir;
        if (angle > 1.15) { angle = 1.15; angleDir = -1; }
        if (angle < -1.15) { angle = -1.15; angleDir = 1; }
      } else if (stateMode === 'extend') {
        hookLen += 5.4;
        const hx = anchorOrigin.x + Math.sin(angle) * hookLen;
        const hy = anchorOrigin.y + Math.cos(angle) * hookLen;

        // Colisión con tesoros
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          if (it.taken) continue;
          const dist = Math.hypot(hx - it.x, hy - it.y);
          if (dist < it.r + 10) {
            it.taken = true;
            caughtItem = it;
            stateMode = 'retract';
            break;
          }
        }
        if (hx < 14 || hx > canvas.width - 14 || hy > canvas.height - 16) {
          stateMode = 'retract';
        }
      } else if (stateMode === 'retract') {
        hookLen -= caughtItem ? 4.4 : 6.4;
        if (hookLen <= 36) {
          hookLen = 36;
          if (caughtItem) {
            score = Math.max(0, score + caughtItem.pts);
            if (scoreEl) scoreEl.innerText = score;
            if (statusEl) {
              statusEl.style.color = caughtItem.pts > 0 ? '#15803d' : '#dc2626';
              statusEl.innerText = caughtItem.pts > 0
                ? `✨ ¡Pescaste ${caughtItem.label} (${caughtItem.symbol})! +${caughtItem.pts} 🪙`
                : `😅 ¡Ups! Pescaste una Bota vieja (${caughtItem.pts} 🪙).`;
            }
            if (caughtItem.pts > 0) window.AF.audio?.playCoinSound?.();
            else window.AF.audio?.playWrong?.();
            caughtItem = null;
          } else if (statusEl) {
            statusEl.style.color = '#64748b';
            statusEl.innerText = '🌊 El ancla regresó vacía. ¡Apunta bien en el siguiente tiro!';
          }

          castsLeft--;
          if (castsEl) castsEl.innerText = castsLeft;
          const remainingGood = items.some(it => !it.taken && it.pts > 0);
          if (castsLeft <= 0 || !remainingGood) {
            finishFishing();
            return;
          }
          stateMode = 'swing';
        }
      }

      // Dibujar tesoros disponibles
      items.forEach(it => {
        if (it.taken) return;
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.symbol, it.x, it.y);
      });

      // Dibujar cuerda y ancla
      const hx = anchorOrigin.x + Math.sin(angle) * hookLen;
      const hy = anchorOrigin.y + Math.cos(angle) * hookLen;
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(anchorOrigin.x, anchorOrigin.y);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(hx, hy, 6, 0, Math.PI * 2);
      ctx.fill();

      if (caughtItem) {
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(caughtItem.symbol, hx, hy + 14);
      }

      if (stateMode !== 'done') {
        activeRafId = requestAnimationFrame(drawLoop);
      }
    };

    canvas.onclick = launchHook;
    if (castBtn) castBtn.onclick = launchHook;
    duelKeyHandler = (e) => {
      if (activeArcadeMode === 'fishing' && e.code === 'Space') {
        e.preventDefault();
        launchHook();
      }
    };
    window.addEventListener('keydown', duelKeyHandler);
    drawLoop();
  }

  window.AF.arcade = {
    renderArcadeHub,
    startDuel,
    startCoinTower,
    startTreasureFishing,
    cleanupArcadeListeners
  };

  window.AF.openArcadeActivity = function(mode) {
    if (typeof window.showScreen === 'function') window.showScreen('screen-arcade');
    setTimeout(() => {
      if (mode === 'duel') startDuel();
      else if (mode === 'tower') startCoinTower();
      else if (mode === 'fishing') startTreasureFishing();
      else if (mode === 'runner' && window.AF.arcade?.startPixelRunner) window.AF.arcade.startPixelRunner();
      else if (mode === 'snake' && window.AF.arcade?.startCoinSnake) window.AF.arcade.startCoinSnake();
      else if (mode === 'breakout' && window.AF.arcade?.startPigBreakout) window.AF.arcade.startPigBreakout();
      else if (mode === 'flappy' && window.AF.arcade?.startFlappyPig) window.AF.arcade.startFlappyPig();
      else if (mode === 'whack' && window.AF.arcade?.startAntWhack) window.AF.arcade.startAntWhack();
      else if (mode === 'river' && window.AF.arcade?.startRiverCrosser) window.AF.arcade.startRiverCrosser();
      else if (mode === 'space' && window.AF.arcade?.startSpaceDefender) window.AF.arcade.startSpaceDefender();
      else if (mode === 'pong' && window.AF.arcade?.startPigPong) window.AF.arcade.startPigPong('1p');
      else if (mode === '2048' && window.AF.arcade?.startCoin2048) window.AF.arcade.startCoin2048();
      else renderArcadeHub();
    }, 60);
  };
})();
