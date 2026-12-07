/**
 * ==============================================================================
 * AVENTURA FINANCIERA — EL VIAJE DEL DINERO EN EL TIEMPO (PASO A PASO ANIMADO)
 * ==============================================================================
 * 4 escenas limpias y sin saturación, guiadas por Pigcoin con animaciones SVG:
 *  Paso 1: 🎈 ¿Por qué suben los precios? (Inflación con animación en vivo)
 *  Paso 2: 🌱 El Árbol de Monedas (Interés Compuesto regando tu ahorro)
 *  Paso 3: 📈 Carrera en el Tiempo (Deslizador fluido + Gráfica SVG animada)
 *  Paso 4: 🎯 Mini-Reto de Pigcoin (1 pregunta a la vez, +60 monedas reales)
 */

window.AF = window.AF || {};

(function() {
  let currentStep = 1;       // 1..4
  let lastRenderedStep = 0;  // Para animar la entrada solo al cambiar de paso
  let step1Years = 0;        // 0..10 en Escena 1 (Inflación)
  let step2Years = 0;        // 0..10 en Escena 2 (Árbol de ahorro)
  let justWatered = false;   // Activa animación de gotitas de agua al regar
  let simYear = 0;           // 0..10 en Escena 3 (Carrera en el tiempo)
  let simPrincipal = 100;

  const GROWTH_RATE = 0.10;
  const INFLATION_RATE = 0.06;
  const BASE_PRICE = 10;

  let quizIdx = 0;
  let quizMood = 'happy';
  let step1Timer = null;
  let growTimer = null;
  let playTimer = null;

  function stopTimeMovie() {
    if (step1Timer) { clearInterval(step1Timer); step1Timer = null; }
    if (growTimer) { clearInterval(growTimer); growTimer = null; }
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
  }

  function calcStats(year, principal) {
    const itemPrice = BASE_PRICE * Math.pow(1 + INFLATION_RATE, year);
    const compoundMoney = Math.round(principal * Math.pow(1 + GROWTH_RATE, year));
    const realValueIdle = Math.round(principal / Math.pow(1 + INFLATION_RATE, year));
    const initialItems = Math.floor(principal / BASE_PRICE);
    const idleItems = Math.max(1, Math.floor(principal / itemPrice));
    const growthItems = Math.floor(compoundMoney / itemPrice);
    return {
      itemPriceRounded: Math.round(itemPrice),
      compoundMoney,
      realValueIdle,
      initialItems,
      idleItems,
      growthItems,
      lostItems: Math.max(0, initialItems - idleItems),
      gainedItems: Math.max(0, growthItems - initialItems),
      extraCoins: Math.max(0, compoundMoney - principal)
    };
  }

  function speakPigLine(text) {
    if (window.AF.audio?.speakText) {
      window.AF.audio.speakText(text);
    }
  }

  // Barra superior limpia de 4 pasos
  function buildStepperHeader() {
    const steps = [
      { n: 1, icon: '🎈', label: '1. Precios' },
      { n: 2, icon: '🌱', label: '2. Ahorro' },
      { n: 3, icon: '📈', label: '3. Tiempo' },
      { n: 4, icon: '🎯', label: '4. Reto' }
    ];
    return `
      <div class="tl-stepper-bar" role="tablist" aria-label="Pasos del Viaje del Dinero">
        ${steps.map(s => {
          const isCur = s.n === currentStep;
          const isDone = s.n < currentStep;
          return `
            <button type="button"
                    class="tl-step-chip ${isCur ? 'active' : ''} ${isDone ? 'done' : ''}"
                    onclick="window.AF.timeLab.goToStep(${s.n})"
                    aria-selected="${isCur}">
              <span class="tl-step-ico">${isDone ? '✅' : s.icon}</span>
              <span>${s.label}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  // Pigcoin narrador animado con globo de diálogo claro
  function buildPigDialogue(line, mood = 'happy', idPrefix = '') {
    const safeSpeak = line.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const animClass = mood === 'wow'
      ? 'tl-pig-wow'
      : mood === 'celebrate'
        ? 'tl-pig-celebrate'
        : mood === 'water'
          ? 'tl-pig-water'
          : 'tl-pig-bounce';
    const badgeEmoji = mood === 'wow' ? '😮' : mood === 'celebrate' ? '🌟' : mood === 'water' ? '💧' : '✨';

    return `
      <div class="tl-pig-narrator-box">
        <div class="tl-pig-avatar-stage ${animClass}" ${idPrefix ? `id="${idPrefix}-avatar"` : ''}>
          <img src="assets/mascots/pig.svg" alt="Pigcoin explicando" width="72" height="72" class="tl-pig-img">
          <span class="tl-pig-shadow" aria-hidden="true"></span>
          <span class="tl-pig-sparkle" ${idPrefix ? `id="${idPrefix}-sparkle"` : ''}>${badgeEmoji}</span>
        </div>
        <div class="tl-pig-speech-bubble">
          <div class="tl-pig-name-tag">🐷 Pigcoin te cuenta:</div>
          <p ${idPrefix ? `id="${idPrefix}-text"` : ''}>${line}</p>
        </div>
        <button type="button" class="btn small tl-speak-btn" ${idPrefix ? `id="${idPrefix}-speak"` : ''}
                onclick="window.AF.timeLab.speak('${safeSpeak}')" title="Escuchar a Pigcoin" aria-label="Escuchar a Pigcoin">
          🔊
        </button>
      </div>
    `;
  }

  // ============================================================================
  // ESCENA 1: 🎈 ¿POR QUÉ SUBEN LOS PRECIOS? (INFLACIÓN ANIMADA CON PIGCOIN)
  // ============================================================================
  function renderStep1(isRural, enterCls) {
    const emoji = isRural ? '🌽' : '🍎';
    const sing = isRural ? 'elote' : 'manzana';
    const plural = isRural ? 'elotes' : 'manzanas';
    const st = calcStats(step1Years, 100);

    let pigText = `¡Hola! Hoy tengo $100 y cada ${sing} cuesta $10, así que me alcanzan para 10 ${plural}. ¡Presiona "Ver Animación" para viajar al futuro!`;
    let pigMood = 'happy';
    if (step1Years > 0 && step1Years < 10) {
      pigText = `¡Mira! En el Año ${step1Years}, cada ${sing} ya subió a $${st.itemPriceRounded}. Mi billete sigue diciendo $100, ¡pero ya solo compro ${st.idleItems} ${plural}!`;
      pigMood = 'wow';
    } else if (step1Years >= 10) {
      pigText = `¡Woooow! En 10 años cada ${sing} cuesta $${st.itemPriceRounded}. ¡Los globos se llevaron ${st.lostItems} ${plural}! A esa subida de precios se le llama Inflación.`;
      pigMood = 'wow';
    }

    const shelfItems = Array.from({ length: 10 }, (_, i) => {
      const lost = i >= st.idleItems;
      return `
        <div class="tl-market-item ${lost ? 'is-floating-away' : 'is-kept'}" style="--item-delay:${(i * 0.05).toFixed(2)}s;">
          ${lost ? '<span class="tl-mini-balloon" aria-hidden="true">🎈</span>' : ''}
          <span class="tl-item-emoji">${emoji}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="tl-scene-card ${enterCls}">
        <div class="tl-scene-badge tl-badge-red">Paso 1 de 4 • 🎈 Inflación (cuando suben los precios)</div>
        <h3 class="tl-scene-title">¿Qué pasa si dejas tu dinero quieto?</h3>

        ${buildPigDialogue(pigText, pigMood)}

        <!-- Escenario animado del puesto -->
        <div class="tl-visual-stage tl-stage-inflation">
          <div class="tl-stage-top-strip">
            <span class="tl-pill-tag">💵 Tu billete: <strong>$100</strong></span>
            <span class="tl-pill-tag tl-pill-price ${step1Years > 0 ? 'price-up' : ''}">
              🏷️ 1 ${sing}: <strong>$${st.itemPriceRounded}</strong>
            </span>
            <span class="tl-pill-tag tl-pill-year">⏱️ ${step1Years === 0 ? 'HOY (Año 0)' : `Año ${step1Years}`}</span>
          </div>

          <!-- Puesto de madera con toldo animado -->
          <div class="tl-stall-awning" aria-hidden="true"></div>
          <div class="tl-market-shelf">
            ${shelfItems}
          </div>
          <div class="tl-stall-counter">
            <span>🧺 En tu canasta caben:</span>
            <strong class="${step1Years > 0 ? 'tl-txt-red' : 'tl-txt-green'}">${st.idleItems} de 10 ${plural}</strong>
          </div>

          <div class="tl-stage-caption">
            ${step1Years === 0
              ? `✅ Hoy tus $100 te alcanzan para las <strong>10 ${plural}</strong> completas.`
              : `🎈 Con los mismos $100 ahora compras <strong class="tl-txt-red">${st.idleItems} ${plural}</strong> (${st.lostItems} se fueron con la subida de precios).`}
          </div>
        </div>

        <div class="tl-action-pills">
          <button type="button" class="btn large ${step1Timer ? '' : 'pulse-anim'}" onclick="window.AF.timeLab.playStep1Anim()"
                  style="background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;">
            ${step1Timer ? '⏸️ Pausar Animación' : '🎬 Ver Animación (0 → 10 años)'}
          </button>
          <button type="button" class="btn small ${step1Years === 0 ? 'tl-pill-active' : 'btn-outline-soft'}" onclick="window.AF.timeLab.setStep1Year(0)">
            📅 Hoy
          </button>
          <button type="button" class="btn small ${step1Years === 5 ? 'tl-pill-active' : 'btn-outline-soft'}" onclick="window.AF.timeLab.setStep1Year(5)">
            ⏩ Año 5
          </button>
          <button type="button" class="btn small ${step1Years === 10 ? 'tl-pill-active' : 'btn-outline-soft'}" onclick="window.AF.timeLab.setStep1Year(10)">
            🎈 Año 10
          </button>
        </div>

        <div class="tl-nav-footer">
          <span></span>
          <button type="button" class="btn large" onclick="window.AF.timeLab.goToStep(2)">
            Siguiente: ¡El truco de Pigcoin! 🌱 ➔
          </button>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // ESCENA 2: 🌱 EL ÁRBOL DE MONEDAS (INTERÉS COMPUESTO ANIMADO)
  // ============================================================================
  function buildGrowingTreeSvg(year, showWaterDrops) {
    const p = year / 10;
    const trunkH = 20 + p * 64;
    const trunkW = 8 + p * 12;
    const r = 15 + p * 42;
    const cy = 154 - trunkH;
    const coins = Math.min(10, Math.floor(p * 10.6));
    const coords = [
      [150, cy - r * 0.42], [150 - r * 0.56, cy - r * 0.05], [150 + r * 0.56, cy - r * 0.05],
      [150 - r * 0.32, cy + r * 0.28], [150 + r * 0.32, cy + r * 0.28],
      [150 - r * 0.72, cy + r * 0.14], [150 + r * 0.72, cy + r * 0.14],
      [150 - r * 0.25, cy - r * 0.62], [150 + r * 0.25, cy - r * 0.62], [150, cy + r * 0.04]
    ];

    let coinSvg = '';
    for (let i = 0; i < coins; i++) {
      const [cx, y] = coords[i];
      coinSvg += `
        <g class="tl-tree-coin-pop" style="animation-delay:${(i * 0.04).toFixed(2)}s;">
          <circle cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" r="8.5" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <text x="${cx.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#92400e">$</text>
        </g>
      `;
    }

    const dropsSvg = showWaterDrops ? `
      <g class="tl-water-drops-group">
        <path d="M 122 52 Q 126 60 122 65 Q 118 60 122 52 Z" fill="#38bdf8" class="tl-water-drop" style="animation-delay:0s;"/>
        <path d="M 148 44 Q 152 52 148 57 Q 144 52 148 44 Z" fill="#0ea5e9" class="tl-water-drop" style="animation-delay:0.1s;"/>
        <path d="M 174 54 Q 178 62 174 67 Q 170 62 174 54 Z" fill="#38bdf8" class="tl-water-drop" style="animation-delay:0.18s;"/>
        <path d="M 136 62 Q 140 70 136 75 Q 132 70 136 62 Z" fill="#7dd3fc" class="tl-water-drop" style="animation-delay:0.06s;"/>
        <path d="M 162 60 Q 166 68 162 73 Q 158 68 162 60 Z" fill="#0284c7" class="tl-water-drop" style="animation-delay:0.14s;"/>
      </g>
    ` : '';

    return `
      <svg viewBox="0 0 300 180" class="tl-tree-svg" aria-hidden="true">
        <defs>
          <linearGradient id="tlTreeCanopy" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#4ade80"/>
            <stop offset="100%" stop-color="#15803d"/>
          </linearGradient>
        </defs>

        <!-- Nubes suavecitas flotando -->
        <g class="tl-cloud-drift" opacity="0.72">
          <ellipse cx="52" cy="34" rx="22" ry="10" fill="#ffffff"/>
          <ellipse cx="66" cy="31" rx="16" ry="9" fill="#ffffff"/>
          <ellipse cx="40" cy="36" rx="14" ry="8" fill="#ffffff"/>
        </g>

        <!-- Sol alegre con rayos que giran -->
        <g transform="translate(256, 32)">
          <g class="tl-sun-spin">
            <line x1="0" y1="-25" x2="0" y2="-19" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="0" y1="19" x2="0" y2="25" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="-25" y1="0" x2="-19" y2="0" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="19" y1="0" x2="25" y2="0" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
            <line x1="-17" y1="-17" x2="-13" y2="-13" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="13" y1="13" x2="17" y2="17" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="17" y1="-17" x2="13" y2="-13" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="-13" y1="13" x2="-17" y2="17" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <circle cx="0" cy="0" r="14" fill="#fde047"/>
        </g>

        <!-- Suelo verde y tierra -->
        <ellipse cx="150" cy="160" rx="118" ry="15" fill="#86efac" opacity="0.55"/>
        <ellipse cx="150" cy="158" rx="76" ry="13" fill="#92400e"/>
        <ellipse cx="150" cy="155" rx="64" ry="8" fill="#b45309"/>

        <!-- Árbol o semillita -->
        ${year === 0 ? `
          <g class="tl-sprout-wiggle">
            <ellipse cx="150" cy="150" rx="11" ry="8" fill="#facc15" stroke="#92400e" stroke-width="2"/>
            <path d="M 150 142 Q 141 124 132 128 Q 141 139 150 142 Z" fill="#22c55e"/>
            <path d="M 150 142 Q 159 124 168 128 Q 159 139 150 142 Z" fill="#4ade80"/>
          </g>
        ` : `
          <g class="tl-tree-sway">
            <rect x="${(150 - trunkW / 2).toFixed(1)}" y="${cy.toFixed(1)}" width="${trunkW.toFixed(1)}" height="${trunkH.toFixed(1)}" rx="5" fill="#92400e"/>
            <circle cx="${(150 - r * 0.54).toFixed(1)}" cy="${(cy + r * 0.14).toFixed(1)}" r="${(r * 0.68).toFixed(1)}" fill="#16a34a"/>
            <circle cx="${(150 + r * 0.54).toFixed(1)}" cy="${(cy + r * 0.14).toFixed(1)}" r="${(r * 0.68).toFixed(1)}" fill="#16a34a"/>
            <circle cx="150" cy="${(cy - r * 0.12).toFixed(1)}" r="${r.toFixed(1)}" fill="url(#tlTreeCanopy)"/>
            ${coinSvg}
          </g>
        `}

        ${dropsSvg}
      </svg>
    `;
  }

  function renderStep2(isRural, enterCls) {
    const st = calcStats(step2Years, 100);
    const prevMoney = step2Years > 0 ? Math.round(100 * Math.pow(1 + GROWTH_RATE, step2Years - 1)) : 100;
    const gainThisYear = st.compoundMoney - prevMoney;
    const placeName = isRural ? 'una cooperativa o ahorro que da frutos' : 'un banco o ahorro que te da premios';

    const pigText = step2Years === 0
      ? `¡Ahora mira mi truco favorito! Si pones tus $100 en ${placeName}, tu ahorro crece solito. ¡Toca "Regar mi Ahorro" para ver nacer monedas!`
      : step2Years < 10
        ? `¡Año ${step2Years}! Este año nacieron +$${gainThisYear} monedas nuevas y ya tienes $${st.compoundMoney}. ¡Las monedas de antes también están creando más monedas!`
        : `¡Árbol gigante en el Año 10! Empezaste con $100 y ahora tienes $${st.compoundMoney} (+$${st.extraCoins} extra sin trabajar más). ¡Eso es Interés Compuesto!`;

    const pigMood = step2Years === 10 ? 'celebrate' : justWatered ? 'water' : 'happy';

    return `
      <div class="tl-scene-card ${enterCls}">
        <div class="tl-scene-badge tl-badge-green">Paso 2 de 4 • 🌱 Interés Compuesto (ahorro que crece solo)</div>
        <h3 class="tl-scene-title">¡Haz crecer el Árbol de Monedas!</h3>

        ${buildPigDialogue(pigText, pigMood)}

        <div class="tl-visual-stage tl-stage-growth">
          <div class="tl-stage-top-strip">
            <span class="tl-pill-tag">⏳ Año <strong>${step2Years}</strong> / 10</span>
            <span class="tl-pill-tag tl-pill-green">🪙 Total: <strong>$${st.compoundMoney}</strong></span>
            ${step2Years > 0
              ? `<span class="tl-pill-tag tl-pill-gold ${justWatered ? 'tl-pop-bump' : ''}">✨ Este año: <strong>+$${gainThisYear}</strong></span>`
              : `<span class="tl-pill-tag tl-pill-gold">🌱 Semilla: <strong>$100</strong></span>`
            }
          </div>

          <div class="tl-tree-stage-wrap">
            ${buildGrowingTreeSvg(step2Years, justWatered)}
          </div>

          <div class="tl-stage-caption">
            ${step2Years === 0
              ? '🌱 Semilla plantada: <strong>$100 tuyos</strong>. ¡Riégalo para ver qué pasa en el Año 1!'
              : `🌟 <strong>$100 tuyos</strong> + <strong class="tl-txt-green">$${st.extraCoins} monedas nacidas solas</strong> = <strong class="tl-txt-green">$${st.compoundMoney}</strong>`}
          </div>
        </div>

        <div class="tl-action-pills">
          <button type="button" class="btn large ${step2Years < 10 && !growTimer ? 'pulse-anim' : ''}" onclick="window.AF.timeLab.waterTree()"
                  style="background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;" ${step2Years >= 10 ? 'disabled' : ''}>
            💧 Regar mi Ahorro (+1 Año)
          </button>
          <button type="button" class="btn small" onclick="window.AF.timeLab.autoGrowTree()"
                  style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;">
            ${growTimer ? '⏸️ Pausar' : '✨ Ver Crecer Todo (0 → 10)'}
          </button>
          ${step2Years > 0 ? `<button type="button" class="btn small btn-outline-soft" onclick="window.AF.timeLab.resetStep2()">🔄 Reiniciar</button>` : ''}
        </div>

        <div class="tl-nav-footer">
          <button type="button" class="btn small btn-outline-soft" onclick="window.AF.timeLab.goToStep(1)">← Paso 1</button>
          <button type="button" class="btn large" onclick="window.AF.timeLab.goToStep(3)">
            Siguiente: ¡Compáralos en la Gráfica! 📈 ➔
          </button>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // ESCENA 3: 📈 CARRERA EN EL TIEMPO + GRÁFICA SVG (ACTUALIZACIÓN FLUIDA)
  // ============================================================================
  function buildCleanChartSvg(currentYear, principal) {
    const W = 620, H = 224, padL = 54, padR = 24, padT = 26, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const pComp = [], pIdle = [], pReal = [];
    for (let y = 0; y <= 10; y++) {
      pComp.push(principal * Math.pow(1 + GROWTH_RATE, y));
      pIdle.push(principal);
      pReal.push(principal / Math.pow(1 + INFLATION_RATE, y));
    }
    const maxVal = Math.ceil(pComp[10] / 50) * 50;
    const xOf = (yr) => padL + (yr / 10) * plotW;
    const yOf = (v) => padT + plotH - (Math.max(0, v) / maxVal) * plotH;
    const toPath = (arr) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ');

    const compPath = toPath(pComp);
    const compArea = `${compPath} L ${xOf(10).toFixed(1)} ${yOf(0).toFixed(1)} L ${xOf(0).toFixed(1)} ${yOf(0).toFixed(1)} Z`;

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((maxVal / 4) * i);
      const yy = yOf(val);
      grid += `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}" stroke="rgba(148,163,184,0.28)" stroke-width="1"/>`;
      grid += `<text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" font-weight="700" fill="#64748b">$${val}</text>`;
    }

    let dots = '';
    for (let y = 0; y <= 10; y++) {
      const xx = xOf(y);
      const isCur = y === currentYear;
      if (y % 2 === 0 || isCur) {
        dots += `<text x="${xx.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="${isCur ? 12 : 10.5}" font-weight="${isCur ? 900 : 700}" fill="${isCur ? '#ea580c' : '#64748b'}">${y === 0 ? 'Hoy' : `Año ${y}`}</text>`;
      }
      dots += `<circle cx="${xx.toFixed(1)}" cy="${yOf(pComp[y]).toFixed(1)}" r="${isCur ? 8 : 4}" fill="${isCur ? '#facc15' : '#16a34a'}" stroke="#fff" stroke-width="2" style="cursor:pointer;" onclick="window.AF.timeLab.setSimYear(${y})"/>`;
      dots += `<circle cx="${xx.toFixed(1)}" cy="${yOf(pReal[y]).toFixed(1)}" r="${isCur ? 6.5 : 3.5}" fill="${isCur ? '#ef4444' : '#f87171'}" stroke="#fff" stroke-width="1.5" style="cursor:pointer;" onclick="window.AF.timeLab.setSimYear(${y})"/>`;
    }

    const curX = xOf(currentYear);
    const curCompY = yOf(pComp[currentYear]);
    const curRealY = yOf(pReal[currentYear]);
    const anchor = currentYear >= 8 ? 'end' : 'start';
    const dx = currentYear >= 8 ? -12 : 12;

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:660px;height:auto;display:block;margin:0 auto;">
        <defs>
          <linearGradient id="tlStep3Area" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#22c55e" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#22c55e" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${grid}
        <path d="${compArea}" fill="url(#tlStep3Area)"/>
        <line x1="${curX.toFixed(1)}" y1="${padT}" x2="${curX.toFixed(1)}" y2="${H - padB}" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,4"/>
        <path d="${toPath(pIdle)}" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6,6"/>
        <path d="${toPath(pReal)}" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
        <path d="${compPath}" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        ${dots}
        <text x="${(curX + dx).toFixed(1)}" y="${Math.max(18, curCompY - 10).toFixed(1)}" text-anchor="${anchor}" font-size="12.5" font-weight="900" fill="#15803d">🌳 $${Math.round(pComp[currentYear])}</text>
        <text x="${(curX + dx).toFixed(1)}" y="${Math.min(H - padB - 6, curRealY + 18).toFixed(1)}" text-anchor="${anchor}" font-size="11.5" font-weight="900" fill="#dc2626">🎈 Vale $${Math.round(pReal[currentYear])}</text>
      </svg>
    `;
  }

  function getStep3PigLine(isRural, st) {
    const plural = isRural ? 'elotes' : 'manzanas';
    return simYear === 0
      ? `¡Ahora mira la carrera! Mueve la barrita del tiempo o toca "Ver Película" para comparar la línea roja y la línea verde.`
      : `En el Año ${simYear}: con dinero quieto compras ${st.idleItems} ${plural}, ¡pero con tu ahorro que crece ($${st.compoundMoney}) compras ${st.growthItems} ${plural}!`;
  }

  function buildStep3CardsHtml(isRural, st) {
    const emoji = isRural ? '🌽' : '🍎';
    return `
      <div class="tl-compare-card tl-compare-red">
        <div class="tl-compare-label">🎈 Dinero quieto</div>
        <div class="tl-compare-money">$${simPrincipal}</div>
        <div class="tl-compare-items">Compra <strong>${st.idleItems} ${emoji}</strong></div>
      </div>
      <div class="tl-compare-card tl-compare-green">
        <div class="tl-compare-label">🌳 Ahorro que crece</div>
        <div class="tl-compare-money tl-txt-green">$${st.compoundMoney}</div>
        <div class="tl-compare-items">Compra <strong class="tl-txt-green">${st.growthItems} ${emoji}</strong></div>
      </div>
    `;
  }

  // Actualiza la Escena 3 SIN reconstruir el deslizador para arrastrar con fluidez
  function updateStep3Dynamic() {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const emoji = isRural ? '🌽' : '🍎';
    const st = calcStats(simYear, simPrincipal);
    const pigLine = getStep3PigLine(isRural, st);

    const slider = document.getElementById('timelab-year-slider');
    if (slider && Number(slider.value) !== simYear) slider.value = String(simYear);

    const yearEl = document.getElementById('tl-step3-year-label');
    if (yearEl) yearEl.textContent = simYear === 0 ? '⏳ Año 0 (Hoy)' : `⏳ Año ${simYear}`;

    const priceEl = document.getElementById('tl-step3-price-label');
    if (priceEl) priceEl.textContent = `1 ${emoji} cuesta ~$${st.itemPriceRounded}`;

    const chartBox = document.getElementById('tl-step3-chart-box');
    if (chartBox) chartBox.innerHTML = buildCleanChartSvg(simYear, simPrincipal);

    const cardsBox = document.getElementById('tl-step3-cards');
    if (cardsBox) cardsBox.innerHTML = buildStep3CardsHtml(isRural, st);

    const pigTextEl = document.getElementById('tl-s3-pig-text');
    if (pigTextEl) pigTextEl.textContent = pigLine;

    const pigSpeakBtn = document.getElementById('tl-s3-pig-speak');
    if (pigSpeakBtn) {
      pigSpeakBtn.onclick = () => speakPigLine(pigLine);
    }

    const avatarEl = document.getElementById('tl-s3-pig-avatar');
    const sparkleEl = document.getElementById('tl-s3-pig-sparkle');
    if (avatarEl && sparkleEl) {
      avatarEl.classList.remove('tl-pig-bounce', 'tl-pig-celebrate');
      avatarEl.classList.add(simYear >= 8 ? 'tl-pig-celebrate' : 'tl-pig-bounce');
      sparkleEl.textContent = simYear >= 8 ? '🌟' : '✨';
    }

    const playBtn = document.getElementById('btn-timelab-play');
    if (playBtn) {
      playBtn.textContent = playTimer ? '⏸️ Pausar' : '▶️ Ver Película (0 → 10)';
      playBtn.classList.toggle('pulse-anim', !playTimer);
    }
  }

  function renderStep3(isRural, enterCls) {
    const emoji = isRural ? '🌽' : '🍎';
    const st = calcStats(simYear, simPrincipal);
    const pigText = getStep3PigLine(isRural, st);

    return `
      <div class="tl-scene-card ${enterCls}">
        <div class="tl-scene-badge tl-badge-blue">Paso 3 de 4 • 📈 Carrera en el Tiempo</div>
        <h3 class="tl-scene-title">¡Mueve el tiempo y mira quién gana!</h3>

        ${buildPigDialogue(pigText, simYear >= 8 ? 'celebrate' : 'happy', 'tl-s3-pig')}

        <!-- Controles compactos -->
        <div class="tl-step3-toolbar">
          <div class="tl-principal-group">
            <span class="tl-principal-label">Empiezas con:</span>
            ${[50, 100, 200].map(a => `
              <button type="button" class="btn small ${simPrincipal === a ? 'tl-pill-active-blue' : 'btn-outline-soft'}"
                      onclick="window.AF.timeLab.setSimPrincipal(${a})">$${a}</button>
            `).join('')}
          </div>
          <button id="btn-timelab-play" type="button" class="btn small ${playTimer ? '' : 'pulse-anim'}"
                  onclick="window.AF.timeLab.toggleMovie()"
                  style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;">
            ${playTimer ? '⏸️ Pausar' : '▶️ Ver Película (0 → 10)'}
          </button>
        </div>

        <!-- Deslizador fluido -->
        <div class="tl-slider-box">
          <div class="tl-slider-top">
            <span id="tl-step3-year-label" class="tl-slider-year">⏳ ${simYear === 0 ? 'Año 0 (Hoy)' : `Año ${simYear}`}</span>
            <span id="tl-step3-price-label" class="tl-slider-price">1 ${emoji} cuesta ~$${st.itemPriceRounded}</span>
          </div>
          <input id="timelab-year-slider" type="range" min="0" max="10" step="1" value="${simYear}" class="tl-range-input">
        </div>

        <!-- Gráfica SVG limpia -->
        <div class="tl-chart-panel">
          <div class="tl-chart-legend">
            <span style="color:#16a34a;">━━ 🌳 Ahorro que Crece</span>
            <span style="color:#64748b;">┅┅ 📦 Dinero Quieto</span>
            <span style="color:#ef4444;">━━ 🎈 Valor con Inflación</span>
          </div>
          <div id="tl-step3-chart-box">
            ${buildCleanChartSvg(simYear, simPrincipal)}
          </div>
        </div>

        <!-- 2 fichas súper simples -->
        <div id="tl-step3-cards" class="tl-compare-grid">
          ${buildStep3CardsHtml(isRural, st)}
        </div>

        <div class="tl-nav-footer">
          <button type="button" class="btn small btn-outline-soft" onclick="window.AF.timeLab.goToStep(2)">← Paso 2</button>
          <button type="button" class="btn large pulse-anim" onclick="window.AF.timeLab.goToStep(4)">
            Paso Final: ¡Mini-Reto (+60 🪙)! 🎯 ➔
          </button>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // ESCENA 4: 🎯 MINI-RETO DE PIGCOIN (1 PREGUNTA A LA VEZ)
  // ============================================================================
  function getQuizzes(isRural) {
    const plural = isRural ? 'elotes' : 'manzanas';
    return [
      {
        id: 'tl_q1',
        q: `Si dejas $100 quietos durante 10 años y los precios suben, ¿qué pasa?`,
        opts: [
          { text: `🎈 El billete sigue diciendo $100, pero te alcanza para menos ${plural}`, ok: true },
          { text: `✨ El billete se vuelve mágico y te alcanza para el doble`, ok: false }
        ],
        exp: `¡Exacto! Cuando los precios suben con los años (Inflación), el dinero quieto compra menos ${plural}.`
      },
      {
        id: 'tl_q2',
        q: '¿Por qué el Árbol de Monedas (Interés Compuesto) crece cada año más rápido?',
        opts: [
          { text: '🎈 Porque te gastas todas las monedas el primer día', ok: false },
          { text: '🌱 Porque las monedas extra que ganaste antes también crean nuevas monedas', ok: true }
        ],
        exp: '¡Sí! Es como una bola de nieve: tus monedas ganan monedas, y esas también ganan más.'
      },
      {
        id: 'tl_q3',
        q: 'Si quieres ahorrar para una gran meta dentro de varios años, ¿qué conviene más?',
        opts: [
          { text: isRural ? '🌳 Guardarlo en una cooperativa o proyecto donde crezca más rápido que los precios' : '🌳 Guardarlo en un ahorro que crezca más rápido que los precios', ok: true },
          { text: '📦 Esconderlo quieto bajo la almohada durante 10 años', ok: false }
        ],
        exp: '¡Genial! Si tu ahorro crece más rápido que la inflación, siempre podrás comprar más cosas en el futuro.'
      }
    ];
  }

  function renderStep4(isRural, enterCls) {
    const state = window.AF.gameState || {};
    state.timeLabSolved = Array.isArray(state.timeLabSolved) ? state.timeLabSolved : [];
    const quizzes = getQuizzes(isRural);
    const plural = isRural ? 'elotes' : 'manzanas';

    if (quizIdx >= quizzes.length) {
      return `
        <div class="tl-scene-card ${enterCls}" style="text-align:center;">
          <div class="tl-scene-badge tl-badge-gold">🏆 ¡Laboratorio Completado!</div>
          <h3 class="tl-scene-title">¡Dominaste El Viaje del Dinero!</h3>
          ${buildPigDialogue('¡Eres un verdadero experto del tiempo! Ahora ya sabes cómo evitar que la inflación se coma tu ahorro y cómo hacer crecer tus monedas.', 'celebrate')}
          <div class="tl-victory-icons">🌳 🪙 🎈 🏆</div>
          <p class="tl-victory-desc">
            Completaste las <strong>3 preguntas del reto</strong> (${state.timeLabSolved.length}/3 dominadas). ¡Usa este superpoder en tus metas y en el Banco de Pigcoin!
          </p>
          <div class="tl-action-pills">
            <button type="button" class="btn btn-outline-soft" onclick="window.AF.timeLab.restartJourney()">🔁 Repetir desde el Paso 1</button>
            <button type="button" class="btn large" onclick="showScreen('screen-map')">🗺️ Volver al Mapa</button>
          </div>
        </div>
      `;
    }

    const q = quizzes[quizIdx];
    const solved = state.timeLabSolved.includes(q.id);

    return `
      <div class="tl-scene-card ${enterCls}">
        <div class="tl-scene-badge tl-badge-gold">Paso 4 de 4 • 🎯 Pregunta ${quizIdx + 1} de ${quizzes.length} ${solved ? '(✅ Dominada)' : '(+20 🪙)'}</div>
        <h3 class="tl-scene-title">${q.q}</h3>

        ${buildPigDialogue(`¡Tú puedes! Piensa en lo que acabamos de ver con los precios de ${isRural ? 'los elotes' : 'las manzanas'} y el árbol de monedas.`, quizMood)}

        <div class="tl-quiz-options-list">
          ${q.opts.map(opt => `
            <button type="button" class="btn large tl-quiz-opt" data-ok="${opt.ok}">
              ${opt.text}
            </button>
          `).join('')}
        </div>

        <div class="tl-nav-footer">
          <button type="button" class="btn small btn-outline-soft" onclick="window.AF.timeLab.goToStep(3)">← Volver a la Gráfica</button>
          <span class="tl-quiz-counter">Pregunta ${quizIdx + 1} / ${quizzes.length}</span>
        </div>
      </div>
    `;
  }

  function renderTimeLab() {
    const container = document.getElementById('timelab-main-container');
    if (!container) return;

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const enterCls = currentStep !== lastRenderedStep ? 'tl-scene-enter' : '';
    lastRenderedStep = currentStep;

    let bodyHtml = '';
    if (currentStep === 1) bodyHtml = renderStep1(isRural, enterCls);
    else if (currentStep === 2) bodyHtml = renderStep2(isRural, enterCls);
    else if (currentStep === 3) bodyHtml = renderStep3(isRural, enterCls);
    else bodyHtml = renderStep4(isRural, enterCls);

    container.innerHTML = `
      <div class="tl-wizard-shell">
        ${buildStepperHeader()}
        ${bodyHtml}
      </div>
    `;

    // Resetear bandera de gotas después de pintar la escena
    justWatered = false;

    // Bindings de Escena 3 (Deslizador en tiempo real sin perder arrastre)
    const slider = document.getElementById('timelab-year-slider');
    if (slider) {
      slider.oninput = (e) => {
        stopTimeMovie();
        simYear = Number(e.target.value) || 0;
        window.AF.audio?.playTone?.(440 + simYear * 45, 35);
        updateStep3Dynamic();
      };
    }

    // Bindings de Escena 4 (1 pregunta a la vez)
    if (currentStep === 4) {
      const quizzes = getQuizzes(isRural);
      const q = quizzes[quizIdx];
      const state = window.AF.gameState || {};
      state.timeLabSolved = Array.isArray(state.timeLabSolved) ? state.timeLabSolved : [];

      container.querySelectorAll('.tl-quiz-opt').forEach(btn => {
        btn.onclick = () => {
          if (!q) return;
          const isOk = btn.dataset.ok === 'true';
          if (isOk) {
            quizMood = 'celebrate';
            let msg = q.exp;
            if (!state.timeLabSolved.includes(q.id)) {
              state.timeLabSolved.push(q.id);
              state.coins = (state.coins || 0) + 20;
              state.totalCoinsEarned = (state.totalCoinsEarned || 0) + 20;
              window.AF.economy?.recordTransaction?.('earned', 20, 'Viaje del Dinero: Inflación e Interés Compuesto');
              if (window.AF.saveSystem) window.AF.saveSystem.saveState();
              if (typeof window.updateUI === 'function') window.updateUI();
              msg += ' ¡Ganaste +20 monedas reales!';
            }
            window.showFeedback?.('success', msg);
            if (quizIdx === quizzes.length - 1 && window.AF.economy?.launchConfetti) {
              window.AF.economy.launchConfetti(55);
            }
            quizIdx++;
            setTimeout(() => {
              quizMood = 'happy';
              lastRenderedStep = 0; // Animar entrada de la siguiente pregunta
              renderTimeLab();
            }, 1350);
          } else {
            quizMood = 'wow';
            window.showFeedback?.('error', `Pista de Pigcoin: ${q.exp}`);
          }
        };
      });
    }
  }

  function goToStep(stepNum) {
    stopTimeMovie();
    currentStep = Math.max(1, Math.min(4, Number(stepNum) || 1));
    if (currentStep === 4) { quizIdx = 0; quizMood = 'happy'; }
    window.AF.audio?.playTone?.(540 + currentStep * 45, 50);
    renderTimeLab();
  }

  function setStep1Year(yr) {
    stopTimeMovie();
    step1Years = Math.max(0, Math.min(10, Number(yr) || 0));
    window.AF.audio?.playTone?.(yr === 0 ? 520 : yr === 5 ? 430 : 350, 65);
    renderTimeLab();
  }

  function playStep1Anim() {
    if (step1Timer) {
      stopTimeMovie();
      renderTimeLab();
      return;
    }
    if (step1Years >= 10) step1Years = 0;
    renderTimeLab();
    step1Timer = setInterval(() => {
      if (step1Years < 10) {
        step1Years += 2;
        if (step1Years > 10) step1Years = 10;
        window.AF.audio?.playTone?.(520 - step1Years * 18, 55);
        renderTimeLab();
      } else {
        stopTimeMovie();
        renderTimeLab();
      }
    }, 680);
  }

  function waterTree() {
    if (step2Years >= 10) return;
    stopTimeMovie();
    step2Years++;
    justWatered = true;
    window.AF.audio?.playTone?.(480 + step2Years * 55, 65);
    if (step2Years === 10) window.AF.audio?.playCorrect?.();
    renderTimeLab();
  }

  function autoGrowTree() {
    if (growTimer) {
      stopTimeMovie();
      renderTimeLab();
      return;
    }
    if (step2Years >= 10) step2Years = 0;
    justWatered = true;
    renderTimeLab();
    growTimer = setInterval(() => {
      if (step2Years < 10) {
        step2Years++;
        justWatered = true;
        window.AF.audio?.playTone?.(480 + step2Years * 52, 50);
        renderTimeLab();
      } else {
        stopTimeMovie();
        window.AF.audio?.playCorrect?.();
        renderTimeLab();
      }
    }, 420);
  }

  function resetStep2() {
    stopTimeMovie();
    step2Years = 0;
    justWatered = false;
    renderTimeLab();
  }

  function setSimYear(yr) {
    stopTimeMovie();
    simYear = Math.max(0, Math.min(10, Number(yr) || 0));
    window.AF.audio?.playTone?.(440 + simYear * 45, 45);
    updateStep3Dynamic();
  }

  function setSimPrincipal(amt) {
    simPrincipal = amt;
    window.AF.audio?.playTone?.(560, 45);
    renderTimeLab();
  }

  function toggleMovie() {
    if (playTimer) {
      stopTimeMovie();
      updateStep3Dynamic();
      return;
    }
    if (simYear >= 10) simYear = 0;
    updateStep3Dynamic();
    playTimer = setInterval(() => {
      if (simYear < 10) {
        simYear++;
        window.AF.audio?.playTone?.(460 + simYear * 50, 50);
        updateStep3Dynamic();
      } else {
        stopTimeMovie();
        window.AF.audio?.playCorrect?.();
        updateStep3Dynamic();
      }
    }, 620);
  }

  function restartJourney() {
    stopTimeMovie();
    lastRenderedStep = 0;
    currentStep = 1;
    step1Years = 0;
    step2Years = 0;
    justWatered = false;
    simYear = 0;
    quizIdx = 0;
    quizMood = 'happy';
    renderTimeLab();
  }

  window.AF.timeLab = {
    renderTimeLab,
    goToStep,
    setStep1Year,
    playStep1Anim,
    waterTree,
    autoGrowTree,
    resetStep2,
    setSimYear,
    setSimPrincipal,
    toggleMovie,
    stopTimeMovie,
    restartJourney,
    speak: speakPigLine
  };
})();
