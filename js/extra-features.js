/**
 * ==============================================================================
 * AVENTURA FINANCIERA — EXTRA FEATURES
 * ==============================================================================
 * 1. Calendario de Regalo Diario (Cofre de 7 Días de Pigcoin)
 * 2. Minijuego Extra en Sala de Minijuegos: "Tu Primer Negocio" (Limonadas / Aguas)
 * 3. Modo Racha en Llamas durante los Niveles
 * 4. Generador de Postales PNG ("Tomar Foto" en Mi Plaza y La Guarida)
 */

window.AF = window.AF || {};

(function() {
  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // ============================================================================
  // 1. CALENDARIO DE REGALO DIARIO (COFRE DE 7 DÍAS DE PIGCOIN)
  // ============================================================================
  const DAILY_REWARDS = [
    { day: 1, icon: '🪙', label: '+15 Monedas',          type: 'coins', amount: 15 },
    { day: 2, icon: '💰', label: '+25 Monedas',          type: 'coins', amount: 25 },
    { day: 3, icon: '🃏', label: 'Sobre Básico Gratis',  type: 'pack',  pack: 'basic' },
    { day: 4, icon: '🪙', label: '+40 Monedas',          type: 'coins', amount: 40 },
    { day: 5, icon: '⚡', label: 'Bono 1.5x Monedas',    type: 'boost', amount: 1 },
    { day: 6, icon: '💎', label: '+60 Monedas',          type: 'coins', amount: 60 },
    { day: 7, icon: '👑', label: 'Cofre Real: +100 🪙 + Sobre Dorado', type: 'legend', amount: 100, pack: 'gold' }
  ];

  function getDailyState() {
    const state = window.AF.gameState;
    if (!state) return { day: 0, lastClaimDate: '' };
    state.dailyReward = state.dailyReward || { day: 0, lastClaimDate: '' };
    return state.dailyReward;
  }

  function canClaimToday() {
    const dr = getDailyState();
    return dr.lastClaimDate !== getTodayKey();
  }

  function refreshDailyButtonBadge() {
    const btn = document.getElementById('btn-daily-chest-map');
    if (!btn) return;
    const dr = getDailyState();
    const ready = canClaimToday();
    const nextDay = (dr.day % 7) + 1;
    btn.innerHTML = ready
      ? `🎁 Regalo Diario (Día ${nextDay}/7) <span class="ef-daily-dot" aria-hidden="true"></span>`
      : `✅ Regalo de Hoy Listo (Día ${dr.day || 1}/7)`;
  }

  function claimDailyReward() {
    if (!canClaimToday()) return;
    const state = window.AF.gameState;
    const dr = getDailyState();
    const nextDay = (dr.day % 7) + 1;
    const prize = DAILY_REWARDS[nextDay - 1] || DAILY_REWARDS[0];

    dr.day = nextDay;
    dr.lastClaimDate = getTodayKey();

    let toastMsg = '';
    if (prize.type === 'coins') {
      state.coins += prize.amount;
      state.totalCoinsEarned += prize.amount;
      window.AF.economy?.recordTransaction?.('earned', prize.amount, `Cofre Diario (Día ${nextDay}/7)`);
      toastMsg = `🎉 ¡Abriste el Cofre del Día ${nextDay}! Ganaste +${prize.amount} monedas.`;
    } else if (prize.type === 'boost') {
      state.inventory = state.inventory || {};
      state.inventory.coinboost = (state.inventory.coinboost || 0) + 1;
      toastMsg = `⚡ ¡Día ${nextDay}! Ganaste +1 Bono 1.5x Monedas para tu próxima isla.`;
    } else if (prize.type === 'pack') {
      toastMsg = `🃏 ¡Día ${nextDay}! Ganaste un Sobre de Cartas GRATIS.`;
      setTimeout(() => {
        if (!window.AF.collections?.openCardPack?.(prize.pack)) {
          state.coins += 50;
          state.totalCoinsEarned += 50;
          window.updateUI?.();
        }
      }, 420);
    } else if (prize.type === 'legend') {
      state.coins += prize.amount;
      state.totalCoinsEarned += prize.amount;
      window.AF.economy?.recordTransaction?.('earned', prize.amount, 'Cofre Legendario (Día 7/7)');
      toastMsg = `👑 ¡COFRE LEGENDARIO DÍA 7! Ganaste +${prize.amount} monedas y un Sobre Dorado GRATIS.`;
      setTimeout(() => {
        window.AF.collections?.openCardPack?.('gold');
      }, 500);
    }

    if (window.AF.audio?.playFanfare) window.AF.audio.playFanfare();
    if (window.AF.economy?.launchConfetti) window.AF.economy.launchConfetti(nextDay === 7 ? 90 : 50);
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    if (typeof window.updateUI === 'function') window.updateUI();
    refreshDailyButtonBadge();

    document.querySelectorAll('#ef-daily-chest-modal').forEach(el => el.remove());
    openDailyChestModal(toastMsg);
  }

  function openDailyChestModal(statusBanner = '') {
    document.querySelectorAll('#ef-daily-chest-modal').forEach(el => el.remove());

    const dr = getDailyState();
    const ready = canClaimToday();
    const nextDay = (dr.day % 7) + 1;

    const modal = document.createElement('div');
    modal.id = 'ef-daily-chest-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:580px;text-align:center;">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <div style="font-size:2.3rem;margin-bottom:2px;">🎁✨</div>
        <h3 style="font-family:var(--font-game);color:var(--orange-accent);font-size:1.5rem;margin:0 0 4px;">
          Cofre de Constancia — 7 Días de Pigcoin
        </h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 8px;">
          Entra cada día a practicar tus finanzas para abrir un cofre más grande. ¡El Día 7 trae un Cofre Legendario!
        </p>

        ${statusBanner ? `
          <div style="background:#dcfce7;color:#15803d;border:2px solid #22c55e;border-radius:14px;padding:8px 12px;font-weight:900;font-size:0.88rem;margin-bottom:10px;">
            ${statusBanner}
          </div>
        ` : ''}

        <div class="ef-daily-grid">
          ${DAILY_REWARDS.map(r => {
            const isClaimed = (!ready && r.day <= dr.day) || (ready && r.day <= (dr.day % 7));
            const isReady = ready && r.day === nextDay;
            return `
              <div class="ef-day-card ${r.day === 7 ? 'day-7' : ''} ${isClaimed ? 'is-claimed' : ''} ${isReady ? 'is-ready' : ''}"
                   ${isReady ? 'onclick="window.AF.extraFeatures.claimDailyReward()"' : ''}>
                <span class="ef-day-num">Día ${r.day}</span>
                <span class="ef-day-ico">${isClaimed ? '✅' : r.icon}</span>
                <span class="ef-day-prize">${r.label}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${ready ? `
            <button type="button" class="btn large pulse-anim" onclick="window.AF.extraFeatures.claimDailyReward()"
                    style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;">
              🎁 ¡Abrir Cofre del Día ${nextDay}!
            </button>
          ` : `
            <button type="button" class="btn" disabled>✅ Cofre de hoy reclamado — ¡Vuelve mañana!</button>
          `}
          <button type="button" class="btn small btn-outline-soft" onclick="this.closest('.modal-backdrop').remove()">Cerrar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // ============================================================================
  // 2. MINIJUEGO EXTRA: TU PRIMER NEGOCIO (PUESTO DE LIMONADAS / AGUAS FRESCAS)
  // ============================================================================
  let bizTimers = [];

  function clearBizTimers() {
    bizTimers.forEach(t => clearTimeout(t));
    bizTimers = [];
  }

  function startFirstBusiness() {
    if (window.AF.arcade?.cleanupArcadeListeners) window.AF.arcade.cleanupArcadeListeners();
    clearBizTimers();

    const container = document.getElementById('arcade-main-container');
    if (!container) return;

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const drinkName = isRural ? 'Aguas Frescas' : 'Limonadas';
    const drinkEmoji = isRural ? '🍉' : '🍋';
    const CUP_COST = 3;

    const WEATHERS = [
      { key: 'sunny',  icon: '☀️', label: 'Día Muy Soleado',  tip: '¡Hace calor! Mucha gente querrá comprar.', maxPrice: 12, demand: 21, skyTop: '#0284c7', skyBot: '#fef08a' },
      { key: 'cloudy', icon: '⛅', label: 'Día Templado',     tip: 'Clima agradable. Un precio justo vende muy bien.', maxPrice: 9, demand: 15, skyTop: '#38bdf8', skyBot: '#e0f2fe' },
      { key: 'rainy',  icon: '🌧️', label: 'Día Lluvioso',     tip: 'Pasa menos gente: no hagas demasiados vasos ni cobres caro.', maxPrice: 7, demand: 9, skyTop: '#475569', skyBot: '#cbd5e1' }
    ];

    let dayNum = 1;
    let totalProfit = 0;
    let cupsToMake = 12;
    let cupPrice = 8;
    let phase = 'prep'; // 'prep' | 'selling' | 'report' | 'done'
    let weather = WEATHERS[0];
    let lastReport = null;

    function pickWeather() {
      const idx = dayNum === 1 ? 0 : Math.floor(Math.random() * WEATHERS.length);
      weather = WEATHERS[idx];
    }
    pickWeather();

    function buildStandSvg(cupsLeft, priceVal) {
      const rainDrops = weather.key === 'rainy' ? `
        <g stroke="#38bdf8" stroke-width="2" opacity="0.75">
          <line x1="90" y1="30" x2="80" y2="54"/><line x1="210" y1="22" x2="200" y2="46"/>
          <line x1="360" y1="35" x2="350" y2="59"/><line x1="510" y1="24" x2="500" y2="48"/>
          <line x1="630" y1="32" x2="620" y2="56"/>
        </g>
      ` : '';
      const cupIcons = Array.from({ length: Math.min(8, Math.ceil(cupsLeft / 3)) }, (_, i) => `
        <rect x="${264 + i * 22}" y="138" width="13" height="17" rx="2" fill="${isRural ? '#fb7185' : '#fde047'}" stroke="#b45309" stroke-width="1.4"/>
      `).join('');

      return `
        <svg viewBox="0 0 700 245" class="ef-biz-svg" aria-hidden="true">
          <defs>
            <linearGradient id="efBizSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${weather.skyTop}"/>
              <stop offset="100%" stop-color="${weather.skyBot}"/>
            </linearGradient>
          </defs>
          <rect width="700" height="180" fill="url(#efBizSky)"/>
          ${weather.key === 'sunny' ? '<circle cx="610" cy="48" r="28" fill="#fde047"/><circle cx="610" cy="48" r="40" fill="#fef08a" opacity="0.35"/>' : '<g fill="#ffffff" opacity="0.82"><ellipse cx="140" cy="46" rx="46" ry="15"/><ellipse cx="560" cy="42" rx="54" ry="17"/></g>'}
          ${rainDrops}

          <!-- Pasto y banqueta -->
          <rect x="0" y="168" width="700" height="30" fill="#22c55e"/>
          <rect x="0" y="192" width="700" height="53" fill="#e2e8f0"/>
          <line x1="0" y1="194" x2="700" y2="194" stroke="#94a3b8" stroke-width="2"/>

          <!-- Puesto de madera con toldo -->
          <rect x="242" y="72" width="10" height="122" fill="#92400e"/>
          <rect x="448" y="72" width="10" height="122" fill="#92400e"/>
          <!-- Toldo rayado -->
          <path d="M 226 78 L 246 46 L 454 46 L 474 78 Z" fill="${isRural ? '#16a34a' : '#f59e0b'}" stroke="#92400e" stroke-width="2.5"/>
          <rect x="266" y="46" width="32" height="32" fill="#ffffff" opacity="0.88"/>
          <rect x="334" y="46" width="32" height="32" fill="#ffffff" opacity="0.88"/>
          <rect x="402" y="46" width="32" height="32" fill="#ffffff" opacity="0.88"/>

          <!-- Pigcoin atendiendo el puesto -->
          <image href="assets/mascots/pig.svg" x="316" y="88" width="68" height="68"/>

          <!-- Mostrador con vasos -->
          ${cupIcons}
          <rect x="234" y="154" width="232" height="44" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
          <rect x="264" y="162" width="172" height="28" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
          <text x="350" y="181" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">${drinkEmoji} ${drinkName.toUpperCase()} • $${priceVal}</text>
        </svg>
      `;
    }

    function renderBiz() {
      const investCost = cupsToMake * CUP_COST;

      container.innerHTML = `
        <div class="ef-biz-shell">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <button class="btn small" type="button" onclick="window.AF.extraFeatures.stopBizAndBack()">← Minijuegos</button>
            <strong style="font-family:var(--font-game);font-size:1.05rem;color:var(--navy-dark);">
              ${drinkEmoji} Tu Primer Negocio: ${drinkName} • Día ${dayNum}/5
            </strong>
            <span class="badge-pill" style="background:#dcfce7;color:#15803d;">Ganancia Acumulada: $${totalProfit}</span>
          </div>

          <!-- Escenario animado del puesto -->
          <div class="ef-biz-stage">
            <div style="position:absolute;top:10px;left:10px;z-index:3;display:flex;gap:8px;flex-wrap:wrap;">
              <span class="badge-pill" style="background:rgba(255,255,255,0.92);color:#0f172a;">
                ${weather.icon} ${weather.label}
              </span>
              <span class="badge-pill" style="background:rgba(255,255,255,0.92);color:#b45309;">
                🥤 Vasos listos: <strong id="ef-biz-cups-live">${cupsToMake}</strong>
              </span>
            </div>
            ${buildStandSvg(cupsToMake, cupPrice)}
            <div class="ef-biz-customer-layer" id="ef-biz-customers"></div>
          </div>

          ${phase === 'prep' ? `
            <p style="font-size:0.88rem;font-weight:800;color:var(--text-muted);margin:0 0 10px;text-align:center;">
              ${weather.icon} <strong>Pronóstico:</strong> ${weather.tip} (Cada vaso cuesta <strong>$${CUP_COST}</strong> en ingredientes)
            </p>

            <div class="ef-biz-controls">
              <div class="ef-biz-ctrl-box">
                <div style="display:flex;justify-content:space-between;font-weight:900;font-size:0.9rem;margin-bottom:6px;">
                  <span>🥤 ¿Cuántos vasos preparas?</span>
                  <strong style="color:#0284c7;">${cupsToMake} vasos</strong>
                </div>
                <input id="ef-biz-cups-slider" type="range" min="5" max="25" step="1" value="${cupsToMake}" style="width:100%;accent-color:#0284c7;cursor:pointer;">
                <small style="color:var(--text-muted);font-weight:700;">Costo total de ingredientes: <strong>$${investCost}</strong></small>
              </div>

              <div class="ef-biz-ctrl-box">
                <div style="display:flex;justify-content:space-between;font-weight:900;font-size:0.9rem;margin-bottom:6px;">
                  <span>🏷️ ¿A qué precio los vendes?</span>
                  <strong style="color:#ea580c;">$${cupPrice} c/u</strong>
                </div>
                <input id="ef-biz-price-slider" type="range" min="4" max="15" step="1" value="${cupPrice}" style="width:100%;accent-color:#ea580c;cursor:pointer;">
                <small style="color:var(--text-muted);font-weight:700;">Si vendes todos ganarías: <strong>$${cupsToMake * cupPrice - investCost}</strong> netos</small>
              </div>
            </div>

            <div style="text-align:center;">
              <button type="button" class="btn large pulse-anim" id="ef-biz-open-btn"
                      style="background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;">
                ▶️ ¡Abrir Puesto del Día ${dayNum}!
              </button>
            </div>
          ` : phase === 'selling' ? `
            <div style="text-align:center;padding:10px;font-family:var(--font-game);font-size:1.05rem;color:var(--orange-accent);font-weight:900;">
              🚶 ¡Atendiendo a los clientes del Día ${dayNum}! Mira quién compra en tu puesto...
            </div>
          ` : phase === 'report' && lastReport ? `
            <div class="ef-biz-bars-card">
              <h4 style="font-family:var(--font-game);margin:0 0 10px;color:var(--navy-dark);">
                📊 Corte de Caja — Día ${dayNum} (${lastReport.sold} de ${lastReport.made} vasos vendidos)
              </h4>
              <div class="ef-biz-bar-row">
                <span>💵 Ventas</span>
                <div class="ef-biz-bar-track"><div class="ef-biz-bar-fill" style="width:${Math.min(100, Math.round((lastReport.revenue / Math.max(1, lastReport.maxBar)) * 100))}%;background:#0284c7;"></div></div>
                <strong style="color:#0284c7;">+$${lastReport.revenue}</strong>
              </div>
              <div class="ef-biz-bar-row">
                <span>🍋 Costos</span>
                <div class="ef-biz-bar-track"><div class="ef-biz-bar-fill" style="width:${Math.min(100, Math.round((lastReport.cost / Math.max(1, lastReport.maxBar)) * 100))}%;background:#ef4444;"></div></div>
                <strong style="color:#dc2626;">-$${lastReport.cost}</strong>
              </div>
              <div class="ef-biz-bar-row" style="margin-bottom:4px;">
                <span>🌟 Ganancia</span>
                <div class="ef-biz-bar-track"><div class="ef-biz-bar-fill" style="width:${Math.min(100, Math.round((Math.max(0, lastReport.profit) / Math.max(1, lastReport.maxBar)) * 100))}%;background:#16a34a;"></div></div>
                <strong style="color:${lastReport.profit >= 0 ? '#15803d' : '#dc2626'};">${lastReport.profit >= 0 ? '+' : ''}$${lastReport.profit}</strong>
              </div>
              <p style="font-size:0.86rem;font-weight:800;color:var(--text-muted);margin:8px 0 0;">
                🐷 Pigcoin dice: ${lastReport.pigTip}
              </p>
            </div>
            <div style="text-align:center;">
              <button type="button" class="btn large pulse-anim" id="ef-biz-next-day">
                ${dayNum < 5 ? `Avanzar al Día ${dayNum + 1} ➔` : '🏆 Ver Resultado Final de la Semana'}
              </button>
            </div>
          ` : `
            <div style="text-align:center;padding:12px;">
              <div style="font-size:2.6rem;">🏆 ${drinkEmoji} 🪙</div>
              <h3 style="font-family:var(--font-game);color:var(--navy-dark);margin:4px 0;">¡Semana de Emprendimiento Terminada!</h3>
              <p style="font-size:0.96rem;font-weight:800;color:var(--text-muted);margin:0 0 14px;">
                Ganancia neta total de los 5 días: <strong style="color:#15803d;font-size:1.15rem;">$${totalProfit}</strong>
                ${lastReport?.realReward ? ` • ¡Recibiste +${lastReport.realReward} monedas reales en tu alcancía!` : ''}
              </p>
              <button type="button" class="btn large" id="ef-biz-replay">🔁 Jugar Otra Semana</button>
            </div>
          `}
        </div>
      `;

      // Bind sliders (live without losing drag? update labels & SVG!)
      const cSlider = document.getElementById('ef-biz-cups-slider');
      const pSlider = document.getElementById('ef-biz-price-slider');
      if (cSlider) {
        cSlider.onchange = (e) => { cupsToMake = Number(e.target.value) || 10; renderBiz(); };
        cSlider.oninput = (e) => {
          cupsToMake = Number(e.target.value) || 10;
          const live = document.getElementById('ef-biz-cups-live');
          if (live) live.textContent = String(cupsToMake);
        };
      }
      if (pSlider) {
        pSlider.onchange = (e) => { cupPrice = Number(e.target.value) || 8; renderBiz(); };
      }

      const openBtn = document.getElementById('ef-biz-open-btn');
      if (openBtn) openBtn.onclick = runDaySales;

      const nextBtn = document.getElementById('ef-biz-next-day');
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (dayNum < 5) {
            dayNum++;
            pickWeather();
            phase = 'prep';
            renderBiz();
          } else {
            const realReward = Math.max(8, Math.min(35, Math.round(Math.max(0, totalProfit) / 6)));
            if (window.AF.arcade?.saveBestScore) window.AF.arcade.saveBestScore('lemonade_biz', Math.max(0, totalProfit));
            if (window.AF.gameState) {
              window.AF.gameState.coins += realReward;
              window.AF.gameState.totalCoinsEarned += realReward;
              window.AF.economy?.recordTransaction?.('earned', realReward, `Minijuego Tu Primer Negocio (${drinkName})`);
              window.AF.saveSystem?.saveState?.();
              window.updateUI?.();
            }
            if (window.AF.economy?.launchConfetti) window.AF.economy.launchConfetti(60);
            lastReport = { realReward };
            phase = 'done';
            renderBiz();
          }
        };
      }

      const replayBtn = document.getElementById('ef-biz-replay');
      if (replayBtn) replayBtn.onclick = () => startFirstBusiness();
    }

    function runDaySales() {
      clearBizTimers();
      phase = 'selling';
      renderBiz();

      const cost = cupsToMake * CUP_COST;
      // Demanda real basada en clima + sensibilidad al precio
      let willing = weather.demand;
      if (cupPrice > weather.maxPrice) {
        willing = Math.max(1, Math.round(willing - (cupPrice - weather.maxPrice) * 3.2));
      } else if (cupPrice < weather.maxPrice - 2) {
        willing += 4;
      }
      const sold = Math.min(cupsToMake, Math.max(0, willing + Math.floor(Math.random() * 3 - 1)));
      const revenue = sold * cupPrice;
      const profit = revenue - cost;
      totalProfit += profit;

      let pigTip = '¡Excelente balance entre cantidad de vasos y precio justo!';
      if (profit <= 0) {
        pigTip = cupPrice > weather.maxPrice
          ? 'Tu precio estuvo un poco alto para este clima y varios clientes se fueron. ¡Prueba un precio más accesible!'
          : 'Preparaste demasiados vasos para un día tranquilo y sobraron ingredientes. ¡Ajusta la cantidad al clima!';
      } else if (sold === cupsToMake && willing > cupsToMake + 2) {
        pigTip = '¡Se acabó todo rapidísimo! En días así podrías preparar más vasos para ganar todavía más.';
      }

      const layer = document.getElementById('ef-biz-customers');
      const liveCupsEl = document.getElementById('ef-biz-cups-live');
      const avatars = ['🧒', '👧', '🧑', '👵', '👦', '👩'];
      const totalWalkers = 6;
      const buyers = Math.min(totalWalkers, Math.max(1, Math.round((sold / Math.max(1, cupsToMake)) * totalWalkers)));
      let remainingVisual = cupsToMake;

      for (let i = 0; i < totalWalkers; i++) {
        const t = setTimeout(() => {
          if (!layer) return;
          const didBuy = i < buyers && sold > 0;
          const walker = document.createElement('div');
          walker.className = 'ef-biz-walker';
          walker.innerHTML = `
            <span class="ef-biz-bubble ${didBuy ? 'bought' : 'skip'}">
              ${didBuy ? `😋 +$${cupPrice}` : (cupPrice > weather.maxPrice ? '😅 ¡Muy caro!' : '🌧️ Otro día')}
            </span>
            <span style="font-size:2.1rem;line-height:1;">${avatars[i % avatars.length]}</span>
          `;
          layer.appendChild(walker);
          if (didBuy) {
            remainingVisual = Math.max(cupsToMake - sold, remainingVisual - Math.ceil(sold / buyers));
            if (liveCupsEl) liveCupsEl.textContent = String(remainingVisual);
            window.AF.audio?.playTone?.(740 + i * 55, 55, 'sine', 0.1);
          }
          setTimeout(() => walker.remove(), 2450);
        }, i * 380);
        bizTimers.push(t);
      }

      const endT = setTimeout(() => {
        lastReport = {
          made: cupsToMake,
          sold,
          revenue,
          cost,
          profit,
          maxBar: Math.max(revenue, cost, Math.abs(profit), 20),
          pigTip
        };
        phase = 'report';
        if (profit > 0) window.AF.audio?.playCorrect?.();
        else window.AF.audio?.playTone?.(340, 140, 'triangle', 0.12);
        renderBiz();
      }, totalWalkers * 380 + 1350);
      bizTimers.push(endT);
    }

    renderBiz();
  }

  function stopBizAndBack() {
    clearBizTimers();
    if (window.AF.arcade?.renderArcadeHub) window.AF.arcade.renderArcadeHub();
  }

  // ============================================================================
  // 3. MODO RACHA EN LLAMAS DURANTE LOS NIVELES
  // ============================================================================
  function updateGameStreakFire() {
    const streak = Number(window.AF.gameState?.streak) || 0;
    const area = document.getElementById('game-area');
    const row = document.getElementById('game-top-companion-row');
    if (area) {
      area.classList.toggle('ef-streak-fire-glow', streak >= 3 && streak < 5);
      area.classList.toggle('ef-streak-epic-glow', streak >= 5);
    }
    if (!row) return;

    let badge = document.getElementById('ef-live-combo-badge');
    if (streak >= 3) {
      if (!badge) {
        badge = document.createElement('span');
        badge.id = 'ef-live-combo-badge';
        row.insertBefore(badge, row.firstChild);
      }
      const isEpic = streak >= 5;
      badge.className = `ef-combo-badge ${isEpic ? 'tier-epic' : ''}`;
      badge.textContent = streak >= 8
        ? `👑 ¡MAESTRO x${streak}!`
        : isEpic
          ? `⚡ ¡IMPARABLE x${streak}!`
          : `🔥 ¡RACHA x${streak}!`;
    } else if (badge) {
      badge.remove();
    }
  }

  // ============================================================================
  // 4. GENERADOR DE POSTALES PNG ("TOMAR FOTO" EN MI PLAZA Y MI GUARIDA)
  // ============================================================================
  function loadImgPromise(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function capturePostcard(mode = 'plaza') {
    // Flash visual + sonido de cámara
    const flash = document.createElement('div');
    flash.className = 'ef-camera-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 450);

    if (window.AF.audio?.playTone) {
      window.AF.audio.playTone(1200, 45, 'triangle', 0.14);
      setTimeout(() => window.AF.audio.playTone(880, 75, 'sine', 0.12), 55);
    }

    const state = window.AF.gameState || {};
    const player = window.AF.playerName || state.playerName || 'Aventurero';
    const petKey = state.pet?.activePet || 'pig';
    const petInfo = window.AF.inventory?.petMetadata?.[petKey] || { name: 'Pigcoin', icon: 'assets/mascots/pig.svg' };
    const isDark = document.body.classList.contains('dark-theme');

    const W = 1200, H = 720;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Marco blanco estilo Postal coleccionable
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    // Área ilustrada interna
    const ix = 42, iy = 96, iw = W - 84, ih = 510;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ix, iy, iw, ih);
    ctx.clip();

    if (mode === 'plaza') {
      // Cielo + Colinas + Parque + Glorieta
      const sky = ctx.createLinearGradient(0, iy, 0, iy + 200);
      sky.addColorStop(0, isDark ? '#0f172a' : '#0284c7');
      sky.addColorStop(1, isDark ? '#1e3a8a' : '#bae6fd');
      ctx.fillStyle = sky;
      ctx.fillRect(ix, iy, iw, 200);

      // Sol o Luna
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(ix + iw - 110, iy + 62, 32, 0, Math.PI * 2);
      ctx.fill();

      // Césped
      const lawn = ctx.createLinearGradient(0, iy + 185, 0, iy + ih);
      lawn.addColorStop(0, isDark ? '#15803d' : '#86efac');
      lawn.addColorStop(1, isDark ? '#14532d' : '#22c55e');
      ctx.fillStyle = lawn;
      ctx.fillRect(ix, iy + 185, iw, ih - 185);

      // Caminos y Glorieta central
      ctx.strokeStyle = isDark ? '#64748b' : '#f1f5f9';
      ctx.lineWidth = 44;
      ctx.beginPath();
      ctx.moveTo(ix + 80, iy + 220); ctx.lineTo(ix + iw - 80, iy + ih - 50);
      ctx.moveTo(ix + iw - 80, iy + 220); ctx.lineTo(ix + 80, iy + ih - 50);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#475569' : '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ix + iw / 2, iy + 300, 175, 88, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Dibujar los 8 objetos colocados en Mi Plaza
      const placed = state.inventory?.placedDecorations || [];
      const decorMeta = window.AF.inventory?.decorMetadata || {};
      const coords = [
        [0.14, 0.42], [0.35, 0.36], [0.65, 0.36], [0.86, 0.42],
        [0.15, 0.74], [0.35, 0.79], [0.65, 0.79], [0.85, 0.74]
      ];
      for (let i = 0; i < 8; i++) {
        const key = placed[i];
        if (!key || !decorMeta[key]) continue;
        const img = await loadImgPromise(decorMeta[key].icon);
        if (img) {
          const px = ix + iw * coords[i][0];
          const py = iy + ih * coords[i][1];
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.beginPath();
          ctx.ellipse(px, py + 44, 42, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.drawImage(img, px - 54, py - 58, 108, 108);
        }
      }

      // Mascota en el centro
      const petImg = await loadImgPromise(petInfo.icon);
      if (petImg) {
        ctx.fillStyle = 'rgba(0,0,0,0.24)';
        ctx.beginPath();
        ctx.ellipse(ix + iw / 2, iy + 334, 48, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.drawImage(petImg, ix + iw / 2 - 64, iy + 218, 128, 128);
      }
    } else {
      // Postal de La Guarida de tu Mascota
      const wall = ctx.createLinearGradient(0, iy, 0, iy + 340);
      wall.addColorStop(0, isDark ? '#1e293b' : '#e0f2fe');
      wall.addColorStop(1, isDark ? '#0f172a' : '#bae6fd');
      ctx.fillStyle = wall;
      ctx.fillRect(ix, iy, iw, 355);

      ctx.fillStyle = isDark ? '#3b2516' : '#d97706';
      ctx.fillRect(ix, iy + 355, iw, ih - 355);

      // Ventana
      ctx.fillStyle = isDark ? '#0f172a' : '#38bdf8';
      ctx.fillRect(ix + iw / 2 - 110, iy + 38, 220, 150);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 8;
      ctx.strokeRect(ix + iw / 2 - 110, iy + 38, 220, 150);

      // Alfombra y Mascota grande
      ctx.fillStyle = 'rgba(250,204,21,0.35)';
      ctx.beginPath();
      ctx.ellipse(ix + iw / 2, iy + 430, 190, 38, 0, 0, Math.PI * 2);
      ctx.fill();

      const petImg = await loadImgPromise(petInfo.icon);
      if (petImg) {
        ctx.drawImage(petImg, ix + iw / 2 - 96, iy + 245, 192, 192);
      }
    }
    ctx.restore();

    // Borde de la foto
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 4;
    ctx.strokeRect(ix, iy, iw, ih);

    // Encabezado de Postal
    ctx.fillStyle = '#0b2545';
    ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    const title = mode === 'plaza'
      ? `🏛️ La Plaza Personal de ${player}`
      : `🏠 La Guarida de ${petInfo.name} (${player})`;
    ctx.fillText(title, 44, 68);

    // Sello dorado derecho
    ctx.fillStyle = '#ea580c';
    ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('AVENTURA FINANCIERA • PIGCOIN', W - 44, 66);

    // Pie de Postal con estadísticas reales
    const totalCoins = (state.coins || 0) + (state.pigcoinBank?.balance || 0);
    const doneIslands = (state.completedLevels || []).length;
    const cardsOwned = state.cards?.owned?.length || 0;
    const dateStr = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`💰 Ahorro Total: $${totalCoins}   •   🏝️ ${doneIslands}/35 Islas   •   🃏 ${cardsOwned}/36 Cartas`, 44, H - 46);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748b';
    ctx.fillText(dateStr, W - 44, H - 46);

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = mode === 'plaza'
        ? `Postal_Mi_Plaza_${player.replace(/\s+/g, '_')}.png`
        : `Postal_Guarida_${petInfo.name.replace(/\s+/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert('No se pudo exportar la postal PNG en este navegador.');
    }
  }

  // ============================================================================
  // 5. CINEMÁTICA PANORÁMICA DE PIGCOIN NAVEGANDO HACIA UN NUEVO MUNDO
  // ============================================================================
  let cinTimers = [];

  function clearCinTimers() {
    cinTimers.forEach(t => clearTimeout(t));
    cinTimers = [];
  }

  function playWorldVoyageCinematic(worldId, onArrive) {
    clearCinTimers();
    document.querySelectorAll('#ef-voyage-cinematic').forEach(el => el.remove());

    const wId = Math.max(1, Math.min(5, Number(worldId) || 1));
    const wm = window.AF.worldManager;
    const world = wm?.worldsData?.[wId] || { id: wId, title: `Mundo ${wId}`, subtitle: 'Nueva Región Financiera', hostChar: 'pig' };

    const mentorMap = {
      1: { name: 'Pigcoin',              avatar: 'assets/mascots/pig.svg',              skyTop: '#0284c7', skyBot: '#fef3c7', seaA: '#0ea5e9', seaB: '#0369a1', sun: '#fde047', stars: false, desc: 'El Archipiélago Original brilla en el horizonte con sus 11 islas del ahorro.' },
      2: { name: 'Doña Clara',           avatar: 'assets/characters/clara-merchant.svg', skyTop: '#ea580c', skyBot: '#fde68a', seaA: '#0284c7', seaB: '#075985', sun: '#fef08a', stars: false, desc: 'Los coloridos mercados de la Isla del Comercio abren sus puertos para ti.' },
      3: { name: 'Don Mateo',            avatar: 'assets/characters/mateo-banker.svg',   skyTop: '#312e81', skyBot: '#38bdf8', seaA: '#0284c7', seaB: '#0f2544', sun: '#fef9c3', stars: true,  desc: 'Las torres doradas de la Ciudad del Ahorro te esperan con grandes metas.' },
      4: { name: 'Jorge el Inventor',      avatar: 'assets/characters/lucas-inventor.svg', skyTop: '#0f766e', skyBot: '#a7f3d0', seaA: '#0ea5e9', seaB: '#0f766e', sun: '#fde047', stars: false, desc: 'Los molinos y talleres del Puerto de las Oportunidades giran a todo vapor.' },
      5: { name: 'Licenciada María Paula', avatar: 'assets/characters/sofia-architect.svg',skyTop: '#020617', skyBot: '#1e3a8a', seaA: '#0369a1', seaB: '#0b1120', sun: '#fef08a', stars: true,  desc: 'Las luces de la Metrópolis Financiera anuncian la gran cumbre del Titán.' }
    };
    const cfg = mentorMap[wId] || mentorMap[1];

    // Vela personalizada del barquito elegida por el jugador en la Bienvenida
    const sailColors = {
      orange: { main: '#f97316', trim: '#fde047' },
      blue:   { main: '#0284c7', trim: '#7dd3fc' },
      green:  { main: '#16a34a', trim: '#86efac' },
      gold:   { main: '#eab308', trim: '#fef08a' }
    };
    const sail = sailColors[window.AF.gameState?.boatColor || 'orange'] || sailColors.orange;
    const activePetKey = window.AF.gameState?.pet?.activePet || 'pig';
    const buddyIcon = activePetKey !== 'pig' ? (window.AF.inventory?.petMetadata?.[activePetKey]?.icon || null) : null;

    // Silueta arquitectónica única para cada mundo en la isla de destino
    const landmarkSvg = wId === 2 ? `
      <path d="M 650 302 L 668 274 L 748 274 L 766 302 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      <rect x="668" y="302" width="80" height="44" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <rect x="782" y="256" width="56" height="90" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <polygon points="776,256 810,224 844,256" fill="#ea580c"/>
    ` : wId === 3 ? `
      <rect x="668" y="248" width="96" height="96" rx="6" fill="#e0e7ff" stroke="#4338ca" stroke-width="2.5"/>
      <polygon points="658,248 716,210 774,248" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <circle cx="716" cy="234" r="10" fill="#fef08a"/>
      <rect x="786" y="266" width="52" height="78" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
    ` : wId === 4 ? `
      <polygon points="696,342 706,250 722,250 732,342" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
      <g stroke="#0284c7" stroke-width="6" stroke-linecap="round">
        <line x1="714" y1="252" x2="714" y2="210"/><line x1="714" y1="252" x2="752" y2="274"/><line x1="714" y1="252" x2="676" y2="274"/>
      </g>
      <circle cx="714" cy="252" r="8" fill="#facc15"/>
      <rect x="772" y="270" width="76" height="72" rx="6" fill="#fef3c7" stroke="#0f766e" stroke-width="2"/>
    ` : wId === 5 ? `
      <rect x="656" y="220" width="44" height="126" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <rect x="712" y="182" width="58" height="164" rx="6" fill="#0f172a" stroke="#facc15" stroke-width="2.5"/>
      <rect x="782" y="236" width="48" height="110" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
      <g fill="#fde047">
        <rect x="724" y="200" width="10" height="10"/><rect x="744" y="200" width="10" height="10"/>
        <rect x="724" y="222" width="10" height="10"/><rect x="744" y="222" width="10" height="10"/>
        <rect x="724" y="244" width="10" height="10"/><rect x="744" y="244" width="10" height="10"/>
        <rect x="668" y="242" width="8" height="8"/><rect x="684" y="242" width="8" height="8"/>
        <rect x="794" y="256" width="8" height="8"/><rect x="810" y="256" width="8" height="8"/>
      </g>
      <polygon points="741,156 746,182 736,182" fill="#facc15"/>
    ` : `
      <polygon points="736,342 742,232 764,232 770,342" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="740" y="266" width="26" height="18" fill="#ef4444"/>
      <rect x="743" y="218" width="20" height="14" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="736,218 753,198 770,218" fill="#dc2626"/>
      <polygon points="743,225 560,164 560,244" fill="#fef08a" opacity="0.28"/>
    `;

    const overlay = document.createElement('div');
    overlay.id = 'ef-voyage-cinematic';
    overlay.className = 'cin-theater-overlay';
    overlay.innerHTML = `
      <div class="cin-letterbox-frame">
        <div class="cin-bar-top">
          <span class="cin-route-tag">🧭 RUMBO A MUNDO ${wId} • ${world.title.toUpperCase()}</span>
          <button type="button" class="btn small btn-outline-soft" id="cin-skip-btn" style="padding:4px 12px;font-size:0.78rem;">
            Saltar ⏭️
          </button>
        </div>

        <div class="cin-viewport">
          <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" class="cin-ocean-svg" aria-hidden="true">
            <defs>
              <linearGradient id="cinSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${cfg.skyTop}"/>
                <stop offset="100%" stop-color="${cfg.skyBot}"/>
              </linearGradient>
            </defs>

            <!-- Cielo cinematográfico -->
            <rect width="960" height="360" fill="url(#cinSkyG)"/>

            ${cfg.stars ? `
              <g fill="#ffffff" opacity="0.85">
                <circle cx="90" cy="64" r="2.5"/><circle cx="210" cy="42" r="2"/><circle cx="340" cy="82" r="2.5"/>
                <circle cx="490" cy="48" r="2"/><circle cx="640" cy="70" r="2.5"/><circle cx="840" cy="54" r="3"/>
              </g>
            ` : ''}

            <!-- Sol / Luna radiante -->
            <circle cx="790" cy="96" r="42" fill="${cfg.sun}" opacity="0.92"/>
            <circle cx="790" cy="96" r="68" fill="${cfg.sun}" opacity="0.25"/>

            <!-- Nubes suaves -->
            <g fill="#ffffff" opacity="${cfg.stars ? '0.2' : '0.78'}">
              <ellipse cx="180" cy="92" rx="68" ry="20"/><ellipse cx="220" cy="82" rx="42" ry="18"/>
              <ellipse cx="520" cy="78" rx="76" ry="20"/><ellipse cx="565" cy="68" rx="44" ry="18"/>
            </g>

            <!-- Gaviotas cruzando el cielo -->
            <g class="cin-seagulls" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round">
              <path d="M 80 120 Q 92 104 104 120 Q 116 104 128 120"/>
              <path d="M 150 144 Q 160 132 170 144 Q 180 132 190 144" stroke-width="2.4"/>
            </g>

            <!-- Isla de Destino acercándose progresivamente -->
            <g class="cin-destination-island">
              <path d="M 590 364 Q 685 278 790 294 Q 885 272 970 364 Z" fill="#16a34a"/>
              <path d="M 615 364 Q 720 308 825 320 Q 905 304 970 364 Z" fill="#22c55e"/>
              ${landmarkSvg}
              <!-- Muelle y Mentor dando la bienvenida en la orilla -->
              <rect x="612" y="336" width="76" height="10" rx="3" fill="#92400e"/>
              <image href="${cfg.avatar}" x="626" y="274" width="62" height="62"/>
            </g>

            <!-- Ola Trasera -->
            <path class="cin-wave-back" d="M -80 344 Q 0 326 80 344 T 240 344 T 400 344 T 560 344 T 720 344 T 880 344 T 1040 344 T 1200 344 L 1200 540 L -80 540 Z" fill="${cfg.seaA}" opacity="0.86"/>

            <!-- Barquito de Pigcoin navegando de izquierda a derecha -->
            <g class="cin-ship-voyage">
              <g class="cin-ship-rock-inner">
                <!-- Estela de espuma brillante -->
                <ellipse cx="148" cy="396" rx="54" ry="8" fill="#ffffff" opacity="0.45"/>
                <circle cx="96" cy="398" r="5" fill="#ffffff" opacity="0.5"/>
                <circle cx="76" cy="402" r="3.5" fill="#ffffff" opacity="0.38"/>

                <!-- Mástil y velas con color elegido -->
                <line x1="256" y1="210" x2="256" y2="362" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
                <polygon points="260,214 358,334 260,334" fill="${sail.main}" stroke="#ffffff" stroke-width="2.5"/>
                <polygon points="252,232 184,334 252,334" fill="${sail.trim}" stroke="#ffffff" stroke-width="2.5"/>
                <polygon points="256,204 294,215 256,226" fill="#fde047"/>

                <!-- Pigcoin (y tu mascota compañera si es distinta) en cubierta -->
                <image href="assets/mascots/pig.svg" x="178" y="294" width="72" height="72"/>
                ${buddyIcon ? `<image href="${buddyIcon}" x="268" y="302" width="58" height="58"/>` : ''}

                <!-- Casco del barco -->
                <path d="M 156 350 L 358 350 L 332 396 L 182 396 Z" fill="#b45309" stroke="#78350f" stroke-width="3"/>
                <line x1="166" y1="368" x2="348" y2="368" stroke="${sail.trim}" stroke-width="5"/>
                <circle cx="218" cy="380" r="5.5" fill="#fef08a"/><circle cx="262" cy="380" r="5.5" fill="#fef08a"/><circle cx="306" cy="380" r="5.5" fill="#fef08a"/>
              </g>
            </g>

            <!-- Olas Media y Frontal (Paralaje Real) -->
            <path class="cin-wave-mid" d="M -80 398 Q 0 380 80 398 T 240 398 T 400 398 T 560 398 T 720 398 T 880 398 T 1040 398 T 1200 398 L 1200 540 L -80 540 Z" fill="${cfg.seaB}" opacity="0.9"/>
            <path class="cin-wave-front" d="M -80 444 Q 0 426 80 444 T 240 444 T 400 444 T 560 444 T 720 444 T 880 444 T 1040 444 T 1200 444 L 1200 540 L -80 540 Z" fill="#0c4a6e" opacity="0.92"/>
          </svg>

          <!-- Cartel Triunfal de Llegada (Acto 3) -->
          <div class="cin-arrival-overlay" id="cin-arrival-overlay">
            <div class="cin-arrival-card">
              <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:8px;">
                <img src="assets/mascots/pig.svg" alt="Pigcoin" width="60" height="60">
                <span style="font-size:1.6rem;">⛵✨</span>
                <img src="${cfg.avatar}" alt="${cfg.name}" width="64" height="64">
              </div>
              <span class="badge-pill" style="background:rgba(250,204,21,0.22);color:#fef08a;border:1.5px solid #facc15;">
                ⛵ DESTINO ALCANZADO • MUNDO ${wId}
              </span>
              <h3 style="font-family:var(--font-game);color:#ffffff;font-size:1.65rem;margin:8px 0 6px;">
                ¡Bienvenido a ${world.title}!
              </h3>
              <p style="color:#cbd5e1;font-size:0.94rem;margin:0 0 16px;line-height:1.45;">
                ${cfg.name} te recibe en el puerto: “${cfg.desc}”
              </p>
              <button type="button" class="btn large pulse-anim" id="cin-land-btn"
                      style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;">
                ⛵ ¡Desembarcar en ${world.title}!
              </button>
            </div>
          </div>
        </div>

        <div class="cin-progress-bar">
          <div class="cin-progress-fill" id="cin-progress-fill"></div>
        </div>

        <div class="cin-bar-bottom">
          <div class="cin-caption-text" id="cin-caption-text">
            ⛵ Pigcoin iza las velas y zarpa hacia un nuevo horizonte...
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    function finishCinematic() {
      clearCinTimers();
      overlay.remove();
      if (typeof onArrive === 'function') onArrive();
    }

    const skipBtn = overlay.querySelector('#cin-skip-btn');
    const landBtn = overlay.querySelector('#cin-land-btn');
    if (skipBtn) skipBtn.onclick = finishCinematic;
    if (landBtn) landBtn.onclick = finishCinematic;

    // Banda sonora corta de aventura marítima
    if (window.AF.audio?.playTone) {
      const notes = [392.0, 523.25, 659.25, 783.99];
      notes.forEach((f, idx) => {
        cinTimers.push(setTimeout(() => window.AF.audio.playTone(f, 150, 'triangle', 0.14), idx * 180));
      });
    }

    // Iniciar barra de progreso de la escena
    requestAnimationFrame(() => {
      const fill = document.getElementById('cin-progress-fill');
      if (fill) fill.style.width = '100%';
    });

    // Acto 2: Tierra a la vista (2.5s)
    cinTimers.push(setTimeout(() => {
      const cap = document.getElementById('cin-caption-text');
      if (cap) cap.textContent = `🧭 ¡Tierra a la vista! ${cfg.name} nos espera en ${world.title}...`;
      if (window.AF.audio?.playTone) {
        window.AF.audio.playTone(587.33, 120, 'sine', 0.15);
        setTimeout(() => window.AF.audio.playTone(880, 180, 'triangle', 0.16), 130);
      }
    }, 2500));

    // Acto 3: Llegada triunfal (5.2s)
    cinTimers.push(setTimeout(() => {
      const cap = document.getElementById('cin-caption-text');
      if (cap) cap.textContent = `🎉 ¡Llegamos a Mundo ${wId}: ${world.title}!`;
      const arr = document.getElementById('cin-arrival-overlay');
      if (arr) arr.classList.add('is-visible');
      if (window.AF.audio?.playFanfare) window.AF.audio.playFanfare();
      if (window.AF.economy?.launchConfetti) window.AF.economy.launchConfetti(75);
    }, 5200));
  }

  // Exponer en AF y registrar el minijuego dentro de AF.arcade
  window.AF.extraFeatures = {
    openDailyChestModal,
    claimDailyReward,
    refreshDailyButtonBadge,
    startFirstBusiness,
    stopBizAndBack,
    clearBizTimers,
    updateGameStreakFire,
    capturePostcard,
    playWorldVoyageCinematic
  };

  function registerArcadeExtension() {
    window.AF.arcade = window.AF.arcade || {};
    window.AF.arcade.startFirstBusiness = startFirstBusiness;
    refreshDailyButtonBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', registerArcadeExtension);
  } else {
    registerArcadeExtension();
  }
})();
