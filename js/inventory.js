/**
 * ==============================================================================
 * AVENTURA FINANCIERA — INVENTORY (INVENTARIO, PERSONALIZACIÓN Y MI PLAZA)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const petMetadata = {
    pig: {
      name: 'Pigcoin',
      icon: 'assets/mascots/pig.svg',
      perkName: '🐷 Alcancía Fundacional',
      perkDesc: 'Otorga +5 monedas extra al completar cualquier isla o etapa.',
      bonusFlatCoins: 5
    },
    dog: {
      name: 'Guaucoin (Perro Guardián)',
      icon: 'assets/mascots/dog.svg',
      perkName: '🛡️ Guardián del Tesoro',
      perkDesc: 'Otorga +10 monedas extra al superar cualquier isla o etapa.',
      bonusFlatCoins: 10
    },
    cat: {
      name: 'Michimoney (Gato Curioso)',
      icon: 'assets/mascots/cat.svg',
      perkName: '🛍️ Olfato de Mercado',
      perkDesc: 'Otorga +15% de monedas en el Mundo 2 (Isla del Comercio) y +5 monedas base.',
      worldBonus: 2,
      worldPct: 0.15,
      bonusFlatCoins: 5
    },
    rabbit: {
      name: 'Billetín (Conejo Saltarín)',
      icon: 'assets/mascots/rabbit.svg',
      perkName: '⚡ Salto de Experiencia',
      perkDesc: 'Otorga +20% de experiencia (XP) en todos los niveles para subir de rango más rápido.',
      xpMultiplier: 1.2
    },
    turtle: {
      name: 'Tortucéntimo (Tortuga Firme)',
      icon: 'assets/mascots/turtle.svg',
      perkName: '🏦 Paso Firme del Ahorro',
      perkDesc: 'Otorga +15% de monedas en el Mundo 3 (Ciudad del Ahorro) y +6 monedas base.',
      worldBonus: 3,
      worldPct: 0.15,
      bonusFlatCoins: 6
    },
    fox: {
      name: 'Zorrorro (Zorro Estratega)',
      icon: 'assets/mascots/fox.svg',
      perkName: '🎯 Mente Calculadora',
      perkDesc: 'Otorga +15 monedas extra cuando completas un nivel al primer intento (0 errores).',
      perfectRunBonus: 15
    },
    raccoon: {
      name: 'Mapacheque (Mapache Ingenioso)',
      icon: 'assets/mascots/raccoon.svg',
      perkName: '⚙️ Ingenio Emprendedor',
      perkDesc: 'Otorga +15% de monedas en el Mundo 4 (Puerto de las Oportunidades) y +6 monedas base.',
      worldBonus: 4,
      worldPct: 0.15,
      bonusFlatCoins: 6
    },
    axolotl: {
      name: 'Ajolopeso (Ajolote Mágico)',
      icon: 'assets/mascots/axolotl.svg',
      perkName: '✨ Regeneración Mágica',
      perkDesc: 'Otorga +10% de XP y +10 monedas extra al ganar cada reto.',
      xpMultiplier: 1.1,
      bonusFlatCoins: 10
    },
    panda: {
      name: 'Pandahorro (Panda Paciente)',
      icon: 'assets/mascots/panda.svg',
      perkName: '🎍 Sabiduría de Metrópolis',
      perkDesc: 'Otorga +15% de monedas en el Mundo 5 (Metrópolis Financiera) y +8 monedas base.',
      worldBonus: 5,
      worldPct: 0.15,
      bonusFlatCoins: 8
    },
    penguin: {
      name: 'Pingüipeso (Pingüino Explorador)',
      icon: 'assets/mascots/penguin.svg',
      perkName: '🧭 Explorador Global',
      perkDesc: 'Otorga +10% de monedas extra en cualquiera de los 5 mundos.',
      globalCoinPct: 0.10
    },
    capybara: {
      name: 'Capibanco (Capibara Sabio)',
      icon: 'assets/mascots/capybara.svg',
      perkName: '👑 Maestro de la Calma',
      perkDesc: 'Otorga +12% de monedas, +15% de XP y +12 monedas extra en retos sin errores.',
      globalCoinPct: 0.12,
      xpMultiplier: 1.15,
      perfectRunBonus: 12
    }
  };

  const skinMetadata = {
    default: { name: 'Pigcoin Clásico', icon: 'assets/mascots/pig.svg' },
    explorer: { name: 'Pigcoin Explorador', icon: 'assets/characters/panchito-avatar.svg' },
    merchant: { name: 'Doña Clara Comerciante', icon: 'assets/characters/clara-merchant.svg' },
    inventor: { name: 'Jorge el Joven Inventor', icon: 'assets/characters/lucas-inventor.svg' },
    banker: { name: 'Don Mateo el Banquero', icon: 'assets/characters/mateo-banker.svg' },
    architect: { name: 'Licenciada María Paula', icon: 'assets/characters/sofia-architect.svg' }
  };

  const decorMetadata = {
    fountain: { name: 'Fuente Marina', icon: 'assets/decorations/fountain.svg', passiveYield: 2 },
    'tree-gold': { name: 'Árbol Dorado', icon: 'assets/decorations/tree-gold.svg', passiveYield: 4 },
    bench: { name: 'Banca de Descanso', icon: 'assets/decorations/bench.svg', passiveYield: 2 },
    lantern: { name: 'Farol Victoriano', icon: 'assets/decorations/lantern.svg', passiveYield: 2 },
    flowerbed: { name: 'Jardín de Flores', icon: 'assets/decorations/flowerbed.svg', passiveYield: 2 },
    'statue-pig': { name: 'Estatua Dorada', icon: 'assets/decorations/statue-pig.svg', passiveYield: 4 },
    windmill: { name: 'Molino de Viento', icon: 'assets/decorations/windmill.svg', passiveYield: 4 },
    lighthouse: { name: 'Faro Costero', icon: 'assets/decorations/lighthouse.svg', passiveYield: 4 },
    gazebo: { name: 'Kiosko Musical', icon: 'assets/decorations/gazebo.svg', passiveYield: 3 },
    'chest-royal': { name: 'Cofre Real', icon: 'assets/decorations/chest-royal.svg', passiveYield: 5 }
  };

  function getActivePetInfo() {
    const activeKey = window.AF.gameState?.pet?.activePet || 'pig';
    return petMetadata[activeKey] || petMetadata.pig;
  }

  function getPlazaPassiveYield() {
    const placed = window.AF.gameState?.inventory?.placedDecorations || [];
    return placed.reduce((sum, key) => {
      if (!key || !decorMetadata[key]) return sum;
      return sum + (decorMetadata[key].passiveYield || 2);
    }, 0);
  }

  let activeInvTab = 'characters';

  function renderInventory() {
    renderAvatarStage();
    renderInventoryTabContent();
    renderDecorativePlaza();
  }

  const accessoryMetadata = {
    hat: { key: 'hat', petDecoKey: 'sombrero', label: 'Gorra de Aventurero', emoji: '🧢', bonusDesc: '+3 monedas/nivel', flatCoins: 3 },
    glasses: { key: 'glasses', petDecoKey: 'lentes', label: 'Lentes del Buen Ojo', emoji: '👓', bonusDesc: '+5% XP/nivel', xpPct: 0.05 },
    backpack: { key: 'backpack', petDecoKey: 'mochila', label: 'Mochila de Expedición', emoji: '🎒', bonusDesc: '+4 monedas/nivel', flatCoins: 4 },
    bow: { key: 'bow', petDecoKey: 'lazo', label: 'Lazo Festivo de Mascota', emoji: '🎀', bonusDesc: '+3 monedas/nivel', flatCoins: 3 },
    aura: { key: 'aura', petDecoKey: 'brillante', label: 'Aura Brillante Dorada', emoji: '✨', bonusDesc: '+10% monedas/nivel', coinPct: 0.10 }
  };

  function getEquippedAccessoriesBonus(baseCoins = 50) {
    const state = window.AF.gameState;
    const clothing = state?.inventory?.clothing || {};
    const activeDecos = state?.pet?.activeDecorations || [];
    let extraCoins = 0;
    let extraXpPct = 0;
    const activeLabels = [];

    Object.values(accessoryMetadata).forEach(acc => {
      const isEquipped = Boolean(clothing[acc.key]) || activeDecos.includes(acc.petDecoKey);
      if (isEquipped) {
        if (acc.flatCoins) extraCoins += acc.flatCoins;
        if (acc.coinPct) extraCoins += Math.max(1, Math.round(baseCoins * acc.coinPct));
        if (acc.xpPct) extraXpPct += acc.xpPct;
        activeLabels.push(`${acc.emoji} ${acc.label}`);
      }
    });

    return { extraCoins, extraXpPct, activeLabels };
  }

  // Coordenadas anatómicas exactas (en viewBox="0 0 120 120") de cada mascota y personaje
  // para que la gorra, los lentes, el lazo, la mochila y el aura se le pongan literalmente encima
  const wearableAnchors = {
    // Mascotas de cuerpo redondo grande (chibi)
    pig:      { headX: 60, headY: 22, headScale: 1.05, eyeLX: 44, eyeRX: 76, eyeY: 52, eyeR: 11.5, bowX: 30, bowY: 24, bowRot: -22, bowScale: 1.0,  packX: 96, packY: 72, packScale: 1.0,  strapLX: 36, strapRX: 84, strapY: 66 },
    dog:      { headX: 60, headY: 20, headScale: 1.05, eyeLX: 44, eyeRX: 76, eyeY: 50, eyeR: 11.5, bowX: 28, bowY: 28, bowRot: -18, bowScale: 1.0,  packX: 96, packY: 70, packScale: 1.0,  strapLX: 36, strapRX: 84, strapY: 64 },
    fox:      { headX: 60, headY: 26, headScale: 1.02, eyeLX: 44, eyeRX: 76, eyeY: 54, eyeR: 11.0, bowX: 31, bowY: 27, bowRot: -24, bowScale: 1.0,  packX: 96, packY: 72, packScale: 1.0,  strapLX: 36, strapRX: 84, strapY: 68 },
    rabbit:   { headX: 60, headY: 32, headScale: 0.98, eyeLX: 44, eyeRX: 76, eyeY: 62, eyeR: 11.0, bowX: 38, bowY: 30, bowRot: -15, bowScale: 1.0,  packX: 96, packY: 76, packScale: 0.98, strapLX: 36, strapRX: 84, strapY: 72 },

    // Mascotas de cuerpo completo
    cat:      { headX: 60, headY: 24, headScale: 0.92, eyeLX: 48, eyeRX: 72, eyeY: 50, eyeR: 9.2,  bowX: 33, bowY: 26, bowRot: -22, bowScale: 0.92, packX: 90, packY: 78, packScale: 0.92, strapLX: 40, strapRX: 80, strapY: 70 },
    raccoon:  { headX: 60, headY: 22, headScale: 0.94, eyeLX: 48, eyeRX: 72, eyeY: 49, eyeR: 9.2,  bowX: 30, bowY: 24, bowRot: -22, bowScale: 0.92, packX: 91, packY: 78, packScale: 0.92, strapLX: 38, strapRX: 82, strapY: 70 },
    axolotl:  { headX: 60, headY: 26, headScale: 0.94, eyeLX: 48, eyeRX: 72, eyeY: 48, eyeR: 9.2,  bowX: 34, bowY: 32, bowRot: -18, bowScale: 0.92, packX: 88, packY: 78, packScale: 0.9,  strapLX: 40, strapRX: 80, strapY: 70 },
    panda:    { headX: 60, headY: 22, headScale: 0.95, eyeLX: 47, eyeRX: 73, eyeY: 48, eyeR: 9.5,  bowX: 34, bowY: 24, bowRot: -20, bowScale: 0.94, packX: 92, packY: 78, packScale: 0.95, strapLX: 38, strapRX: 82, strapY: 70 },
    penguin:  { headX: 60, headY: 20, headScale: 0.84, eyeLX: 51, eyeRX: 69, eyeY: 42, eyeR: 7.4,  bowX: 60, bowY: 60, bowRot: 0,   bowScale: 0.88, packX: 90, packY: 74, packScale: 0.9,  strapLX: 40, strapRX: 80, strapY: 66 },
    capybara: { headX: 60, headY: 28, headScale: 0.88, eyeLX: 50, eyeRX: 70, eyeY: 47, eyeR: 8.0,  bowX: 36, bowY: 32, bowRot: -18, bowScale: 0.9,  packX: 92, packY: 78, packScale: 0.94, strapLX: 38, strapRX: 82, strapY: 70 },
    turtle:   { headX: 60, headY: 14, headScale: 0.68, eyeLX: 52, eyeRX: 68, eyeY: 28, eyeR: 6.4,  bowX: 60, bowY: 44, bowRot: 0,   bowScale: 0.82, packX: 89, packY: 64, packScale: 0.88, strapLX: 42, strapRX: 78, strapY: 56 },

    // Skins de personajes humanos / Pigcoin explorador
    default:   { headX: 60, headY: 22, headScale: 1.05, eyeLX: 44, eyeRX: 76, eyeY: 52, eyeR: 11.5, bowX: 30, bowY: 24, bowRot: -22, bowScale: 1.0,  packX: 96, packY: 72, packScale: 1.0,  strapLX: 36, strapRX: 84, strapY: 66 },
    explorer:  { headX: 60, headY: 20, headScale: 1.0,  eyeLX: 48, eyeRX: 72, eyeY: 50, eyeR: 9.2,  bowX: 32, bowY: 26, bowRot: -20, bowScale: 0.92, packX: 92, packY: 76, packScale: 0.92, strapLX: 40, strapRX: 80, strapY: 68 },
    merchant:  { headX: 60, headY: 20, headScale: 0.84, eyeLX: 51, eyeRX: 69, eyeY: 42, eyeR: 7.4,  bowX: 44, bowY: 26, bowRot: -15, bowScale: 0.85, packX: 86, packY: 78, packScale: 0.88, strapLX: 42, strapRX: 78, strapY: 68 },
    inventor:  { headX: 60, headY: 20, headScale: 0.84, eyeLX: 51, eyeRX: 69, eyeY: 42, eyeR: 7.4,  bowX: 60, bowY: 66, bowRot: 0,   bowScale: 0.82, packX: 86, packY: 78, packScale: 0.88, strapLX: 42, strapRX: 78, strapY: 68 },
    banker:    { headX: 60, headY: 20, headScale: 0.84, eyeLX: 51, eyeRX: 69, eyeY: 40, eyeR: 7.4,  bowX: 60, bowY: 68, bowRot: 0,   bowScale: 0.82, packX: 86, packY: 78, packScale: 0.88, strapLX: 42, strapRX: 78, strapY: 68 },
    architect: { headX: 60, headY: 20, headScale: 0.84, eyeLX: 51, eyeRX: 69, eyeY: 41, eyeR: 7.4,  bowX: 76, bowY: 26, bowRot: 18,  bowScale: 0.85, packX: 86, packY: 78, packScale: 0.88, strapLX: 42, strapRX: 78, strapY: 68 }
  };

  let wearableUidCounter = 0;

  function getEquippedWearableFlags() {
    const state = window.AF.gameState;
    const clothing = state?.inventory?.clothing || {};
    const activeDecos = Array.isArray(state?.pet?.activeDecorations) ? state.pet.activeDecorations : [];
    return {
      hat: Boolean(clothing.hat || activeDecos.includes('sombrero')),
      glasses: Boolean(clothing.glasses || activeDecos.includes('lentes')),
      bow: Boolean(clothing.bow || activeDecos.includes('lazo')),
      backpack: Boolean(clothing.backpack || activeDecos.includes('mochila')),
      aura: Boolean(clothing.aura || activeDecos.includes('brillante'))
    };
  }

  // Genera un SVG vectorial viewBox="0 0 120 120" con los accesorios puestos literalmente sobre la mascota
  function buildPetWearablesSvg(targetKey) {
    const flags = getEquippedWearableFlags();
    if (!flags.hat && !flags.glasses && !flags.bow && !flags.backpack && !flags.aura) {
      return '';
    }

    const key = targetKey || window.AF.gameState?.pet?.activePet || 'pig';
    const a = wearableAnchors[key] || wearableAnchors.pig;
    const uid = ++wearableUidCounter;

    // 1. AURA DORADA MÁGICA (Anillo de luz y destellos vectoriales alrededor de la mascota)
    const auraSvg = flags.aura ? `
      <g class="wearable-svg-aura">
        <circle cx="60" cy="62" r="54" fill="none" stroke="url(#wAuraGrad_${uid})" stroke-width="3.5" stroke-dasharray="10 7" opacity="0.9"/>
        <circle cx="60" cy="62" r="48" fill="url(#wAuraGlow_${uid})" opacity="0.32"/>
        <!-- Estrellas de 4 puntas doradas -->
        <path d="M16 30 L18.5 36.5 L25 39 L18.5 41.5 L16 48 L13.5 41.5 L7 39 L13.5 36.5 Z" fill="#FFF59D" stroke="#FFB300" stroke-width="0.9"/>
        <path d="M104 26 L106 31 L111 33 L106 35 L104 40 L102 35 L97 33 L102 31 Z" fill="#FFF59D" stroke="#FFB300" stroke-width="0.9"/>
        <path d="M18 88 L19.8 92.2 L24 94 L19.8 95.8 L18 100 L16.2 95.8 L12 94 L16.2 92.2 Z" fill="#FFD54F" stroke="#FFA000" stroke-width="0.8"/>
        <path d="M103 86 L105 90.5 L109.5 92.5 L105 94.5 L103 99 L101 94.5 L96.5 92.5 L101 90.5 Z" fill="#FFF59D" stroke="#FFB300" stroke-width="0.8"/>
        <circle cx="60" cy="7" r="2.6" fill="#FFF59D"/>
      </g>
    ` : '';

    // 2. MOCHILA DE EXPEDICIÓN (Correas en los hombros + mochila de cuero con hebilla dorada al costado)
    const backpackSvg = flags.backpack ? `
      <g class="wearable-svg-backpack" filter="url(#wDropShadow_${uid})">
        <!-- Correas de cuero sobre los hombros de la mascota -->
        <path d="M ${a.strapLX} ${a.strapY - 8} Q ${a.strapLX - 5} ${a.strapY + 8} ${a.strapLX + 3} ${a.strapY + 20}" fill="none" stroke="#6D4C41" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M ${a.strapLX} ${a.strapY - 8} Q ${a.strapLX - 5} ${a.strapY + 8} ${a.strapLX + 3} ${a.strapY + 20}" fill="none" stroke="#A1887F" stroke-width="1.2" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>
        <path d="M ${a.strapRX} ${a.strapY - 8} Q ${a.strapRX + 6} ${a.strapY + 6} ${a.packX - 6} ${a.packY + 10}" fill="none" stroke="#5D4037" stroke-width="3.8" stroke-linecap="round"/>
        <!-- Cuerpo de la mochila de expedición -->
        <g transform="translate(${a.packX}, ${a.packY}) scale(${a.packScale}) rotate(8)">
          <!-- Saco principal -->
          <rect x="-14" y="-16" width="26" height="30" rx="8" fill="url(#wPackGrad_${uid})" stroke="#4E342E" stroke-width="1.8"/>
          <!-- Bolsillo inferior -->
          <rect x="-11" y="-1" width="20" height="12" rx="4" fill="#A1887F" stroke="#4E342E" stroke-width="1.2"/>
          <!-- Solapa superior -->
          <path d="M-14 -10 Q-1 -19 12 -10 L11 -1 Q-1 4 -13 -1 Z" fill="#6D4C41" stroke="#3E2723" stroke-width="1.4"/>
          <!-- Correa vertical y hebilla de oro -->
          <rect x="-3" y="-7" width="4.5" height="13" rx="1.5" fill="#4E342E"/>
          <rect x="-4.5" y="-2" width="7.5" height="6" rx="1.5" fill="#FFD54F" stroke="#E65100" stroke-width="1.1"/>
          <!-- Monedita/insignia en la mochila -->
          <circle cx="5" cy="-10" r="3" fill="#FFD54F" stroke="#F57F17" stroke-width="0.9"/>
        </g>
      </g>
    ` : '';

    // 3. GORRA DE AVENTURERO (Puesta directamente sobre la cabeza de la mascota con visera e insignia)
    const hatSvg = flags.hat ? `
      <g class="wearable-svg-hat" transform="translate(${a.headX}, ${a.headY}) scale(${a.headScale})" filter="url(#wDropShadow_${uid})">
        <!-- Sombra suave sobre la frente -->
        <ellipse cx="0" cy="4" rx="26" ry="5.5" fill="rgba(0,0,0,0.18)"/>
        <!-- Copa de la gorra deportiva/aventurero -->
        <path d="M-24 3 C-24 -16 24 -16 24 3 Z" fill="url(#wHatCrown_${uid})" stroke="#0D47A1" stroke-width="1.8"/>
        <!-- Costuras deportivas de la gorra -->
        <path d="M-10 -11 Q-13 -3 -12 3" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.2"/>
        <path d="M10 -11 Q13 -3 12 3" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.2"/>
        <!-- Botón superior -->
        <ellipse cx="0" cy="-12.5" rx="3.5" ry="2" fill="#FFB300" stroke="#0D47A1" stroke-width="1.1"/>
        <!-- Banda frontal dorada -->
        <path d="M-24 1 Q0 5 24 1 L24 4 Q0 8 -24 4 Z" fill="#FFB300"/>
        <!-- Visera curva hacia adelante -->
        <path d="M-24 3 Q0 9 25 2 Q31 6 22 10 Q0 14 -22 7 Z" fill="url(#wHatVisor_${uid})" stroke="#0D47A1" stroke-width="1.5"/>
        <!-- Insignia dorada de Pigcoin en el frente de la gorra -->
        <circle cx="0" cy="-4" r="5" fill="#FFD54F" stroke="#E65100" stroke-width="1.2"/>
        <path d="M0 -7.2 L1.1 -4.9 L3.6 -4.6 L1.7 -2.9 L2.2 -0.5 L0 -1.7 L-2.2 -0.5 L-1.7 -2.9 L-3.6 -4.6 L-1.1 -4.9 Z" fill="#E65100"/>
      </g>
    ` : '';

    // 4. LAZO FESTIVO (Moño elegante puesto en la orejita o cuello de la mascota)
    const bowSvg = flags.bow ? `
      <g class="wearable-svg-bow" transform="translate(${a.bowX}, ${a.bowY}) rotate(${a.bowRot}) scale(${a.bowScale})" filter="url(#wDropShadow_${uid})">
        <!-- Cintas colgantes inferiores -->
        <path d="M-3 3 L-9 15 L-3 13 L-1 5 Z" fill="#C2185B" stroke="#880E4F" stroke-width="1.1"/>
        <path d="M3 3 L9 15 L3 13 L1 5 Z" fill="#C2185B" stroke="#880E4F" stroke-width="1.1"/>
        <!-- Lazo izquierdo -->
        <path d="M-2 0 C-15 -11 -19 7 -5 5 C-3 4 -2 2 -2 0 Z" fill="url(#wBowGrad_${uid})" stroke="#880E4F" stroke-width="1.5"/>
        <!-- Lazo derecho -->
        <path d="M2 0 C15 -11 19 7 5 5 C3 4 2 2 2 0 Z" fill="url(#wBowGrad_${uid})" stroke="#880E4F" stroke-width="1.5"/>
        <!-- Pliegues brillantes del moño -->
        <path d="M-4 -1 L-10 -3 M-4 2 L-10 3" stroke="#F8BBD0" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M4 -1 L10 -3 M4 2 L10 3" stroke="#F8BBD0" stroke-width="1.3" stroke-linecap="round"/>
        <!-- Nudo central con perlita dorada -->
        <ellipse cx="0" cy="0.5" rx="4.2" ry="4.6" fill="#F50057" stroke="#880E4F" stroke-width="1.4"/>
        <circle cx="-1" cy="-1" r="1.4" fill="#FFD54F"/>
      </g>
    ` : '';

    // 5. LENTES DEL BUEN OJO (Alineados exactamente sobre el ojo izquierdo y derecho de la mascota)
    const r = a.eyeR;
    const bridgeL = a.eyeLX + r;
    const bridgeR = a.eyeRX - r;
    const templeL = Math.max(8, a.eyeLX - r - 8);
    const templeR = Math.min(112, a.eyeRX + r + 8);
    const glassesSvg = flags.glasses ? `
      <g class="wearable-svg-glasses" filter="url(#wDropShadow_${uid})">
        <!-- Patillas hacia las orejas -->
        <path d="M ${a.eyeLX - r} ${a.eyeY - 1} L ${templeL} ${a.eyeY - 5}" stroke="#0D47A1" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M ${a.eyeRX + r} ${a.eyeY - 1} L ${templeR} ${a.eyeY - 5}" stroke="#0D47A1" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Cristales translúcidos con brillo -->
        <circle cx="${a.eyeLX}" cy="${a.eyeY}" r="${r}" fill="rgba(129, 212, 250, 0.24)"/>
        <circle cx="${a.eyeRX}" cy="${a.eyeY}" r="${r}" fill="rgba(129, 212, 250, 0.24)"/>
        <!-- Reflejo de cristal -->
        <path d="M ${a.eyeLX - r * 0.55} ${a.eyeY - r * 0.45} L ${a.eyeLX - r * 0.15} ${a.eyeY - r * 0.65}" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M ${a.eyeRX - r * 0.55} ${a.eyeY - r * 0.45} L ${a.eyeRX - r * 0.15} ${a.eyeY - r * 0.65}" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Armazón azul y dorado -->
        <circle cx="${a.eyeLX}" cy="${a.eyeY}" r="${r}" fill="none" stroke="url(#wGlassFrame_${uid})" stroke-width="2.8"/>
        <circle cx="${a.eyeRX}" cy="${a.eyeY}" r="${r}" fill="none" stroke="url(#wGlassFrame_${uid})" stroke-width="2.8"/>
        <!-- Puente central -->
        <path d="M ${bridgeL} ${a.eyeY - 1} Q ${(a.eyeLX + a.eyeRX) / 2} ${a.eyeY - 5} ${bridgeR} ${a.eyeY - 1}" fill="none" stroke="#FFB300" stroke-width="2.8" stroke-linecap="round"/>
        <!-- Remaches dorados en las esquinas del armazón -->
        <circle cx="${a.eyeLX - r + 0.5}" cy="${a.eyeY - 2}" r="1.6" fill="#FFD54F"/>
        <circle cx="${a.eyeRX + r - 0.5}" cy="${a.eyeY - 2}" r="1.6" fill="#FFD54F"/>
      </g>
    ` : '';

    return `
      <svg class="pet-wearable-svg-layer" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <filter id="wDropShadow_${uid}" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#000000" flood-opacity="0.32"/>
          </filter>
          <linearGradient id="wHatCrown_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#29B6F6"/>
            <stop offset="55%" stop-color="#0288D1"/>
            <stop offset="100%" stop-color="#01579B"/>
          </linearGradient>
          <linearGradient id="wHatVisor_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#01579B"/>
            <stop offset="50%" stop-color="#0277BD"/>
            <stop offset="100%" stop-color="#002F6C"/>
          </linearGradient>
          <linearGradient id="wBowGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF80AB"/>
            <stop offset="50%" stop-color="#F50057"/>
            <stop offset="100%" stop-color="#C51162"/>
          </linearGradient>
          <linearGradient id="wGlassFrame_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00E5FF"/>
            <stop offset="50%" stop-color="#0288D1"/>
            <stop offset="100%" stop-color="#0D47A1"/>
          </linearGradient>
          <linearGradient id="wPackGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#A1887F"/>
            <stop offset="55%" stop-color="#795548"/>
            <stop offset="100%" stop-color="#4E342E"/>
          </linearGradient>
          <linearGradient id="wAuraGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF59D"/>
            <stop offset="50%" stop-color="#FFD54F"/>
            <stop offset="100%" stop-color="#FF8F00"/>
          </linearGradient>
          <radialGradient id="wAuraGlow_${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFD700" stop-opacity="0.5"/>
            <stop offset="70%" stop-color="#FFA000" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#FF6F00" stop-opacity="0"/>
          </radialGradient>
        </defs>
        ${auraSvg}
        ${backpackSvg}
        ${glassesSvg}
        ${hatSvg}
        ${bowSvg}
      </svg>
    `;
  }

  // Envuelve una imagen de mascota/avatar en un contenedor 1:1 sincronizado y le superpone sus accesorios SVG
  function syncWearablesOnImage(imgEl, targetKey) {
    if (!imgEl || !imgEl.parentElement) return;
    let wrap = imgEl.parentElement;
    if (!wrap.classList.contains('pet-fitted-wearable-box') && !wrap.classList.contains('mascot-img-wrap')) {
      const newWrap = document.createElement('div');
      newWrap.className = 'pet-fitted-wearable-box';
      wrap.insertBefore(newWrap, imgEl);
      newWrap.appendChild(imgEl);
      wrap = newWrap;
    }
    let layer = wrap.querySelector('.pet-wearable-overlay-host');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'pet-wearable-overlay-host';
      wrap.appendChild(layer);
    }
    layer.innerHTML = buildPetWearablesSvg(targetKey);
  }

  function renderAvatarStage() {
    const state = window.AF.gameState;
    const showPetOnPodium = (activeInvTab === 'pets' || activeInvTab === 'clothing');
    const activePetKey = state.pet?.activePet || 'pig';
    const petInfo = petMetadata[activePetKey] || petMetadata.pig;
    const skinKey = state.inventory?.activeSkin || 'default';
    const skinInfo = skinMetadata[skinKey] || skinMetadata.default;

    const displayIcon = showPetOnPodium ? petInfo.icon : skinInfo.icon;
    const displayName = showPetOnPodium ? `${petInfo.name} (Tu Mascota)` : skinInfo.name;
    const anchorKey = showPetOnPodium ? activePetKey : skinKey;

    const imgEl = document.getElementById('inv-avatar-img');
    const nameEl = document.getElementById('inv-avatar-name');
    const hatEl = document.getElementById('inv-decor-hat');
    const glassesEl = document.getElementById('inv-decor-glasses');
    const auraEl = document.getElementById('inv-decor-aura');
    const bowEl = document.getElementById('inv-decor-bow');
    const packEl = document.getElementById('inv-decor-backpack');

    if (imgEl) {
      imgEl.src = displayIcon;
      syncWearablesOnImage(imgEl, anchorKey);
    }
    if (nameEl) nameEl.innerText = displayName;

    // Limpiar antiguos emojis flotantes para que solo se vean las prendas SVG puestas sobre la mascota
    if (hatEl) hatEl.innerText = '';
    if (glassesEl) glassesEl.innerText = '';
    if (bowEl) bowEl.innerText = '';
    if (packEl) packEl.innerText = '';

    const flags = getEquippedWearableFlags();
    if (auraEl) {
      auraEl.style.display = flags.aura ? 'block' : 'none';
      auraEl.style.boxShadow = flags.aura ? '0 0 32px rgba(255, 215, 0, 0.85), inset 0 0 18px rgba(255, 215, 0, 0.45)' : 'none';
    }
  }

  function renderInventoryTabContent() {
    const container = document.getElementById('inv-items-content-panel');
    if (!container) return;

    const state = window.AF.gameState;

    if (activeInvTab === 'characters') {
      const unlocked = state.inventory?.unlockedSkins || ['default'];
      container.innerHTML = `
        <h3>🎭 Tus Personajes Desbloqueados</h3>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:12px;">Selecciona el personaje activo para representar tus aventuras en el archipiélago y los nuevos mundos.</p>
        <div class="inv-items-grid">
          ${unlocked.map(sKey => {
            const info = skinMetadata[sKey] || { name: sKey, icon: 'assets/mascots/pig.svg' };
            const isActive = (state.inventory?.activeSkin || 'default') === sKey;
            return `
              <div class="inv-item-chip ${isActive ? 'equipped' : ''}" onclick="window.AF.inventory.selectSkin('${sKey}')">
                <img src="${info.icon}" alt="${info.name}" class="inv-item-thumb">
                <strong>${info.name}</strong>
                <span class="badge-pill" style="font-size:0.75rem;">${isActive ? 'Activo ✅' : 'Seleccionar'}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeInvTab === 'pets') {
      const unlocked = state.pet?.unlockedPets || ['pig'];
      const curActiveInfo = getActivePetInfo();
      container.innerHTML = `
        <h3>🐾 Tus Mascotas Compañeras (${unlocked.length}/10)</h3>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:8px;">Cada mascota evoluciona ganando experiencia y te otorga una <strong>Habilidad Pasiva</strong> única durante tus aventuras.</p>
        <div style="background:var(--surface-subtle);border:2px solid var(--orange-accent);border-radius:14px;padding:10px 14px;margin-bottom:14px;font-size:0.9rem;">
          <strong>Habilidad activa (${curActiveInfo.name}):</strong> <span style="color:var(--orange-accent);font-weight:700;">${curActiveInfo.perkName}</span> — ${curActiveInfo.perkDesc}
        </div>
        <div class="inv-items-grid">
          ${unlocked.map(pKey => {
            const info = petMetadata[pKey] || { name: pKey, icon: 'assets/mascots/pig.svg', perkName: 'Compañero Fiel', perkDesc: '' };
            const isActive = state.pet?.activePet === pKey;
            const growthXp = state.pet?.growthByPet?.[pKey] || 0;
            return `
              <div class="inv-item-chip ${isActive ? 'equipped' : ''}" onclick="window.AF.inventory.selectPet('${pKey}')" title="${info.perkDesc}">
                <img src="${info.icon}" alt="${info.name}" class="inv-item-thumb">
                <strong>${info.name}</strong>
                <small style="font-size:0.74rem;color:var(--orange-accent);font-weight:700;">${info.perkName || ''}</small>
                <small style="font-size:0.73rem;color:var(--text-muted);line-height:1.25;">${info.perkDesc || ''}</small>
                <small style="font-size:0.75rem;color:var(--text-muted);">XP: ${growthXp}/25</small>
                <span class="badge-pill" style="font-size:0.75rem;">${isActive ? 'Compañero Activo ✅' : 'Equipar'}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeInvTab === 'clothing') {
      const clothing = state.inventory?.clothing || {};
      const activeDecos = state.pet?.activeDecorations || [];
      const accBonus = getEquippedAccessoriesBonus(50);

      container.innerHTML = `
        <h3>🎀 Decoraciones de Mascota y Accesorios Equipados</h3>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:8px;">Equipa o quita accesorios en tu mascota y personaje. ¡Cada accesorio equipado se muestra en pantalla y te da un <strong>bono pasivo en cada nivel</strong>!</p>
        <div style="background:var(--surface-subtle);border:2px solid var(--green-success);border-radius:14px;padding:10px 14px;margin-bottom:14px;font-size:0.88rem;">
          <strong>Bonos activos por tus accesorios:</strong> +${accBonus.extraCoins} monedas/nivel • +${Math.round(accBonus.extraXpPct * 100)}% XP
        </div>
        <div class="inv-items-grid">
          ${Object.values(accessoryMetadata).map(s => {
            const isEq = Boolean(clothing[s.key]) || activeDecos.includes(s.petDecoKey);
            return `
              <div class="inv-item-chip ${isEq ? 'equipped' : ''}" onclick="window.AF.inventory.toggleClothing('${s.key}', '${s.emoji}')">
                <span style="font-size:38px;">${s.emoji}</span>
                <strong>${s.label}</strong>
                <small style="font-size:0.75rem;color:var(--green-dark);font-weight:700;">${s.bonusDesc}</small>
                <span class="badge-pill" style="font-size:0.75rem;">${isEq ? 'Equipado ✅ (Quitar)' : 'Equipar'}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeInvTab === 'decorations') {
      const owned = state.inventory?.ownedDecorations || [];
      container.innerHTML = `
        <h3>🏛️ Tus Activos y Decoraciones (${owned.length})</h3>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:12px;">Haz clic en cualquier espacio de abajo ("Mi Plaza Personal") para exhibir tus decoraciones. ¡Cada decoración colocada funciona como un <strong>activo que genera ingreso pasivo</strong> al superar niveles!</p>
        <div class="inv-items-grid">
          ${owned.length === 0 ? `
            <p style="grid-column: 1/-1; color: var(--text-muted); padding: 18px;">Aún no tienes decoraciones. ¡Visita la Tienda para comprar fuentes, árboles dorados, estatuas y faroles que generen ingreso pasivo!</p>
          ` : owned.map(dKey => {
            const info = decorMetadata[dKey] || { name: dKey, icon: 'assets/icons/decor.svg', passiveYield: 2 };
            return `
              <div class="inv-item-chip">
                <img src="${info.icon}" alt="${info.name}" class="inv-item-thumb">
                <strong>${info.name}</strong>
                <small style="font-size:0.75rem;color:var(--green-success);font-weight:700;">+${info.passiveYield || 2} monedas/nivel</small>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  let selectedDockDecor = null;

  // Coordenadas 2.5D en perspectiva dentro de la Plaza Visual (4 arriba en terraza + 4 abajo en paseo)
  const PLAZA_SPOTS = [
    { x: 14, y: 42, scale: 0.90, z: 3, label: 'Jardín Oeste' },
    { x: 35, y: 36, scale: 0.88, z: 3, label: 'Terraza Norte Izq.' },
    { x: 65, y: 36, scale: 0.88, z: 3, label: 'Terraza Norte Der.' },
    { x: 86, y: 42, scale: 0.90, z: 3, label: 'Jardín Este' },
    { x: 15, y: 74, scale: 1.06, z: 5, label: 'Paseo Suroeste' },
    { x: 35, y: 79, scale: 1.08, z: 5, label: 'Glorieta Izq.' },
    { x: 65, y: 79, scale: 1.08, z: 5, label: 'Glorieta Der.' },
    { x: 85, y: 74, scale: 1.06, z: 5, label: 'Paseo Sureste' }
  ];

  function buildPlazaBackdropSvg(isDark, isRural) {
    const skyTop = isDark ? '#0f172a' : isRural ? '#38bdf8' : '#0284c7';
    const skyBot = isDark ? '#1e3a8a' : isRural ? '#fef08a' : '#bae6fd';
    const hillBack = isDark ? '#14532d' : isRural ? '#65a30d' : '#4ade80';
    const hillFront = isDark ? '#166534' : isRural ? '#4d7c0f' : '#22c55e';
    const lawnTop = isDark ? '#15803d' : '#86efac';
    const lawnBot = isDark ? '#14532d' : '#4ade80';
    const stoneFill = isDark ? '#475569' : '#f1f5f9';
    const stoneStroke = isDark ? '#334155' : '#cbd5e1';

    return `
      <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" class="plaza-scene-svg" aria-hidden="true">
        <defs>
          <linearGradient id="plzSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${skyTop}"/>
            <stop offset="100%" stop-color="${skyBot}"/>
          </linearGradient>
          <linearGradient id="plzLawn" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${lawnTop}"/>
            <stop offset="100%" stop-color="${lawnBot}"/>
          </linearGradient>
          <radialGradient id="plzZocalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${isDark ? '#64748b' : '#ffffff'}"/>
            <stop offset="100%" stop-color="${stoneFill}"/>
          </radialGradient>
        </defs>

        <!-- Cielo -->
        <rect width="960" height="190" fill="url(#plzSky)"/>

        <!-- Sol / Luna y Nubes o Estrellas -->
        ${isDark ? `
          <circle cx="820" cy="64" r="24" fill="#fef08a"/>
          <circle cx="830" cy="58" r="21" fill="#0f172a"/>
          <circle cx="140" cy="46" r="2.5" fill="#ffffff"/>
          <circle cx="290" cy="30" r="2" fill="#fde047"/>
          <circle cx="460" cy="52" r="2.2" fill="#ffffff"/>
          <circle cx="620" cy="34" r="2.5" fill="#fde047"/>
          <circle cx="710" cy="68" r="2" fill="#ffffff"/>
        ` : `
          <circle cx="825" cy="58" r="28" fill="#fde047"/>
          <circle cx="825" cy="58" r="42" fill="#fef08a" opacity="0.32"/>
          <g fill="#ffffff" opacity="0.86">
            <ellipse cx="180" cy="64" rx="46" ry="15"/><ellipse cx="204" cy="57" rx="28" ry="13"/>
            <ellipse cx="520" cy="48" rx="52" ry="16"/><ellipse cx="550" cy="42" rx="30" ry="13"/>
          </g>
        `}

        <!-- Colinas lejanas y casitas del pueblito -->
        <path d="M0 175 Q170 102 360 154 Q560 94 760 150 Q880 118 960 156 L960 210 L0 210 Z" fill="${hillBack}"/>
        <path d="M0 192 Q220 138 480 164 Q740 132 960 184 L960 220 L0 220 Z" fill="${hillFront}"/>

        <!-- Siluetas simpáticas de casitas/árboles en el horizonte -->
        <g opacity="${isDark ? '0.82' : '0.92'}">
          <rect x="195" y="136" width="26" height="22" rx="2" fill="${isDark ? '#334155' : '#fef3c7'}"/>
          <polygon points="191,137 208,122 225,137" fill="#ea580c"/>
          <rect x="204" y="143" width="8" height="8" rx="1" fill="${isDark ? '#fde047' : '#38bdf8'}"/>

          <rect x="720" y="132" width="30" height="24" rx="2" fill="${isDark ? '#334155' : '#ffedd5'}"/>
          <polygon points="716,133 735,116 754,133" fill="#dc2626"/>
          <rect x="730" y="140" width="9" height="8" rx="1" fill="${isDark ? '#fde047' : '#0ea5e9'}"/>
        </g>

        <!-- Césped principal de la Plaza -->
        <rect x="0" y="176" width="960" height="364" fill="url(#plzLawn)"/>

        <!-- Barandal / seto decorativo trasero -->
        <g fill="${isDark ? '#064e3b' : '#16a34a'}">
          <circle cx="48" cy="180" r="24"/><circle cx="96" cy="178" r="20"/>
          <circle cx="864" cy="178" r="20"/><circle cx="912" cy="180" r="24"/>
        </g>

        <!-- 4 Caminos empedrados conectando las esquinas con el Zócalo central -->
        <g stroke="${stoneStroke}" stroke-width="58" stroke-linecap="round" opacity="0.92">
          <line x1="90" y1="245" x2="870" y2="455"/>
          <line x1="870" y1="245" x2="90" y2="455"/>
          <line x1="480" y1="184" x2="480" y2="540"/>
        </g>
        <g stroke="${stoneFill}" stroke-width="46" stroke-linecap="round">
          <line x1="90" y1="245" x2="870" y2="455"/>
          <line x1="870" y1="245" x2="90" y2="455"/>
          <line x1="480" y1="184" x2="480" y2="540"/>
        </g>

        <!-- Zócalo / Glorieta circular empedrada en el centro -->
        <ellipse cx="480" cy="316" rx="154" ry="82" fill="${stoneStroke}"/>
        <ellipse cx="480" cy="314" rx="142" ry="74" fill="url(#plzZocalo)"/>
        <ellipse cx="480" cy="314" rx="108" ry="54" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="10,7" opacity="0.65"/>

        <!-- Florecitas sutiles en el pasto -->
        <g opacity="0.85">
          <circle cx="240" cy="290" r="4" fill="#fde047"/><circle cx="246" cy="296" r="3" fill="#f472b6"/>
          <circle cx="724" cy="288" r="4" fill="#fde047"/><circle cx="716" cy="295" r="3" fill="#38bdf8"/>
          <circle cx="480" cy="482" r="4" fill="#fde047"/><circle cx="492" cy="488" r="3" fill="#fb7185"/>
        </g>
      </svg>
    `;
  }

  function selectDockDecor(decorKey) {
    selectedDockDecor = (selectedDockDecor === decorKey) ? null : decorKey;
    window.AF.audio?.playTone?.(selectedDockDecor ? 660 : 480, 45);
    renderDecorativePlaza();
  }

  function handlePlazaSpotClick(slotIdx) {
    if (selectedDockDecor) {
      placeItemInSlot(slotIdx, selectedDockDecor);
      return;
    }
    openPlazaPicker(slotIdx);
  }

  function clearAllPlaza() {
    const state = window.AF.gameState;
    if (!state?.inventory?.placedDecorations) return;
    if (!confirm('¿Quieres retirar todas las decoraciones de tu plaza para volver a diseñarla? (No pierdes tus objetos)')) return;
    state.inventory.placedDecorations = [null, null, null, null, null, null, null, null];
    selectedDockDecor = null;
    window.AF.saveState();
    renderDecorativePlaza();
  }

  function renderDecorativePlaza() {
    const plazaGrid = document.getElementById('personal-plaza-grid');
    if (!plazaGrid) return;

    const wrapper = plazaGrid.closest('.decorative-plaza-container');
    if (wrapper) wrapper.classList.add('plaza-visual-wrapper');

    const state = window.AF.gameState;
    const placed = state.inventory?.placedDecorations || [null, null, null, null, null, null, null, null];
    const owned = state.inventory?.ownedDecorations || [];
    if (selectedDockDecor && !owned.includes(selectedDockDecor)) selectedDockDecor = null;

    const totalYield = getPlazaPassiveYield();
    const isDark = document.body.classList.contains('dark-theme');
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const activePet = getActivePetInfo();

    // Panel de Rendimiento Pasivo y Banco de Pigcoin encima de la plaza
    let extrasPanel = document.getElementById('plaza-passive-and-bank-panel');
    if (!extrasPanel && plazaGrid.parentElement) {
      extrasPanel = document.createElement('div');
      extrasPanel.id = 'plaza-passive-and-bank-panel';
      plazaGrid.parentElement.insertBefore(extrasPanel, plazaGrid);
    }

    const bank = state.pigcoinBank || { balance: 0, totalInterestEarned: 0 };
    const nextInterest = Math.min(40, Math.floor(bank.balance * 0.10));

    if (extrasPanel) {
      extrasPanel.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:14px;margin:12px 0 16px;text-align:left;">
          <div style="background:var(--surface-subtle);border:2px solid var(--green-success);border-radius:18px;padding:14px 16px;">
            <div style="font-weight:800;color:var(--green-dark);font-size:1rem;margin-bottom:4px;">
              🏛️ Ingreso Pasivo de Mi Plaza: <span style="color:var(--green-success);">+${totalYield} monedas / nivel</span>
            </div>
            <p style="font-size:0.85rem;color:var(--text-muted);margin:0;">
              ${totalYield > 0
                ? `Tus construcciones colocadas generan +${totalYield} monedas automáticas cada vez que completas un nivel.`
                : 'Coloca tus fuentes, árboles y faroles directo en los jardines de tu plaza para ganar monedas pasivas.'}
            </p>
          </div>

          <div style="background:var(--surface-subtle);border:2px solid var(--orange-accent);border-radius:18px;padding:14px 16px;">
            <div style="font-weight:800;color:var(--orange-accent);font-size:1rem;margin-bottom:4px;">
              🏦 Banco de Pigcoin (Interés Compuesto +10%)
            </div>
            <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 8px;">
              Ahorro depositado: <strong style="color:var(--text-main);">${bank.balance} monedas</strong>
              (Próximo rendimiento: <strong style="color:var(--green-success);">+${nextInterest} monedas</strong> • Total ganado: ${bank.totalInterestEarned})
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn small" type="button" onclick="window.AF.inventory.depositToBank(25)">+ Depositar 25 🪙</button>
              <button class="btn small" type="button" onclick="window.AF.inventory.depositToBank(50)">+ Depositar 50 🪙</button>
              <button class="btn small" type="button" onclick="window.AF.inventory.withdrawFromBank()" ${bank.balance <= 0 ? 'disabled' : ''}>Retirar Todo (${bank.balance}) 💵</button>
            </div>
          </div>
        </div>
      `;
    }

    // Convertir #personal-plaza-grid en el Escenario Visual 2.5D completo de la Plaza
    plazaGrid.style.display = 'block';
    plazaGrid.style.maxWidth = '100%';
    plazaGrid.style.margin = '0 auto';

    const placedCount = placed.filter(Boolean).length;
    const armedInfo = selectedDockDecor ? decorMetadata[selectedDockDecor] : null;

    const spotsHtml = PLAZA_SPOTS.map((sp, idx) => {
      const decorKey = placed[idx];
      const armedCls = selectedDockDecor ? 'is-armed' : '';
      if (!decorKey) {
        return `
          <div class="plaza-spot ${armedCls}" data-slot="${idx}"
               style="left:${sp.x}%;top:${sp.y}%;--spot-scale:${sp.scale};--spot-z:${sp.z};"
               onclick="window.AF.inventory.handlePlazaSpotClick(${idx})"
               title="${armedInfo ? `Colocar ${armedInfo.name} aquí` : `${sp.label} — Toca para colocar decoración`}">
            <div class="plaza-empty-pad">
              <span class="plaza-empty-plus">${armedInfo ? '✨' : '➕'}</span>
              <span class="plaza-empty-num">${armedInfo ? 'Poner' : `#${idx + 1}`}</span>
            </div>
          </div>
        `;
      }

      const info = decorMetadata[decorKey] || { name: decorKey, icon: 'assets/icons/decor.svg', passiveYield: 2 };
      return `
        <div class="plaza-spot occupied ${armedCls}" data-slot="${idx}"
             style="left:${sp.x}%;top:${sp.y}%;--spot-scale:${sp.scale};--spot-z:${sp.z};"
             onclick="window.AF.inventory.handlePlazaSpotClick(${idx})"
             title="${info.name} (+${info.passiveYield || 2} 🪙/nivel) — Clic para cambiar">
          <div class="plaza-placed-figure">
            <button type="button" class="plaza-spot-remove"
                    onclick="event.stopPropagation(); window.AF.inventory.removePlazaItem(${idx})"
                    title="Quitar de la plaza">✕</button>
            <span class="plaza-ground-shadow" aria-hidden="true"></span>
            <img src="${info.icon}" alt="${info.name}" class="plaza-placed-img">
            <span class="plaza-spot-yield-tag">+${info.passiveYield || 2} 🪙</span>
          </div>
        </div>
      `;
    }).join('');

    const dockChipsHtml = owned.length === 0
      ? `<div style="padding:10px 4px;font-size:0.86rem;color:var(--text-muted);font-weight:700;">
           Aún no tienes decoraciones compradas. ¡Visita la Tienda para conseguir fuentes, árboles dorados, faroles, kioskos y cofres!
         </div>`
      : owned.map(dKey => {
          const info = decorMetadata[dKey] || { name: dKey, icon: 'assets/icons/decor.svg', passiveYield: 2 };
          const isSel = selectedDockDecor === dKey;
          return `
            <div class="plaza-dock-chip ${isSel ? 'selected' : ''}"
                 draggable="true"
                 data-decor="${dKey}"
                 onclick="window.AF.inventory.selectDockDecor('${dKey}')"
                 title="Toca para seleccionar o arrastra directamente a tu plaza">
              <img src="${info.icon}" alt="${info.name}">
              <strong>${info.name}</strong>
              <small>+${info.passiveYield || 2} 🪙/nivel</small>
            </div>
          `;
        }).join('');

    plazaGrid.innerHTML = `
      <div class="plaza-diorama-frame" id="plaza-visual-stage">
        ${buildPlazaBackdropSvg(isDark, isRural)}

        <!-- Mascota Activa paseando en el centro de tu Plaza -->
        <div class="plaza-center-mascot" onclick="window.AF.visualPolish?.triggerMascotTrick(this, true)" title="¡Toca a ${activePet.name} en tu plaza!">
          <img id="plaza-center-pet-img" src="${activePet.icon}" alt="${activePet.name}">
          <span class="plaza-mascot-shadow" aria-hidden="true"></span>
          <span class="plaza-mascot-tag">🐾 ${activePet.name}</span>
        </div>

        ${spotsHtml}
      </div>

      <!-- Bandeja Constructora: Toca o Arrastra tus Decoraciones directo a la Plaza -->
      <div class="plaza-builder-dock">
        <div class="plaza-dock-header">
          <span class="plaza-dock-status">
            ${armedInfo
              ? `🖐️ Seleccionado: <strong>${armedInfo.name}</strong> — toca cualquier lugar de la plaza para colocarlo`
              : `🧰 Tus Objetos de Plaza (${owned.length}) • ${placedCount}/8 lugares ocupados (toca o arrastra a la plaza)`}
          </span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn small" onclick="window.AF.extraFeatures?.capturePostcard('plaza')" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">📸 Guardar Postal</button>
            ${placedCount > 0 ? `<button type="button" class="btn small btn-outline-soft" onclick="window.AF.inventory.clearAllPlaza()">🧹 Vaciar</button>` : ''}
            <button type="button" class="btn small" onclick="showScreen('screen-store')">🛒 Comprar en Tienda</button>
          </div>
        </div>
        <div class="plaza-dock-items">
          ${dockChipsHtml}
        </div>
      </div>
    `;

    // Sincronizar accesorios equipados sobre la mascota central de la plaza
    const plazaPetImg = document.getElementById('plaza-center-pet-img');
    if (plazaPetImg) {
      syncWearablesOnImage(plazaPetImg, state.pet?.activePet || 'pig');
    }

    // Habilitar Drag & Drop nativo desde la bandeja hacia los 8 espacios de la plaza
    plazaGrid.querySelectorAll('.plaza-dock-chip[draggable="true"]').forEach(chip => {
      chip.addEventListener('dragstart', (ev) => {
        ev.dataTransfer.setData('text/plain', chip.dataset.decor || '');
        ev.dataTransfer.effectAllowed = 'copy';
      });
    });

    plazaGrid.querySelectorAll('.plaza-spot').forEach(spot => {
      spot.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        spot.classList.add('is-drop-hover');
      });
      spot.addEventListener('dragleave', () => {
        spot.classList.remove('is-drop-hover');
      });
      spot.addEventListener('drop', (ev) => {
        ev.preventDefault();
        spot.classList.remove('is-drop-hover');
        const decorKey = ev.dataTransfer.getData('text/plain');
        const slotIdx = Number(spot.dataset.slot);
        if (decorKey && !Number.isNaN(slotIdx)) {
          placeItemInSlot(slotIdx, decorKey);
        }
      });
    });
  }

  function depositToBank(amount) {
    const state = window.AF.gameState;
    const amt = Math.min(Number(amount) || 25, state.coins);
    if (amt <= 0) {
      alert('No tienes suficientes monedas disponibles para depositar en el Banco de Pigcoin.');
      return;
    }
    state.pigcoinBank = state.pigcoinBank || { balance: 0, totalInterestEarned: 0 };
    state.coins -= amt;
    state.pigcoinBank.balance += amt;
    if (window.AF.economy && window.AF.economy.recordTransaction) {
      window.AF.economy.recordTransaction('spent', amt, 'Depósito en Banco de Pigcoin (+10% interés/nivel)');
    }
    if (window.AF.audio && window.AF.audio.playCoinSound) window.AF.audio.playCoinSound();
    window.AF.saveState();
    window.updateUI();
    renderDecorativePlaza();
  }

  function withdrawFromBank() {
    const state = window.AF.gameState;
    state.pigcoinBank = state.pigcoinBank || { balance: 0, totalInterestEarned: 0 };
    const amt = state.pigcoinBank.balance;
    if (amt <= 0) return;
    state.pigcoinBank.balance = 0;
    state.coins += amt;
    if (window.AF.economy && window.AF.economy.recordTransaction) {
      window.AF.economy.recordTransaction('earned', amt, 'Retiro de ahorro + rendimientos del Banco de Pigcoin');
    }
    if (window.AF.audio && window.AF.audio.playCoinSound) window.AF.audio.playCoinSound();
    window.AF.saveState();
    window.updateUI();
    renderDecorativePlaza();
  }

  function openPlazaPicker(slotIdx) {
    const state = window.AF.gameState;
    const owned = state.inventory?.ownedDecorations || [];
    if (owned.length === 0) {
      alert('¡Aún no tienes decoraciones en tu inventario! Visita la Tienda para comprar fuentes, árboles dorados o faroles.');
      return;
    }

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width: 500px;">
        <button class="modal-close-btn" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <h3 style="font-family:var(--font-game);color:var(--green-dark);">Elige una Decoración para el Espacio ${slotIdx + 1}</h3>
        <p style="font-size:0.92rem;color:var(--text-muted);margin:8px 0 16px;">Selecciona el elemento que deseas exhibir en tu plaza personal:</p>
        <div class="inv-items-grid" style="max-height: 280px; overflow-y: auto;">
          ${owned.map(dKey => {
            const info = decorMetadata[dKey] || { name: dKey, icon: 'assets/icons/decor.svg' };
            return `
              <div class="inv-item-chip" onclick="window.AF.inventory.placeItemInSlot(${slotIdx}, '${dKey}'); this.closest('.modal-backdrop').remove();">
                <img src="${info.icon}" alt="${info.name}" class="inv-item-thumb">
                <strong>${info.name}</strong>
                <span class="badge-pill" style="font-size:0.75rem;">Colocar</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function placeItemInSlot(slotIdx, decorKey) {
    const state = window.AF.gameState;
    state.inventory.placedDecorations = state.inventory.placedDecorations || [null, null, null, null, null, null, null, null];
    state.inventory.placedDecorations[slotIdx] = decorKey;

    const countPlaced = state.inventory.placedDecorations.filter(Boolean).length;
    if (countPlaced >= 4) state.achievements.plazaDecorated = true;

    if (window.AF.missions && window.AF.missions.checkWeeklyMissions) {
      window.AF.missions.checkWeeklyMissions();
    }
    window.AF.audio.playBuildSound();
    window.AF.saveState();
    renderDecorativePlaza();
  }

  function removePlazaItem(slotIdx) {
    const state = window.AF.gameState;
    state.inventory.placedDecorations[slotIdx] = null;
    window.AF.saveState();
    renderDecorativePlaza();
  }

  function selectSkin(skinKey) {
    window.AF.gameState.inventory.activeSkin = skinKey;
    window.AF.saveState();
    renderAvatarStage();
    renderInventoryTabContent();
    window.updateUI();
  }

  function selectPet(petKey) {
    window.AF.gameState.pet.activePet = petKey;
    window.AF.saveState();
    renderAvatarStage();
    renderInventoryTabContent();
    renderDecorativePlaza();
    window.updateUI();
    window.AF.audio.playTone(600, 100);
  }

  function toggleClothing(slot, emoji) {
    const state = window.AF.gameState;
    state.inventory.clothing = state.inventory.clothing || {};
    state.pet.activeDecorations = Array.isArray(state.pet.activeDecorations) ? state.pet.activeDecorations : [];

    const acc = accessoryMetadata[slot];
    const pKey = acc ? acc.petDecoKey : null;
    const currentlyEquipped = Boolean(state.inventory.clothing[slot]) || (pKey && state.pet.activeDecorations.includes(pKey));

    if (currentlyEquipped) {
      state.inventory.clothing[slot] = null;
      if (pKey) {
        state.pet.activeDecorations = state.pet.activeDecorations.filter(d => d !== pKey);
      }
    } else {
      state.inventory.clothing[slot] = emoji;
      if (pKey && !state.pet.activeDecorations.includes(pKey)) {
        state.pet.activeDecorations.push(pKey);
      }
    }

    window.AF.saveState();
    renderAvatarStage();
    renderInventoryTabContent();
    renderDecorativePlaza();
    window.updateUI();
  }

  function setInvTab(tab) {
    activeInvTab = tab;
    document.querySelectorAll('.inv-tab-btn').forEach(b => {
      b.classList.toggle('active', (b.dataset.tab || 'characters') === tab);
    });
    renderAvatarStage();
    renderInventoryTabContent();
  }

  window.AF.inventory = {
    petMetadata,
    decorMetadata,
    accessoryMetadata,
    wearableAnchors,
    getActivePetInfo,
    getEquippedAccessoriesBonus,
    getEquippedWearableFlags,
    buildPetWearablesSvg,
    syncWearablesOnImage,
    getPlazaPassiveYield,
    depositToBank,
    withdrawFromBank,
    renderInventory,
    renderAvatarStage,
    renderDecorativePlaza,
    selectDockDecor,
    handlePlazaSpotClick,
    clearAllPlaza,
    openPlazaPicker,
    placeItemInSlot,
    removePlazaItem,
    selectSkin,
    selectPet,
    toggleClothing,
    setInvTab
  };

  // Globales para compatibilidad
  window.renderPetSanctuary = function() {
    window.AF.inventory.setInvTab('pets');
    renderInventory();
  };
})();
