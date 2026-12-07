/**
 * ==============================================================================
 * AVENTURA FINANCIERA — MODO HISTORIA, CINEMÁTICA INTRO 20s Y ESCENAS DE MUNDO
 * ==============================================================================
 * - Cinemática Introductoria animada de 20 segundos (4 actos saltables) con
 *   Pigcoin, el Rey Deuda y los 4 Mentores, con voz propia por personaje.
 * - Escenas cortas con voz y expresiones animadas al desbloquear/entrar a cada mundo.
 * - Sistema compartido de perfiles vocales y reacciones expresivas SVG.
 */

window.AF = window.AF || {};

(function() {
  const VOICE_PROFILES = {
    pig:        { name: 'Pigcoin',           title: 'Guía del Archipiélago',        avatar: 'assets/mascots/pig.svg',                  gender: 'female', pitch: 1.24, rate: 1.05, fx: 'hero',    isVillain: false },
    rey_deuda:  { name: 'Rey Deuda',         title: 'Señor de las Trampas',         avatar: 'assets/characters/rey-deuda.svg',         gender: 'male',   pitch: 0.72, rate: 0.94, fx: 'villain', isVillain: true  },
    clara:      { name: 'Doña Clara',        title: 'Comerciante Sabia',            avatar: 'assets/characters/clara-merchant.svg',    gender: 'female', pitch: 1.04, rate: 1.00, fx: 'warm',    isVillain: false },
    mateo:      { name: 'Don Mateo',         title: 'Banquero de las Metas',        avatar: 'assets/characters/mateo-banker.svg',      gender: 'male',   pitch: 0.84, rate: 0.95, fx: 'warm',    isVillain: false },
    lucas:      { name: 'Jorge el Inventor', title: 'Emprendedor del Puerto',       avatar: 'assets/characters/lucas-inventor.svg',    gender: 'male',   pitch: 1.14, rate: 1.06, fx: 'hero',    isVillain: false },
    sofia:      { name: 'Licenciada María Paula', title: 'Estratega de la Metrópolis',  avatar: 'assets/characters/sofia-architect.svg',   gender: 'female', pitch: 0.99, rate: 1.00, fx: 'warm',    isVillain: false }
  };

  const MOOD_META = {
    happy: {
      label: 'Entusiasta',
      border: '#facc15',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#facc15"><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.2 5.8 21 7.5 14 2 9.5 9 9"/></svg>'
    },
    excited: {
      label: '¡Alegría!',
      border: '#4ade80',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"><path d="M12 3v12"/><circle cx="12" cy="19.5" r="1.5" fill="#4ade80"/></svg>'
    },
    thinking: {
      label: 'Explicando',
      border: '#38bdf8',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/></svg>'
    },
    concerned: {
      label: 'Alerta',
      border: '#fb923c',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r="0.8" fill="#fb923c"/></svg>'
    },
    determined: {
      label: 'Decisión',
      border: '#38bdf8',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#38bdf8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>'
    },
    proud: {
      label: 'Orgullo',
      border: '#facc15',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#facc15"><path d="M3 18h18l-2-10-4 4-3-6-3 6-4-4-2 10z"/></svg>'
    },
    villain: {
      label: 'Amenaza',
      border: '#f43f5e',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#f43f5e"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>'
    }
  };

  const UI_ICO = {
    skip: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="4 5 14 12 4 19"/><rect x="16" y="5" width="3.5" height="14" rx="1"/></svg>',
    next: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><polyline points="9 6 15 12 9 18"/></svg>',
    voiceOn: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    voiceOff: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg>'
  };

  function getMoodMeta(mood) {
    return MOOD_META[mood] || MOOD_META.happy;
  }

  function playStoryCue(kind) {
    if (!window.AF.audio?.playTone) return;
    if (kind === 'sunrise') {
      [392, 523.25, 659.25, 783.99].forEach((f, i) => setTimeout(() => window.AF.audio.playTone(f, 190, 'triangle', 0.11), i * 130));
    } else if (kind === 'villain') {
      [146.83, 138.59, 110.0, 92.5].forEach((f, i) => setTimeout(() => window.AF.audio.playTone(f, 260, 'sawtooth', 0.1), i * 115));
    } else if (kind === 'alliance') {
      [440, 554.37, 659.25, 880].forEach((f, i) => setTimeout(() => window.AF.audio.playTone(f, 175, 'triangle', 0.12), i * 110));
    } else if (kind === 'launch') {
      if (window.AF.audio.playFanfare) window.AF.audio.playFanfare();
    } else {
      window.AF.audio.playTone(587.33, 95, 'triangle', 0.09);
      setTimeout(() => window.AF.audio.playTone(880, 140, 'triangle', 0.09), 90);
    }
  }

  function speakCharacter(charKey, text, onEnd, forceSpeak = true) {
    const prof = VOICE_PROFILES[charKey] || VOICE_PROFILES.pig;
    if (window.AF.audio?.speakText) {
      window.AF.audio.speakText(text, {
        gender: prof.gender,
        pitch: prof.pitch,
        rate: prof.rate,
        fx: prof.fx,
        force: forceSpeak,
        onEnd
      });
    } else if (typeof onEnd === 'function') {
      onEnd();
    }
  }

  // ============================================================================
  // ESCENARIOS SVG ANIMADOS PARA LA INTRO DE 20 SEGUNDOS
  // ============================================================================
  function buildIntroBgSvg(actIdx) {
    if (actIdx === 0) {
      return `
        <svg class="sm-scene-bg" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="smSky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0369a1"/><stop offset="58%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient>
          </defs>
          <rect width="960" height="330" fill="url(#smSky1)"/>
          <circle cx="770" cy="108" r="56" fill="#fef08a" opacity="0.28"/>
          <circle cx="770" cy="108" r="34" fill="#fde047"/>
          <g fill="#ffffff" opacity="0.82">
            <ellipse cx="190" cy="96" rx="68" ry="18"/><ellipse cx="225" cy="84" rx="44" ry="16"/>
            <ellipse cx="520" cy="82" rx="74" ry="18"/><ellipse cx="565" cy="70" rx="42" ry="16"/>
          </g>
          <!-- Islas doradas del Archipiélago -->
          <path d="M90 326 Q175 244 270 326 Z" fill="#15803d"/>
          <path d="M295 326 Q420 226 550 326 Z" fill="#16a34a"/>
          <path d="M620 326 Q750 236 880 326 Z" fill="#0f766e"/>
          <g fill="#fde047" opacity="0.85">
            <circle cx="178" cy="252" r="5"/><circle cx="422" cy="236" r="6"/><circle cx="752" cy="244" r="5.5"/>
          </g>
          <!-- Olas animadas -->
          <path class="sm-wave-slow" d="M-80 318 Q0 298 80 318 T240 318 T400 318 T560 318 T720 318 T880 318 T1040 318 T1200 318 L1200 480 L-80 480 Z" fill="#0284c7"/>
          <path class="sm-wave-fast" d="M-80 368 Q0 348 80 368 T240 368 T400 368 T560 368 T720 368 T880 368 T1040 368 T1200 368 L1200 480 L-80 480 Z" fill="#0369a1"/>
        </svg>
      `;
    }
    if (actIdx === 1) {
      return `
        <svg class="sm-scene-bg" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="smSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090414"/><stop offset="55%" stop-color="#3b0764"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>
          </defs>
          <rect width="960" height="480" fill="url(#smSky2)"/>
          <!-- Nubes de tormenta -->
          <g fill="#1e0636" opacity="0.88">
            <ellipse cx="180" cy="70" rx="140" ry="44"/><ellipse cx="480" cy="58" rx="180" ry="52"/><ellipse cx="790" cy="74" rx="150" ry="46"/>
          </g>
          <!-- Rayos morados/dorados -->
          <g class="sm-lightning-bolt" stroke="#fef08a" stroke-width="5" fill="none" stroke-linejoin="round">
            <polyline points="210,74 176,162 216,174 166,282"/>
            <polyline points="750,82 784,174 742,188 796,296"/>
          </g>
          <!-- Sombras de las islas invadidas -->
          <path d="M60 360 Q210 264 360 360 Z" fill="#1e1038"/>
          <path d="M580 360 Q740 250 910 360 Z" fill="#1e1038"/>
          <path class="sm-wave-fast" d="M-80 344 Q0 322 80 344 T240 344 T400 344 T560 344 T720 344 T880 344 T1040 344 T1200 344 L1200 480 L-80 480 Z" fill="#2e1065"/>
        </svg>
      `;
    }
    if (actIdx === 2) {
      return `
        <svg class="sm-scene-bg" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="smSky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#07142b"/><stop offset="52%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
          </defs>
          <rect width="960" height="480" fill="url(#smSky3)"/>
          <g class="sm-sunburst" opacity="0.16" fill="#fef08a">
            <polygon points="480,240 430,-60 530,-60"/>
            <polygon points="480,240 860,60 800,145"/>
            <polygon points="480,240 880,320 820,400"/>
            <polygon points="480,240 100,60 160,145"/>
            <polygon points="480,240 80,320 140,400"/>
          </g>
          <circle cx="480" cy="230" r="190" fill="rgba(56, 189, 248, 0.16)"/>
          <path class="sm-wave-slow" d="M-80 374 Q0 356 80 374 T240 374 T400 374 T560 374 T720 374 T880 374 T1040 374 T1200 374 L1200 480 L-80 480 Z" fill="#0c4a6e"/>
        </svg>
      `;
    }
    return `
      <svg class="sm-scene-bg" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="smSky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#061634"/><stop offset="50%" stop-color="#0284c7"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
        </defs>
        <rect width="960" height="480" fill="url(#smSky4)"/>
        <g class="sm-sunburst" opacity="0.22" fill="#fef08a">
          <polygon points="480,270 435,-50 525,-50"/>
          <polygon points="480,270 840,10 890,90"/>
          <polygon points="480,270 120,10 70,90"/>
          <polygon points="480,270 940,260 940,340"/>
          <polygon points="480,270 20,260 20,340"/>
        </g>
        <circle cx="480" cy="280" r="145" fill="#fef08a" opacity="0.25"/>
        <path class="sm-wave-slow" d="M-80 364 Q0 344 80 364 T240 364 T400 364 T560 364 T720 364 T880 364 T1040 364 T1200 364 L1200 480 L-80 480 Z" fill="#0369a1"/>
      </svg>
    `;
  }

  // ============================================================================
  // 1. CINEMÁTICA INTRODUCTORIA ANIMADA DE 20 SEGUNDOS (PIGCOIN vs REY DEUDA)
  // ============================================================================
  const INTRO_ACTS = [
    {
      durationMs: 5000,
      chapter: 'ACTO 1 DE 4 · EL ARCHIPIÉLAGO DORADO',
      speaker: 'pig',
      mood: 'happy',
      cue: 'sunrise',
      text: '¡Hola, aventurero! Soy Pigcoin. Durante años, las islas de nuestro Archipiélago brillaron gracias al ahorro, el presupuesto y las decisiones inteligentes...'
    },
    {
      durationMs: 5600,
      chapter: 'ACTO 2 DE 4 · LA SOMBRA DEL REY DEUDA',
      speaker: 'rey_deuda',
      mood: 'villain',
      cue: 'villain',
      shake: true,
      text: '¡JA, JA, JA! ¡Se acabó el ahorro! Soy el Rey Deuda. Llenaré sus cinco mundos de gastos hormiga, falsas ofertas y préstamos imposibles. ¡Nadie podrá detenerme!'
    },
    {
      durationMs: 5200,
      chapter: 'ACTO 3 DE 4 · LA ALIANZA DE LOS MENTORES',
      speaker: 'pig',
      mood: 'determined',
      cue: 'alliance',
      text: '¡No mientras estemos juntos! Doña Clara, Don Mateo, Jorge el Inventor y la Licenciada María Paula ya nos esperan en los cinco mundos para enseñarnos sus mejores secretos.'
    },
    {
      durationMs: 4200,
      chapter: 'ACTO 4 DE 4 · ¡TU AVENTURA COMIENZA!',
      speaker: 'pig',
      mood: 'excited',
      cue: 'launch',
      isFinale: true,
      text: 'Supera las 35 islas, derrota a los secuaces del Rey Deuda y conviértete en un verdadero Titán Financiero. ¡Es hora de zarpar!'
    }
  ];

  let activeOverlayCleanup = null;

  function playIntroCinematic(onComplete = null, forceReplay = false) {
    const gs = window.AF.gameState;
    if (!forceReplay && gs?.storyIntroSeen) {
      if (typeof onComplete === 'function') onComplete();
      return false;
    }
    if (window.AF.teacherBridge?.isDemoActive?.() && !forceReplay) {
      if (typeof onComplete === 'function') onComplete();
      return false;
    }
    if (activeOverlayCleanup) activeOverlayCleanup();

    let actIdx = 0;
    let voiceMuted = gs?.settings?.voice === false;
    let actVoiceDone = true;
    let actStartMs = performance.now();
    let tickTimer = null;
    let typeTimer = null;
    let finished = false;

    const overlay = document.createElement('div');
    overlay.id = 'sm-intro-cinematic';
    overlay.className = 'sm-theater-backdrop';
    overlay.innerHTML = `
      <div class="sm-theater-frame" id="sm-frame">
        <div class="sm-bar-top">
          <span class="sm-chapter-pill" id="sm-chapter-pill">HISTORIA · AVENTURA FINANCIERA</span>
          <div class="sm-top-actions">
            <button type="button" class="sm-ctrl-btn" id="sm-voice-toggle">${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span></button>
            <button type="button" class="sm-ctrl-btn" id="sm-skip-btn">${UI_ICO.skip} <span>Saltar Intro</span></button>
          </div>
        </div>

        <div class="sm-stage" id="sm-stage"></div>

        <div class="sm-timeline" style="grid-template-columns:repeat(${INTRO_ACTS.length},1fr);">
          ${INTRO_ACTS.map((_, i) => `<div class="sm-seg-track"><div class="sm-seg-fill" id="sm-seg-${i}"></div></div>`).join('')}
        </div>

        <div class="sm-dialogue-bar">
          <div class="sm-speaker-thumb" id="sm-thumb"><img src="assets/mascots/pig.svg" alt=""></div>
          <div class="sm-sub-col">
            <div class="sm-speaker-head">
              <span class="sm-speaker-name" id="sm-speaker-name">PIGCOIN</span>
              <span class="sm-mood-chip" id="sm-mood-chip">Entusiasta</span>
              <span class="sm-voice-waves" id="sm-waves"><i></i><i></i><i></i><i></i></span>
            </div>
            <p class="sm-subtitle-text" id="sm-subtitle"></p>
          </div>
          <div class="sm-dialogue-cta">
            <button type="button" class="sm-ctrl-btn is-primary" id="sm-next-btn"><span>Siguiente</span> ${UI_ICO.next}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const frameEl = overlay.querySelector('#sm-frame');
    const pillEl = overlay.querySelector('#sm-chapter-pill');
    const stageEl = overlay.querySelector('#sm-stage');
    const thumbEl = overlay.querySelector('#sm-thumb');
    const nameEl = overlay.querySelector('#sm-speaker-name');
    const moodEl = overlay.querySelector('#sm-mood-chip');
    const wavesEl = overlay.querySelector('#sm-waves');
    const subEl = overlay.querySelector('#sm-subtitle');
    const nextBtn = overlay.querySelector('#sm-next-btn');
    const voiceBtn = overlay.querySelector('#sm-voice-toggle');
    const skipBtn = overlay.querySelector('#sm-skip-btn');

    function cleanup(markSeen = true) {
      if (finished) return;
      finished = true;
      if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
      if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
      window.removeEventListener('keydown', onKey);
      window.AF.audio?.stopSpeaking?.();
      overlay.remove();
      activeOverlayCleanup = null;
      if (markSeen && window.AF.gameState) {
        window.AF.gameState.storyIntroSeen = true;
        window.AF.saveSystem?.saveState?.();
      }
      if (typeof onComplete === 'function') onComplete();
    }
    activeOverlayCleanup = () => cleanup(false);

    function onKey(e) {
      if (e.key === 'Escape') cleanup(true);
      else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        advanceAct();
      }
    }
    window.addEventListener('keydown', onKey);

    function renderAct(idx) {
      actIdx = idx;
      actStartMs = performance.now();
      const act = INTRO_ACTS[idx];
      const sp = VOICE_PROFILES[act.speaker] || VOICE_PROFILES.pig;
      const md = getMoodMeta(act.mood);

      frameEl.classList.toggle('is-villain', Boolean(sp.isVillain));
      pillEl.classList.toggle('is-villain', Boolean(sp.isVillain));
      pillEl.textContent = act.chapter;

      thumbEl.classList.toggle('is-villain', Boolean(sp.isVillain));
      thumbEl.innerHTML = `<img src="${sp.avatar}" alt="${sp.name}">`;
      nameEl.classList.toggle('is-villain', Boolean(sp.isVillain));
      nameEl.textContent = sp.name;
      moodEl.textContent = md.label;

      if (act.isFinale) {
        nextBtn.className = 'sm-ctrl-btn is-gold';
        nextBtn.innerHTML = `${UI_ICO.play} <span>¡Zarpar Ahora!</span>`;
      } else {
        nextBtn.className = 'sm-ctrl-btn is-primary';
        nextBtn.innerHTML = `<span>Siguiente</span> ${UI_ICO.next}`;
      }

      // Escenario y actores por acto
      let actorsHtml = '';
      if (idx === 0) {
        actorsHtml = `
          <div class="sm-actor is-hero-enter sm-expr-wrap sm-expr-happy">
            <span class="sm-expr-badge" style="border-color:${md.border};">${md.svg}</span>
            <img class="sm-actor-img" src="assets/mascots/pig.svg" alt="Pigcoin">
          </div>
        `;
      } else if (idx === 1) {
        actorsHtml = `
          <div class="sm-actor is-dimmed" style="margin-right:20px;">
            <img class="sm-actor-img" style="width:128px;height:128px;" src="assets/mascots/pig.svg" alt="Pigcoin">
          </div>
          <div class="sm-actor is-villain-drop sm-expr-wrap sm-expr-villain">
            <span class="sm-expr-badge" style="border-color:#f43f5e;">${md.svg}</span>
            <img class="sm-actor-img is-boss" src="assets/characters/rey-deuda.svg" alt="Rey Deuda">
          </div>
        `;
      } else if (idx === 2) {
        const alliance = [
          { key: 'clara', world: 'Mundo 2' },
          { key: 'mateo', world: 'Mundo 3' },
          { key: 'pig',   world: 'Guía', big: true },
          { key: 'lucas', world: 'Mundo 4' },
          { key: 'sofia', world: 'Mundo 5' }
        ];
        actorsHtml = `
          <div class="sm-alliance-row">
            ${alliance.map((m, mi) => {
              const mp = VOICE_PROFILES[m.key];
              return `
                <div class="sm-alliance-card sm-expr-wrap ${m.big ? 'sm-expr-determined' : 'sm-expr-happy'}" style="animation-delay:${mi * 35}ms;${m.big ? 'border-color:#38bdf8;transform:translateY(-12px);' : ''}">
                  ${m.big ? `<span class="sm-expr-badge" style="border-color:#38bdf8;">${md.svg}</span>` : ''}
                  <img src="${mp.avatar}" alt="${mp.name}" style="${m.big ? 'width:116px;height:116px;' : ''}">
                  <strong>${mp.name}</strong>
                  <small>${m.world}</small>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        actorsHtml = `
          <div class="sm-title-banner">
            <span>CAPÍTULO 1 · EL ARCHIPIÉLAGO ORIGINAL</span>
            <strong>AVENTURA FINANCIERA</strong>
          </div>
          <div class="sm-actor is-hero-enter sm-expr-wrap sm-expr-excited">
            <span class="sm-expr-badge" style="border-color:#4ade80;">${md.svg}</span>
            <img class="sm-actor-img" style="width:190px;height:190px;" src="assets/mascots/pig.svg" alt="Pigcoin">
          </div>
        `;
      }

      stageEl.innerHTML = `${buildIntroBgSvg(idx)}<div class="sm-actors-layer">${actorsHtml}</div>`;
      stageEl.classList.remove('is-shake');
      if (act.shake) {
        void stageEl.offsetWidth;
        stageEl.classList.add('is-shake');
      }

      // Actualizar segmentos previos/futuros
      INTRO_ACTS.forEach((_, i) => {
        const f = overlay.querySelector(`#sm-seg-${i}`);
        if (f) f.style.width = i < idx ? '100%' : '0%';
      });

      // Subtítulo tipo máquina de escribir
      if (typeTimer) clearInterval(typeTimer);
      let pos = 0;
      subEl.textContent = '';
      wavesEl.classList.toggle('is-silent', voiceMuted);
      typeTimer = setInterval(() => {
        pos += 2;
        if (pos >= act.text.length) {
          subEl.textContent = act.text;
          clearInterval(typeTimer);
          typeTimer = null;
        } else {
          subEl.textContent = act.text.slice(0, pos);
        }
      }, 24);

      playStoryCue(act.cue);
      actVoiceDone = voiceMuted;
      if (!voiceMuted) {
        speakCharacter(act.speaker, act.text, () => {
          actVoiceDone = true;
          if (wavesEl) wavesEl.classList.add('is-silent');
        }, true);
      }
    }

    function advanceAct() {
      if (actIdx < INTRO_ACTS.length - 1) {
        renderAct(actIdx + 1);
      } else {
        cleanup(true);
      }
    }

    skipBtn.onclick = () => cleanup(true);
    nextBtn.onclick = () => advanceAct();
    voiceBtn.onclick = () => {
      voiceMuted = !voiceMuted;
      voiceBtn.innerHTML = `${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span>`;
      if (voiceMuted) {
        window.AF.audio?.stopSpeaking?.();
        wavesEl.classList.add('is-silent');
      } else {
        wavesEl.classList.remove('is-silent');
        speakCharacter(INTRO_ACTS[actIdx].speaker, INTRO_ACTS[actIdx].text, () => wavesEl.classList.add('is-silent'));
      }
    };

    renderAct(0);

    // Avance automático fluido esperando a que termine la voz sin cortar frases a la mitad (máx +4.5s de gracia)
    tickTimer = setInterval(() => {
      const act = INTRO_ACTS[actIdx];
      const elapsed = performance.now() - actStartMs;
      const pct = Math.min(100, (elapsed / act.durationMs) * 100);
      const fill = overlay.querySelector(`#sm-seg-${actIdx}`);
      if (fill) fill.style.width = pct.toFixed(1) + '%';
      const readyToAdvance = (elapsed >= act.durationMs && actVoiceDone) || elapsed >= (act.durationMs + 4500);
      if (readyToAdvance) {
        if (actIdx < INTRO_ACTS.length - 1) {
          renderAct(actIdx + 1);
        } else {
          cleanup(true);
        }
      }
    }, 60);

    return true;
  }

  // ============================================================================
  // 2. ESCENAS CORTAS CON VOZ Y EXPRESIONES AL CAMBIAR DE MUNDO (MUNDOS 1–5)
  // ============================================================================
  const WORLD_STORY_SCENES = {
    1: {
      chapter: 'CAPÍTULO 1 · EL ARCHIPIÉLAGO ORIGINAL',
      skyTop: '#0369a1', skyBot: '#fef3c7', sea: '#0284c7',
      mentor: 'pig',
      beats: [
        { speaker: 'pig', mood: 'excited', text: '¡Bienvenido al Archipiélago Original! Aquí el Rey Deuda intenta confundir a todos con antojos y gastos por impulso.' },
        { speaker: 'pig', mood: 'determined', text: 'Nuestra primera misión es distinguir necesidades vitales de deseos y llenar tu alcancía paso a paso. ¡Vamos por la Isla 1!' }
      ]
    },
    2: {
      chapter: 'CAPÍTULO 2 · ISLA DEL COMERCIO',
      skyTop: '#0ea5e9', skyBot: '#fde68a', sea: '#0369a1',
      mentor: 'clara',
      beats: [
        { speaker: 'clara', mood: 'excited', text: '¡Qué alegría recibirte en la Isla del Comercio! Soy Doña Clara. El Rey Deuda llenó mis puestos de letreros con descuentos falsos.' },
        { speaker: 'pig', mood: 'concerned', text: '¡Tranquila, Doña Clara! Venimos listos para revisar cada precio por kilo y nunca dejar que nos den mal el cambio.' },
        { speaker: 'clara', mood: 'proud', text: '¡Esa es la actitud! Usa tu balanza financiera en el Gran Mercado y nadie podrá engañarte con ofertas tramposas.' }
      ]
    },
    3: {
      chapter: 'CAPÍTULO 3 · CIUDAD DEL AHORRO',
      skyTop: '#1e3a8a', skyBot: '#fed7aa', sea: '#1d4ed8',
      mentor: 'mateo',
      beats: [
        { speaker: 'mateo', mood: 'happy', text: '¡Es un honor darte la bienvenida a la Ciudad del Ahorro! Soy Don Mateo, guardián del Banco de las Metas.' },
        { speaker: 'mateo', mood: 'thinking', text: 'Aquí el Rey Deuda quiere que gastes todo hoy para que, ante cualquier imprevisto, tengas que pedirle préstamos caros.' },
        { speaker: 'pig', mood: 'proud', text: '¡Dominaremos los tres sobres cincuenta, treinta, veinte y crearemos un Fondo de Emergencia indestructible!' }
      ]
    },
    4: {
      chapter: 'CAPÍTULO 4 · PUERTO DE LAS OPORTUNIDADES',
      skyTop: '#0f766e', skyBot: '#fef08a', sea: '#0369a1',
      mentor: 'lucas',
      beats: [
        { speaker: 'lucas', mood: 'excited', text: '¡Saludos en el Puerto de las Oportunidades! Soy Jorge el Inventor. ¡Aquí nacen los mejores emprendimientos escolares!' },
        { speaker: 'lucas', mood: 'thinking', text: 'El truco del Rey Deuda es hacerte creer que todo el dinero de las ventas es ganancia... ¡hasta que te quedas sin materiales!' },
        { speaker: 'pig', mood: 'determined', text: '¡Restaremos siempre los costos de producción para calcular la ganancia neta real y hacer crecer nuestro taller!' }
      ]
    },
    5: {
      chapter: 'CAPÍTULO 5 · METRÓPOLIS FINANCIERA',
      skyTop: '#090d1f', skyBot: '#4c1d95', sea: '#1e1b4b',
      mentor: 'sofia',
      beats: [
        { speaker: 'sofia', mood: 'proud', text: '¡Has llegado a la gran cumbre: la Metrópolis Financiera! Soy la Licenciada María Paula y estoy orgullosa de todo lo que lograste.' },
        { speaker: 'sofia', mood: 'determined', text: 'Aquí te enfrentarás al reto final: proteger tu futuro contra la inflación, diversificar inversiones y detectar estafas.' },
        { speaker: 'pig', mood: 'excited', text: '¡Con todo lo aprendido en los cinco mundos, venceremos al Rey Deuda y ganaremos el Gran Título de Titán Financiero!' }
      ]
    }
  };

  function playWorldStoryScene(worldId, onDone = null, forceReplay = false) {
    const wId = Number(worldId) || 1;
    const scene = WORLD_STORY_SCENES[wId];
    if (!scene) {
      if (typeof onDone === 'function') onDone();
      return false;
    }

    const gs = window.AF.gameState;
    if (gs) {
      gs.seenWorldStories = Array.isArray(gs.seenWorldStories) ? gs.seenWorldStories : [];
      if (!forceReplay && gs.seenWorldStories.includes(wId)) {
        if (typeof onDone === 'function') onDone();
        return false;
      }
      if (!gs.seenWorldStories.includes(wId)) {
        gs.seenWorldStories.push(wId);
        window.AF.saveSystem?.saveState?.();
      }
    }

    if (activeOverlayCleanup) activeOverlayCleanup();

    let beatIdx = 0;
    let typeTimer = null;
    let voiceMuted = gs?.settings?.voice === false;
    let finished = false;
    const mentorProf = VOICE_PROFILES[scene.mentor] || VOICE_PROFILES.pig;

    const overlay = document.createElement('div');
    overlay.id = 'sm-world-story';
    overlay.className = 'sm-theater-backdrop';
    overlay.innerHTML = `
      <div class="sm-theater-frame">
        <div class="sm-bar-top">
          <span class="sm-chapter-pill">${scene.chapter}</span>
          <div class="sm-top-actions">
            <button type="button" class="sm-ctrl-btn" id="smw-voice">${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span></button>
            <button type="button" class="sm-ctrl-btn" id="smw-skip">${UI_ICO.skip} <span>Saltar</span></button>
          </div>
        </div>

        <div class="sm-stage">
          <svg class="sm-scene-bg" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="smWSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${scene.skyTop}"/>
                <stop offset="100%" stop-color="${scene.skyBot}"/>
              </linearGradient>
            </defs>
            <rect width="960" height="350" fill="url(#smWSky)"/>
            <circle cx="480" cy="128" r="54" fill="#fef08a" opacity="0.28"/>
            <circle cx="480" cy="128" r="30" fill="#fde047" opacity="0.9"/>
            <path class="sm-wave-slow" d="M-80 348 Q0 328 80 348 T240 348 T400 348 T560 348 T720 348 T880 348 T1040 348 T1200 348 L1200 480 L-80 480 Z" fill="${scene.sea}"/>
          </svg>
          <div class="sm-actors-layer" id="smw-actors" style="justify-content:space-evenly;"></div>
        </div>

        <div class="sm-timeline" style="grid-template-columns:repeat(${scene.beats.length},1fr);">
          ${scene.beats.map((_, i) => `<div class="sm-seg-track"><div class="sm-seg-fill" id="smw-seg-${i}"></div></div>`).join('')}
        </div>

        <div class="sm-dialogue-bar">
          <div class="sm-speaker-thumb" id="smw-thumb"><img src="${mentorProf.avatar}" alt=""></div>
          <div class="sm-sub-col">
            <div class="sm-speaker-head">
              <span class="sm-speaker-name" id="smw-name">${mentorProf.name}</span>
              <span class="sm-mood-chip" id="smw-mood">Entusiasta</span>
              <span class="sm-voice-waves" id="smw-waves"><i></i><i></i><i></i><i></i></span>
            </div>
            <p class="sm-subtitle-text" id="smw-sub"></p>
          </div>
          <div class="sm-dialogue-cta">
            <button type="button" class="sm-ctrl-btn is-gold" id="smw-next"><span>Continuar</span> ${UI_ICO.next}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const actorsEl = overlay.querySelector('#smw-actors');
    const thumbEl = overlay.querySelector('#smw-thumb');
    const nameEl = overlay.querySelector('#smw-name');
    const moodEl = overlay.querySelector('#smw-mood');
    const wavesEl = overlay.querySelector('#smw-waves');
    const subEl = overlay.querySelector('#smw-sub');
    const nextBtn = overlay.querySelector('#smw-next');
    const skipBtn = overlay.querySelector('#smw-skip');
    const voiceBtn = overlay.querySelector('#smw-voice');

    function closeScene() {
      if (finished) return;
      finished = true;
      if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
      window.removeEventListener('keydown', onKey);
      window.AF.audio?.stopSpeaking?.();
      overlay.remove();
      activeOverlayCleanup = null;
      if (typeof onDone === 'function') onDone();
    }
    activeOverlayCleanup = closeScene;

    function onKey(e) {
      if (e.key === 'Escape') closeScene();
      else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        nextBeat();
      }
    }
    window.addEventListener('keydown', onKey);

    function renderBeat(idx) {
      beatIdx = idx;
      const beat = scene.beats[idx];
      const sp = VOICE_PROFILES[beat.speaker] || VOICE_PROFILES.pig;
      const md = getMoodMeta(beat.mood);
      const isDual = scene.mentor !== 'pig';

      thumbEl.innerHTML = `<img src="${sp.avatar}" alt="${sp.name}">`;
      nameEl.textContent = sp.name;
      moodEl.textContent = md.label;

      if (isDual) {
        const pigActive = beat.speaker === 'pig';
        actorsEl.innerHTML = `
          <div class="sm-actor ${pigActive ? `sm-expr-wrap sm-expr-${beat.mood}` : 'is-dimmed'}">
            ${pigActive ? `<span class="sm-expr-badge" style="border-color:${md.border};">${md.svg}</span>` : ''}
            <img class="sm-actor-img" src="assets/mascots/pig.svg" alt="Pigcoin">
          </div>
          <div class="sm-actor ${!pigActive ? `sm-expr-wrap sm-expr-${beat.mood}` : 'is-dimmed'}">
            ${!pigActive ? `<span class="sm-expr-badge" style="border-color:${md.border};">${md.svg}</span>` : ''}
            <img class="sm-actor-img" src="${mentorProf.avatar}" alt="${mentorProf.name}">
          </div>
        `;
      } else {
        actorsEl.innerHTML = `
          <div class="sm-actor sm-expr-wrap sm-expr-${beat.mood}">
            <span class="sm-expr-badge" style="border-color:${md.border};">${md.svg}</span>
            <img class="sm-actor-img" src="assets/mascots/pig.svg" alt="Pigcoin">
          </div>
        `;
      }

      scene.beats.forEach((_, i) => {
        const f = overlay.querySelector(`#smw-seg-${i}`);
        if (f) f.style.width = i <= idx ? '100%' : '0%';
      });

      nextBtn.innerHTML = idx === scene.beats.length - 1
        ? `${UI_ICO.play} <span>¡Entrar al Mundo ${wId}!</span>`
        : `<span>Continuar</span> ${UI_ICO.next}`;

      if (typeTimer) clearInterval(typeTimer);
      let p = 0;
      subEl.textContent = '';
      wavesEl.classList.toggle('is-silent', voiceMuted);
      typeTimer = setInterval(() => {
        p += 2;
        if (p >= beat.text.length) {
          subEl.textContent = beat.text;
          clearInterval(typeTimer);
          typeTimer = null;
        } else {
          subEl.textContent = beat.text.slice(0, p);
        }
      }, 22);

      playStoryCue('mentor');
      if (!voiceMuted) {
        speakCharacter(beat.speaker, beat.text, () => wavesEl.classList.add('is-silent'));
      }
    }

    function nextBeat() {
      if (beatIdx < scene.beats.length - 1) renderBeat(beatIdx + 1);
      else closeScene();
    }

    skipBtn.onclick = closeScene;
    nextBtn.onclick = nextBeat;
    voiceBtn.onclick = () => {
      voiceMuted = !voiceMuted;
      voiceBtn.innerHTML = `${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span>`;
      if (voiceMuted) {
        window.AF.audio?.stopSpeaking?.();
        wavesEl.classList.add('is-silent');
      } else {
        wavesEl.classList.remove('is-silent');
        speakCharacter(scene.beats[beatIdx].speaker, scene.beats[beatIdx].text, () => wavesEl.classList.add('is-silent'));
      }
    };

    renderBeat(0);
    return true;
  }

  // ============================================================================
  // 3. CINEMÁTICA DE DERROTA PARA JEFES DE MUNDO (2 ACTOS CON VOZ + MENTOR)
  // ============================================================================
  const BOSS_DEFEAT_MENTORS = {
    1: {
      mentor: 'pig',
      mood: 'excited',
      worldLabel: 'MUNDO 1 · ARCHIPIÉLAGO ORIGINAL',
      cheer: '¡Lo lograste! El Rey Hormiga Gastona no volverá a vaciar las alcancías del Archipiélago. ¡Tu disciplina es invencible!'
    },
    2: {
      mentor: 'clara',
      mood: 'proud',
      worldLabel: 'MUNDO 2 · ISLA DEL COMERCIO',
      cheer: '¡Qué orgullo! Venciste a Don Trampas noventa y nueve por ciento usando precio unitario y cálculo real. ¡La Isla del Comercio celebra!'
    },
    3: {
      mentor: 'mateo',
      mood: 'determined',
      worldLabel: 'TORRE FINANCIERA · PISO 3',
      cheer: '¡Defensa magistral! Rompiste las cadenas del Capitán Deuda demostrando que ahorrar vence siempre a los intereses abusivos.'
    },
    4: {
      mentor: 'mateo',
      mood: 'proud',
      worldLabel: 'MUNDO 3 · CIUDAD DEL AHORRO',
      cheer: '¡Magnífico trabajo! Tu Fondo de Emergencia y tu regla cincuenta treinta veinte disiparon por completo al Barón Tormenta.'
    },
    5: {
      mentor: 'lucas',
      mood: 'excited',
      worldLabel: 'MUNDO 4 · PUERTO DE LAS OPORTUNIDADES',
      cheer: '¡Asombroso! Desconectaste a Mecha-Costo tres mil calculando ganancias netas y reinversión como todo un gran emprendedor.'
    },
    6: {
      mentor: 'sofia',
      mood: 'determined',
      worldLabel: 'TORRE FINANCIERA · PISO 6',
      cheer: '¡Escudo digital impecable! Ninguna estafa ni trampa de Phish-Bot Cyber podrá engañar tu criterio financiero.'
    },
    7: {
      mentor: 'sofia',
      mood: 'proud',
      worldLabel: 'MUNDO 5 · METRÓPOLIS FINANCIERA',
      cheer: '¡Victoria histórica! Derrotaste al colosal Titán Inflación. ¡Ahora solo falta el duelo definitivo contra el Rey Deuda en persona!'
    }
  };

  function playBossDefeatCutscene(bossMeta = {}, onComplete = null) {
    if (activeOverlayCleanup) activeOverlayCleanup();
    const gs = window.AF.gameState;
    const floorNum = Number(bossMeta.floor) || 1;
    const mentorCfg = BOSS_DEFEAT_MENTORS[floorNum] || BOSS_DEFEAT_MENTORS[1];
    const mentorProf = VOICE_PROFILES[mentorCfg.mentor] || VOICE_PROFILES.pig;
    const mentorMood = getMoodMeta(mentorCfg.mood);

    const bossName = bossMeta.name || 'JEFE FINANCIERO';
    const defeatQuote = bossMeta.defeatQuote || '¡Imposible! ¡Tu sabiduría financiera me derrotó!';
    const spriteUrl = bossMeta.spriteUrl || 'assets/characters/rey-deuda.svg';
    const voiceProf = bossMeta.voiceProfile || { gender: 'male', pitch: 0.74, rate: 0.94, fx: 'villain' };

    let beatIdx = 0;
    let voiceMuted = gs?.settings?.voice === false;
    let typeTimer = null;
    let finished = false;

    const overlay = document.createElement('div');
    overlay.id = 'sm-boss-defeat-cinematic';
    overlay.className = 'sm-theater-backdrop';
    overlay.innerHTML = `
      <div class="sm-theater-frame is-villain" id="smbd-frame">
        <div class="sm-bar-top">
          <span class="sm-chapter-pill is-villain" id="smbd-pill">CINEMÁTICA DE DERROTA · ${mentorCfg.worldLabel}</span>
          <div class="sm-top-actions">
            <button type="button" class="sm-ctrl-btn" id="smbd-voice">${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span></button>
            <button type="button" class="sm-ctrl-btn" id="smbd-skip">${UI_ICO.skip} <span>Saltar</span></button>
          </div>
        </div>
        <div class="sm-stage" id="smbd-stage"></div>
        <div class="sm-timeline" style="grid-template-columns:repeat(2,1fr);">
          <div class="sm-seg-track"><div class="sm-seg-fill" id="smbd-seg-0"></div></div>
          <div class="sm-seg-track"><div class="sm-seg-fill" id="smbd-seg-1"></div></div>
        </div>
        <div class="sm-dialogue-bar">
          <div class="sm-speaker-thumb is-villain" id="smbd-thumb"><img src="${spriteUrl}" alt=""></div>
          <div class="sm-sub-col">
            <div class="sm-speaker-head">
              <span class="sm-speaker-name is-villain" id="smbd-name">${bossName}</span>
              <span class="sm-mood-chip" id="smbd-mood">Derrotado</span>
              <span class="sm-voice-waves" id="smbd-waves"><i></i><i></i><i></i><i></i></span>
            </div>
            <p class="sm-subtitle-text" id="smbd-sub"></p>
          </div>
          <div class="sm-dialogue-cta">
            <button type="button" class="sm-ctrl-btn is-primary" id="smbd-next"><span>Continuar</span> ${UI_ICO.next}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const frameEl = overlay.querySelector('#smbd-frame');
    const pillEl = overlay.querySelector('#smbd-pill');
    const stageEl = overlay.querySelector('#smbd-stage');
    const thumbEl = overlay.querySelector('#smbd-thumb');
    const nameEl = overlay.querySelector('#smbd-name');
    const moodEl = overlay.querySelector('#smbd-mood');
    const wavesEl = overlay.querySelector('#smbd-waves');
    const subEl = overlay.querySelector('#smbd-sub');
    const nextBtn = overlay.querySelector('#smbd-next');
    const voiceBtn = overlay.querySelector('#smbd-voice');
    const skipBtn = overlay.querySelector('#smbd-skip');

    function closeScene() {
      if (finished) return;
      finished = true;
      if (typeTimer) clearInterval(typeTimer);
      window.removeEventListener('keydown', onKey);
      window.AF.audio?.stopSpeaking?.();
      overlay.remove();
      activeOverlayCleanup = null;
      if (typeof onComplete === 'function') onComplete();
    }
    activeOverlayCleanup = closeScene;

    function onKey(e) {
      if (e.key === 'Escape') closeScene();
      else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        advance();
      }
    }
    window.addEventListener('keydown', onKey);

    function speakCurrentBeat(idx) {
      if (voiceMuted) {
        wavesEl.classList.add('is-silent');
        return;
      }
      wavesEl.classList.remove('is-silent');
      if (idx === 0) {
        if (window.AF.audio?.speakText) {
          window.AF.audio.speakText(defeatQuote, {
            gender: voiceProf.gender || 'male',
            pitch: voiceProf.pitch || 0.75,
            rate: voiceProf.rate || 0.94,
            fx: voiceProf.fx || 'villain',
            force: true,
            onEnd: () => wavesEl.classList.add('is-silent')
          });
        }
      } else {
        speakCharacter(mentorCfg.mentor, mentorCfg.cheer, () => wavesEl.classList.add('is-silent'), true);
      }
    }

    function renderBeat(idx) {
      beatIdx = idx;
      const isBossBeat = idx === 0;
      const text = isBossBeat ? defeatQuote : mentorCfg.cheer;

      frameEl.classList.toggle('is-villain', isBossBeat);
      pillEl.classList.toggle('is-villain', isBossBeat);
      pillEl.textContent = isBossBeat
        ? `JEFE DERROTADO · ${mentorCfg.worldLabel}`
        : `¡VICTORIA DEL MUNDO! · ${mentorCfg.worldLabel}`;

      thumbEl.classList.toggle('is-villain', isBossBeat);
      thumbEl.innerHTML = isBossBeat
        ? `<img src="${spriteUrl}" alt="${bossName}" style="image-rendering:pixelated;">`
        : `<img src="${mentorProf.avatar}" alt="${mentorProf.name}">`;

      nameEl.classList.toggle('is-villain', isBossBeat);
      nameEl.textContent = isBossBeat ? bossName : mentorProf.name;
      moodEl.textContent = isBossBeat ? '¡Vencido!' : mentorMood.label;

      if (isBossBeat) {
        stageEl.innerHTML = `
          ${buildIntroBgSvg(1)}
          <div class="sm-actors-layer" style="flex-direction:column;align-items:center;justify-content:center;width:100%;gap:14px;">
            <div class="sm-defeat-stamp">¡JEFE DERROTADO!</div>
            <div style="display:flex;align-items:flex-end;justify-content:center;gap:42px;">
              <div class="sm-actor sm-expr-wrap sm-expr-determined">
                <img class="sm-actor-img" style="width:136px;height:136px;" src="assets/mascots/pig.svg" alt="Pigcoin">
              </div>
              <div class="sm-actor sm-boss-defeat-fall">
                <img class="sm-actor-img is-boss" style="width:158px;height:158px;image-rendering:pixelated;" src="${spriteUrl}" alt="${bossName}">
              </div>
            </div>
          </div>
        `;
        stageEl.classList.remove('is-shake');
        void stageEl.offsetWidth;
        stageEl.classList.add('is-shake');
        playStoryCue('villain');
      } else {
        stageEl.innerHTML = `
          ${buildIntroBgSvg(3)}
          <div class="sm-actors-layer" style="gap:34px;">
            <div class="sm-actor sm-expr-wrap sm-expr-excited">
              <img class="sm-actor-img" style="width:146px;height:146px;" src="assets/mascots/pig.svg" alt="Pigcoin">
            </div>
            ${mentorCfg.mentor !== 'pig' ? `
              <div class="sm-actor sm-expr-wrap sm-expr-${mentorCfg.mood}">
                <span class="sm-expr-badge" style="border-color:${mentorMood.border};">${mentorMood.svg}</span>
                <img class="sm-actor-img" style="width:166px;height:166px;" src="${mentorProf.avatar}" alt="${mentorProf.name}">
              </div>
            ` : ''}
          </div>
        `;
        playStoryCue('launch');
        window.AF.economy?.launchConfetti?.(55);
      }

      overlay.querySelector('#smbd-seg-0').style.width = '100%';
      overlay.querySelector('#smbd-seg-1').style.width = idx >= 1 ? '100%' : '0%';

      nextBtn.className = isBossBeat ? 'sm-ctrl-btn is-primary' : 'sm-ctrl-btn is-gold';
      nextBtn.innerHTML = isBossBeat
        ? `<span>Celebración</span> ${UI_ICO.next}`
        : `${UI_ICO.play} <span>¡Continuar!</span>`;

      if (typeTimer) clearInterval(typeTimer);
      let p = 0;
      subEl.textContent = '';
      typeTimer = setInterval(() => {
        p += 2;
        if (p >= text.length) {
          subEl.textContent = text;
          clearInterval(typeTimer);
          typeTimer = null;
        } else {
          subEl.textContent = text.slice(0, p);
        }
      }, 20);

      speakCurrentBeat(idx);
    }

    function advance() {
      if (beatIdx === 0) renderBeat(1);
      else closeScene();
    }

    skipBtn.onclick = closeScene;
    nextBtn.onclick = advance;
    voiceBtn.onclick = () => {
      voiceMuted = !voiceMuted;
      voiceBtn.innerHTML = `${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span>`;
      if (voiceMuted) {
        window.AF.audio?.stopSpeaking?.();
        wavesEl.classList.add('is-silent');
      } else {
        speakCurrentBeat(beatIdx);
      }
    };

    renderBeat(0);
    return true;
  }

  window.AF.storyMode = {
    VOICE_PROFILES,
    MOOD_META,
    getMoodMeta,
    speakCharacter,
    playIntroCinematic,
    playWorldStoryScene,
    playBossDefeatCutscene
  };
})();
