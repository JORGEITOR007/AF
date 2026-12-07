/**
 * ==============================================================================
 * AVENTURA FINANCIERA — SCREEN VISUALS (6 MEJORAS VISUALES DE PANTALLAS)
 * ==============================================================================
 * 1. Mostrador interactivo de la Tienda + reacción en vivo
 * 2. 3 Frascos de Cristal SVG animados para el Presupuesto 50/30/20
 * 3. Tornamesa de Vinilo giratoria, Ecualizador vivo y Pigcoin DJ en Música
 * 4. Diccionario interactivo de 12 Tarjetas Giratorias 3D (Flashcards)
 * 5. Pasaporte de Aventurero Financiero con 5 Sellos de Tinta en Perfil
 * 6. Escena de Muelle y Barquito Personalizable en Bienvenida
 */

window.AF = window.AF || {};

(function() {
  // ============================================================================
  // 1. MOSTRADOR VIVO DE LA TIENDA
  // ============================================================================
  function setShopKeeperLine(msg) {
    const el = document.getElementById('sv-shop-keeper-text');
    if (el && msg) el.textContent = msg;
  }

  // ============================================================================
  // 2. 3 FRASCOS DE CRISTAL ANIMADOS PARA PRESUPUESTO 50/30/20
  // ============================================================================
  function buildSingleJarSvg(pct, colorTop, colorBot, labelIcon, uid) {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const maxFillH = 82;
    const fillH = Math.round((clamped / 100) * maxFillH);
    const fillY = 122 - fillH;

    // Moneditas flotando dentro del nivel del frasco
    let coinDots = '';
    const coinRows = Math.floor(fillH / 16);
    for (let r = 0; r < coinRows; r++) {
      const cy = 114 - r * 15;
      const offset = (r % 2 === 0) ? 0 : 7;
      coinDots += `
        <circle cx="${44 + offset}" cy="${cy}" r="5.5" fill="#fde047" stroke="#b45309" stroke-width="1.2" opacity="0.92"/>
        <circle cx="${66 - offset}" cy="${cy - 2}" r="5.5" fill="#facc15" stroke="#b45309" stroke-width="1.2" opacity="0.92"/>
      `;
    }

    return `
      <svg viewBox="0 0 110 136" class="sv-jar-svg" aria-hidden="true">
        <defs>
          <linearGradient id="svJarG_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${colorTop}"/>
            <stop offset="100%" stop-color="${colorBot}"/>
          </linearGradient>
          <clipPath id="svJarClip_${uid}">
            <rect x="20" y="34" width="70" height="90" rx="18"/>
          </clipPath>
        </defs>

        <!-- Tapa metálica del frasco -->
        <rect x="30" y="14" width="50" height="14" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <rect x="34" y="26" width="42" height="8" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>

        <!-- Cuerpo de cristal -->
        <rect x="18" y="32" width="74" height="94" rx="20" fill="rgba(255,255,255,0.72)" stroke="#94a3b8" stroke-width="2.5"/>

        <!-- Nivel de llenado animado -->
        <g clip-path="url(#svJarClip_${uid})">
          <rect class="sv-jar-fill-rect" x="18" y="${fillY}" width="74" height="${fillH + 6}" fill="url(#svJarG_${uid})" opacity="0.88"/>
          ${coinDots}
        </g>

        <!-- Brillo vertical de cristal -->
        <rect x="26" y="42" width="7" height="68" rx="4" fill="#ffffff" opacity="0.48"/>
        <!-- Etiqueta central -->
        <circle cx="55" cy="74" r="16" fill="rgba(255,255,255,0.92)" stroke="${colorBot}" stroke-width="2"/>
        <text x="55" y="80" text-anchor="middle" font-size="16">${labelIcon}</text>
      </svg>
    `;
  }

  function buildBudgetJarsHtml(s, g, a, total, isRural) {
    let pigMsg = '✨ Mueve los deslizadores y mira cómo se llenan tus 3 frascos en vivo.';
    if (total > 100) {
      pigMsg = `😮 ¡Cuidado! Tus frascos suman ${total}% (se desbordaron). Baja un poquito para llegar exacto a 100%.`;
    } else if (total < 100) {
      pigMsg = `💡 Todavía te faltan ${100 - total}% por repartir entre tus 3 frascos.`;
    } else if (a < 20) {
      pigMsg = `🐷 Tu frasco de Ahorro tiene ${a}%. Súbelo al menos al 20% para proteger tu futuro y ganar el bono +10%.`;
    } else {
      pigMsg = `🌟 ¡Equilibrio de campeón! Tu frasco de Ahorro (${a}%) brilla fuerte y tus necesidades están cubiertas.`;
    }

    return `
      <div class="sv-budget-jars-box">
        <div class="sv-jars-grid">
          <div class="sv-jar-card">
            ${buildSingleJarSvg(s, '#38bdf8', '#0284c7', '🏠', 'nec')}
            <span class="sv-jar-label">Necesidades</span>
            <span class="sv-jar-val" style="background:#e0f2fe;color:#0369a1;">${s}% ($${s})</span>
          </div>
          <div class="sv-jar-card">
            ${buildSingleJarSvg(g, '#fbbf24', '#ea580c', isRural ? '🪁' : '🎮', 'gus')}
            <span class="sv-jar-label">Gustos</span>
            <span class="sv-jar-val" style="background:#fef3c7;color:#b45309;">${g}% ($${g})</span>
          </div>
          <div class="sv-jar-card">
            ${buildSingleJarSvg(a, '#4ade80', '#15803d', '🐷', 'aho')}
            <span class="sv-jar-label">Ahorro</span>
            <span class="sv-jar-val" style="background:#dcfce7;color:#15803d;">${a}% ($${a})</span>
          </div>
        </div>
        <div class="sv-budget-pig-bar">
          <img src="assets/mascots/pig.svg" alt="Pigcoin">
          <span>${pigMsg}</span>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // 3. SALA DE MÚSICA: TORNAMESA DE VINILO + ECUALIZADOR + PIGCOIN DJ
  // ============================================================================
  function renderMusicTurntable(trackObj, isPlaying) {
    const stage = document.getElementById('sv-music-turntable-stage');
    if (!stage) return;

    const tr = trackObj || { label: 'Calma Acústica', style: 'Arpa y piano cálido', bpm: '92 BPM', color: '#0284c7' };
    const petKey = window.AF.gameState?.pet?.activePet || 'pig';
    const petSrc = window.AF.inventory?.petMetadata?.[petKey]?.icon || 'assets/mascots/pig.svg';

    const eqBars = [68, 92, 56, 88, 98, 72, 85, 95, 62, 90, 76, 58].map((maxH, i) => `
      <span class="sv-eq-bar" style="--eq-max:${maxH}%;--eq-dur:${(0.45 + (i % 4) * 0.14).toFixed(2)}s;--eq-delay:${(i * 0.06).toFixed(2)}s;"></span>
    `).join('');

    stage.innerHTML = `
      <div class="sv-music-deck ${isPlaying ? 'is-playing' : ''}">
        <!-- Vinilo Giratorio + Brazo -->
        <div class="sv-vinyl-wrap">
          <svg viewBox="0 0 150 150" class="sv-vinyl-disc" aria-hidden="true">
            <circle cx="75" cy="75" r="72" fill="#0b1120" stroke="#334155" stroke-width="2.5"/>
            <circle cx="75" cy="75" r="60" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1.5"/>
            <circle cx="75" cy="75" r="48" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
            <circle cx="75" cy="75" r="36" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
            <path d="M 32 32 A 60 60 0 0 1 75 15" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="4" stroke-linecap="round"/>
            <circle cx="75" cy="75" r="26" fill="${tr.color}" stroke="#ffffff" stroke-width="2.5"/>
            <circle cx="75" cy="75" r="6" fill="#0f172a" stroke="#fde047" stroke-width="2"/>
          </svg>
          <svg viewBox="0 0 46 96" class="sv-tonearm" aria-hidden="true">
            <circle cx="30" cy="12" r="9" fill="#94a3b8" stroke="#e2e8f0" stroke-width="2"/>
            <path d="M 30 16 L 26 68 L 12 84" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="6" y="79" width="12" height="10" rx="2" fill="#facc15" stroke="#92400e" stroke-width="1.4"/>
          </svg>
        </div>

        <!-- Información y Ecualizador -->
        <div class="sv-deck-center">
          <span class="sv-deck-pill">${isPlaying ? '🟢 SONANDO EN VIVO' : '⏸️ EN PAUSA'} • ${tr.bpm}</span>
          <h3 class="sv-deck-title">${tr.label}</h3>
          <p class="sv-deck-sub">${tr.style}</p>
          <div class="sv-eq-bars" aria-hidden="true">${eqBars}</div>
          <div>
            <button class="btn small" type="button" onclick="toggleMusicPlaybackFromScreen()">
              ${isPlaying ? '⏸️ Pausar Tocadiscos' : '▶️ Encender Música'}
            </button>
          </div>
        </div>

        <!-- Mascota DJ con Audífonos -->
        <div class="sv-dj-stage">
          <div class="sv-dj-pig-wrap">
            <span class="sv-dj-note" aria-hidden="true">♫</span>
            <svg viewBox="0 0 100 100" width="96" height="96" aria-hidden="true">
              <image href="${petSrc}" x="10" y="16" width="80" height="80"/>
              <!-- Audífonos de DJ Vectoriales -->
              <path d="M 18 52 C 18 14, 82 14, 82 52" fill="none" stroke="#38bdf8" stroke-width="6.5" stroke-linecap="round"/>
              <path d="M 22 50 C 22 18, 78 18, 78 50" fill="none" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
              <rect x="11" y="44" width="12" height="22" rx="6" fill="#0284c7" stroke="#facc15" stroke-width="2"/>
              <rect x="77" y="44" width="12" height="22" rx="6" fill="#0284c7" stroke="#facc15" stroke-width="2"/>
            </svg>
          </div>
          <small style="color:#fde68a;font-weight:900;font-size:0.74rem;">DJ ${window.AF.inventory?.petMetadata?.[petKey]?.name || 'Pigcoin'}</small>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // 4. DICCIONARIO FINANCIERO: 12 TARJETAS GIRATORIAS 3D (FLASHCARDS)
  // ============================================================================
  const VOCAB_FLASHCARDS = [
    { id: 'v_nec',  icon: '💡', bg: '#e0f2fe', term: 'Necesidad', def: 'Cosas indispensables para vivir bien y estar sanos: comida, agua, casa, salud y escuela.', exStd: 'Ej: Comprar frutas y útiles antes que un juguete.', exRur: 'Ej: Comprar semillas, comida y agua antes que un dulce.' },
    { id: 'v_des',  icon: '🎁', bg: '#fce7f3', term: 'Deseo', def: 'Gustos que nos hacen ilusión, pero que pueden esperar sin afectar nuestro bienestar.', exStd: 'Ej: Un carrito nuevo o un dulce extra.', exRur: 'Ej: Un papalote de la feria o dulces extra.' },
    { id: 'v_pre',  icon: '💰', bg: '#fef3c7', term: 'Presupuesto', def: 'Un plan antes de gastar donde decides cuántas monedas van a necesidades, gustos y ahorro.', exStd: 'Ej: Repartir $100 con la regla 50 / 30 / 20.', exRur: 'Ej: Organizar las ventas de la semana antes de ir al mercado.' },
    { id: 'v_aho',  icon: '🐷', bg: '#dcfce7', term: 'Ahorro', def: 'Guardar una parte de tus monedas hoy para cumplir metas futuras o resolver imprevistos.', exStd: 'Ej: Apartar $20 cada semana en tu alcancía.', exRur: 'Ej: Guardar parte de cada venta en la caja familiar.' },
    { id: 'v_inf',  icon: '🎈', bg: '#fee2e2', term: 'Inflación', def: 'Cuando los precios suben con los años y con el mismo billete te alcanza para menos cosas.', exStd: 'Ej: Si una manzana sube de $10 a $18, $100 compran menos.', exRur: 'Ej: Si un elote sube de $10 a $18, $100 compran menos.' },
    { id: 'v_ic',   icon: '🌱', bg: '#d1fae5', term: 'Interés Compuesto', def: 'Cuando tu ahorro crece como bola de nieve: tus monedas ganan monedas, y esas también ganan más.', exStd: 'Ej: Tu ahorro en el banco creciendo más rápido cada año.', exRur: 'Ej: Tu ahorro en una cooperativa dando más frutos cada año.' },
    { id: 'v_meta', icon: '📈', bg: '#ede9fe', term: 'Meta Financiera', def: 'Un objetivo claro con cantidad exacta y tiempo definido para lograr algo importante.', exStd: 'Ej: Reunir $80 en 4 semanas para una bicicleta.', exRur: 'Ej: Reunir $80 en 4 semanas para herramientas del huerto.' },
    { id: 'v_int',  icon: '🔄', bg: '#ffedd5', term: 'Intercambio', def: 'Entregar dinero o un producto a cambio de otro bien o servicio de manera justa.', exStd: 'Ej: Pagar $15 por un cuaderno escolar.', exRur: 'Ej: Cambiar frutas del huerto por huevos con un vecino.' },
    { id: 'v_con',  icon: '💳', bg: '#e0f2fe', term: 'Compra Consciente', def: 'Comparar precio, calidad y utilidad real antes de pagar, evitando compras por impulso.', exStd: 'Ej: Revisar el precio por kilo antes de elegir paquete.', exRur: 'Ej: Comparar cuánto pesa cada costal antes de comprarlo.' },
    { id: 'v_cop',  icon: '⚖️', bg: '#f3e8ff', term: 'Costo de Oportunidad', def: 'Lo que dejas de lograr cuando eliges gastar tu dinero en otra cosa hoy.', exStd: 'Ej: Gastar $30 en dulces hoy te aleja $30 de tu meta.', exRur: 'Ej: Gastar en antojos hoy retrasa mejorar tu corral.' },
    { id: 'v_ain',  icon: '⭐', bg: '#fef9c3', term: 'Págate Primero', def: 'Apartar tu ahorro al principio en cuanto recibes monedas, no solo guardar "lo que sobre".', exStd: 'Ej: Recibes $50 y de inmediato guardas $10.', exRur: 'Ej: Al terminar la venta, apartas primero el ahorro.' },
    { id: 'v_dis',  icon: '🎯', bg: '#dcfce7', term: 'Constancia', def: 'Repetir buenos hábitos financieros semana tras semana hasta volverlos parte de ti.', exStd: 'Ej: Registrar tus monedas y cumplir tu plan cada domingo.', exRur: 'Ej: Cuidar tu huerto y tu ahorro cada semana con paciencia.' }
  ];

  let vocabSearchQuery = '';
  let vocabFlippedSet = new Set();

  function toggleVocabFlip(id) {
    if (vocabFlippedSet.has(id)) vocabFlippedSet.delete(id);
    else vocabFlippedSet.add(id);
    const card = document.querySelector(`.sv-flashcard[data-vid="${id}"]`);
    if (card) card.classList.toggle('is-flipped', vocabFlippedSet.has(id));
    window.AF.audio?.playTone?.(640, 40, 'triangle', 0.1);
  }

  function toggleVocabMastered(id, ev) {
    if (ev) ev.stopPropagation();
    const state = window.AF.gameState || {};
    state.vocabMastered = Array.isArray(state.vocabMastered) ? state.vocabMastered : [];
    const idx = state.vocabMastered.indexOf(id);
    if (idx >= 0) {
      state.vocabMastered.splice(idx, 1);
    } else {
      state.vocabMastered.push(id);
      window.AF.audio?.playCorrect?.();
    }
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    renderVocabFlashcards();
  }

  function flipAllVocab() {
    if (vocabFlippedSet.size >= VOCAB_FLASHCARDS.length / 2) {
      vocabFlippedSet.clear();
    } else {
      VOCAB_FLASHCARDS.forEach(v => vocabFlippedSet.add(v.id));
    }
    renderVocabFlashcards();
  }

  function renderVocabFlashcards() {
    const host = document.getElementById('sv-vocab-interactive-host');
    if (!host) return;

    const state = window.AF.gameState || {};
    const mastered = Array.isArray(state.vocabMastered) ? state.vocabMastered : [];
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const q = vocabSearchQuery.trim().toLowerCase();

    const list = q
      ? VOCAB_FLASHCARDS.filter(v => v.term.toLowerCase().includes(q) || v.def.toLowerCase().includes(q))
      : VOCAB_FLASHCARDS;

    host.innerHTML = `
      <div class="sv-vocab-toolbar">
        <input id="sv-vocab-search-input" type="search" class="sv-vocab-search"
               placeholder="🔍 Buscar palabra (ej. Inflación, Ahorro, Presupuesto)..."
               value="${vocabSearchQuery.replace(/"/g, '&quot;')}">
        <span class="sv-vocab-progress-pill">✅ ${mastered.length} / ${VOCAB_FLASHCARDS.length} dominadas</span>
        <button type="button" class="btn small btn-outline-soft" onclick="window.AF.screenVisuals.flipAllVocab()">
          🔄 Voltear Todas
        </button>
      </div>

      <div class="sv-flashcards-grid">
        ${list.length === 0 ? `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);font-weight:800;padding:24px;">No encontramos palabras con "${vocabSearchQuery}".</p>` : list.map(v => {
          const isFlipped = vocabFlippedSet.has(v.id);
          const isMastered = mastered.includes(v.id);
          const exText = isRural ? v.exRur : v.exStd;
          const speakSafe = `${v.term}. ${v.def} ${exText}`.replace(/'/g, "\\'").replace(/"/g, '&quot;');
          return `
            <div class="sv-flashcard ${isFlipped ? 'is-flipped' : ''} ${isMastered ? 'is-mastered' : ''}"
                 data-vid="${v.id}" onclick="window.AF.screenVisuals.toggleVocabFlip('${v.id}')">
              <div class="sv-flashcard-inner">
                <!-- Frente -->
                <div class="sv-flash-face sv-flash-front">
                  ${isMastered ? '<span class="sv-flash-master-badge">✅ Dominada</span>' : ''}
                  <div class="sv-flash-icon-badge" style="background:${v.bg};">${v.icon}</div>
                  <h4 class="sv-flash-term">${v.term}</h4>
                  <span class="sv-flash-tap-hint">👆 Toca para voltear</span>
                </div>
                <!-- Reverso -->
                <div class="sv-flash-face sv-flash-back">
                  <div>
                    <div style="font-family:var(--font-game);font-weight:900;font-size:0.92rem;color:var(--orange-accent);margin-bottom:4px;">${v.icon} ${v.term}</div>
                    <p class="sv-flash-def">${v.def}</p>
                    <p class="sv-flash-example">${exText}</p>
                  </div>
                  <div class="sv-flash-actions">
                    <button type="button" class="btn small btn-outline-soft"
                            onclick="event.stopPropagation(); window.AF.audio?.speakText?.('${speakSafe}')">
                      🔊 Escuchar
                    </button>
                    <button type="button" class="btn small"
                            style="${isMastered ? 'background:#16a34a;color:#fff;' : ''}"
                            onclick="window.AF.screenVisuals.toggleVocabMastered('${v.id}', event)">
                      ${isMastered ? '✅ Ya me la sé' : '⭐ Dominar'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const input = document.getElementById('sv-vocab-search-input');
    if (input) {
      input.oninput = (e) => {
        vocabSearchQuery = e.target.value;
        renderVocabFlashcards();
        const ref = document.getElementById('sv-vocab-search-input');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      };
    }
  }

  // ============================================================================
  // 5. PERFIL: PASAPORTE DE AVENTURERO FINANCIERO CON 5 SELLOS DE TINTA
  // ============================================================================
  function renderProfilePassport() {
    const host = document.getElementById('sv-passport-stage');
    if (!host) return;

    const state = window.AF.gameState || {};
    const completed = state.completedLevels || [];
    const exams = state.worldExams || {};
    const player = window.AF.playerName || state.playerName || 'Aventurero';
    const rank = window.AF.economy?.getPlayerLevelInfo ? window.AF.economy.getPlayerLevelInfo(state.xp || 0) : { level: 1, title: 'Novato Financiero' };

    const worlds = [
      { id: 1, boss: 11,  name: 'Archipiélago', icon: '🏝️', color: '#0284c7', rot: '-6deg' },
      { id: 2, boss: 206, name: 'Comercio',     icon: '🛍️', color: '#ea580c', rot: '5deg' },
      { id: 3, boss: 306, name: 'Ahorro',       icon: '🏦', color: '#16a34a', rot: '-4deg' },
      { id: 4, boss: 406, name: 'Puerto',       icon: '⛵', color: '#7c3aed', rot: '6deg' },
      { id: 5, boss: 506, name: 'Metrópolis',   icon: '👑', color: '#d97706', rot: '-5deg' }
    ];

    const stampedCount = worlds.filter(w => completed.includes(w.boss)).length;

    host.innerHTML = `
      <div class="sv-passport-card">
        <div class="sv-passport-head">
          <div class="sv-passport-brand">
            <span class="sv-passport-crest" aria-hidden="true">🛂</span>
            <div>
              <strong>PASAPORTE DE AVENTURERO FINANCIERO</strong>
              <small>Titular: ${player} • ${rank.title} (Nvl ${rank.level}) • Sellos: ${stampedCount}/5 Mundos</small>
            </div>
          </div>
          <span class="badge-pill" style="background:rgba(250,204,21,0.2);color:#fef08a;border:1.5px solid #facc15;">
            FOLIO AF-${String((state.totalCoinsEarned || 0) + 1024)}
          </span>
        </div>

        <div class="sv-passport-stamps-grid">
          ${worlds.map(w => {
            const stamped = completed.includes(w.boss);
            const ex = exams[w.id];
            return `
              <div class="sv-stamp-slot ${stamped ? 'is-stamped' : 'is-pending'}"
                   style="--stamp-color:${w.color};--stamp-rot:${w.rot};">
                <div class="sv-stamp-seal">
                  <span style="font-size:1.55rem;line-height:1;">${stamped ? w.icon : '🔒'}</span>
                  <span class="sv-stamp-world">MUNDO ${w.id}</span>
                  ${stamped ? '<span style="font-size:0.62rem;font-weight:900;">✓ SELLADO</span>' : ''}
                </div>
                <strong style="font-size:0.78rem;line-height:1.15;">${w.name}</strong>
                <span class="sv-stamp-status">
                  ${stamped ? (ex ? `Examen ${ex.grade.toFixed(1)}/10` : 'Conquistado') : 'Sin sellar'}
                </span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ============================================================================
  // 6. ESCENA DE BIENVENIDA: MUELLE Y BARQUITO PERSONALIZABLE DE PIGCOIN
  // ============================================================================
  const SAIL_THEMES = {
    orange: { label: 'Naranja Aventura', main: '#f97316', trim: '#fde047', dot: '#f97316' },
    blue:   { label: 'Azul Capitán',     main: '#0284c7', trim: '#7dd3fc', dot: '#0284c7' },
    green:  { label: 'Verde Explorador', main: '#16a34a', trim: '#86efac', dot: '#16a34a' },
    gold:   { label: 'Dorado Real',      main: '#eab308', trim: '#fef08a', dot: '#eab308' }
  };

  function selectSailColor(colorKey) {
    if (!SAIL_THEMES[colorKey]) return;
    if (window.AF.gameState) {
      window.AF.gameState.boatColor = colorKey;
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    }
    if (window.AF.audio?.playTone) {
      window.AF.audio.playTone(784, 70, 'sine', 0.14);
      setTimeout(() => window.AF.audio.playTone(1046.5, 130, 'triangle', 0.14), 75);
    }
    renderIntroHarbor();
  }

  function renderIntroHarbor() {
    const host = document.getElementById('sv-intro-harbor-stage');
    if (!host) return;

    const curKey = window.AF.gameState?.boatColor || 'orange';
    const theme = SAIL_THEMES[curKey] || SAIL_THEMES.orange;
    const isDark = document.body.classList.contains('dark-theme');

    host.innerHTML = `
      <div class="sv-intro-harbor">
        <svg viewBox="0 0 560 205" class="sv-harbor-svg" role="img" aria-label="Barquito de Pigcoin listo para zarpar">
          <defs>
            <linearGradient id="svHarborSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${isDark ? '#0f172a' : '#0284c7'}"/>
              <stop offset="100%" stop-color="${isDark ? '#1e3a8a' : '#bae6fd'}"/>
            </linearGradient>
          </defs>
          <rect width="560" height="150" fill="url(#svHarborSky)"/>

          ${isDark ? `
            <circle cx="476" cy="42" r="18" fill="#fef08a"/>
            <circle cx="483" cy="37" r="15" fill="#0f172a"/>
            <circle cx="80" cy="34" r="2" fill="#fff"/><circle cx="190" cy="24" r="2.2" fill="#fde047"/><circle cx="340" cy="36" r="2" fill="#fff"/>
          ` : `
            <circle cx="476" cy="42" r="22" fill="#fde047"/>
            <circle cx="476" cy="42" r="32" fill="#fef08a" opacity="0.3"/>
            <g fill="#ffffff" opacity="0.88">
              <ellipse cx="110" cy="44" rx="36" ry="12"/><ellipse cx="130" cy="38" rx="22" ry="10"/>
              <ellipse cx="330" cy="36" rx="40" ry="12"/><ellipse cx="354" cy="30" rx="24" ry="10"/>
            </g>
          `}

          <!-- Isla lejana y muelle de madera -->
          <path d="M 380 144 Q 445 96 510 120 Q 540 112 560 144 Z" fill="#16a34a" opacity="0.88"/>
          <rect x="0" y="128" width="128" height="12" rx="3" fill="#92400e"/>
          <rect x="20" y="140" width="10" height="32" fill="#78350f"/>
          <rect x="92" y="140" width="10" height="32" fill="#78350f"/>

          <!-- Barquito de Pigcoin meciéndose -->
          <g class="sv-boat-rock">
            <!-- Mástil y velas con color elegido -->
            <line x1="274" y1="30" x2="274" y2="128" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
            <polygon points="277,32 344,112 277,112" fill="${theme.main}" stroke="#ffffff" stroke-width="2"/>
            <polygon points="271,44 220,112 271,112" fill="${theme.trim}" stroke="#ffffff" stroke-width="2"/>
            <!-- Banderita arriba -->
            <polygon points="274,26 302,34 274,42" fill="#facc15"/>
            <!-- Pigcoin saludando en cubierta -->
            <image href="assets/mascots/pig.svg" x="210" y="76" width="58" height="58"/>
            <!-- Casco del barquito -->
            <path d="M 196 122 L 352 122 L 332 152 L 216 152 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>
            <line x1="204" y1="134" x2="344" y2="134" stroke="${theme.trim}" stroke-width="4"/>
            <circle cx="250" cy="142" r="4" fill="#fef08a"/><circle cx="298" cy="142" r="4" fill="#fef08a"/>
          </g>

          <!-- Olas turquesa -->
          <path d="M -20 150 Q 40 136 100 150 T 220 150 T 340 150 T 460 150 T 580 150 L 580 205 L -20 205 Z" fill="#0ea5e9"/>
          <path d="M -20 168 Q 50 156 120 168 T 260 168 T 400 168 T 540 168 T 640 168 L 640 205 L -20 205 Z" fill="#0284c7"/>
        </svg>
      </div>

      <div class="sv-sail-picker" role="group" aria-label="Color de vela de tu barco">
        <span style="font-size:0.78rem;font-weight:800;color:var(--text-muted);">⛵ Color de tu vela:</span>
        ${Object.entries(SAIL_THEMES).map(([k, cfg]) => `
          <button type="button" class="sv-sail-chip ${k === curKey ? 'active' : ''}"
                  onclick="window.AF.screenVisuals.selectSailColor('${k}')">
            <span class="sv-sail-dot" style="background:${cfg.dot};"></span>
            ${cfg.label}
          </button>
        `).join('')}
      </div>
    `;
  }

  function initScreenVisuals() {
    renderVocabFlashcards();
    renderIntroHarbor();
    renderProfilePassport();
  }

  window.AF.screenVisuals = {
    setShopKeeperLine,
    buildBudgetJarsHtml,
    renderMusicTurntable,
    renderVocabFlashcards,
    toggleVocabFlip,
    toggleVocabMastered,
    flipAllVocab,
    renderProfilePassport,
    renderIntroHarbor,
    selectSailColor
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScreenVisuals);
  } else {
    initScreenVisuals();
  }
})();
