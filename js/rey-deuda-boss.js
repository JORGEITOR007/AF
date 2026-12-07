/**
 * ==============================================================================
 * AVENTURA FINANCIERA — BATALLA FINAL ESPECIAL vs. REY DEUDA + CINEMÁTICA FINAL
 * ==============================================================================
 * - Combate final cinematográfico contra el Rey Deuda en persona al completar
 *   el Mundo 5 (y accesible desde el menú para jugar o demostrar en cualquier momento).
 * - Voz grave de villano (pitch 0.72, fx:'villain'), ataques animados:
 *   "Gasto Hormiga", "Oferta Falsa", "Préstamo 90%", "Negocio Sin Costos" y
 *   "Tormenta de Inflación y Estafa", con apoyo animado de los 4 Mentores.
 * - Cinemática épica de Victoria Final donde todo el Archipiélago celebra
 *   junto a Pigcoin, Doña Clara, Don Mateo, Jorge el Inventor y Licenciada María Paula.
 */

window.AF = window.AF || {};

(function() {
  const UI_ICO = {
    voiceOn: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    voiceOff: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    bolt: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#fde047"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>',
    heart: '<svg class="rd-heart-svg" viewBox="0 0 24 24" fill="#f43f5e" stroke="#fef08a" stroke-width="1.6"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    skip: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="4 5 14 12 4 19"/><rect x="16" y="5" width="3.5" height="14" rx="1"/></svg>',
    next: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><polyline points="9 6 15 12 9 18"/></svg>',
    crown: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#fde047"><path d="M3 18h18l-2-10-4 4-3-6-3 6-4-4-2 10z"/></svg>'
  };

  // ============================================================================
  // LOS 5 ATAQUES EMBLEMÁTICOS DEL REY DEUDA
  // ============================================================================
  const REY_DEUDA_ATTACKS = [
    {
      id: 'gasto_hormiga',
      phaseTitle: 'ATAQUE 1 · ENJAMBRE DE GASTO HORMIGA',
      conceptTag: 'MUNDO 1 · AHORRO Y CONTROL DE GASTOS HORMIGA',
      mentorKey: 'pig',
      mentorLabel: 'Apoyo: Pigcoin',
      bossTaunt: '¡JA, JA, JA! ¡Recibe mi Enjambre de Gasto Hormiga! Solo son veinte pesos diarios en antojos, ¿qué daño puede hacer?',
      prompt: 'El Rey Deuda desata 30 pequeños gastos diarios de $20 en dulces y refrescos durante el mes. ¿Qué contraataque detiene su hechizo?',
      options: [
        'Detectar que suman $600 al mes, llevar agua de casa y apartar primero mi ahorro.',
        'Gastar $20 diarios porque parecen muy poquito y jamás afectan mi alcancía.',
        'Pedir dinero prestado cada tarde para comprar todavía más golosinas.'
      ],
      correct: 0,
      mentorCheer: '¡Golpe directo! Controlar los gastos hormiga rescata cientos de pesos cada mes para tus metas.',
      wrongTip: '¡Cuidado! $20 diarios × 30 días = $600 perdidos al mes. El gasto hormiga vacía tu alcancía sin que lo notes.'
    },
    {
      id: 'oferta_falsa',
      phaseTitle: 'ATAQUE 2 · ESPEJISMO DE OFERTA FALSA 50%',
      conceptTag: 'MUNDO 2 · PRECIO UNITARIO Y CONSUMO INTELIGENTE',
      mentorKey: 'clara',
      mentorLabel: 'Apoyo: Doña Clara',
      bossTaunt: '¡Cae en mi Oferta Falsa! ¡Ayer costaba cien, hoy lo subí a doscientos y le puse letrero gigante de cincuenta por ciento de descuento!',
      prompt: 'El Rey Deuda infla un precio de $100 a $200 para fingir "50% OFF" y ofrece una caja de 4 jugos en $60 frente al jugo suelto en $12. ¿Cuál es tu defensa?',
      options: [
        'Comparar el precio real y el precio unitario ($12 suelto vence a $15 por jugo en caja) sin caer en carteles.',
        'Comprar de inmediato todo lo que tenga un cartel rojo gigante de 50% de descuento.',
        'Llevar la caja de $60 sin dividir cuánto cuesta cada jugo porque se ve más grande.'
      ],
      correct: 0,
      mentorCheer: '¡Brillante contraataque! Quien compara precios reales y unitarios jamás cae en falsas ofertas.',
      wrongTip: 'Recuerda el truco de Doña Clara: $60 ÷ 4 jugos = $15 cada uno, más caro que el de $12 suelto, y subir antes de rebajar es trampa.'
    },
    {
      id: 'prestamo_90',
      phaseTitle: 'ATAQUE 3 · CADENA DE PRÉSTAMO 90%',
      conceptTag: 'MUNDO 3 · PRESUPUESTO 50/30/20 Y DEUDAS ABUSIVAS',
      mentorKey: 'mateo',
      mentorLabel: 'Apoyo: Don Mateo',
      bossTaunt: '¡Atrápalo con mi Préstamo al noventa por ciento de interés! ¡Te presto cien pesos hoy y me pagas ciento noventa el mes que viene!',
      prompt: 'El Rey Deuda intenta encadenarte con un préstamo al 90% de interés para comprar unos tenis de moda hoy mismo. ¿Cómo rompes sus cadenas?',
      options: [
        'Rechazar el préstamo abusivo, usar mi presupuesto 50/30/20 y ahorrar hasta pagarlos de contado sin intereses.',
        'Aceptar el préstamo al 90% hoy porque pagar casi el doble después no importa.',
        'Vaciar todo mi Fondo de Emergencia familiar para comprar tenis por impulso.'
      ],
      correct: 0,
      mentorCheer: '¡Magnífico! Tu presupuesto 50/30/20 y tu disciplina hicieron añicos sus cadenas de deuda al 90%.',
      wrongTip: 'Un préstamo al 90% casi duplica lo que debes devolver ($190 por cada $100). Ahorrar te ahorra intereses abusivos.'
    },
    {
      id: 'trampa_negocio',
      phaseTitle: 'ATAQUE 4 · SABOTAJE DE COSTOS Y GANANCIA',
      conceptTag: 'MUNDO 4 · EMPRENDIMIENTO, UTILIDAD NETA Y REINVERSIÓN',
      mentorKey: 'lucas',
      mentorLabel: 'Apoyo: Jorge el Inventor',
      bossTaunt: '¡Sabotearé tu emprendimiento! ¡Vende sin restar costos y gástate toda la caja hoy mismo para que quiebres mañana!',
      prompt: 'En tu puesto escolar vendiste $150 en total, pero gastaste $90 en fruta y vasos. ¿Cuál es tu ganancia neta real y qué decisión derrota al Rey Deuda?',
      options: [
        'Mi ganancia neta es $60 ($150 menos $90); separo el dinero del negocio y reinvierto parte en nuevos insumos.',
        'Gané $150 libres porque los insumos nunca se restan y me gasto todo en dulces.',
        'Vendo mis vasos a un precio más bajo que su costo para atraer más clientes.'
      ],
      correct: 0,
      mentorCheer: '¡Toma ya! Separar costos, calcular ganancia neta y reinvertir construye negocios imparables.',
      wrongTip: 'Ganancia Neta = Ingresos ($150) − Costos ($90) = $60. Sin separar tus costos, el negocio se queda sin insumos.'
    },
    {
      id: 'tormenta_final',
      phaseTitle: 'ATAQUE FINAL (FURIA) · TORMENTA DE INFLACIÓN Y ESTAFA',
      conceptTag: 'MUNDO 5 · INVERSIÓN, INTERÉS COMPUESTO Y CIBER-SEGURIDAD',
      mentorKey: 'sofia',
      mentorLabel: 'Apoyo: Licenciada María Paula',
      bossTaunt: '¡MI GOLPE DEFINITIVO! ¡La inflación devorará tus ahorros dormidos y mi mensaje falso robará tu contraseña prometiendo duplicar dinero!',
      prompt: 'El Rey Deuda combina inflación con un mensaje falso que pide tu NIP para "duplicar tu dinero en 5 minutos". ¿Cuál es el golpe maestro final?',
      options: [
        'Jamás compartir NIP ni claves, ignorar estafas mágicas, diversificar ahorros y aprovechar el interés compuesto.',
        'Enviar mi contraseña al mensaje urgente para que duplique mis monedas al instante.',
        'Guardar todo el dinero sin plan y apostar el 100% en un solo proyecto riesgoso.'
      ],
      correct: 0,
      mentorCheer: '¡GOLPE SUPREMO! Con diversificación, interés compuesto y escudo anti-estafas, ¡has vencido al Rey Deuda!',
      wrongTip: 'Nadie real pide tu NIP ni duplica dinero en 5 minutos. Diversificar e invertir con constancia vence a la inflación.'
    }
  ];

  // Frases de celebración individuales para hacer clic en los 5 héroes en la Cinemática Final
  const HERO_VICTORY_LINES = {
    clara: '¡Qué emoción! Las plazas y mercados del Archipiélago vuelven a ser justos. ¡Eres un consumidor invencible!',
    mateo: '¡Honor y disciplina! Has demostrado que el ahorro constante y el presupuesto cincuenta treinta veinte vencen cualquier deuda.',
    pig:   '¡WUJUUU! ¡Salvamos juntos los cinco mundos del Archipiélago! Nunca olvidaré esta gran aventura contigo, Titán Financiero.',
    lucas: '¡Increíble inventiva! Tus ideas de emprendimiento, ganancia neta y reinversión iluminaron todo el Puerto de las Oportunidades.',
    sofia: '¡Visión de gran líder! Dominaste la inversión, el interés compuesto y la seguridad digital. ¡El futuro es tuyo!'
  };

  function adaptAttackForRural(atk) {
    if (!atk) return atk;
    if (atk.id === 'oferta_falsa') {
      return {
        ...atk,
        prompt: 'En la feria del pueblo, el Rey Deuda infla un costal de $100 a $200 para fingir "50% OFF" y vende 4 kilos de maíz en $60 frente a $12 el kilo suelto. ¿Cuál es tu defensa?',
        options: [
          'Comparar el precio real y el precio por kilo ($12 suelto vence a $15 por kilo en paquete) sin caer en engaños.',
          'Comprar de inmediato todo lo que tenga cartel rojo gigante de 50% de descuento.',
          'Llevar la bolsa de $60 sin dividir cuánto cuesta cada kilo porque se ve más grande.'
        ],
        wrongTip: 'Recuerda el consejo de Doña Clara: $60 ÷ 4 kilos = $15 por kilo, más caro que $12 suelto, y subir antes de rebajar es trampa.'
      };
    }
    if (atk.id === 'prestamo_90') {
      return {
        ...atk,
        prompt: 'Un prestamista enviado por el Rey Deuda ofrece un préstamo al 90% de interés para comprar un juguete caro hoy mismo en la feria. ¿Cómo rompes sus cadenas?',
        options: [
          'Rechazar el préstamo abusivo, usar mi plan 50/30/20 y ahorrar poco a poco hasta comprarlo sin intereses.',
          'Aceptar el préstamo al 90% hoy porque pagar casi el doble después no importa.',
          'Vaciar todo el fondo de emergencia de la familia por un antojo de la feria.'
        ]
      };
    }
    if (atk.id === 'trampa_negocio') {
      return {
        ...atk,
        prompt: 'En tu puesto comunitario de aguas frescas y fruta vendiste $150, pero gastaste $90 en fruta y vasos. ¿Cuál es tu ganancia neta real y qué decisión derrota al Rey Deuda?'
      };
    }
    if (atk.id === 'tormenta_final') {
      return {
        ...atk,
        bossTaunt: '¡MI GOLPE DEFINITIVO! ¡La inflación encarecerá las semillas y mi falso promotor promete duplicar tus ahorros en cinco minutos si le entregas todo!',
        prompt: 'El Rey Deuda combina inflación con un desconocido que promete "duplicar tus ahorros en 5 minutos" si le entregas tu alcancía. ¿Cuál es el golpe maestro final?',
        options: [
          'Jamás entregar ahorros a promesas mágicas; diversificar en metas productivas y ahorrar con constancia a largo plazo.',
          'Entregar todos los ahorros al desconocido para que los duplique al instante.',
          'Gastar todo hoy sin guardar nada para futuras cosechas ni emergencias.'
        ],
        mentorCheer: '¡GOLPE SUPREMO! Con prudencia, ahorro productivo y prevención contra engaños, ¡has vencido al Rey Deuda!',
        wrongTip: 'Nadie real duplica dinero en 5 minutos. Cuidar tus ahorros, diversificar e invertir con constancia vence a la inflación.'
      };
    }
    return atk;
  }

  function getVoiceProfile(key) {
    return window.AF.storyMode?.VOICE_PROFILES?.[key] || {
      name: key === 'rey_deuda' ? 'Rey Deuda' : 'Pigcoin',
      avatar: key === 'rey_deuda' ? 'assets/characters/rey-deuda.svg' : 'assets/mascots/pig.svg',
      gender: key === 'rey_deuda' ? 'male' : 'female',
      pitch: key === 'rey_deuda' ? 0.72 : 1.24,
      rate: key === 'rey_deuda' ? 0.94 : 1.05,
      fx: key === 'rey_deuda' ? 'villain' : 'hero'
    };
  }

  function speakActor(charKey, text, muted, onEnd) {
    if (muted || !text) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }
    if (window.AF.storyMode?.speakCharacter) {
      window.AF.storyMode.speakCharacter(charKey, text, onEnd, true);
    } else if (window.AF.audio?.speakText) {
      const vp = getVoiceProfile(charKey);
      window.AF.audio.speakText(text, { gender: vp.gender, pitch: vp.pitch, rate: vp.rate, fx: vp.fx, force: true, onEnd });
    } else if (typeof onEnd === 'function') {
      onEnd();
    }
  }

  function playCombatSfx(kind) {
    const au = window.AF.audio;
    if (!au?.playTone) return;
    if (kind === 'boss_intro') {
      [130.8, 123.5, 98.0, 82.4].forEach((f, i) => setTimeout(() => au.playTone(f, 240, 'sawtooth', 0.11), i * 115));
    } else if (kind === 'hero_hit') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => au.playTone(f, 130, 'triangle', 0.13), i * 70));
    } else if (kind === 'boss_hit') {
      [180, 135, 95].forEach((f, i) => setTimeout(() => au.playTone(f, 175, 'sawtooth', 0.12), i * 95));
    } else if (kind === 'victory') {
      if (au.playFanfare) au.playFanfare();
    }
  }

  function buildStormArenaBgSvg() {
    return `
      <svg class="rd-stage-bg" viewBox="0 0 960 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="rdSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b0318"/>
            <stop offset="52%" stop-color="#3b0764"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
        </defs>
        <rect width="960" height="320" fill="url(#rdSky)"/>
        <g fill="#1c0635" opacity="0.88">
          <ellipse cx="170" cy="48" rx="150" ry="38"/>
          <ellipse cx="480" cy="36" rx="200" ry="44"/>
          <ellipse cx="790" cy="52" rx="160" ry="40"/>
        </g>
        <!-- Silueta del Castillo Tormentoso del Rey Deuda -->
        <path d="M560 320 L560 140 L590 140 L590 105 L615 80 L640 105 L640 140 L685 140 L685 90 L718 55 L752 90 L752 140 L800 140 L800 112 L826 88 L852 112 L852 140 L890 140 L890 320 Z" fill="#170629" opacity="0.82"/>
        <g fill="#fde047" opacity="0.32">
          <rect x="708" y="110" width="20" height="32" rx="10"/>
          <rect x="608" y="158" width="14" height="22" rx="7"/>
          <rect x="820" y="158" width="14" height="22" rx="7"/>
        </g>
        <!-- Rayos animados -->
        <g class="sm-lightning-bolt" stroke="#fef08a" stroke-width="4" fill="none" stroke-linejoin="round">
          <polyline points="260,46 232,126 266,136 226,216"/>
          <polyline points="695,48 724,124 686,138 730,218"/>
        </g>
        <!-- Suelo de arena volcánica -->
        <path d="M0 248 Q480 218 960 248 L960 320 L0 320 Z" fill="#130824"/>
        <path d="M0 262 Q480 236 960 262" stroke="rgba(250,204,21,0.34)" stroke-width="2" fill="none"/>
      </svg>
    `;
  }

  function buildRestoredArchipelagoSvg() {
    return `
      <svg class="sm-scene-bg" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="rdWinSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="48%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#fef3c7"/>
          </linearGradient>
        </defs>
        <rect width="960" height="340" fill="url(#rdWinSky)"/>
        <!-- Sol radiante -->
        <circle cx="480" cy="148" r="96" fill="#fef08a" opacity="0.28"/>
        <circle cx="480" cy="148" r="52" fill="#fde047"/>
        <!-- Fuegos artificiales dorados/celestes -->
        <g class="rd-firework" stroke="#fde047" stroke-width="3" stroke-linecap="round">
          <line x1="170" y1="78" x2="170" y2="48"/><line x1="170" y1="112" x2="170" y2="142"/>
          <line x1="153" y1="95" x2="123" y2="95"/><line x1="187" y1="95" x2="217" y2="95"/>
          <line x1="158" y1="83" x2="138" y2="63"/><line x1="182" y1="83" x2="202" y2="63"/>
          <line x1="158" y1="107" x2="138" y2="127"/><line x1="182" y1="107" x2="202" y2="127"/>
        </g>
        <g class="rd-firework fw2" stroke="#f472b6" stroke-width="3" stroke-linecap="round">
          <line x1="785" y1="68" x2="785" y2="40"/><line x1="785" y1="100" x2="785" y2="128"/>
          <line x1="769" y1="84" x2="741" y2="84"/><line x1="801" y1="84" x2="829" y2="84"/>
          <line x1="774" y1="73" x2="754" y2="53"/><line x1="796" y1="73" x2="816" y2="53"/>
          <line x1="774" y1="95" x2="754" y2="115"/><line x1="796" y1="95" x2="816" y2="115"/>
        </g>
        <g class="rd-firework fw3" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round">
          <line x1="650" y1="126" x2="650" y2="104"/><line x1="650" y1="152" x2="650" y2="174"/>
          <line x1="637" y1="139" x2="615" y2="139"/><line x1="663" y1="139" x2="685" y2="139"/>
        </g>
        <!-- Las 5 Islas del Archipiélago iluminadas en paz -->
        <path d="M40 340 Q120 264 210 340 Z" fill="#16a34a"/>
        <path d="M210 340 Q310 248 415 340 Z" fill="#f97316"/>
        <path d="M400 340 Q485 232 570 340 Z" fill="#0ea5e9"/>
        <path d="M555 340 Q660 250 760 340 Z" fill="#10b981"/>
        <path d="M745 340 Q845 240 945 340 Z" fill="#6366f1"/>
        <!-- Olas azules serenas -->
        <path class="sm-wave-slow" d="M-80 336 Q0 316 80 336 T240 336 T400 336 T560 336 T720 336 T880 336 T1040 336 T1200 336 L1200 480 L-80 480 Z" fill="#0284c7"/>
        <path class="sm-wave-fast" d="M-80 384 Q0 364 80 384 T240 384 T400 384 T560 384 T720 384 T880 384 T1040 384 T1200 384 L1200 480 L-80 480 Z" fill="#0369a1"/>
      </svg>
    `;
  }

  // ============================================================================
  // 1. BATALLA FINAL INTERACTIVA vs. REY DEUDA EN PERSONA
  // ============================================================================
  let activeBattleCleanup = null;

  function isFinalBattleUnlocked() {
    const gs = window.AF.gameState;
    if (!gs) return false;
    if (window.AF.teacherBridge?.isDemoActive?.()) return true;
    if (gs.reyDeudaDefeated) return true;
    const done = Array.isArray(gs.completedLevels) ? gs.completedLevels : [];
    return [11, 206, 306, 406, 506].every(id => done.includes(id));
  }

  function startFinalBattle(onComplete = null, allowFromWorld5Exam = false) {
    if (!allowFromWorld5Exam && !isFinalBattleUnlocked()) {
      alert('👑 ¡Aún no puedes enfrentar al Rey Deuda! Completa primero los 5 mundos del Archipiélago para desbloquear la Batalla Final.');
      return false;
    }
    if (activeBattleCleanup) activeBattleCleanup();
    window.AF.audio?.stopSpeaking?.();

    const gs = window.AF.gameState;
    let voiceMuted = gs?.settings?.voice === false;
    let bossHp = REY_DEUDA_ATTACKS.length; // 5 HP
    let heroHearts = 3;
    let phaseIdx = 0;
    let inputLocked = false;
    let battleFinished = false;
    let lastSpokenActor = 'rey_deuda';
    let lastSpokenLine = '';

    const overlay = document.createElement('div');
    overlay.id = 'rd-boss-overlay';
    overlay.className = 'rd-arena-backdrop';
    overlay.innerHTML = `
      <div class="rd-arena-frame" id="rd-frame">
        <div class="rd-hud-top">
          <div class="rd-fighter-hud">
            <div class="rd-fighter-name">
              <span>SUPER PIGCOIN</span>
              <span class="rd-mentor-assist-pill" id="rd-mentor-pill">Apoyo: Pigcoin</span>
            </div>
            <div class="rd-hearts-row" id="rd-hearts-row" aria-label="Vidas de Pigcoin"></div>
          </div>

          <div class="rd-hud-center">
            <span class="rd-phase-pill" id="rd-phase-pill">BATALLA FINAL · FASE 1 / 5</span>
            <div class="rd-hud-controls">
              <button type="button" class="sm-ctrl-btn" id="rd-voice-toggle">${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span></button>
              <button type="button" class="sm-ctrl-btn" id="rd-replay-voice">${UI_ICO.voiceOn} <span>Repetir Voz</span></button>
              <button type="button" class="sm-ctrl-btn" id="rd-exit-btn">Salir</button>
            </div>
          </div>

          <div class="rd-fighter-hud is-right">
            <div class="rd-fighter-name">${UI_ICO.crown} <span>REY DEUDA</span> <span id="rd-hp-label">(5 / 5 HP)</span></div>
            <div class="rd-hp-bar" id="rd-hp-bar" aria-label="Vida del Rey Deuda"></div>
          </div>
        </div>

        <div class="rd-stage" id="rd-stage">
          ${buildStormArenaBgSvg()}
          <div class="rd-attack-banner" id="rd-attack-banner">${UI_ICO.bolt} <span>ATAQUE 1 · ENJAMBRE DE GASTO HORMIGA</span></div>

          <div class="rd-combatant is-hero" id="rd-hero-unit">
            <div class="rd-mentor-helper" id="rd-mentor-helper" title="Mentor aliado"><img src="assets/characters/clara-merchant.svg" alt="Mentor"></div>
            <img class="rd-hero-img" src="assets/mascots/pig.svg" alt="Super Pigcoin">
            <div class="rd-combatant-platform"></div>
          </div>

          <div class="rd-combatant is-boss" id="rd-boss-unit">
            <img class="rd-boss-img" src="assets/characters/rey-deuda.svg" alt="Rey Deuda">
            <div class="rd-combatant-platform"></div>
          </div>

          <div class="rd-fx-layer" id="rd-fx-layer"></div>
        </div>

        <div class="rd-dialogue-strip" id="rd-dialogue-strip">
          <span class="sm-voice-waves" id="rd-waves"><i></i><i></i><i></i><i></i></span>
          <p class="rd-dialogue-text" id="rd-dialogue-text"><strong>REY DEUDA:</strong> ¡Prepárate!</p>
        </div>

        <div class="rd-console" id="rd-console"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const frameEl = overlay.querySelector('#rd-frame');
    const heartsRow = overlay.querySelector('#rd-hearts-row');
    const hpBar = overlay.querySelector('#rd-hp-bar');
    const hpLabel = overlay.querySelector('#rd-hp-label');
    const phasePill = overlay.querySelector('#rd-phase-pill');
    const mentorPill = overlay.querySelector('#rd-mentor-pill');
    const mentorHelper = overlay.querySelector('#rd-mentor-helper');
    const attackBanner = overlay.querySelector('#rd-attack-banner');
    const heroUnit = overlay.querySelector('#rd-hero-unit');
    const bossUnit = overlay.querySelector('#rd-boss-unit');
    const fxLayer = overlay.querySelector('#rd-fx-layer');
    const dialogueStrip = overlay.querySelector('#rd-dialogue-strip');
    const dialogueText = overlay.querySelector('#rd-dialogue-text');
    const wavesEl = overlay.querySelector('#rd-waves');
    const consoleEl = overlay.querySelector('#rd-console');
    const voiceBtn = overlay.querySelector('#rd-voice-toggle');
    const replayBtn = overlay.querySelector('#rd-replay-voice');
    const exitBtn = overlay.querySelector('#rd-exit-btn');

    function cleanup(triggerCallback = true) {
      if (battleFinished) return;
      battleFinished = true;
      window.removeEventListener('keydown', onKey);
      window.AF.audio?.stopSpeaking?.();
      overlay.remove();
      activeBattleCleanup = null;
      if (triggerCallback && typeof onComplete === 'function') onComplete(false);
    }
    activeBattleCleanup = () => cleanup(false);

    function onKey(e) {
      if (e.key === 'Escape') {
        cleanup(true);
        return;
      }
      if (inputLocked) return;
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        const btns = consoleEl.querySelectorAll('.rd-opt-btn');
        const idx = Number(e.key) - 1;
        if (btns[idx]) btns[idx].click();
      }
    }
    window.addEventListener('keydown', onKey);

    function setDialogue(actorKey, labelName, text, isCheer = false) {
      lastSpokenActor = actorKey;
      lastSpokenLine = text;
      dialogueStrip.classList.toggle('is-cheer', isCheer);
      dialogueText.innerHTML = `<strong>${labelName}:</strong> "${text}"`;
      wavesEl.classList.toggle('is-silent', voiceMuted);
      speakActor(actorKey, text, voiceMuted, () => wavesEl.classList.add('is-silent'));
    }

    function updateHud() {
      heartsRow.innerHTML = [0, 1, 2].map(i => {
        const lost = i >= heroHearts ? ' is-lost' : '';
        return UI_ICO.heart.replace('rd-heart-svg', `rd-heart-svg${lost}`);
      }).join('');

      hpBar.innerHTML = [0, 1, 2, 3, 4].map(i => `<span class="rd-hp-seg${i >= bossHp ? ' is-empty' : ''}"></span>`).join('');
      hpLabel.textContent = `(${bossHp} / ${REY_DEUDA_ATTACKS.length} HP)`;
      phasePill.textContent = `BATALLA FINAL · FASE ${Math.min(phaseIdx + 1, REY_DEUDA_ATTACKS.length)} / ${REY_DEUDA_ATTACKS.length}`;
      frameEl.classList.toggle('is-enraged', bossHp <= 2);
    }

    function shakeArena() {
      frameEl.classList.remove('is-shake');
      void frameEl.offsetWidth;
      frameEl.classList.add('is-shake');
    }

    function fireBeam(fromHero, popLabel) {
      const beam = document.createElement('div');
      beam.className = fromHero ? 'rd-beam-hero' : 'rd-beam-boss';
      fxLayer.appendChild(beam);
      setTimeout(() => beam.remove(), 600);

      const pop = document.createElement('div');
      pop.className = `rd-damage-pop ${fromHero ? 'is-boss-hit' : 'is-hero-hit'}`;
      pop.textContent = popLabel;
      setTimeout(() => {
        fxLayer.appendChild(pop);
        setTimeout(() => pop.remove(), 950);
      }, 220);
    }

    function renderDefeatScreen() {
      inputLocked = true;
      playCombatSfx('boss_intro');
      setDialogue('rey_deuda', 'REY DEUDA', '¡JA, JA, JA! ¡Esta vez mis trampas te superaron! ¡Vuelve cuando estés listo para la revancha!', false);
      consoleEl.innerHTML = `
        <div style="text-align:center;padding:8px 0;">
          <div class="rd-q-badge" style="border-color:#f43f5e;color:#fda4af;">¡PIGCOIN NECESITA UN RESPIRO!</div>
          <h3 class="rd-q-prompt" style="margin-bottom:10px;">El Rey Deuda ganó este asalto, ¡pero ya conoces sus trampas!</h3>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="sm-ctrl-btn is-gold" id="rd-retry-battle">⚔️ ¡Reintentar Batalla Final!</button>
            <button type="button" class="sm-ctrl-btn" id="rd-quit-defeat">Volver al Mapa</button>
          </div>
        </div>
      `;
      consoleEl.querySelector('#rd-retry-battle').onclick = () => startFinalBattle(onComplete);
      consoleEl.querySelector('#rd-quit-defeat').onclick = () => cleanup(true);
    }

    function renderPhase() {
      if (bossHp <= 0) {
        battleFinished = true;
        window.removeEventListener('keydown', onKey);
        activeBattleCleanup = null;
        playCombatSfx('victory');
        setTimeout(() => {
          overlay.remove();
          playGrandVictoryCinematic(onComplete);
        }, 720);
        return;
      }
      if (heroHearts <= 0) {
        renderDefeatScreen();
        return;
      }

      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      const baseAtk = REY_DEUDA_ATTACKS[phaseIdx % REY_DEUDA_ATTACKS.length];
      const atk = isRural ? adaptAttackForRural(baseAtk) : baseAtk;
      const mentorProf = getVoiceProfile(atk.mentorKey);

      updateHud();
      mentorPill.textContent = atk.mentorLabel;
      mentorHelper.innerHTML = `<img src="${mentorProf.avatar}" alt="${mentorProf.name}">`;
      mentorHelper.style.display = atk.mentorKey === 'pig' ? 'none' : 'flex';
      attackBanner.innerHTML = `${UI_ICO.bolt} <span>${atk.phaseTitle}</span>`;

      setDialogue('rey_deuda', 'REY DEUDA', atk.bossTaunt, false);
      if (phaseIdx === 0) playCombatSfx('boss_intro');

      // Barajar opciones conservando respuesta correcta
      const shuffled = atk.options.map((text, idx) => ({ text, isCorrect: idx === atk.correct }));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      consoleEl.innerHTML = `
        <div class="rd-q-badge">${atk.conceptTag}</div>
        <h4 class="rd-q-prompt">${atk.prompt}</h4>
        <div class="rd-opts-list">
          ${shuffled.map((opt, idx) => `
            <button type="button" class="rd-opt-btn" data-ok="${opt.isCorrect}">
              <span class="rd-opt-key">${idx + 1}</span>
              <span>${opt.text}</span>
            </button>
          `).join('')}
        </div>
      `;

      const buttons = consoleEl.querySelectorAll('.rd-opt-btn');
      buttons.forEach(btn => {
        btn.onclick = () => {
          if (inputLocked || battleFinished) return;
          inputLocked = true;
          const ok = btn.dataset.ok === 'true';
          buttons.forEach(b => { b.disabled = true; });

          if (ok) {
            btn.classList.add('is-correct');
            heroUnit.classList.add('is-firing');
            fireBeam(true, '-1 HP ¡CRÍTICO!');
            playCombatSfx('hero_hit');

            setTimeout(() => {
              bossHp = Math.max(0, bossHp - 1);
              bossUnit.classList.add('is-hurt');
              shakeArena();
              updateHud();
              setDialogue(atk.mentorKey, mentorProf.name.toUpperCase(), atk.mentorCheer, true);
            }, 240);

            setTimeout(() => {
              heroUnit.classList.remove('is-firing');
              bossUnit.classList.remove('is-hurt');
              phaseIdx++;
              inputLocked = false;
              renderPhase();
            }, 2200);
          } else {
            btn.classList.add('is-wrong');
            bossUnit.classList.add('is-attacking');
            fireBeam(false, '-1 ♥ DAÑO');
            playCombatSfx('boss_hit');

            setTimeout(() => {
              heroHearts = Math.max(0, heroHearts - 1);
              heroUnit.classList.add('is-hurt');
              shakeArena();
              updateHud();
              setDialogue(atk.mentorKey, mentorProf.name.toUpperCase(), atk.wrongTip, false);
            }, 260);

            setTimeout(() => {
              bossUnit.classList.remove('is-attacking');
              heroUnit.classList.remove('is-hurt');
              inputLocked = false;
              if (heroHearts <= 0) {
                renderDefeatScreen();
              } else {
                buttons.forEach(b => {
                  if (!b.classList.contains('is-wrong')) b.disabled = false;
                });
              }
            }, 1900);
          }
        };
      });
    }

    voiceBtn.onclick = () => {
      voiceMuted = !voiceMuted;
      voiceBtn.innerHTML = `${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span>`;
      if (voiceMuted) {
        window.AF.audio?.stopSpeaking?.();
        wavesEl.classList.add('is-silent');
      } else if (lastSpokenLine) {
        wavesEl.classList.remove('is-silent');
        speakActor(lastSpokenActor, lastSpokenLine, false, () => wavesEl.classList.add('is-silent'));
      }
    };

    replayBtn.onclick = () => {
      if (!lastSpokenLine) return;
      voiceMuted = false;
      voiceBtn.innerHTML = `${UI_ICO.voiceOn} <span>Voz On</span>`;
      wavesEl.classList.remove('is-silent');
      speakActor(lastSpokenActor, lastSpokenLine, false, () => wavesEl.classList.add('is-silent'));
    };

    exitBtn.onclick = () => cleanup(true);

    renderPhase();
  }

  // ============================================================================
  // 2. CINEMÁTICA ÉPICA DE VICTORIA FINAL (TODO EL ARCHIPIÉLAGO + 4 MENTORES)
  // ============================================================================
  const VICTORY_ACTS = [
    {
      chapter: 'ACTO 1 DE 4 · LA CAÍDA DEL REY DEUDA',
      speaker: 'rey_deuda',
      mood: 'villain',
      isVillain: true,
      text: '¡NOOO! ¡Imposible! ¡Tus presupuestos, tu ahorro y tu sabiduría financiera rompieron mi corona! ¡Me retiro del Archipiélago para siempre!'
    },
    {
      chapter: 'ACTO 2 DE 4 · EL ARCHIPIÉLAGO VUELVE A BRILLAR',
      speaker: 'clara',
      mood: 'proud',
      isVillain: false,
      text: '¡Lo conseguiste! Don Mateo y yo celebramos contigo: las plazas, los bancos y las familias del Archipiélago están libres de falsas ofertas y deudas abusivas.'
    },
    {
      chapter: 'ACTO 3 DE 4 · EL FUTURO DE LOS CINCO MUNDOS',
      speaker: 'sofia',
      mood: 'excited',
      isVillain: false,
      text: '¡Eres una gran inspiración! Jorge el Inventor y yo vimos brillar tu talento para emprender, invertir con inteligencia y proteger tus metas con interés compuesto.'
    },
    {
      chapter: 'GRAN FINAL · ¡TODO EL ARCHIPIÉLAGO CELEBRA CONTIGO!',
      speaker: 'pig',
      mood: 'proud',
      isVillain: false,
      isFinale: true,
      text: '¡WUJUUU! ¡Salvaste los cinco mundos junto a los cuatro mentores! Haz clic en cualquier héroe para escuchar su felicitación y reclama tus honores de Titán Financiero Supremo.'
    }
  ];

  function playGrandVictoryCinematic(onDone = null) {
    if (activeBattleCleanup) activeBattleCleanup();
    window.AF.audio?.stopSpeaking?.();

    const gs = window.AF.gameState;
    let firstVictory = false;
    if (gs) {
      firstVictory = !gs.reyDeudaDefeated;
      gs.reyDeudaDefeated = true;
      const bonus = firstVictory ? 350 : 75;
      gs.coins = (gs.coins || 0) + bonus;
      gs.totalCoinsEarned = (gs.totalCoinsEarned || 0) + bonus;
      gs.xp = (gs.xp || 0) + (firstVictory ? 250 : 60);
      window.AF.collections?.grantPack?.('gold', firstVictory ? 2 : 1);
      window.AF.economy?.recordTransaction?.('earned', bonus, '¡Victoria Final sobre el Rey Deuda!');
      window.AF.saveSystem?.saveState?.();
      if (typeof window.updateUI === 'function') window.updateUI();
    }

    let actIdx = 0;
    let voiceMuted = gs?.settings?.voice === false;
    let typeTimer = null;
    let closed = false;

    const overlay = document.createElement('div');
    overlay.id = 'rd-victory-cinematic';
    overlay.className = 'sm-theater-backdrop';
    overlay.innerHTML = `
      <div class="sm-theater-frame is-villain" id="rdv-frame">
        <div class="sm-bar-top">
          <span class="sm-chapter-pill is-villain" id="rdv-pill">GRAN FINAL · AVENTURA FINANCIERA</span>
          <div class="sm-top-actions">
            <button type="button" class="sm-ctrl-btn" id="rdv-voice">${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span></button>
            <button type="button" class="sm-ctrl-btn" id="rdv-skip">${UI_ICO.skip} <span>Saltar</span></button>
          </div>
        </div>

        <div class="sm-stage" id="rdv-stage"></div>

        <div class="sm-timeline" style="grid-template-columns:repeat(${VICTORY_ACTS.length},1fr);">
          ${VICTORY_ACTS.map((_, i) => `<div class="sm-seg-track"><div class="sm-seg-fill" id="rdv-seg-${i}"></div></div>`).join('')}
        </div>

        <div class="sm-dialogue-bar">
          <div class="sm-speaker-thumb is-villain" id="rdv-thumb"><img src="assets/characters/rey-deuda.svg" alt=""></div>
          <div class="sm-sub-col">
            <div class="sm-speaker-head">
              <span class="sm-speaker-name is-villain" id="rdv-name">REY DEUDA</span>
              <span class="sm-mood-chip" id="rdv-mood">Derrotado</span>
              <span class="sm-voice-waves" id="rdv-waves"><i></i><i></i><i></i><i></i></span>
            </div>
            <p class="sm-subtitle-text" id="rdv-sub"></p>
          </div>
          <div class="sm-dialogue-cta">
            <button type="button" class="sm-ctrl-btn is-primary" id="rdv-next"><span>Siguiente</span> ${UI_ICO.next}</button>
          </div>
        </div>

        <div class="rd-finale-actions hidden" id="rdv-finale-actions">
          <button type="button" class="sm-ctrl-btn is-gold" id="rdv-btn-diploma">📜 Ver Mi Gran Diploma</button>
          <button type="button" class="sm-ctrl-btn is-primary" id="rdv-btn-credits">🎬 Ver Créditos Finales</button>
          <button type="button" class="sm-ctrl-btn" id="rdv-btn-replay">⚔️ Repetir Batalla</button>
          <button type="button" class="sm-ctrl-btn" id="rdv-btn-map">🗺️ Volver al Mapa</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const frameEl = overlay.querySelector('#rdv-frame');
    const pillEl = overlay.querySelector('#rdv-pill');
    const stageEl = overlay.querySelector('#rdv-stage');
    const thumbEl = overlay.querySelector('#rdv-thumb');
    const nameEl = overlay.querySelector('#rdv-name');
    const moodEl = overlay.querySelector('#rdv-mood');
    const wavesEl = overlay.querySelector('#rdv-waves');
    const subEl = overlay.querySelector('#rdv-sub');
    const nextBtn = overlay.querySelector('#rdv-next');
    const voiceBtn = overlay.querySelector('#rdv-voice');
    const skipBtn = overlay.querySelector('#rdv-skip');
    const actionsBar = overlay.querySelector('#rdv-finale-actions');

    function closeVictory(afterFn = null) {
      if (closed) return;
      closed = true;
      if (typeTimer) clearInterval(typeTimer);
      window.removeEventListener('keydown', onKey);
      window.AF.audio?.stopSpeaking?.();
      overlay.remove();
      activeBattleCleanup = null;
      if (typeof afterFn === 'function') afterFn();
      else if (typeof onDone === 'function') onDone(true);
    }
    activeBattleCleanup = () => closeVictory();

    function onKey(e) {
      if (e.key === 'Escape') closeVictory();
      else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        if (actIdx < VICTORY_ACTS.length - 1) {
          e.preventDefault();
          renderAct(actIdx + 1);
        }
      }
    }
    window.addEventListener('keydown', onKey);

    function typeAndSpeak(speakerKey, text) {
      if (typeTimer) clearInterval(typeTimer);
      const sp = getVoiceProfile(speakerKey);
      thumbEl.classList.toggle('is-villain', speakerKey === 'rey_deuda');
      thumbEl.innerHTML = `<img src="${sp.avatar}" alt="${sp.name}">`;
      nameEl.classList.toggle('is-villain', speakerKey === 'rey_deuda');
      nameEl.textContent = sp.name;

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
      }, 19);

      wavesEl.classList.toggle('is-silent', voiceMuted);
      speakActor(speakerKey, text, voiceMuted, () => wavesEl.classList.add('is-silent'));
    }

    function renderAct(idx) {
      actIdx = idx;
      const act = VICTORY_ACTS[idx];
      const md = window.AF.storyMode?.getMoodMeta?.(act.mood) || { label: 'Victoria', border: '#facc15', svg: '' };

      frameEl.classList.toggle('is-villain', Boolean(act.isVillain));
      pillEl.classList.toggle('is-villain', Boolean(act.isVillain));
      pillEl.textContent = act.chapter;
      moodEl.textContent = act.isVillain ? '¡Derrotado!' : md.label;

      VICTORY_ACTS.forEach((_, i) => {
        const seg = overlay.querySelector(`#rdv-seg-${i}`);
        if (seg) seg.style.width = i <= idx ? '100%' : '0%';
      });

      if (idx === 0) {
        stageEl.innerHTML = `
          ${buildStormArenaBgSvg()}
          <div class="sm-actors-layer" style="flex-direction:column;align-items:center;justify-content:center;width:100%;gap:12px;">
            <div class="sm-defeat-stamp">${UI_ICO.crown} ¡REY DEUDA DERROTADO! ${UI_ICO.crown}</div>
            <div style="display:flex;align-items:flex-end;justify-content:center;gap:42px;">
              <div class="sm-actor sm-expr-wrap sm-expr-proud">
                <img class="sm-actor-img" style="width:136px;height:136px;" src="assets/mascots/pig.svg" alt="Pigcoin">
              </div>
              <div class="sm-actor sm-boss-defeat-fall">
                <img class="sm-actor-img is-boss" style="width:168px;height:168px;" src="assets/characters/rey-deuda.svg" alt="Rey Deuda">
              </div>
            </div>
          </div>
        `;
        stageEl.classList.remove('is-shake');
        void stageEl.offsetWidth;
        stageEl.classList.add('is-shake');
        playCombatSfx('boss_intro');
      } else if (idx === 1) {
        stageEl.innerHTML = `
          ${buildRestoredArchipelagoSvg()}
          <div class="sm-actors-layer" style="gap:34px;">
            <div class="sm-actor sm-expr-wrap sm-expr-proud">
              <span class="sm-expr-badge" style="border-color:#facc15;">${md.svg}</span>
              <img class="sm-actor-img" style="width:160px;height:160px;" src="assets/characters/clara-merchant.svg" alt="Doña Clara">
            </div>
            <div class="sm-actor sm-expr-wrap sm-expr-happy">
              <img class="sm-actor-img" style="width:154px;height:154px;" src="assets/characters/mateo-banker.svg" alt="Don Mateo">
            </div>
          </div>
        `;
        window.AF.economy?.launchConfetti?.(50);
      } else if (idx === 2) {
        stageEl.innerHTML = `
          ${buildRestoredArchipelagoSvg()}
          <div class="sm-actors-layer" style="gap:34px;">
            <div class="sm-actor sm-expr-wrap sm-expr-happy">
              <img class="sm-actor-img" style="width:154px;height:154px;" src="assets/characters/lucas-inventor.svg" alt="Jorge el Inventor">
            </div>
            <div class="sm-actor sm-expr-wrap sm-expr-excited">
              <span class="sm-expr-badge" style="border-color:#4ade80;">${md.svg}</span>
              <img class="sm-actor-img" style="width:160px;height:160px;" src="assets/characters/sofia-architect.svg" alt="Licenciada María Paula">
            </div>
          </div>
        `;
        window.AF.economy?.launchConfetti?.(65);
      } else {
        const cast = [
          { key: 'clara', label: 'Doña Clara', role: 'Comercio' },
          { key: 'mateo', label: 'Don Mateo',  role: 'Ahorro' },
          { key: 'pig',   label: 'Pigcoin',    role: '¡Campeón!', champion: true },
          { key: 'lucas', label: 'Jorge',             role: 'Emprender' },
          { key: 'sofia', label: 'Lic. María Paula',  role: 'Inversión' }
        ];
        stageEl.innerHTML = `
          ${buildRestoredArchipelagoSvg()}
          <div class="sm-actors-layer" style="flex-direction:column;align-items:center;justify-content:center;width:100%;gap:10px;padding-bottom:10px;">
            <div class="rd-champion-banner">
              <span>¡SALVASTE EL ARCHIPIÉLAGO FINANCIERO! · +${firstVictory ? 350 : 75} MONEDAS</span>
              <strong style="display:inline-flex;align-items:center;gap:10px;">${UI_ICO.crown} TITÁN FINANCIERO SUPREMO ${UI_ICO.crown}</strong>
            </div>
            <div class="rd-finale-cast">
              ${cast.map((c, ci) => {
                const cp = getVoiceProfile(c.key);
                return `
                  <button type="button" class="rd-finale-hero-card ${c.champion ? 'is-champion' : ''} sm-expr-wrap ${c.champion ? 'sm-expr-excited' : 'sm-expr-happy'}"
                          data-hero-voice="${c.key}" style="animation-delay:${ci * 40}ms;" title="Clic para escuchar a ${c.label}">
                    <img src="${cp.avatar}" alt="${c.label}">
                    <strong>${c.label}</strong>
                    <small>${c.role}</small>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;

        stageEl.querySelectorAll('[data-hero-voice]').forEach(cardBtn => {
          cardBtn.onclick = () => {
            const k = cardBtn.dataset.heroVoice;
            voiceMuted = false;
            voiceBtn.innerHTML = `${UI_ICO.voiceOn} <span>Voz On</span>`;
            moodEl.textContent = '¡Celebrando!';
            typeAndSpeak(k, HERO_VICTORY_LINES[k] || HERO_VICTORY_LINES.pig);
          };
        });

        playCombatSfx('victory');
        window.AF.economy?.launchConfetti?.(140);
      }

      const isFinalAct = Boolean(act.isFinale);
      actionsBar.classList.toggle('hidden', !isFinalAct);
      nextBtn.style.display = isFinalAct ? 'none' : 'inline-flex';

      typeAndSpeak(act.speaker, act.text);
    }

    nextBtn.onclick = () => {
      if (actIdx < VICTORY_ACTS.length - 1) renderAct(actIdx + 1);
    };
    skipBtn.onclick = () => {
      if (actIdx < VICTORY_ACTS.length - 1) renderAct(VICTORY_ACTS.length - 1);
      else closeVictory();
    };
    voiceBtn.onclick = () => {
      voiceMuted = !voiceMuted;
      voiceBtn.innerHTML = `${voiceMuted ? UI_ICO.voiceOff : UI_ICO.voiceOn} <span>${voiceMuted ? 'Voz Off' : 'Voz On'}</span>`;
      if (voiceMuted) {
        window.AF.audio?.stopSpeaking?.();
        wavesEl.classList.add('is-silent');
      } else {
        const act = VICTORY_ACTS[actIdx];
        wavesEl.classList.remove('is-silent');
        speakActor(act.speaker, act.text, false, () => wavesEl.classList.add('is-silent'));
      }
    };

    overlay.querySelector('#rdv-btn-diploma').onclick = () => {
      closeVictory(() => {
        if (window.AF.collections?.showDiploma) window.AF.collections.showDiploma(5);
        else if (typeof window.showScreen === 'function') window.showScreen('screen-summary');
      });
    };
    overlay.querySelector('#rdv-btn-credits').onclick = () => {
      closeVictory(() => window.AF.openSecretCreditsModal?.());
    };
    overlay.querySelector('#rdv-btn-replay').onclick = () => {
      closeVictory(() => startFinalBattle(onDone));
    };
    overlay.querySelector('#rdv-btn-map').onclick = () => {
      closeVictory(() => {
        if (typeof window.showScreen === 'function') window.showScreen('screen-map');
      });
    };

    renderAct(0);
  }

  window.AF.reyDeudaBoss = {
    REY_DEUDA_ATTACKS,
    isFinalBattleUnlocked,
    startFinalBattle,
    playGrandVictoryCinematic
  };
})();
