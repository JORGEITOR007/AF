/**
 * ==============================================================================
 * AVENTURA FINANCIERA — BANDA SONORA DINÁMICA ADAPTATIVA POR MUNDO & SFX 16-BIT
 * ==============================================================================
 * Genera música instrumental en tiempo real vía WebAudio API con identidad
 * musical distinta para cada uno de los 5 Mundos, que aumenta energía y añade
 * arpegios + percusión al entrar en Racha (🔥 x3+), más tema épico 16-bit
 * estilo Mario Bros durante las Batallas de Jefe opcionales.
 */

window.AF = window.AF || {};

(function() {
  let dynCtx = null;
  let dynTimer = null;
  let dynStep = 0;
  let currentMode = 'world'; // 'world' | 'boss'
  let currentWorldId = 1;
  let currentIntensity = 1; // 1 = normal, 2 = racha (streak >= 3), 3 = boss

  const WORLD_THEMES = {
    1: {
      id: 1,
      title: 'Brisa Tropical (Ukelele)',
      icon: '🏝️',
      bpm: 108,
      streakBpm: 124,
      leadType: 'triangle',
      bassType: 'sine',
      cutoff: 2100,
      staccato: true,
      // Do Mayor pentatónica soleada y tropical
      melody: [
        523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33,
        523.25, 587.33, 659.25, 783.99, 1046.50, 880.00, 783.99, 659.25
      ],
      sparkle: [1046.50, 1318.51, 1567.98, 1318.51, 1174.66, 1318.51, 1046.50, 1567.98],
      chords: [
        [261.63, 329.63, 392.00], // C
        [174.61, 220.00, 261.63], // F
        [196.00, 246.94, 293.66], // G
        [261.63, 329.63, 392.00]  // C
      ],
      bass: [130.81, 87.31, 98.00, 130.81],
      perc: 'tropical'
    },
    2: {
      id: 2,
      title: 'Marimba del Gran Mercado',
      icon: '🛍️',
      bpm: 118,
      streakBpm: 134,
      leadType: 'triangle',
      bassType: 'triangle',
      cutoff: 2400,
      staccato: true,
      // Sol Mayor alegre estilo marimba mercantil
      melody: [
        392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 587.33,
        523.25, 659.25, 783.99, 659.25, 587.33, 739.99, 783.99, 587.33
      ],
      sparkle: [783.99, 987.77, 1174.66, 1567.98, 1318.51, 1174.66, 987.77, 1174.66],
      chords: [
        [196.00, 246.94, 293.66], // G
        [261.63, 329.63, 392.00], // C
        [293.66, 369.99, 440.00], // D
        [196.00, 246.94, 293.66]  // G
      ],
      bass: [98.00, 130.81, 146.83, 98.00],
      perc: 'marimba'
    },
    3: {
      id: 3,
      title: 'Piano Clásico del Ahorro',
      icon: '🏦',
      bpm: 96,
      streakBpm: 112,
      leadType: 'sine',
      bassType: 'sine',
      cutoff: 1600,
      staccato: false,
      // Fa Mayor cálida elegante estilo piano eléctrico
      melody: [
        349.23, 440.00, 523.25, 659.25, 587.33, 523.25, 440.00, 392.00,
        349.23, 440.00, 587.33, 523.25, 698.46, 659.25, 523.25, 440.00
      ],
      sparkle: [698.46, 880.00, 1046.50, 1318.51, 1174.66, 1046.50, 880.00, 1046.50],
      chords: [
        [174.61, 220.00, 261.63], // F
        [220.00, 261.63, 329.63], // Am
        [233.08, 293.66, 349.23], // Bb
        [261.63, 329.63, 392.00]  // C
      ],
      bass: [87.31, 110.00, 116.54, 130.81],
      perc: 'piano'
    },
    4: {
      id: 4,
      title: 'Ritmo del Taller Inventor',
      icon: '⚙️',
      bpm: 122,
      streakBpm: 138,
      leadType: 'square',
      bassType: 'triangle',
      cutoff: 1750,
      staccato: true,
      // Re Mayor rítmica creativa
      melody: [
        587.33, 739.99, 880.00, 739.99, 659.25, 739.99, 587.33, 493.88,
        587.33, 659.25, 739.99, 880.00, 987.77, 880.00, 739.99, 659.25
      ],
      sparkle: [1174.66, 1479.98, 1760.00, 1479.98, 1318.51, 1479.98, 1174.66, 1760.00],
      chords: [
        [293.66, 369.99, 440.00], // D
        [246.94, 293.66, 369.99], // Bm
        [196.00, 246.94, 293.66], // G
        [220.00, 277.18, 329.63]  // A
      ],
      bass: [146.83, 123.47, 98.00, 110.00],
      perc: 'clockwork'
    },
    5: {
      id: 5,
      title: 'Himno Synth de Metrópolis',
      icon: '🏙️',
      bpm: 116,
      streakBpm: 132,
      leadType: 'sawtooth',
      bassType: 'sawtooth',
      cutoff: 1450,
      staccato: false,
      // Mi menor / Sol Mayor épica inspiradora
      melody: [
        659.25, 783.99, 987.77, 783.99, 739.99, 783.99, 659.25, 587.33,
        523.25, 659.25, 783.99, 987.77, 880.00, 783.99, 739.99, 659.25
      ],
      sparkle: [1318.51, 1567.98, 1975.53, 1567.98, 1479.98, 1567.98, 1318.51, 1174.66],
      chords: [
        [164.81, 196.00, 246.94], // Em
        [196.00, 246.94, 293.66], // G
        [261.63, 329.63, 392.00], // C
        [293.66, 369.99, 440.00]  // D
      ],
      bass: [82.41, 98.00, 130.81, 146.83],
      perc: 'synth'
    }
  };

  // Tema especial 16-bit estilo castillo / jefe retro Mario Bros
  const BOSS_THEME = {
    title: 'Combate Jefe 16-Bit',
    icon: '⚔️',
    bpm: 148,
    leadType: 'square',
    bassType: 'triangle',
    cutoff: 2200,
    melody: [
      329.63, 329.63, 0, 329.63, 0, 261.63, 329.63, 392.00,
      440.00, 392.00, 349.23, 329.63, 293.66, 329.63, 349.23, 392.00,
      523.25, 493.88, 440.00, 392.00, 440.00, 493.88, 523.25, 659.25,
      587.33, 523.25, 493.88, 440.00, 392.00, 329.63, 293.66, 329.63
    ],
    bass: [
      110.00, 110.00, 130.81, 110.00, 98.00, 98.00, 110.00, 123.47,
      87.31, 87.31, 98.00, 110.00, 123.47, 130.81, 146.83, 164.81
    ]
  };

  // Tema Ragtime / Jazz 16-Bit estilo Cuphead para la Isla Arcade
  const CUPHEAD_THEME = {
    title: 'Ragtime Isla 16-Bit',
    icon: '🎪',
    bpm: 138,
    melody: [
      523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 622.25, 659.25,
      698.46, 880.00, 783.99, 698.46, 659.25, 587.33, 523.25, 0,
      587.33, 739.99, 880.00, 987.77, 880.00, 739.99, 659.25, 587.33,
      783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.50, 0
    ],
    bass: [
      130.81, 261.63, 196.00, 261.63, 174.61, 349.23, 130.81, 261.63,
      146.83, 293.66, 196.00, 293.66, 196.00, 246.94, 130.81, 196.00
    ]
  };

  function getCtx() {
    if (!dynCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) dynCtx = new AC();
    }
    if (dynCtx && dynCtx.state === 'suspended') {
      dynCtx.resume().catch(() => {});
    }
    return dynCtx;
  }

  function playVoice(ctx, freq, start, dur, type, vol, cutoff) {
    if (!freq || freq <= 0) return;
    try {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(cutoff || 1800, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(0.04, dur));

      osc.connect(flt);
      flt.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.03);
    } catch (e) {}
  }

  function playPerc(ctx, style, step, now, vol, intense) {
    if (style === 'boss') {
      if (step % 4 === 0) playVoice(ctx, 92, now, 0.09, 'triangle', vol * 1.1, 320);
      if (step % 4 === 2) playVoice(ctx, 290, now, 0.05, 'square', vol * 0.4, 900);
      if (step % 2 === 1) playVoice(ctx, 1600, now, 0.025, 'square', vol * 0.16, 2600);
      return;
    }
    if (style === 'tropical') {
      if (step % 4 === 0 || (intense && step % 4 === 3)) playVoice(ctx, 185, now, 0.09, 'sine', vol * 0.65, 520);
      if (intense && step % 2 === 1) playVoice(ctx, 2200, now, 0.03, 'triangle', vol * 0.22, 3000);
    } else if (style === 'marimba') {
      if (step % 2 === 0) playVoice(ctx, step % 4 === 0 ? 150 : 320, now, 0.07, 'sine', vol * 0.55, 700);
      if (intense && step % 2 === 1) playVoice(ctx, 1950, now, 0.03, 'triangle', vol * 0.25, 2800);
    } else if (style === 'piano') {
      if (intense && step % 4 === 0) playVoice(ctx, 110, now, 0.12, 'sine', vol * 0.55, 360);
      if (intense && step % 4 === 2) playVoice(ctx, 1400, now, 0.035, 'triangle', vol * 0.18, 2200);
    } else if (style === 'clockwork') {
      if (step % 2 === 0) playVoice(ctx, step % 4 === 0 ? 120 : 480, now, 0.055, 'triangle', vol * 0.5, 950);
      if (intense && step % 2 === 1) playVoice(ctx, 1750, now, 0.03, 'square', vol * 0.14, 2400);
    } else if (style === 'synth') {
      if (step % 4 === 0) playVoice(ctx, 96, now, 0.13, 'sine', vol * 0.8, 340);
      if (step % 4 === 2) playVoice(ctx, 280, now, 0.07, 'triangle', vol * (intense ? 0.55 : 0.35), 1100);
      if (intense && step % 2 === 1) playVoice(ctx, 2400, now, 0.025, 'triangle', vol * 0.22, 3200);
    }
  }

  function tickAdaptiveMusic() {
    const state = window.AF.gameState;
    const isSpecial = currentMode === 'boss' || currentMode === 'cuphead';
    if (!state?.settings?.music && !isSpecial) return;
    if (isSpecial && state?.settings?.effects === false && !state?.settings?.music) return;

    const ctx = getCtx();
    if (!ctx) return;

    const baseVol = Math.max(0.04, Number(state?.settings?.musicVolume ?? 0.35));
    const now = ctx.currentTime;
    const step = dynStep++;

    if (currentMode === 'cuphead') {
      const stepDur = (60 / CUPHEAD_THEME.bpm) * 0.5;
      const mel = CUPHEAD_THEME.melody[step % CUPHEAD_THEME.melody.length];
      const bas = CUPHEAD_THEME.bass[Math.floor(step / 2) % CUPHEAD_THEME.bass.length];
      if (mel > 0) playVoice(ctx, mel, now, stepDur * 0.72, 'triangle', 0.048 * baseVol, 2600);
      if (step % 2 === 0) playVoice(ctx, bas, now, stepDur * 0.85, 'square', 0.022 * baseVol, 720);
      if (step % 4 === 2) playVoice(ctx, 2100, now, 0.03, 'triangle', 0.018 * baseVol, 3200);
      if (step % 4 === 0) playVoice(ctx, 115, now, 0.09, 'sine', 0.036 * baseVol, 360);
      return;
    }

    if (currentMode === 'boss') {
      const stepDur = (60 / BOSS_THEME.bpm) * 0.5;
      const mel = BOSS_THEME.melody[step % BOSS_THEME.melody.length];
      const bas = BOSS_THEME.bass[Math.floor(step / 2) % BOSS_THEME.bass.length];
      if (mel > 0) playVoice(ctx, mel, now, stepDur * 0.72, 'square', 0.032 * baseVol, 2100);
      if (step % 2 === 0) playVoice(ctx, bas, now, stepDur * 1.4, 'triangle', 0.052 * baseVol, 620);
      playPerc(ctx, 'boss', step, now, 0.04 * baseVol, true);
      return;
    }

    const theme = WORLD_THEMES[currentWorldId] || WORLD_THEMES[1];
    const isStreak = (Number(state?.streak) || 0) >= 3;
    const bpm = isStreak ? theme.streakBpm : theme.bpm;
    const stepDur = (60 / bpm) * 0.5;

    // 1. Melodía principal del mundo
    const melFreq = theme.melody[step % theme.melody.length];
    const melDur = theme.staccato ? stepDur * 0.68 : stepDur * 1.35;
    const melVol = (theme.leadType === 'square' || theme.leadType === 'sawtooth' ? 0.026 : 0.052) * baseVol;
    playVoice(ctx, melFreq, now, melDur, theme.leadType, melVol, theme.cutoff);

    // 2. Acordes + Bajo cada compás (4 pasos)
    if (step % 4 === 0) {
      const bar = Math.floor(step / 4) % theme.chords.length;
      theme.chords[bar].forEach(c => {
        playVoice(ctx, c, now, stepDur * 3.7, 'sine', 0.02 * baseVol, 1200);
      });
      playVoice(ctx, theme.bass[bar], now, stepDur * 3.1, theme.bassType, 0.036 * baseVol, 500);
    }

    // 3. Capa Extra de Energía al estar en Racha (🔥 x3+): arpegio agudo brillante + bajo pulsante
    if (isStreak) {
      const spk = theme.sparkle[step % theme.sparkle.length];
      if (step % 2 === 1) {
        playVoice(ctx, spk, now, stepDur * 0.55, 'sine', 0.022 * baseVol, 3200);
      }
      if (step % 4 === 2) {
        const bar = Math.floor(step / 4) % theme.bass.length;
        playVoice(ctx, theme.bass[bar] * 2, now, stepDur * 0.7, 'triangle', 0.022 * baseVol, 700);
      }
    }

    // 4. Percusión adaptativa del mundo
    playPerc(ctx, theme.perc, step, now, 0.042 * baseVol, isStreak);
  }

  function stopAdaptiveLoop() {
    if (dynTimer) {
      clearInterval(dynTimer);
      dynTimer = null;
    }
  }

  function startAdaptiveLoop() {
    stopAdaptiveLoop();
    const state = window.AF.gameState;
    const isSpecial = currentMode === 'boss' || currentMode === 'cuphead';
    if (!isSpecial && !state?.settings?.music) return;
    if (!isSpecial && state?.music?.adaptiveMode === false) return;

    currentWorldId = Number(state?.activeWorld) || 1;
    const isStreak = (Number(state?.streak) || 0) >= 3;
    currentIntensity = currentMode === 'boss' ? 3 : currentMode === 'cuphead' ? 2 : (isStreak ? 2 : 1);

    const bpm = currentMode === 'boss'
      ? BOSS_THEME.bpm
      : currentMode === 'cuphead'
        ? CUPHEAD_THEME.bpm
        : ((WORLD_THEMES[currentWorldId] || WORLD_THEMES[1])[isStreak ? 'streakBpm' : 'bpm']);
    const intervalMs = Math.round(((60 / bpm) * 0.5) * 1000);

    getCtx();
    tickAdaptiveMusic();
    dynTimer = setInterval(tickAdaptiveMusic, intervalMs);
    updateAdaptiveBadgeUI();
  }

  function syncDynamicMusic(forceRestart = false) {
    const state = window.AF.gameState;
    if (!state) return;
    if (currentMode === 'boss' || currentMode === 'cuphead') return;

    const adaptiveOn = state.music?.adaptiveMode !== false;
    const musicOn = Boolean(state.settings?.music);
    const nextW = Number(state.activeWorld) || 1;
    const nextInt = (Number(state.streak) || 0) >= 3 ? 2 : 1;

    if (!musicOn || !adaptiveOn) {
      stopAdaptiveLoop();
      updateAdaptiveBadgeUI();
      return;
    }

    if (forceRestart || !dynTimer || nextW !== currentWorldId || nextInt !== currentIntensity) {
      currentWorldId = nextW;
      currentIntensity = nextInt;
      if (origStopBgMusic) origStopBgMusic();
      startAdaptiveLoop();
    } else {
      updateAdaptiveBadgeUI();
    }
  }

  function enterBossMusicMode() {
    currentMode = 'boss';
    if (origStopBgMusic) origStopBgMusic();
    dynStep = 0;
    startAdaptiveLoop();
  }

  function exitBossMusicMode() {
    currentMode = 'world';
    stopAdaptiveLoop();
    const state = window.AF.gameState;
    if (state?.settings?.music) {
      if (state.music?.adaptiveMode !== false) {
        syncDynamicMusic(true);
      } else if (origStartBgMusic) {
        origStartBgMusic();
      }
    }
    updateAdaptiveBadgeUI();
  }

  function toggleAdaptiveMode() {
    const state = window.AF.gameState;
    if (!state) return;
    state.music = state.music || { unlockedTracks: ['calm'], activeTrack: 'calm' };
    state.music.adaptiveMode = state.music.adaptiveMode === false ? true : false;
    if (window.AF.saveSystem) window.AF.saveSystem.saveState();

    if (state.settings?.music) {
      if (state.music.adaptiveMode) {
        if (origStopBgMusic) origStopBgMusic();
        syncDynamicMusic(true);
      } else {
        stopAdaptiveLoop();
        if (origStartBgMusic) origStartBgMusic();
      }
    }
    updateAdaptiveBadgeUI();
  }

  function getStatusInfo() {
    const state = window.AF.gameState;
    const wId = Number(state?.activeWorld) || 1;
    const theme = WORLD_THEMES[wId] || WORLD_THEMES[1];
    const streak = Number(state?.streak) || 0;
    return {
      adaptiveOn: state?.music?.adaptiveMode !== false,
      musicOn: Boolean(state?.settings?.music),
      mode: currentMode,
      worldId: wId,
      themeTitle: currentMode === 'boss' ? BOSS_THEME.title : theme.title,
      themeIcon: currentMode === 'boss' ? BOSS_THEME.icon : theme.icon,
      intensityLabel: currentMode === 'boss'
        ? '⚔️ Modo Jefe 16-Bit'
        : streak >= 3
          ? `🔥 En Racha (x${streak}) — Energía Alta`
          : '🌊 Exploración Tranquila'
    };
  }

  function updateAdaptiveBadgeUI() {
    const host = document.getElementById('af-adaptive-music-banner');
    if (!host) return;
    const info = getStatusInfo();
    host.innerHTML = `
      <div class="pro-adaptive-music-card">
        <div class="pro-am-left">
          <span class="pro-am-icon">${info.themeIcon}</span>
          <div>
            <strong>🎵 Banda Sonora Dinámica por Mundo</strong>
            <small>Mundo ${info.worldId}: <b>${info.themeTitle}</b> • ${info.intensityLabel}</small>
          </div>
        </div>
        <button type="button" class="btn small ${info.adaptiveOn ? '' : 'btn-outline-soft'}"
                style="${info.adaptiveOn ? 'background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;' : ''}"
                onclick="window.AF.dynamicAudio.toggleAdaptiveMode()">
          ${info.adaptiveOn ? '⚡ Adaptativa: ON' : '💿 Manual: Clásica'}
        </button>
      </div>
    `;
  }

  // ============================================================================
  // EFECTOS DE SONIDO RETRO 16-BIT ESTILO MARIO BROS & ESCALA DE COMBO
  // ============================================================================
  function sfxAllowed() {
    return window.AF.gameState?.settings?.effects !== false;
  }

  function playPixelJump() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.17);
    } catch (e) {}
  }

  function playPixelCoin() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    playVoice(ctx, 987.77, now, 0.08, 'square', 0.11, 3200);
    playVoice(ctx, 1318.51, now + 0.075, 0.24, 'square', 0.12, 3200);
  }

  function playPixelHit() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    playVoice(ctx, 440, now, 0.05, 'square', 0.12, 2400);
    playVoice(ctx, 587.33, now + 0.05, 0.07, 'square', 0.13, 2600);
    playVoice(ctx, 880, now + 0.11, 0.14, 'square', 0.14, 3000);
  }

  function playPixelHurt() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    playVoice(ctx, 220, now, 0.09, 'sawtooth', 0.13, 1200);
    playVoice(ctx, 155.56, now + 0.08, 0.16, 'sawtooth', 0.14, 900);
    playVoice(ctx, 110, now + 0.18, 0.18, 'square', 0.12, 700);
  }

  function playPixelBossClear() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const seq = [
      [392.00, 0.00, 0.10], [523.25, 0.10, 0.10], [659.25, 0.20, 0.10],
      [783.99, 0.30, 0.14], [659.25, 0.46, 0.10], [783.99, 0.58, 0.12],
      [1046.50, 0.72, 0.42]
    ];
    seq.forEach(([f, t, d]) => playVoice(ctx, f, now + t, d, 'square', 0.12, 2800));
  }

  // Sonido de acierto con escala musical ascendente según tu racha (estilo Duolingo!)
  function playStreakEscalationCorrect() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const streak = Math.min(8, Math.max(0, Number(window.AF.gameState?.streak) || 0));
    const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50, 1174.66];
    const root = scale[streak] || 523.25;
    const now = ctx.currentTime;
    playVoice(ctx, root, now, 0.09, 'triangle', 0.14, 2800);
    playVoice(ctx, root * 1.25, now + 0.065, 0.14, 'sine', 0.16, 3200);
  }

  // Enlazar limpiamente sobre window.AF.audio sin romper nada existente
  let origStartBgMusic = null;
  let origStopBgMusic = null;

  function patchAudioEngine() {
    if (!window.AF.audio) return;
    origStartBgMusic = window.AF.audio.startBackgroundMusic;
    origStopBgMusic = window.AF.audio.stopBackgroundMusic;

    window.AF.audio.startBackgroundMusic = function() {
      const state = window.AF.gameState;
      if (!state?.settings?.music) return;
      if (state.music?.adaptiveMode !== false) {
        if (origStopBgMusic) origStopBgMusic();
        syncDynamicMusic(true);
      } else if (origStartBgMusic) {
        stopAdaptiveLoop();
        origStartBgMusic();
      }
      updateAdaptiveBadgeUI();
    };

    window.AF.audio.stopBackgroundMusic = function() {
      stopAdaptiveLoop();
      if (origStopBgMusic) origStopBgMusic();
      updateAdaptiveBadgeUI();
    };
  }

  function enterCupheadMusicMode() {
    currentMode = 'cuphead';
    if (origStopBgMusic) origStopBgMusic();
    dynStep = 0;
    startAdaptiveLoop();
  }

  function exitCupheadMusicMode() {
    exitBossMusicMode();
  }

  function playCupParry() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    playVoice(ctx, 880, now, 0.06, 'triangle', 0.16, 3600);
    playVoice(ctx, 1318.51, now + 0.05, 0.14, 'sine', 0.18, 4200);
    playVoice(ctx, 1760, now + 0.10, 0.18, 'triangle', 0.14, 4600);
  }

  function playCupDash() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.11);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.13);
    } catch (e) {}
  }

  function playCupSuper() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) => {
      playVoice(ctx, f, now + i * 0.045, 0.28, 'square', 0.11, 3200);
    });
  }

  function playCupWallop() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    playVoice(ctx, 392.00, now, 0.12, 'sawtooth', 0.12, 1800);
    playVoice(ctx, 493.88, now + 0.10, 0.12, 'sawtooth', 0.12, 2000);
    playVoice(ctx, 587.33, now + 0.20, 0.22, 'square', 0.14, 2400);
  }

  function playCupKnockout() {
    if (!sfxAllowed()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const seq = [
      [523.25, 0.00, 0.09], [659.25, 0.09, 0.09], [783.99, 0.18, 0.09],
      [1046.50, 0.27, 0.16], [880.00, 0.44, 0.09], [1046.50, 0.54, 0.36]
    ];
    seq.forEach(([f, t, d]) => playVoice(ctx, f, now + t, d, 'triangle', 0.15, 3200));
  }

  window.AF.dynamicAudio = {
    WORLD_THEMES,
    syncDynamicMusic,
    enterBossMusicMode,
    exitBossMusicMode,
    enterCupheadMusicMode,
    exitCupheadMusicMode,
    toggleAdaptiveMode,
    getStatusInfo,
    updateAdaptiveBadgeUI,
    playPixelJump,
    playPixelCoin,
    playPixelHit,
    playPixelHurt,
    playPixelBossClear,
    playStreakEscalationCorrect,
    playCupParry,
    playCupDash,
    playCupSuper,
    playCupWallop,
    playCupKnockout
  };

  patchAudioEngine();
})();
