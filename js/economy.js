/**
 * ==============================================================================
 * AVENTURA FINANCIERA — ECONOMY & AUDIO (ECONOMÍA, SONIDO Y ACCESIBILIDAD)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  let audioCtx = null;
  let musicInterval = null;
  let musicStep = 0;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(frequency, duration, type = 'sine', gainVal = 0.18) {
    if (window.AF.gameState?.settings?.effects === false) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration / 1000 + 0.05);
    } catch (e) {}
  }

  function playCorrect() {
    playTone(523.25, 90, 'sine', 0.15); // C5
    setTimeout(() => playTone(659.25, 90, 'sine', 0.18), 70); // E5
    setTimeout(() => playTone(783.99, 140, 'triangle', 0.22), 140); // G5
  }

  function playWrong() {
    playTone(261.63, 140, 'sawtooth', 0.15);
    setTimeout(() => playTone(220, 180, 'sawtooth', 0.18), 120);
  }

  function playCoinSound() {
    playTone(987.77, 80, 'sine', 0.16);
    setTimeout(() => playTone(1318.51, 120, 'sine', 0.2), 60);
  }

  function playCashRegister() {
    playTone(800, 60, 'sine', 0.18);
    setTimeout(() => playTone(1200, 80, 'triangle', 0.2), 70);
    setTimeout(() => playTone(1600, 160, 'sine', 0.22), 140);
  }

  function playBuildSound() {
    playTone(320, 90, 'triangle', 0.2);
    setTimeout(() => playTone(480, 120, 'sine', 0.22), 80);
  }

  function playPackOpenSound() {
    playTone(440, 100, 'triangle', 0.15);
    setTimeout(() => playTone(554.37, 100, 'triangle', 0.18), 90);
    setTimeout(() => playTone(659.25, 120, 'triangle', 0.2), 180);
    setTimeout(() => playTone(880, 200, 'sine', 0.25), 270);
  }

  function playFanfare() {
    playTone(523.25, 120, 'triangle', 0.2);
    setTimeout(() => playTone(659.25, 120, 'triangle', 0.2), 120);
    setTimeout(() => playTone(783.99, 140, 'triangle', 0.22), 240);
    setTimeout(() => playTone(1046.50, 300, 'sine', 0.28), 380);
  }

  // Motor Musical Armónico Multi-Instrumento (5 pistas claramente distintas y agradables)
  const musicTracksConfig = {
    calm: {
      name: 'Calma Acústica',
      bpm: 92,
      melodyType: 'triangle',
      bassType: 'sine',
      filterFreq: 1600,
      // Progresión cálida de piano / arpa en Do Mayor (C - Am - F - G)
      melody: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 440.00, 523.25, 698.46, 659.25, 587.33, 523.25, 587.33, 783.99, 659.25, 523.25],
      chords: [
        [261.63, 329.63, 392.00], // C
        [220.00, 261.63, 329.63], // Am
        [174.61, 220.00, 261.63], // F
        [196.00, 246.94, 293.66]  // G
      ],
      bass: [130.81, 110.00, 87.31, 98.00],
      percussion: false
    },
    jungle: {
      name: 'Jungla Tropical',
      bpm: 124,
      melodyType: 'triangle', // Marimba percusiva con decay corto
      bassType: 'triangle',
      filterFreq: 2400,
      staccato: true,
      // Escala pentatónica tropical alegre en Sol Mayor
      melody: [392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 493.88, 392.00],
      chords: [
        [196.00, 246.94, 293.66], // G
        [261.63, 329.63, 392.00], // C
        [293.66, 369.99, 440.00], // D
        [196.00, 246.94, 293.66]  // G
      ],
      bass: [98.00, 130.81, 146.83, 98.00],
      percussion: 'conga'
    },
    space: {
      name: 'Sintetizador Espacial',
      bpm: 86,
      melodyType: 'sine',
      bassType: 'sawtooth',
      filterFreq: 1100,
      dreamy: true,
      // Arpegio etéreo futurista en La Menor / Fa Mayor 7
      melody: [440.00, 523.25, 659.25, 880.00, 783.99, 659.25, 523.25, 659.25, 349.23, 440.00, 523.25, 659.25, 587.33, 493.88, 392.00, 493.88],
      chords: [
        [220.00, 261.63, 329.63], // Am
        [174.61, 220.00, 261.63], // F
        [261.63, 329.63, 392.00], // C
        [196.00, 246.94, 293.66]  // G
      ],
      bass: [110.00, 87.31, 130.81, 98.00],
      percussion: false
    },
    market: {
      name: 'El Gran Mercado',
      bpm: 132,
      melodyType: 'square',
      bassType: 'triangle',
      filterFreq: 1900,
      staccato: true,
      // Melodía festiva de feria alegre en Fa Mayor
      melody: [349.23, 440.00, 523.25, 440.00, 587.33, 523.25, 440.00, 392.00, 349.23, 440.00, 523.25, 698.46, 659.25, 587.33, 523.25, 440.00],
      chords: [
        [174.61, 220.00, 261.63], // F
        [233.08, 293.66, 349.23], // Bb
        [261.63, 329.63, 392.00], // C
        [174.61, 220.00, 261.63]  // F
      ],
      bass: [87.31, 116.54, 130.81, 87.31],
      percussion: 'shaker'
    },
    metropolis: {
      name: 'Urbana: Metrópolis',
      bpm: 112,
      melodyType: 'triangle',
      bassType: 'sawtooth',
      filterFreq: 1500,
      // Ritmo lo-fi moderno con acordes jazz suaves (Dm7 - G7 - Cmaj7 - Am7)
      melody: [587.33, 523.25, 440.00, 523.25, 493.88, 587.33, 659.25, 587.33, 523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 440.00, 523.25],
      chords: [
        [293.66, 349.23, 440.00], // Dm
        [196.00, 246.94, 349.23], // G7
        [261.63, 329.63, 493.88], // Cmaj7
        [220.00, 261.63, 392.00]  // Am7
      ],
      bass: [146.83, 98.00, 130.81, 110.00],
      percussion: 'beat'
    }
  };

  function playSoftVoice(ctx, freq, startTime, dur, type, vol, filterCutoff) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterCutoff || 1600, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.04);
  }

  function playSoftPerc(ctx, mode, step, now, vol) {
    if (!mode) return;
    if (mode === 'conga' && (step % 2 === 0 || step % 4 === 3)) {
      const f = step % 4 === 0 ? 190 : 280;
      playSoftVoice(ctx, f, now, 0.11, 'sine', vol * 0.6, 600);
    } else if (mode === 'shaker' && step % 2 === 1) {
      playSoftVoice(ctx, 1800, now, 0.045, 'triangle', vol * 0.25, 2200);
    } else if (mode === 'beat') {
      if (step % 4 === 0) playSoftVoice(ctx, 105, now, 0.14, 'sine', vol * 0.85, 350);
      else if (step % 4 === 2) playSoftVoice(ctx, 260, now, 0.08, 'triangle', vol * 0.45, 900);
    }
  }

  function playAmbientNote() {
    const ctx = getAudioContext();
    if (!ctx || !window.AF.gameState?.settings?.music) return;

    const trackKey = window.AF.gameState.music?.activeTrack || 'calm';
    const cfg = musicTracksConfig[trackKey] || musicTracksConfig.calm;
    const vol = Math.max(0.02, Number(window.AF.gameState.settings?.musicVolume ?? 0.35));
    const now = ctx.currentTime;
    const step = musicStep++;
    const stepDur = (60 / cfg.bpm) * 0.5; // Corchea musical

    try {
      // 1. Nota melódica principal
      const melFreq = cfg.melody[step % cfg.melody.length];
      const melDur = cfg.staccato ? stepDur * 0.65 : cfg.dreamy ? stepDur * 1.9 : stepDur * 1.35;
      const melVol = (cfg.melodyType === 'square' ? 0.028 : 0.055) * vol;
      playSoftVoice(ctx, melFreq, now, melDur, cfg.melodyType, melVol, cfg.filterFreq);

      // 2. Acorde suave y bajo cada 4 tiempos (cada compás)
      if (step % 4 === 0) {
        const barIdx = Math.floor(step / 4) % cfg.chords.length;
        const chord = cfg.chords[barIdx];
        const chordDur = stepDur * 3.8;
        chord.forEach(cFreq => {
          playSoftVoice(ctx, cFreq, now, chordDur, 'sine', 0.022 * vol, 1200);
        });
        const bassFreq = cfg.bass[barIdx];
        playSoftVoice(ctx, bassFreq, now, stepDur * 3.2, cfg.bassType, 0.035 * vol, 480);
      }

      // 3. Percusión rítmica suave para las pistas animadas
      playSoftPerc(ctx, cfg.percussion, step, now, 0.045 * vol);
    } catch (e) {}
  }

  function startBackgroundMusic() {
    stopBackgroundMusic();
    if (!window.AF.gameState?.settings?.music) return;
    getAudioContext();
    musicStep = 0;
    const trackKey = window.AF.gameState.music?.activeTrack || 'calm';
    const cfg = musicTracksConfig[trackKey] || musicTracksConfig.calm;
    const intervalMs = Math.round(((60 / cfg.bpm) * 0.5) * 1000);
    playAmbientNote();
    musicInterval = setInterval(playAmbientNote, intervalMs);
  }

  function stopBackgroundMusic() {
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
  }

  // ============================================================================
  // MOTOR DE VOZ DUAL: /api/tts (Windows SAPI WAV + WebAudio Pitch/FX) + WebSpeech
  // ============================================================================
  const ttsCache = new Map();
  let speechSeq = 0;
  let activeVoiceNodes = [];
  let activeSpeechTimer = null;
  let cachedBrowserVoices = [];

  function refreshBrowserVoices() {
    try {
      if ('speechSynthesis' in window) {
        const list = window.speechSynthesis.getVoices();
        if (Array.isArray(list) && list.length > 0) cachedBrowserVoices = list;
      }
    } catch (_) {}
  }
  refreshBrowserVoices();
  try {
    if ('speechSynthesis' in window && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener('voiceschanged', refreshBrowserVoices);
    }
  } catch (_) {}

  function stopSpeaking() {
    speechSeq++;
    if (activeSpeechTimer) {
      clearTimeout(activeSpeechTimer);
      activeSpeechTimer = null;
    }
    activeVoiceNodes.forEach(n => {
      try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
      try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (_) {}
    });
    activeVoiceNodes = [];
    window._afActiveUtterance = null;
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (_) {}
  }

  function isLocalExeServer() {
    return window.location.protocol === 'http:' &&
      (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');
  }

  function pickLocalSpanishVoice(genderPref) {
    refreshBrowserVoices();
    const list = cachedBrowserVoices;
    if (!list.length) return null;
    const esLocal = list.filter(v => v.localService && /^es/i.test(v.lang || ''));
    const esAny = list.filter(v => /^es/i.test(v.lang || ''));
    const pool = esLocal.length > 0 ? esLocal : (esAny.length > 0 ? esAny : list.filter(v => v.localService));
    if (!pool.length) return list[0] || null;

    const maleRx = /raul|pablo|jorge|diego|carlos|tomas|alonso|alvaro|david|mark|male/i;
    const femaleRx = /sabina|helena|dalia|laura|paulina|monica|elena|paloma|zira|female/i;
    if (genderPref === 'male') {
      const m = pool.find(v => maleRx.test(v.name || ''));
      if (m) return m;
    } else if (genderPref === 'female') {
      const f = pool.find(v => femaleRx.test(v.name || ''));
      if (f) return f;
    }
    return pool[0];
  }

  function playVocalCadenceFallback(cleanText, opts, seqId) {
    const ctx = getAudioContext();
    if (!ctx) {
      if (typeof opts.onEnd === 'function') opts.onEnd();
      return;
    }
    const basePitch = Math.max(0.55, Math.min(1.5, Number(opts.pitch) || 1.0));
    const baseFreq = 260 * basePitch;
    const fx = opts.fx || 'normal';
    const oscType = (fx === 'robot' || fx === 'cyber') ? 'square' : (fx === 'villain' || fx === 'titan') ? 'sawtooth' : 'triangle';
    const words = Math.min(9, Math.max(3, cleanText.split(/\s+/).length));
    const now = ctx.currentTime;
    for (let i = 0; i < words; i++) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = now + i * 0.11;
      const mult = [1.0, 1.12, 0.94, 1.18, 1.05][i % 5];
      osc.type = oscType;
      osc.frequency.setValueAtTime(baseFreq * mult, t0);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * mult * 0.92, t0 + 0.085);
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.085, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.095);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.1);
      activeVoiceNodes.push(osc, g);
    }
    activeSpeechTimer = setTimeout(() => {
      if (seqId === speechSeq && typeof opts.onEnd === 'function') opts.onEnd();
    }, words * 115 + 120);
  }

  function speakViaWebSpeech(clean, opts, seqId) {
    if (!('speechSynthesis' in window)) {
      playVocalCadenceFallback(clean, opts, seqId);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      // Pequeña pausa tras cancel() para evitar el bug silencioso de Microsoft Edge / Chromium
      activeSpeechTimer = setTimeout(() => {
        if (seqId !== speechSeq) return;
        try {
          const utterance = new SpeechSynthesisUtterance(clean);
          const picked = pickLocalSpanishVoice(opts.gender);
          if (picked) {
            utterance.voice = picked;
            utterance.lang = picked.lang;
          } else {
            utterance.lang = opts.lang || (window.AF.i18n?.getSpeechLang ? window.AF.i18n.getSpeechLang() : 'es-MX');
          }
          utterance.rate = Math.max(0.7, Math.min(1.35, Number(opts.rate) || 1.0));
          utterance.pitch = Math.max(0.45, Math.min(1.6, Number(opts.pitch) || 1.0));
          utterance.volume = Math.max(0, Math.min(1, opts.volume !== undefined ? Number(opts.volume) : 1.0));

          let started = false;
          let doneCalled = false;
          const finish = () => {
            if (doneCalled) return;
            doneCalled = true;
            if (seqId === speechSeq && typeof opts.onEnd === 'function') opts.onEnd();
          };
          utterance.onstart = () => { started = true; };
          utterance.onend = finish;
          utterance.onerror = () => {
            if (!started && seqId === speechSeq) playVocalCadenceFallback(clean, opts, seqId);
            else finish();
          };

          window._afActiveUtterance = utterance;
          window.speechSynthesis.resume();
          window.speechSynthesis.speak(utterance);

          // Watchdog: si Edge no dispara onstart en 850ms, reproducir cadencia vocal de respaldo
          setTimeout(() => {
            if (seqId === speechSeq && !started && !doneCalled && !window.speechSynthesis.speaking) {
              playVocalCadenceFallback(clean, opts, seqId);
            }
          }, 850);
        } catch (_) {
          playVocalCadenceFallback(clean, opts, seqId);
        }
      }, 55);
    } catch (_) {
      playVocalCadenceFallback(clean, opts, seqId);
    }
  }

  function playDecodedVoiceBuffer(ctx, audioBuffer, opts, seqId) {
    if (seqId !== speechSeq) return;
    const src = ctx.createBufferSource();
    src.buffer = audioBuffer;
    const pbRate = Math.max(0.66, Math.min(1.36, Number(opts.pitch) || 1.0));
    src.playbackRate.value = pbRate;

    const fx = opts.fx || 'normal';
    const masterGain = ctx.createGain();
    masterGain.gain.value = Math.max(0.1, Math.min(1.25, opts.volume !== undefined ? Number(opts.volume) : 1.05));
    masterGain.connect(ctx.destination);

    let lastNode = src;
    const nodesToTrack = [src, masterGain];

    if (fx === 'villain' || fx === 'titan') {
      const bass = ctx.createBiquadFilter();
      bass.type = 'lowshelf';
      bass.frequency.value = fx === 'titan' ? 140 : 190;
      bass.gain.value = fx === 'titan' ? 9 : 6.5;

      const darkLp = ctx.createBiquadFilter();
      darkLp.type = 'lowpass';
      darkLp.frequency.value = fx === 'titan' ? 2100 : 2800;

      // Eco teatral sutil de villano
      const delay = ctx.createDelay(0.4);
      delay.delayTime.value = fx === 'titan' ? 0.125 : 0.088;
      const echoGain = ctx.createGain();
      echoGain.gain.value = fx === 'titan' ? 0.28 : 0.22;

      lastNode.connect(bass);
      bass.connect(darkLp);
      darkLp.connect(masterGain);
      darkLp.connect(delay);
      delay.connect(echoGain);
      echoGain.connect(masterGain);
      nodesToTrack.push(bass, darkLp, delay, echoGain);
    } else if (fx === 'robot' || fx === 'cyber') {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = fx === 'cyber' ? 1850 : 1250;
      bp.Q.value = 1.4;

      // Modulación en anillo real (efecto voz de robot metálico/cibernético!)
      const ringGain = ctx.createGain();
      ringGain.gain.value = 0.68;
      const ringOsc = ctx.createOscillator();
      const ringDepth = ctx.createGain();
      ringOsc.type = 'sine';
      ringOsc.frequency.value = fx === 'cyber' ? 78 : 50;
      ringDepth.gain.value = 0.34;
      ringOsc.connect(ringDepth);
      ringDepth.connect(ringGain.gain);
      ringOsc.start();

      lastNode.connect(bp);
      bp.connect(ringGain);
      ringGain.connect(masterGain);
      nodesToTrack.push(bp, ringGain, ringOsc, ringDepth);
    } else if (fx === 'hero') {
      const bright = ctx.createBiquadFilter();
      bright.type = 'highshelf';
      bright.frequency.value = 2600;
      bright.gain.value = 3.2;
      lastNode.connect(bright);
      bright.connect(masterGain);
      nodesToTrack.push(bright);
    } else {
      lastNode.connect(masterGain);
    }

    activeVoiceNodes = nodesToTrack;
    src.onended = () => {
      nodesToTrack.forEach(n => {
        try { if (n !== src && typeof n.stop === 'function') n.stop(); } catch (_) {}
      });
      if (seqId === speechSeq && typeof opts.onEnd === 'function') opts.onEnd();
    };
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        if (seqId === speechSeq) { try { src.start(0); } catch (_) {} }
      }).catch(() => { try { src.start(0); } catch (_) {} });
    } else {
      src.start(0);
    }
  }

  function speakText(text, opts = {}) {
    if (!opts.force && window.AF.gameState?.settings?.voice === false) return;
    stopSpeaking();
    const mySeq = speechSeq;
    if (!text) return;

    const activeLang = window.AF.i18n?.getLanguage ? window.AF.i18n.getLanguage() : 'es';
    const localized = (activeLang !== 'es' && window.AF.i18n?.translateText)
      ? window.AF.i18n.translateText(String(text), activeLang)
      : String(text);
    const clean = localized.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{27BF}]/gu, ' ')
                           .replace(/\s+/g, ' ')
                           .trim();
    if (!clean) return;

    // 1. Motor Primario en Aventura_Financiera.exe: /api/tts multilingüe (ES, EN, FR, PT con fallback nativo)
    if (isLocalExeServer() && ['es', 'en', 'fr', 'pt'].includes(activeLang)) {
      const pitchVal = Math.max(0.66, Math.min(1.36, Number(opts.pitch) || 1.0));
      const desiredRate = Math.max(0.75, Math.min(1.25, Number(opts.rate) || 1.0));
      // Compensar velocidad de SAPI para que bajar el tono no haga lenta la voz ni subirlo la acelere!
      const sapiRate = Math.max(-5, Math.min(5, Math.round(Math.log2(desiredRate / pitchVal) * 5.2)));
      const gender = opts.gender || 'any';
      const cacheKey = `${activeLang}|${gender}|${sapiRate}|${clean}`;

      const ctx = getAudioContext();
      if (ctx) {
        if (ttsCache.has(cacheKey)) {
          const cachedArr = ttsCache.get(cacheKey).slice(0);
          ctx.decodeAudioData(cachedArr,
            buf => playDecodedVoiceBuffer(ctx, buf, opts, mySeq),
            () => speakViaWebSpeech(clean, opts, mySeq)
          );
          return;
        }

        const qs = `text=${encodeURIComponent(clean)}&gender=${encodeURIComponent(gender)}&rate=${sapiRate}&lang=${encodeURIComponent(activeLang)}`;
        fetch('/api/tts?' + qs, { cache: 'no-store' })
          .then(res => (res.status === 200 ? res.arrayBuffer() : null))
          .then(ab => {
            if (mySeq !== speechSeq) return;
            if (!ab || ab.byteLength < 120) {
              speakViaWebSpeech(clean, opts, mySeq);
              return;
            }
            if (ttsCache.size > 44) {
              const firstKey = ttsCache.keys().next().value;
              ttsCache.delete(firstKey);
            }
            ttsCache.set(cacheKey, ab.slice(0));
            ctx.decodeAudioData(ab,
              buf => playDecodedVoiceBuffer(ctx, buf, opts, mySeq),
              () => speakViaWebSpeech(clean, opts, mySeq)
            );
          })
          .catch(() => {
            if (mySeq === speechSeq) speakViaWebSpeech(clean, opts, mySeq);
          });
        return;
      }
    }

    // 2. Motor Secundario (navegador / file:// / otros idiomas): Web Speech API reparado
    speakViaWebSpeech(clean, opts, mySeq);
  }

  function recordTransaction(type, amount, desc) {
    const entry = {
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type,
      amount,
      desc
    };
    const state = window.AF.gameState;
    state.transactionHistory = state.transactionHistory || [];
    state.transactionHistory.unshift(entry);
    if (state.transactionHistory.length > 20) {
      state.transactionHistory.pop();
    }
  }

  function getPlayerLevelInfo(xp = window.AF.gameState.xp) {
    const levels = [
      { level: 1, title: 'Novato Financiero', minXp: 0, nextXp: 100 },
      { level: 2, title: 'Ahorrador Curioso', minXp: 100, nextXp: 250 },
      { level: 3, title: 'Comerciante Inteligente', minXp: 250, nextXp: 450 },
      { level: 4, title: 'Estratega del Presupuesto', minXp: 450, nextXp: 700 },
      { level: 5, title: 'Joven Emprendedor', minXp: 700, nextXp: 1000 },
      { level: 6, title: 'Inversionista Prudente', minXp: 1000, nextXp: 1400 },
      { level: 7, title: 'Maestro de la Aventura', minXp: 1400, nextXp: 2000 },
      { level: 8, title: 'Titán Financiero', minXp: 2000, nextXp: 3000 }
    ];
    let cur = levels[0];
    for (const l of levels) {
      if (xp >= l.minXp) cur = l;
    }
    return cur;
  }

  function launchConfetti(count = 50) {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const colors = ['#FF6500', '#FFD700', '#10B981', '#008DDA', '#AB47BC', '#EF4444'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const sz = Math.random() * 8 + 6;
      piece.style.width = `${sz}px`;
      piece.style.height = `${sz * 1.4}px`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.animationDuration = `${2.2 + Math.random() * 1.5}s`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }

  function launchCoinEffect(container, count = 6) {
    if (!container) container = document.body;
    for (let i = 0; i < count; i++) {
      const coin = document.createElement('div');
      coin.className = 'flying-coin';
      coin.innerText = '💰';
      coin.style.left = `${35 + Math.random() * 30}%`;
      coin.style.top = `${50 + Math.random() * 20}%`;
      coin.style.animationDelay = `${i * 0.08}s`;
      container.appendChild(coin);
      setTimeout(() => coin.remove(), 1200);
    }
  }

  window.AF.audio = {
    getAudioContext,
    playTone,
    playCorrect,
    playWrong,
    playCoinSound,
    playCashRegister,
    playBuildSound,
    playPackOpenSound,
    playFanfare,
    startBackgroundMusic,
    stopBackgroundMusic,
    speakText,
    stopSpeaking
  };
  window.AF.economy = {
    recordTransaction,
    getPlayerLevelInfo,
    launchConfetti,
    launchCoinEffect
  };

  // Globales para compatibilidad
  window.playCorrect = playCorrect;
  window.playWrong = playWrong;
  window.playCoinSound = playCoinSound;
  window.playPackOpenSound = playPackOpenSound;
  window.playFanfare = playFanfare;
  window.speakText = speakText;
  window.recordTransaction = recordTransaction;
  window.getPlayerLevelInfo = getPlayerLevelInfo;
  window.launchConfetti = launchConfetti;
  window.launchCoinEffect = launchCoinEffect;
})();
