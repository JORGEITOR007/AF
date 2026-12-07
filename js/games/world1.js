/**
 * ==============================================================================
 * AVENTURA FINANCIERA — JUEGOS DEL MUNDO 1: EL ARCHIPIÉLAGO ORIGINAL (ISLAS 1-11)
 * ==============================================================================
 * Conserva 100% de la lógica original, mecánicas, desafíos y subtipos.
 */

window.AF = window.AF || {};
window.AF.games = window.AF.games || {};

(function() {
  let rainInterval = null;

  // ============================================================================
  // KIT DE ILUSTRACIONES VECTORIALES SVG PRO PARA ISLAS 1 A 9 (MUNDO 1)
  // ============================================================================
  const W1_SVG = {
    gamepad: '<svg viewBox="0 0 80 80" fill="none"><defs><linearGradient id="gpBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#818cf8"/><stop offset="55%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs><ellipse cx="40" cy="64" rx="25" ry="6" fill="#0c4a6e" opacity="0.18"/><path d="M18 27h44c9 0 14 8 12 18l-2 10c-1.5 6-7 8-12 5l-8-5H28l-8 5c-5 3-10.5 1-12-5L6 45c-2-10 3-18 12-18z" fill="url(#gpBody)" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/><path d="M19 32h42" stroke="#c7d2fe" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/><rect x="19" y="38" width="12" height="4.5" rx="2" fill="#fde047"/><rect x="22.8" y="34.2" width="4.5" height="12" rx="2" fill="#fde047"/><circle cx="53" cy="36" r="3.6" fill="#f43f5e" stroke="#ffffff" stroke-width="1.2"/><circle cx="60" cy="41.5" r="3.6" fill="#4ade80" stroke="#ffffff" stroke-width="1.2"/><circle cx="46" cy="41.5" r="3.6" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/><circle cx="53" cy="47" r="3.6" fill="#facc15" stroke="#ffffff" stroke-width="1.2"/><circle cx="38" cy="41" r="2.2" fill="#e0e7ff"/><circle cx="42" cy="41" r="2.2" fill="#e0e7ff"/></svg>',
    yoyo: '<svg viewBox="0 0 80 80" fill="none"><defs><radialGradient id="yyBody" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fdba74"/><stop offset="52%" stop-color="#f97316"/><stop offset="100%" stop-color="#c2410c"/></radialGradient></defs><path d="M40 10c9 0 15 5 15 14" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/><circle cx="40" cy="46" r="24" fill="url(#yyBody)" stroke="#7c2d12" stroke-width="3"/><circle cx="40" cy="46" r="15" fill="#fef08a" stroke="#ea580c" stroke-width="2.4"/><polygon points="40,33 43.8,41.6 53,42.3 46,48.4 48.1,57.5 40,52.6 31.9,57.5 34,48.4 27,42.3 36.2,41.6" fill="#ef4444" stroke="#991b1b" stroke-width="1.5" stroke-linejoin="round"/><path d="M26 32a18 18 0 0 1 12-5" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.65"/></svg>',
    food: '<svg viewBox="0 0 80 80" fill="none"><defs><linearGradient id="fdBowl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><ellipse cx="40" cy="66" rx="24" ry="5.5" fill="#0c4a6e" opacity="0.18"/><circle cx="29" cy="39" r="9.5" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/><circle cx="26" cy="36" r="2.5" fill="#fecaca" opacity="0.8"/><circle cx="43" cy="36" r="10" fill="#22c55e" stroke="#14532d" stroke-width="2.2"/><circle cx="53" cy="41" r="8" fill="#facc15" stroke="#a16207" stroke-width="2.2"/><path d="M12 43h56c-2.5 16-12.5 23-28 23S14.5 59 12 43z" fill="url(#fdBowl)" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="39" width="60" height="7" rx="3.5" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="2.6"/><path d="M25 53h30" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round" opacity="0.75"/><path d="M31 23c0-5 4-7 2.5-12M42 21c0-5 4-7 2.5-12M52 24c0-5 4-7 2.5-12" stroke="#f97316" stroke-width="2.8" stroke-linecap="round"/></svg>',
    stickers: '<svg viewBox="0 0 80 80" fill="none"><defs><linearGradient id="stStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs><polygon points="40,10 48,28 68,30 53,43 57.5,63 40,52.5 22.5,63 27,43 12,30 32,28" fill="url(#stStar)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="38" r="2.6" fill="#78350f"/><circle cx="46" cy="38" r="2.6" fill="#78350f"/><path d="M35.5 44.5q4.5 4.2 9 0" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="18" r="7" fill="#f472b6" stroke="#9d174d" stroke-width="2.2"/><circle cx="63" cy="60" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/><path d="M63 55v10M58 60h10" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/></svg>',
    want: '<svg viewBox="0 0 56 56" fill="none"><defs><linearGradient id="wtBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="55%" stop-color="#f97316"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs><rect x="10" y="22" width="36" height="26" rx="6" fill="url(#wtBox)" stroke="#9a3412" stroke-width="2.6"/><rect x="7" y="14" width="42" height="10" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2.6"/><rect x="24.5" y="14" width="7" height="34" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/><path d="M28 14c-4-9-14-8-12-1 1.5 4.5 9 3 12 1 3 2 10.5 3.5 12-1 2-7-8-8-12 1z" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    need: '<svg viewBox="0 0 56 56" fill="none"><defs><linearGradient id="ndSh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="55%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs><path d="M28 6l18 7v12c0 12-7.5 19.5-18 24-10.5-4.5-18-12-18-24V13l18-7z" fill="url(#ndSh)" stroke="#065f46" stroke-width="2.8" stroke-linejoin="round"/><path d="M28 11l13 5v9c0 8.5-5 14-13 17.5" stroke="#a7f3d0" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/><path d="M19 28l6.5 6.5L38 22" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    backpack: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 18c0-7 20-7 20 0" stroke="#facc15" stroke-width="4" stroke-linecap="round"/><rect x="14" y="18" width="36" height="38" rx="11" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.6"/><rect x="20" y="34" width="24" height="16" rx="5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/><line x1="20" y1="40" x2="44" y2="40" stroke="#fef08a" stroke-width="2.4"/></svg>',
    scooter: '<svg viewBox="0 0 64 64" fill="none"><circle cx="18" cy="48" r="7" fill="#334155" stroke="#facc15" stroke-width="2.4"/><circle cx="46" cy="48" r="7" fill="#334155" stroke="#facc15" stroke-width="2.4"/><path d="M18 48h28l-6-28h8" stroke="#f43f5e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="42" width="22" height="5" rx="2.5" fill="#fb923c"/></svg>',
    lunch: '<svg viewBox="0 0 48 48" fill="none"><rect x="8" y="16" width="32" height="22" rx="6" fill="#4ade80" stroke="#14532d" stroke-width="2.2"/><path d="M17 16v-4a7 7 0 0 1 14 0v4" stroke="#14532d" stroke-width="2.4"/><circle cx="20" cy="27" r="4.5" fill="#ef4444"/><circle cx="29" cy="28" r="4" fill="#facc15"/></svg>',
    pencils: '<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="16" width="28" height="20" rx="5" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/><path d="M16 14l4-7 4 7v6h-8v-6z" fill="#facc15" stroke="#a16207" stroke-width="1.6"/><path d="M26 14l4-7 4 7v6h-8v-6z" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/></svg>',
    hourglass: '<svg viewBox="0 0 64 64" fill="none"><rect x="16" y="8" width="32" height="6" rx="3" fill="#f59e0b" stroke="#78350f" stroke-width="2"/><rect x="16" y="50" width="32" height="6" rx="3" fill="#f59e0b" stroke="#78350f" stroke-width="2"/><path d="M20 14h24L35 32l9 18H20l9-18-9-18z" fill="rgba(224,242,254,0.85)" stroke="#38bdf8" stroke-width="2.2"/><polygon points="24,18 40,18 32,29" fill="#facc15"/><polygon points="23,48 41,48 32,37" fill="#f59e0b"/></svg>',
    vault: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="42" rx="10" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.6"/><circle cx="32" cy="33" r="13" fill="#facc15" stroke="#92400e" stroke-width="2.4"/><circle cx="32" cy="33" r="4" fill="#92400e"/><path d="M32 20v6M32 40v6M19 33h6M39 33h6" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/></svg>',
    coinGold: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" fill="#facc15" stroke="#b45309" stroke-width="3"/><circle cx="24" cy="24" r="15" fill="#fde047" stroke="#d97706" stroke-width="1.8"/><text x="24" y="31" text-anchor="middle" font-size="20" font-weight="900" fill="#92400e">$</text></svg>',
    sprout: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="52" rx="20" ry="6" fill="#92400e"/><path d="M32 50V26" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/><path d="M32 34c-12-2-18-10-16-18 10 0 16 6 16 18z" fill="#4ade80" stroke="#14532d" stroke-width="2"/><path d="M32 28c12-2 18-10 16-18-10 0-16 6-16 18z" fill="#22c55e" stroke="#14532d" stroke-width="2"/><circle cx="32" cy="14" r="7" fill="#facc15" stroke="#b45309" stroke-width="2"/></svg>',
    bike: '<svg viewBox="0 0 64 64" fill="none"><circle cx="16" cy="44" r="11" fill="none" stroke="#38bdf8" stroke-width="4"/><circle cx="48" cy="44" r="11" fill="none" stroke="#38bdf8" stroke-width="4"/><path d="M16 44l13-18h14l5 18M29 26l6 18H16M25 22h8M41 20h7" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    candy: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="26" r="15" fill="#f472b6" stroke="#9d174d" stroke-width="2.5"/><path d="M22 26c4-6 16-6 20 0M25 32c4-4 10-4 14 0" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/><line x1="32" y1="41" x2="32" y2="57" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/></svg>',
    books: '<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="38" width="40" height="12" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2"/><rect x="16" y="26" width="36" height="12" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="2.2"/><rect x="14" y="14" width="34" height="12" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/><line x1="22" y1="14" x2="22" y2="26" stroke="#fef08a" stroke-width="2.2"/></svg>',
    beans: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 14h20l-4 8H26l-4-8z" fill="#d97706" stroke="#78350f" stroke-width="2"/><path d="M14 48c0-16 8-26 18-26s18 10 18 26c0 6-6 10-18 10s-18-4-18-10z" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/><rect x="22" y="21" width="20" height="4" rx="2" fill="#ef4444"/><text x="32" y="45" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">1 KG</text></svg>',
    shoes: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 40c0-10 4-18 12-18h8l10 12h12c3 0 5 3 5 6v6H12v-6z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.5" stroke-linejoin="round"/><rect x="10" y="46" width="49" height="6" rx="3" fill="#f8fafc" stroke="#0c4a6e" stroke-width="2"/><path d="M28 28l4 4M33 32l4 4" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/></svg>',
    tag50: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 18l18-8h22v22L28 56 12 40V18z" fill="#f43f5e" stroke="#881337" stroke-width="2.6" stroke-linejoin="round"/><circle cx="42" cy="20" r="4" fill="#fef08a"/><text x="30" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">-50%</text></svg>',
    calendar: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="44" height="40" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2.6"/><rect x="10" y="14" width="44" height="12" rx="6" fill="#0284c7"/><line x1="22" y1="9" x2="22" y2="18" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/><line x1="42" y1="9" x2="42" y2="18" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/><text x="32" y="45" text-anchor="middle" font-size="18" font-weight="900" fill="#0f172a">30</text></svg>',
    chart: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="10" width="44" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/><rect x="17" y="36" width="7" height="12" rx="2" fill="#38bdf8"/><rect x="28" y="28" width="7" height="20" rx="2" fill="#facc15"/><rect x="39" y="18" width="7" height="30" rx="2" fill="#4ade80"/><path d="M18 32l12-8 13-10" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/></svg>',
    car: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 36l6-12h28l6 12v10H12V36z" fill="#f97316" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/><rect x="21" y="27" width="22" height="8" rx="3" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8"/><circle cx="20" cy="46" r="6" fill="#334155" stroke="#facc15" stroke-width="2.2"/><circle cx="44" cy="46" r="6" fill="#334155" stroke="#facc15" stroke-width="2.2"/></svg>',
    kite: '<svg viewBox="0 0 64 64" fill="none"><polygon points="32,8 50,26 32,44 14,26" fill="#f97316" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/><polygon points="32,8 50,26 32,26" fill="#38bdf8"/><polygon points="32,26 14,26 32,44" fill="#facc15"/><path d="M32 44c0 6 8 8 6 14" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/></svg>',
    corn: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="30" rx="11" ry="20" fill="#facc15" stroke="#b45309" stroke-width="2.4"/><path d="M21 34c-6 4-7 13-1 19 6-3 10-8 12-13M43 34c6 4 7 13 1 19-6-3-10-8-12-13" fill="#22c55e" stroke="#15803d" stroke-width="2.2" stroke-linejoin="round"/><path d="M26 20h12M25 27h14M26 34h12" stroke="#ca8a04" stroke-width="2" stroke-linecap="round"/></svg>',
    teddy: '<svg viewBox="0 0 64 64" fill="none"><circle cx="20" cy="18" r="7" fill="#d97706" stroke="#78350f" stroke-width="2"/><circle cx="44" cy="18" r="7" fill="#d97706" stroke="#78350f" stroke-width="2"/><circle cx="32" cy="28" r="15" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/><ellipse cx="32" cy="48" rx="14" ry="10" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/><ellipse cx="32" cy="32" rx="7" ry="5" fill="#fef3c7"/><circle cx="27" cy="25" r="2.2" fill="#0f172a"/><circle cx="37" cy="25" r="2.2" fill="#0f172a"/><circle cx="32" cy="30" r="2.2" fill="#78350f"/></svg>'
  };

  function applyW1CleanHost(area) {
    if (area) area.classList.add('w1-clean-host');
    const scr = document.getElementById('screen-game');
    if (scr) scr.classList.add('w1-clean-screen');
  }

  function spawnPigDropCoin(stageEl) {
    if (!stageEl) return;
    const dc = document.createElement('div');
    dc.className = 'w1-drop-coin';
    dc.textContent = '$';
    stageEl.appendChild(dc);
    setTimeout(() => dc.remove(), 500);
  }

  // --- ISLA 1: ¿Necesidad o Deseo? (Clasificador Mágico Interactivo de Pigcoin) ---
  let clfKeyHandler = null;

  function spawnClfBurst(hostEl, colors) {
    if (!hostEl) return;
    const palette = colors || ['#facc15', '#fb923c', '#38bdf8', '#4ade80'];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.className = 'w1-clf-burst-star';
      const ang = (Math.PI * 2 * i) / 14;
      const dist = 42 + Math.random() * 44;
      s.style.left = '50%';
      s.style.top = '45%';
      s.style.background = palette[i % palette.length];
      s.style.setProperty('--bx', `${Math.round(Math.cos(ang) * dist)}px`);
      s.style.setProperty('--by', `${Math.round(Math.sin(ang) * dist - 14)}px`);
      hostEl.appendChild(s);
      setTimeout(() => s.remove(), 750);
    }
  }

  function game1(area) {
    if (clfKeyHandler) {
      window.removeEventListener('keydown', clfKeyHandler);
      clfKeyHandler = null;
    }
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Isla 1: ¿Necesidad o Deseo?';
    let situation = '', correctFeedback = '', wrongFeedback = '', artSvg = '', itemTitle = '', itemSub = '', coachTip = '';
    const isNeedCorrect = sublevel === 2;

    if (sublevel === 1) {
      if (isRural) {
        situation = 'Tienes cubiertos tus alimentos y ropa de la semana. En la feria del pueblo ves un yoyo de madera pintado de colores muy llamativo que quieres comprar.';
        correctFeedback = '¡Exacto! El yoyo de la feria es un DESEO o gusto opcional que puede esperar.';
        wrongFeedback = 'Pista: Piensa si este yoyo es vital para tu salud o es una diversión opcional.';
        artSvg = W1_SVG.yoyo; itemTitle = 'YOYO DE LA FERIA'; itemSub = 'Juguete de madera pintado';
        coachTip = '¿Tú qué dices? ¡Toca la respuesta correcta!';
      } else {
        situation = 'Tienes cubiertos tus alimentos y ropa de la semana. Quieres comprar un nuevo videojuego de moda.';
        correctFeedback = '¡Exacto! El videojuego es un DESEO o gusto opcional que puede esperar.';
        wrongFeedback = 'Pista: Piensa si este artículo es vital para tu salud o es una diversión.';
        artSvg = W1_SVG.gamepad; itemTitle = 'VIDEOJUEGO DE MODA'; itemSub = 'Videojuego nuevo';
        coachTip = '¿Tú qué dices? ¡Toca la respuesta correcta!';
      }
    } else if (sublevel === 2) {
      situation = isRural
        ? 'Falta comida en casa para el almuerzo escolar de hoy y necesitas comprar frijoles, tortillas y arroz.'
        : 'Falta comida en casa para el almuerzo escolar de hoy y necesitas comprar frijoles y arroz.';
      correctFeedback = '¡Muy bien! Los alimentos nutritivos son una NECESIDAD vital inmediata.';
      wrongFeedback = 'Pista: Sin alimento no podemos estudiar ni vivir saludablemente.';
      artSvg = W1_SVG.food; itemTitle = 'ALIMENTO NUTRITIVO'; itemSub = 'Frijoles, arroz y comida';
      coachTip = 'Piénsalo bien y elige tu respuesta.';
    } else {
      if (isRural) {
        situation = 'Ya tienes tus cuadernos escolares completos y ves unas estampitas de estrellas de adorno para la libreta en la tiendita.';
        correctFeedback = '¡Correcto! Las estampitas de estrellas son un DESEO; tus cuadernos necesarios ya están cubiertos.';
        wrongFeedback = 'Pista: Tus útiles indispensables ya están completos; las estampitas son solo un adorno.';
        artSvg = W1_SVG.stickers; itemTitle = 'ESTAMPITAS DE ESTRELLAS'; itemSub = 'Estampitas para tu libreta';
        coachTip = '¡Último reto! Elige la opción correcta.';
      } else {
        situation = 'Ya tienes tus cuadernos obligatorios completos y ves unos stickers decorativos de estrellas en la papelería.';
        correctFeedback = '¡Correcto! Los stickers son un DESEO; los cuadernos necesarios ya están cubiertos.';
        wrongFeedback = 'Pista: Tus útiles indispensables ya están completos; los stickers son un adorno.';
        artSvg = W1_SVG.stickers; itemTitle = 'STICKERS DECORATIVOS'; itemSub = 'Calcomanías de estrellas';
        coachTip = '¡Último reto! Elige la opción correcta.';
      }
    }

    const starsHtml = [1, 2, 3].map(n => {
      const cls = n < sublevel ? 'is-done' : (n === sublevel ? 'is-current' : '');
      return `<span class="w1-clf-star-dot ${cls}" aria-label="Reto ${n}">${n < sublevel ? '★' : n}</span>`;
    }).join('');

    document.getElementById('game-instructions').innerText = situation;
    applyW1CleanHost(area);
    area.innerHTML = `
      <div class="w1-studio-shell">
        <div class="w1-clf-arena" id="w1-clf-arena" style="padding:18px 16px 16px;">
          <div class="w1-clf-sunburst" aria-hidden="true"></div>
          <span class="w1-clf-sparkle s1" aria-hidden="true">✦</span>
          <span class="w1-clf-sparkle s2" aria-hidden="true">★</span>
          <span class="w1-clf-sparkle s3" aria-hidden="true">★</span>
          <span class="w1-clf-sparkle s4" aria-hidden="true">✦</span>

          <div class="w1-clf-stage-row" style="padding:2px 0;justify-content:center;">
            <div class="w1-clf-item-card" id="w1-clf-card" style="cursor:default;margin:0 auto;flex-direction:column;text-align:center;min-width:260px;padding:14px 28px 14px;gap:8px;">
              <div class="w1-clf-hero-ring" style="width:102px;height:102px;padding:10px;">${artSvg}</div>
              <div class="w1-clf-card-copy" style="align-items:center;">
                <div class="w1-showcase-caption" style="text-align:center;">${itemTitle}</div>
                <div class="w1-showcase-sub" style="text-align:center;">${itemSub}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="w1-choice-grid options-row" data-no-shuffle="true">
          <button class="w1-choice-card is-want" type="button" id="btn-opt-deseo" style="padding:16px 18px 18px;">
            <div class="w1-choice-ico">${W1_SVG.want}</div>
            <span class="w1-choice-title" style="font-size:1.18rem;">Es un DESEO</span>
          </button>
          <button class="w1-choice-card is-need" type="button" id="btn-opt-necesidad" style="padding:16px 18px 18px;">
            <div class="w1-choice-ico">${W1_SVG.need}</div>
            <span class="w1-choice-title" style="font-size:1.18rem;">Es una NECESIDAD</span>
          </button>
        </div>
      </div>
    `;

    const cardEl = document.getElementById('w1-clf-card');
    const btnDeseo = document.getElementById('btn-opt-deseo');
    const btnNeed = document.getElementById('btn-opt-necesidad');
    let locked = false;

    const cleanupKeys = () => {
      if (clfKeyHandler) {
        window.removeEventListener('keydown', clfKeyHandler);
        clfKeyHandler = null;
      }
    };

    const submitChoice = (choice) => {
      if (locked) return;
      const isCorrect = (choice === 'need') === isNeedCorrect;
      const targetBtn = choice === 'want' ? btnDeseo : btnNeed;

      if (isCorrect) {
        locked = true;
        cleanupKeys();
        if (window.playCoinSound) window.playCoinSound();
        cardEl?.classList.remove('tilt-left', 'tilt-right', 'shake-wrong');
        cardEl?.classList.add(choice === 'want' ? 'fly-left' : 'fly-right');
        targetBtn?.classList.add('is-drop-hot');
        spawnClfBurst(targetBtn, choice === 'want' ? ['#fde047', '#fb923c', '#ffffff'] : ['#fde047', '#38bdf8', '#4ade80']);
        window.showFeedback('success', correctFeedback);
        const reward = sublevel === 1 ? 25 : (sublevel === 2 ? 35 : 45);
        setTimeout(() => window.win(1, reward), 760);
      } else {
        cardEl?.classList.remove('shake-wrong');
        void cardEl?.offsetWidth;
        cardEl?.classList.add('shake-wrong');
        window.handleIncorrect(wrongFeedback);
      }
    };

    btnDeseo.onclick = () => submitChoice('want');
    btnNeed.onclick = () => submitChoice('need');

    btnDeseo.onmouseenter = () => {
      if (locked) return;
      cardEl?.classList.add('tilt-left');
      cardEl?.classList.remove('tilt-right');
    };
    btnDeseo.onmouseleave = () => {
      if (locked) return;
      cardEl?.classList.remove('tilt-left');
    };
    btnNeed.onmouseenter = () => {
      if (locked) return;
      cardEl?.classList.add('tilt-right');
      cardEl?.classList.remove('tilt-left');
    };
    btnNeed.onmouseleave = () => {
      if (locked) return;
      cardEl?.classList.remove('tilt-right');
    };

    clfKeyHandler = (ev) => {
      if (!document.getElementById('w1-clf-card')) { cleanupKeys(); return; }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); submitChoice('want'); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); submitChoice('need'); }
    };
    window.addEventListener('keydown', clfKeyHandler);
  }

  // --- ISLA 2: Mi Presupuesto Equilibrado ---
  function game2(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Isla 2: Mi Presupuesto Equilibrado';

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Tienes $50 en tu alcancía (5 monedas de $10). Elige el artículo escolar que SÍ te alcanza sin endeudarte.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">MONEDERO ACTIVO</span>
            <span class="w1-tag-pill is-gold">DISPONIBLE: $50</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-coins-row">
              <span class="w1-coin-chip">$10</span><span class="w1-coin-chip">$10</span>
              <span class="w1-coin-chip">$10</span><span class="w1-coin-chip">$10</span>
              <span class="w1-coin-chip">$10</span>
            </div>
            <div class="w1-showcase-caption">TU PRESUPUESTO: $50 PESOS</div>
            <div class="w1-showcase-sub">Nunca gastes más dinero del que realmente tienes</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="b-item-ok">
              <div class="w1-choice-ico">${W1_SVG.backpack}</div>
              <span class="w1-choice-title">Mochila Escolar Resistente</span>
              <span class="w1-price-badge">$40</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="b-item-over">
              <div class="w1-choice-ico">${isRural ? W1_SVG.car : W1_SVG.scooter}</div>
              <span class="w1-choice-title">${isRural ? 'Carrito Grande de Lujo' : 'Patineta Eléctrica de Lujo'}</span>
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#e11d48,#9f1239);">$80</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('b-item-ok').onclick = () => {
        window.showFeedback('success', '¡Muy bien! Con $50 compras tu mochila de $40 y además te sobran $10 para tu alcancía.');
        setTimeout(() => window.win(2, 30), 700);
      };
      document.getElementById('b-item-over').onclick = () => {
        window.handleIncorrect(isRural
          ? 'El carrito de juguete cuesta $80 y solo tienes $50. Recuerda: en un buen presupuesto nunca gastamos más de lo que tenemos.'
          : 'La patineta cuesta $80 y solo tienes $50. Recuerda: en un buen presupuesto nunca gastamos más de lo que tenemos.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Semáforo del Presupuesto: Tienes $60 disponibles. Mira la suma de tu lista escolar y toca la luz correcta del semáforo.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">SEMÁFORO DEL PRESUPUESTO</span>
            <span class="w1-tag-pill is-gold">MONEDERO: $60</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-traffic-row" style="width:100%;">
              <div class="w1-traffic-lamp" aria-hidden="true">
                <i style="background:#ef4444;opacity:0.4;"></i>
                <i style="background:#facc15;opacity:0.4;"></i>
                <i style="background:#22c55e;box-shadow:0 0 14px #4ade80;"></i>
              </div>
              <div class="w1-receipt-box">
                <div style="font-size:0.72rem;text-transform:uppercase;color:#64748b;margin-bottom:4px;">TICKET DE COMPRA ESCOLAR</div>
                <div class="w1-receipt-line"><span>${isRural ? 'Almuerzo escolar' : 'Lonchera nutritiva'}</span><strong>$30</strong></div>
                <div class="w1-receipt-line"><span>Cuaderno profesional</span><strong>$20</strong></div>
                <div class="w1-receipt-total"><span>TOTAL LISTA</span><span>$50</span></div>
              </div>
            </div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="b-sem-green">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#16a34a,#15803d);">LUZ VERDE</span>
              <span class="w1-choice-title">¡Sí me alcanza!</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="b-sem-red">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#dc2626,#991b1b);">LUZ ROJA</span>
              <span class="w1-choice-title">No me alcanza</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('b-sem-green').onclick = () => {
        window.showFeedback('success', '¡Semáforo en verde! $50 es menor que tus $60 disponibles, así que cubres tus útiles y ahorras $10.');
        setTimeout(() => window.win(2, 35), 700);
      };
      document.getElementById('b-sem-red').onclick = () => {
        window.handleIncorrect('Observa los números: la lista suma $50 y tú tienes $60. ¡Sí te alcanza y hasta te sobran $10!');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Arma tu mochila escolar con $50: toca los 2 artículos necesarios para tus clases que juntos suman $50.';
      let selectedIds = [];
      const items = [
        { id: 'lunch', name: 'Almuerzo Nutritivo', cost: 30, essential: true, svg: W1_SVG.lunch },
        { id: 'pencils', name: 'Estuche de Lápices', cost: 20, essential: true, svg: W1_SVG.pencils },
        { id: 'toy', name: isRural ? 'Papalote Caro (Capricho)' : 'Juguete Caro (Capricho)', cost: 40, essential: false, svg: isRural ? W1_SVG.kite : W1_SVG.gamepad }
      ];

      function renderBag() {
        const spent = selectedIds.reduce((acc, id) => acc + (items.find(i => i.id === id)?.cost || 0), 0);
        const pct = Math.min(100, Math.round((spent / 50) * 100));
        area.innerHTML = `
          <div class="w1-studio-shell">
            <div class="w1-top-strip">
              <span class="w1-tag-pill">ARMA TU MOCHILA</span>
              <span class="w1-tag-pill ${spent > 50 ? '' : 'is-gold'}">GASTO: $${spent} / $50</span>
            </div>
            <div class="w1-meter-track">
              <div class="w1-meter-fill" style="width:${pct}%;${spent > 50 ? 'background:#ef4444;' : ''}"></div>
            </div>
            <div class="w1-shelf-grid" style="margin-top:12px;" data-no-shuffle="true">
              ${items.map(it => {
                const isSel = selectedIds.includes(it.id);
                return `
                  <button class="w1-choice-card ${isSel ? 'is-selected' : ''}" type="button" id="bag-btn-${it.id}">
                    <div class="w1-choice-ico">${it.svg}</div>
                    <span class="w1-choice-title">${isSel ? '✓ ' : ''}${it.name}</span>
                    <span class="w1-price-badge">$${it.cost}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;

        items.forEach(it => {
          document.getElementById(`bag-btn-${it.id}`).onclick = () => {
            if (selectedIds.includes(it.id)) selectedIds = selectedIds.filter(x => x !== it.id);
            else selectedIds.push(it.id);
            if (window.playTone) window.playTone(700, 70);

            const total = selectedIds.reduce((acc, id) => acc + (items.find(i => i.id === id)?.cost || 0), 0);
            if (total > 50) {
              window.handleIncorrect(`¡Te pasaste a $${total} y tu límite es $50! Elige solo el almuerzo ($30) y los lápices ($20).`);
              return;
            }
            renderBag();
            if (total === 50 && selectedIds.includes('lunch') && selectedIds.includes('pencils')) {
              window.showFeedback('success', '¡Presupuesto perfecto! $30 + $20 = $50 exactos en artículos necesarios para la escuela.');
              setTimeout(() => window.win(2, 40), 700);
            }
          };
        });
      }
      renderBag();
    }
  }

  // --- ISLA 3: Decidir con Calma ---
  function game3(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Isla 3: Decidir con Calma';
    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = '¡Te regalaron 3 monedas de $10 ($30)! Repártelas con calma: guarda 2 monedas ($20) en tu Alcancía de Ahorro y pon 1 moneda ($10) en Gustos.';
      let saveJar = 0;
      let funJar = 0;

      function renderJars() {
        const coinsLeft = 3 - (saveJar + funJar);
        area.innerHTML = `
          <div class="w1-studio-shell">
            <div class="w1-top-strip">
              <span class="w1-tag-pill">REPARTO SABIO</span>
              <span class="w1-tag-pill is-gold">POR REPARTIR: ${coinsLeft} MONEDAS ($${coinsLeft * 10})</span>
            </div>
            <div class="w1-coins-row" style="min-height:46px;margin-bottom:12px;">
              ${Array.from({ length: Math.max(0, coinsLeft) }, () => '<span class="w1-coin-chip">$10</span>').join('') || '<span class="w1-tag-pill is-green">¡TODAS REPARTIDAS!</span>'}
            </div>
            <div class="w1-choice-grid">
              <div class="w1-piggy-stage" id="w1-jar-save-box" style="margin:0;">
                <img src="assets/mascots/pig.svg" alt="Alcancía" class="w1-piggy-actor" style="width:82px;height:82px;">
                <div class="w1-showcase-caption" style="font-size:0.88rem;">ALCANCÍA DE AHORRO</div>
                <div class="w1-showcase-sub">Meta: $20 (${saveJar * 10} / $20)</div>
                <div class="w1-meter-track"><div class="w1-meter-fill" style="width:${Math.min(100, saveJar * 50)}%;"></div></div>
                <button class="btn" type="button" id="btn-jar-save" ${coinsLeft === 0 ? 'disabled' : ''} style="width:100%;margin-top:6px;">+ Guardar $10</button>
              </div>
              <div class="w1-piggy-stage" id="w1-jar-fun-box" style="margin:0;border-color:rgba(251,146,60,0.5);">
                <div class="w1-svg-hero" style="width:82px;height:82px;">${W1_SVG.want}</div>
                <div class="w1-showcase-caption" style="font-size:0.88rem;">FRASCO DE GUSTOS</div>
                <div class="w1-showcase-sub">Meta: $10 (${funJar * 10} / $10)</div>
                <div class="w1-meter-track"><div class="w1-meter-fill" style="width:${Math.min(100, funJar * 100)}%;background:linear-gradient(90deg,#fb923c,#facc15);"></div></div>
                <button class="btn" type="button" id="btn-jar-fun" ${coinsLeft === 0 ? 'disabled' : ''} style="width:100%;margin-top:6px;">+ Poner $10</button>
              </div>
            </div>
          </div>
        `;

        document.getElementById('btn-jar-save').onclick = () => {
          if (coinsLeft <= 0) return;
          saveJar++;
          if (window.playCoinSound) window.playCoinSound();
          spawnPigDropCoin(document.getElementById('w1-jar-save-box'));
          setTimeout(checkJars, 240);
        };
        document.getElementById('btn-jar-fun').onclick = () => {
          if (coinsLeft <= 0) return;
          funJar++;
          if (window.playTone) window.playTone(650, 70);
          spawnPigDropCoin(document.getElementById('w1-jar-fun-box'));
          setTimeout(checkJars, 240);
        };
      }

      function checkJars() {
        renderJars();
        if (saveJar + funJar === 3) {
          if (saveJar === 2 && funJar === 1) {
            window.showFeedback('success', '¡Reparto sabio! Guardaste $20 en tu alcancía para tus metas y disfrutaste $10 con tranquilidad.');
            setTimeout(() => window.win(3, 40), 700);
          } else {
            window.handleIncorrect('Pusiste demasiadas monedas en un solo lado. Recuerda la meta: 2 monedas ($20) en la Alcancía de Ahorro y 1 moneda ($10) en Gustos.');
          }
        }
      }
      renderJars();
    } else if (sublevel === 2) {
      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      document.getElementById('game-instructions').innerText = isRural
        ? 'El Reloj de la Calma: En la feria del pueblo ves un oso de peluche grande que no habías planeado comprar. ¿Qué decisión protege tu alcancía?'
        : 'El Reloj de la Calma: Ves un robot de juguete brillante que no habías planeado comprar. ¿Qué decisión protege tu alcancía?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">RELOJ DE LA CALMA</span>
            <span class="w1-tag-pill is-gold">ANTÍDOTO CONTRA IMPULSOS</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div style="display:flex;align-items:center;gap:14px;">
              ${isRural ? `<div class="w1-svg-hero" style="width:76px;height:76px;">${W1_SVG.teddy}</div>` : ''}
              <div class="w1-svg-hero">${W1_SVG.hourglass}</div>
            </div>
            <div class="w1-showcase-caption">PAUSA DE 24 HORAS</div>
            <div class="w1-showcase-sub">Piensa antes de abrir tu alcancía</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-c3">
              <div class="w1-choice-ico">${W1_SVG.need}</div>
              <span class="w1-choice-title">Respirar con calma y esperar</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-c4">
              <div class="w1-choice-ico">${W1_SVG.want}</div>
              <span class="w1-choice-title">Comprarlo por impulso ahora</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-c3').onclick = () => {
        window.showFeedback('success', '¡Activaste el Escudo de la Calma! Pensar antes de gastar evita las compras por impulso.');
        setTimeout(() => window.win(3, 45), 700);
      };
      document.getElementById('btn-c4').onclick = () => {
        window.handleIncorrect('Comprar por impulso en el primer segundo vacía tus ahorros para cosas que después ya no usas.');
      };
    } else {
      document.getElementById('game-instructions').innerText = '¡Reuniste tus primeras 50 monedas de ahorro! Toca el lugar seguro donde debes resguardarlas.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">SEGURIDAD FINANCIERA</span>
            <span class="w1-tag-pill is-gold">50 MONEDAS REUNIDAS</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.vault}</div>
            <div class="w1-showcase-caption">PROTEGE TUS AHORROS</div>
            <div class="w1-showcase-sub">Desconfía de promesas mágicas de dinero rápido</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-c5">
              <div class="w1-choice-ico">${W1_SVG.vault}</div>
              <span class="w1-choice-title">En mi Alcancía Segura en casa</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-c6">
              <div class="w1-choice-ico">${W1_SVG.want}</div>
              <span class="w1-choice-title">Darlas a un desconocido que promete "duplicarlas por magia"</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-c5').onclick = () => {
        window.showFeedback('success', '¡Excelente! Tu alcancía mantiene tus monedas seguras y listas para cuando las necesites.');
        setTimeout(() => window.win(3, 50), 700);
      };
      document.getElementById('btn-c6').onclick = () => {
        window.handleIncorrect('¡Cuidado! Nadie duplica el dinero por arte de magia. Esas promesas son trampas para quitarte tus ahorros.');
      };
    }
  }

  // --- ISLA 4: Monedas en Acción (Lluvia de Monedas Vectorial Pro) ---
  function game4(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Isla 4: Monedas en Acción';
    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = '¡Lluvia de Monedas! Haz clic o toca 10 monedas de oro que caen del cielo para guardarlas en tu alcancía.';
      let collected = 0;
      const targetCoins = 10;

      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">ALCANCÍA DE PIGCOIN</span>
            <span class="w1-tag-pill is-gold">ATRAPADAS: <strong id="coin-counter-text">0</strong> / ${targetCoins}</span>
          </div>
          <div class="w1-meter-track" style="max-width:100%;margin:0 0 12px;">
            <div class="w1-meter-fill" id="w1-rain-bar" style="width:0%;"></div>
          </div>
          <div id="rain-area" class="w1-rain-arena" aria-label="Área de lluvia de monedas interactivas">
            <img src="assets/mascots/pig.svg" alt="" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:64px;height:64px;opacity:0.42;pointer-events:none;">
          </div>
        </div>
      `;

      const catchCoin = (c, ev) => {
        if (ev) {
          ev.preventDefault();
          ev.stopPropagation();
        }
        if (c.dataset.caught === 'true' || collected >= targetCoins) return;
        c.dataset.caught = 'true';
        collected++;

        if (window.playCoinSound) window.playCoinSound();
        const cSpan = document.getElementById('coin-counter-text');
        if (cSpan) cSpan.innerText = collected;
        const rBar = document.getElementById('w1-rain-bar');
        if (rBar) rBar.style.width = `${Math.round((collected / targetCoins) * 100)}%`;

        c.classList.add('coin-caught');
        setTimeout(() => { if (c.parentNode) c.remove(); }, 220);

        if (collected >= targetCoins) {
          if (rainInterval) { clearInterval(rainInterval); rainInterval = null; }
          window.showFeedback('success', '¡Excelente reflejo! Has atrapado las 10 monedas para tu fondo de ahorro.');
          setTimeout(() => window.win(4, 40), 700);
        }
      };

      const spawn = () => {
        const liveBox = document.getElementById('rain-area');
        if (collected >= targetCoins || !liveBox) {
          if (rainInterval && !liveBox) { clearInterval(rainInterval); rainInterval = null; }
          return;
        }
        const c = document.createElement('button');
        c.type = 'button';
        c.className = 'rain-coin w1-rain-coin-svg';
        c.setAttribute('aria-label', 'Atrapar moneda');
        c.innerHTML = W1_SVG.coinGold;
        c.style.left = `${Math.floor(Math.random() * 80) + 6}%`;
        const calm = Boolean(window.AF.isStressFreeMode && window.AF.isStressFreeMode());
        const fallDuration = (calm ? 6.2 : (window.speedChallengesEnabled ? 2.8 : 3.6)) + (Math.random() * 0.6);
        c.style.animationDuration = `${fallDuration.toFixed(2)}s`;

        c.addEventListener('pointerdown', (e) => catchCoin(c, e));
        c.addEventListener('touchstart', (e) => catchCoin(c, e), { passive: false });
        c.addEventListener('mousedown', (e) => catchCoin(c, e));
        c.addEventListener('click', (e) => catchCoin(c, e));

        liveBox.appendChild(c);
        setTimeout(() => {
          if (c.parentNode && c.dataset.caught !== 'true') c.remove();
        }, Math.ceil(fallDuration * 1000) + 150);
      };

      if (rainInterval) clearInterval(rainInterval);
      const isSpeed = window.speedChallengesEnabled || false;
      rainInterval = setInterval(spawn, isSpeed ? 450 : 650);
      for (let i = 0; i < 4; i++) setTimeout(spawn, i * 220);
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Tienes 100 monedas y quieres probar una pequeña inversión productiva.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">INVERSIÓN INTELIGENTE</span>
            <span class="w1-tag-pill is-gold">CAPITAL: 100 MONEDAS</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.sprout}</div>
            <div class="w1-showcase-caption">SEMILLA PRODUCTIVA vs. AZAR</div>
            <div class="w1-showcase-sub">Protege tu reserva antes de invertir</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-inv1">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#16a34a,#15803d);">20 / 80 SEGURO</span>
              <span class="w1-choice-title">Invertir 20 monedas en semillas y guardar 80 de reserva</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-inv2">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#dc2626,#991b1b);">100% RIESGO</span>
              <span class="w1-choice-title">Apostar las 100 monedas en un solo boleto de rifa</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-inv1').onclick = () => {
        window.showFeedback('success', '¡Gran diversificación! Limitas el riesgo al 20% y mantienes 80 monedas a salvo.');
        setTimeout(() => window.win(4, 50), 700);
      };
      document.getElementById('btn-inv2').onclick = () => {
        window.handleIncorrect('Arriesgar el 100% en juegos de azar no es invertir; es poner en riesgo todo tu patrimonio.');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Pedro desea una bicicleta de $300. ¿Qué camino le garantiza lograrlo?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">META DE AHORRO</span>
            <span class="w1-tag-pill is-gold">OBJETIVO: $300</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.bike}</div>
            <div class="w1-showcase-caption">BICICLETA DE PEDRO ($300)</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-bici1">
              <span class="w1-choice-title">Ahorrar $25 semanales de forma constante</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-bici2">
              <span class="w1-choice-title">Comprar golosinas y esperar que alguien se la regale</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-bici1').onclick = () => {
        window.showFeedback('success', '¡En 12 semanas tendrá sus $300 gracias a la disciplina del ahorro!');
        setTimeout(() => window.win(4, 55), 700);
      };
      document.getElementById('btn-bici2').onclick = () => {
        window.handleIncorrect('Depender de la suerte no es un plan financiero. El ahorro constante sí garantiza resultados.');
      };
    }
  }

  // --- ISLA 5: Ahorrar para una Meta (Alcancía Interactiva con Monedas Animadas) ---
  function game5(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Isla 5: Ahorrar para una Meta';
    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Meta: Reúne $60 para tus útiles escolares depositando monedas de $20 en la alcancía.';
      let saved = 0;
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">ALCANCÍA DE META</span>
            <span class="w1-tag-pill is-gold">AHORRADO: $<span id="saved-display">0</span> / $60</span>
          </div>
          <div class="w1-piggy-stage" id="w1-g5-piggy-stage">
            <img src="assets/mascots/pig.svg" alt="Alcancía Pigcoin" id="w1-g5-piggy-img" class="w1-piggy-actor">
            <div class="w1-showcase-caption" id="w1-g5-status">META: ÚTILES ESCOLARES ($60)</div>
            <div class="w1-meter-track">
              <div class="w1-meter-fill" id="w1-g5-fill" style="width:0%;"></div>
            </div>
            <div class="w1-coins-row" id="w1-g5-coins" style="min-height:44px;margin-top:6px;"></div>
          </div>
          <button class="btn large pulse-anim" type="button" id="btn-deposit-step" style="width:100%;">
            Depositar Moneda de $20 en la Alcancía
          </button>
        </div>
      `;
      document.getElementById('btn-deposit-step').onclick = () => {
        if (saved >= 60) return;
        saved += 20;
        if (window.playCoinSound) window.playCoinSound();
        spawnPigDropCoin(document.getElementById('w1-g5-piggy-stage'));
        const pig = document.getElementById('w1-g5-piggy-img');
        if (pig) { pig.classList.remove('is-bounce'); void pig.offsetWidth; pig.classList.add('is-bounce'); }
        const sDisp = document.getElementById('saved-display');
        if (sDisp) sDisp.innerText = saved;
        const fill = document.getElementById('w1-g5-fill');
        if (fill) fill.style.width = `${Math.min(100, Math.round((saved / 60) * 100))}%`;
        const coinsRow = document.getElementById('w1-g5-coins');
        if (coinsRow) coinsRow.innerHTML += '<span class="w1-coin-chip">$20</span>';

        if (saved >= 60) {
          const st = document.getElementById('w1-g5-status');
          if (st) st.textContent = '¡META COMPLETADA ($60 / $60)!';
          document.getElementById('btn-deposit-step').disabled = true;
          window.showFeedback('success', '¡Meta de $60 alcanzada paso a paso!');
          setTimeout(() => window.win(5, 45), 750);
        }
      };
    } else if (sublevel === 2) {
      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      document.getElementById('game-instructions').innerText = isRural
        ? 'Tienes $30 ahorrados para tu meta escolar y pasas frente a la tiendita de dulces.'
        : 'Tienes $30 ahorrados para tu meta escolar y pasas frente a una tienda de golosinas.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">PRUEBA DE AUTOCONTROL</span>
            <span class="w1-tag-pill is-gold">META: $30 / $60 (50%)</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.candy}</div>
            <div class="w1-showcase-caption">TENTACIÓN EN EL CAMINO</div>
            <div class="w1-showcase-sub">Ya llevas la mitad de tu meta escolar reunida</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-tempt1">
              <span class="w1-choice-title">Mantener los $30 reservados y resistir el antojo</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-tempt2">
              <span class="w1-choice-title">${isRural ? 'Gastar los $30 en paletas y dulces y reiniciar desde cero' : 'Gastar los $30 en cupcakes y reiniciar tu meta desde cero'}</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-tempt1').onclick = () => {
        window.showFeedback('success', '¡Excelente autocontrol! Los $30 te dejan a mitad de camino de tu meta.');
        setTimeout(() => window.win(5, 50), 700);
      };
      document.getElementById('btn-tempt2').onclick = () => {
        window.handleIncorrect('Gastar el fondo reservado retrasará tu objetivo escolar. ¡Mantén la meta clara!');
      };
    } else {
      document.getElementById('game-instructions').innerText = '¡Has completado tus $60! ¿Cuál es el paso final correcto?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill is-green">¡META ALCANZADA!</span>
            <span class="w1-tag-pill is-gold">$60 / $60 REUNIDOS</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.books}</div>
            <div class="w1-showcase-caption">ÚTILES ESCOLARES PLANIFICADOS</div>
            <div class="w1-showcase-sub">¡Tu constancia dio frutos!</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-buy-goal">
              <span class="w1-choice-title">Comprar los útiles escolares que planificaste con orgullo</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-buy-junk">
              <span class="w1-choice-title">Olvidar los útiles y comprar cosas que no necesitas</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-buy-goal').onclick = () => {
        window.showFeedback('success', '¡Meta cumplida con éxito! Disfruta la satisfacción del esfuerzo propio.');
        setTimeout(() => window.win(5, 60), 700);
      };
      document.getElementById('btn-buy-junk').onclick = () => {
        window.handleIncorrect('Cumplir el propósito para el que ahorraste refuerza tus hábitos positivos.');
      };
    }
  }

  // --- ISLA 6: Comparar Precios y Ofertas (Etiquetas de Supermercado) ---
  function game6(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Isla 6: Comparar Precios y Ofertas';
    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Necesitas 1 kg de frijoles de calidad idéntica. Compara las etiquetas de anaquel y elige el mejor precio.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">ANAQUEL DE PRECIOS</span>
            <span class="w1-tag-pill is-gold">MISMA CALIDAD · 1 KG</span>
          </div>
          <div class="w1-shelf-grid options-row">
            <button class="w1-shelf-tag" type="button" id="btn-pr1">
              <div class="w1-shelf-head">PUESTO A</div>
              <div style="width:62px;height:62px;margin-top:8px;">${W1_SVG.beans}</div>
              <div class="w1-shelf-price">$45</div>
              <div class="w1-shelf-meta">1 kg de frijoles</div>
              <div class="w1-barcode"></div>
            </button>
            <button class="w1-shelf-tag" type="button" id="btn-pr2">
              <div class="w1-shelf-head">PUESTO B</div>
              <div style="width:62px;height:62px;margin-top:8px;">${W1_SVG.beans}</div>
              <div class="w1-shelf-price">$55</div>
              <div class="w1-shelf-meta">1 kg de frijoles</div>
              <div class="w1-barcode"></div>
            </button>
            <button class="w1-shelf-tag" type="button" id="btn-pr3">
              <div class="w1-shelf-head">PUESTO C</div>
              <div style="width:62px;height:62px;margin-top:8px;">${W1_SVG.beans}</div>
              <div class="w1-shelf-price">$50</div>
              <div class="w1-shelf-meta">1 kg de frijoles</div>
              <div class="w1-barcode"></div>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-pr1').onclick = () => {
        window.showFeedback('success', '¡Correcto! $45 es el menor precio para 1 kg de frijoles de la misma calidad.');
        setTimeout(() => window.win(6, 40), 700);
      };
      document.getElementById('btn-pr2').onclick = () => window.handleIncorrect('En el Puesto B pagas $55 por el mismo kilo de frijoles. Compara los precios y busca el de menor costo ($45).');
      document.getElementById('btn-pr3').onclick = () => window.handleIncorrect('En el Puesto C pagas $50, pero hay otro puesto que ofrece el mismo kilo de frijoles por $45, ahorrándote $5.');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Evaluando calzado escolar: analiza precio y durabilidad estimada.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">PRECIO vs. DURABILIDAD</span>
            <span class="w1-tag-pill is-gold">COMPRA INTELIGENTE</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.shoes}</div>
            <div class="w1-showcase-caption">CALZADO ESCOLAR</div>
            <div class="w1-showcase-sub">Compara cuánto dura cada par a lo largo del año</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-q1">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#16a34a,#15803d);">$42 · DURA 12 MESES</span>
              <span class="w1-choice-title">Zapatos B: Excelente calidad y durabilidad</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-q2">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#dc2626,#991b1b);">$35 · DURA 1 MES</span>
              <span class="w1-choice-title">Zapatos C: Calidad baja, se rompen pronto</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-q1').onclick = () => {
        window.showFeedback('success', '¡Excelente visión! Pagar $7 más por un calzado que dura 12 meses ahorra mucho más.');
        setTimeout(() => window.win(6, 50), 700);
      };
      document.getElementById('btn-q2').onclick = () => {
        window.handleIncorrect('Lo barato sale caro: comprar 3 pares de $35 costaría $105 en lugar de $42.');
      };
    } else {
      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      document.getElementById('game-instructions').innerText = isRural
        ? 'Necesitas 3 kg de maíz para casa. ¿Cuál costal tiene el mejor costo por kilo?'
        : 'Necesitas 3 kg de cereal. ¿Cuál paquete tiene el mejor costo por kilo?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">LUPA DE PRECIO UNITARIO</span>
            <span class="w1-tag-pill is-gold">COSTO POR KILOGRAMO</span>
          </div>
          <div class="w1-shelf-grid options-row">
            <button class="w1-shelf-tag" type="button" id="btn-vol1">
              <div class="w1-shelf-head">${isRural ? 'COSTAL FAMILIAR · 3 KG' : 'PAQUETE FAMILIAR · 3 KG'}</div>
              <div style="width:54px;height:54px;margin-top:6px;">${isRural ? W1_SVG.corn : W1_SVG.beans}</div>
              <div class="w1-shelf-price">$90</div>
              <div class="w1-shelf-meta" style="color:#15803d;">$30 por cada kilo</div>
              <div class="w1-barcode"></div>
            </button>
            <button class="w1-shelf-tag" type="button" id="btn-vol2">
              <div class="w1-shelf-head">${isRural ? 'BOLSA MEDIANA · 2 KG' : 'PAQUETE MEDIANO · 2 KG'}</div>
              <div style="width:54px;height:54px;margin-top:6px;">${isRural ? W1_SVG.corn : W1_SVG.beans}</div>
              <div class="w1-shelf-price">$70</div>
              <div class="w1-shelf-meta" style="color:#b45309;">$35 por cada kilo</div>
              <div class="w1-barcode"></div>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-vol1').onclick = () => {
        window.showFeedback('success', '¡Cálculo exacto! 90 / 3 = $30 por kilo, más barato que los $35/kg del mediano.');
        setTimeout(() => window.win(6, 60), 700);
      };
      document.getElementById('btn-vol2').onclick = () => {
        window.handleIncorrect('70 / 2 = $35 por kilo. Pagarías $5 más por cada kilo.');
      };
    }
  }

  // --- ISLA 7: El Plan de 30 Días (Tablero de Calendario 4 Semanas) ---
  function game7(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Isla 7: El Plan de 30 Días';
    if (sublevel === 1) {
      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      document.getElementById('game-instructions').innerText = 'Inicia tu plan mensual de 30 días. ¿Qué objetivo define mejor tu meta?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">PLAN DE 30 DÍAS</span>
            <span class="w1-tag-pill is-gold">PASO 1: DEFINIR META</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.calendar}</div>
            <div class="w1-showcase-caption">CALENDARIO DE METAS MENSUAL</div>
            <div class="w1-calendar-grid">
              <div class="w1-week-box is-lit"><span>Semana 1</span><strong>Meta</strong></div>
              <div class="w1-week-box"><span>Semana 2</span><strong>Constancia</strong></div>
              <div class="w1-week-box"><span>Semana 3</span><strong>Avance</strong></div>
              <div class="w1-week-box"><span>Semana 4</span><strong>¡Logro!</strong></div>
            </div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-pl1">
              <span class="w1-choice-title">${isRural ? 'Meta clara: Ahorrar $80 para un taller de oficios y materiales escolares' : 'Meta clara: Ahorrar $80 para un curso de computación'}</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-pl2">
              <span class="w1-choice-title">Meta vaga: "Gastar poco y ver qué pasa"</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-pl1').onclick = () => {
        window.showFeedback('success', '¡Una meta con cifra y propósito claros es la clave del éxito!');
        setTimeout(() => window.win(7, 40), 700);
      };
      document.getElementById('btn-pl2').onclick = () => {
        window.handleIncorrect('Sin una cifra ni un objetivo concreto, es muy difícil mantener la constancia.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Para tu meta de $80 en 30 días (4 semanas), ¿cómo divides el esfuerzo?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">DIVISIÓN SEMANAL</span>
            <span class="w1-tag-pill is-gold">META: $80 ÷ 4 SEMANAS</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-calendar-grid" style="margin-top:0;">
              <div class="w1-week-box is-lit"><span>Semana 1</span><strong>$20</strong></div>
              <div class="w1-week-box is-lit"><span>Semana 2</span><strong>$20</strong></div>
              <div class="w1-week-box is-lit"><span>Semana 3</span><strong>$20</strong></div>
              <div class="w1-week-box is-lit"><span>Semana 4</span><strong>$20</strong></div>
            </div>
            <div class="w1-showcase-caption" style="margin-top:12px;">RITMO CONSTANTE = $80</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-div1">
              <span class="w1-choice-title">Apartar $20 cada semana de forma regular</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-div2">
              <span class="w1-choice-title">No ahorrar nada y esperar conseguir $80 el día 30</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-div1').onclick = () => {
        window.showFeedback('success', '¡$20 x 4 semanas = $80! Un ritmo cómodo y predecible.');
        setTimeout(() => window.win(7, 50), 700);
      };
      document.getElementById('btn-div2').onclick = () => {
        window.handleIncorrect('Dejar todo para el final casi siempre termina en frustración o préstamos.');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'En la semana 3 recibiste $15 extra por ayudar en una tarea. ¿Qué haces?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">SEMANA 3 · INGRESO EXTRA</span>
            <span class="w1-tag-pill is-green">+$15 ADICIONALES</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-coins-row"><span class="w1-coin-chip">+$15</span></div>
            <div class="w1-showcase-caption">IMPULSO PARA TU PLAN DE 30 DÍAS</div>
            <div class="w1-showcase-sub">Un ingreso extra puede acercarte antes a tu objetivo</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-ext1">
              <span class="w1-choice-title">Añadirlo a tu fondo de reserva para acelerar la meta</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-ext2">
              <span class="w1-choice-title">Gastarlo inmediatamente en golosinas sin planear</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-ext1').onclick = () => {
        window.showFeedback('success', '¡Excelente! Los ingresos extra refuerzan tu tranquilidad financiera.');
        setTimeout(() => window.win(7, 60), 700);
      };
      document.getElementById('btn-ext2').onclick = () => {
        window.handleIncorrect('Aprovechar ingresos extra acelera tus metas y protege tu presupuesto.');
      };
    }
  }

  // --- ISLA 8: Compras Inteligentes ---
  function game8(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Isla 8: Compras Inteligentes';
    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Revisa tu presupuesto: tienes $50 para comprar mochila escolar. Elige la mejor opción.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">COMPRAS INTELIGENTES</span>
            <span class="w1-tag-pill is-gold">PRESUPUESTO: $50</span>
          </div>
          <div class="w1-shelf-grid options-row">
            <button class="w1-shelf-tag" type="button" id="btn-sh1">
              <div class="w1-shelf-head" style="background:linear-gradient(90deg,#16a34a,#15803d);">MOCHILA AZUL CALIDAD</div>
              <div style="width:62px;height:62px;margin-top:8px;">${W1_SVG.backpack}</div>
              <div class="w1-shelf-price">$35</div>
              <div class="w1-shelf-meta" style="color:#15803d;">Sobran $15 de ahorro</div>
              <div class="w1-barcode"></div>
            </button>
            <button class="w1-shelf-tag" type="button" id="btn-sh2">
              <div class="w1-shelf-head" style="background:linear-gradient(90deg,#be123c,#9f1239);">MOCHILA LUJO</div>
              <div style="width:62px;height:62px;margin-top:8px;">${W1_SVG.backpack}</div>
              <div class="w1-shelf-price" style="color:#be123c;">$65</div>
              <div class="w1-shelf-meta" style="color:#be123c;">Te faltan $15 (Deuda)</div>
              <div class="w1-barcode"></div>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-sh1').onclick = () => {
        window.showFeedback('success', '¡Decisión inteligente! Compras lo necesario y conservas $15.');
        setTimeout(() => window.win(8, 40), 700);
      };
      document.getElementById('btn-sh2').onclick = () => {
        window.handleIncorrect('Cuesta $65 y solo tienes $50. No debes endeudarte por lujos innecesarios.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Promoción de calzado: Precio original $40 con 50% de descuento real.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">CALCULADORA DE DESCUENTO</span>
            <span class="w1-tag-pill is-green">-50% REAL</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div style="display:flex;align-items:center;gap:18px;">
              <div class="w1-svg-hero" style="width:94px;height:94px;">${W1_SVG.shoes}</div>
              <div class="w1-svg-hero" style="width:82px;height:82px;">${W1_SVG.tag50}</div>
            </div>
            <div class="w1-showcase-caption">ANTES <span style="text-decoration:line-through;color:#fca5a5;">$40</span> → 50% DE DESCUENTO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-ds1">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#16a34a,#15803d);">$20</span>
              <span class="w1-choice-title">Pagar $20 gracias al 50% de descuento</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-ds2">
              <span class="w1-price-badge" style="background:linear-gradient(135deg,#dc2626,#991b1b);">$35</span>
              <span class="w1-choice-title">Pagar $35 pensando que no hay rebaja</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-ds1').onclick = () => {
        window.showFeedback('success', '¡40 / 2 = $20! Aprovechaste un descuento real de $20 en un bien necesario.');
        setTimeout(() => window.win(8, 50), 700);
      };
      document.getElementById('btn-ds2').onclick = () => {
        window.handleIncorrect('El 50% de $40 son $20. Aprende a calcular tus descuentos.');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Tienes $50. Cuaderno cuesta $30 y lápices $15 (Total $45). ¿Se ajusta a tu presupuesto?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">CAJA REGISTRADORA</span>
            <span class="w1-tag-pill is-gold">BILLETE: $50</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-receipt-box" style="max-width:340px;width:100%;">
              <div class="w1-receipt-line"><span>Cuaderno escolar</span><strong>$30</strong></div>
              <div class="w1-receipt-line"><span>Caja de lápices</span><strong>$15</strong></div>
              <div class="w1-receipt-total"><span>TOTAL (30 + 15)</span><span>$45</span></div>
            </div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-tot1">
              <span class="w1-choice-title">Sí, 30 + 15 = $45 y quedan $5 de cambio</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-tot2">
              <span class="w1-choice-title">No, 30 + 15 = $60 y falta dinero</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-tot1').onclick = () => {
        window.showFeedback('success', '¡Cálculo perfecto! Gastas de forma responsable dentro de tus posibilidades.');
        setTimeout(() => window.win(8, 60), 700);
      };
      document.getElementById('btn-tot2').onclick = () => {
        window.handleIncorrect('30 + 15 = 45. Suma con calma antes de pagar.');
      };
    }
  }

  // --- ISLA 9: Inversión, Futuro y Paciencia ---
  function game9(area) {
    applyW1CleanHost(area);
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Isla 9: Inversión, Futuro y Paciencia';
    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Tienes monedas para invertir. ¿Cuál alternativa genera valor real a largo plazo?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">INVERSIÓN A LARGO PLAZO</span>
            <span class="w1-tag-pill is-gold">VALOR REAL</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.sprout}</div>
            <div class="w1-showcase-caption">TU MEJOR INVERSIÓN: CONOCIMIENTO</div>
            <div class="w1-showcase-sub">Aprender habilidades multiplica tu futuro</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-inv-ed">
              <div class="w1-choice-ico">${W1_SVG.books}</div>
              <span class="w1-choice-title">${isRural ? 'Aprender un oficio útil en un taller de agricultura, panadería, bordado o lectura' : 'Inscribirte en un taller de programación o idiomas'}</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-inv-junk">
              <div class="w1-choice-ico">${W1_SVG.want}</div>
              <span class="w1-choice-title">Comprar billetes de lotería esperando hacerte rico</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-inv-ed').onclick = () => {
        window.showFeedback('success', '¡Aprender conocimientos nuevos multiplica tus oportunidades de por vida!');
        setTimeout(() => window.win(9, 50), 700);
      };
      document.getElementById('btn-inv-junk').onclick = () => {
        window.handleIncorrect('La lotería tiene probabilidades casi nulas. La educación siempre da rendimiento.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Te invitan a participar en un huerto comunitario escolar de verduras y chiles con riesgo moderado.'
        : 'Te ofrecen invertir en un negocio escolar de huerto orgánico con riesgo moderado.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">GESTIÓN DEL RIESGO</span>
            <span class="w1-tag-pill is-gold">REGLA DE ORO</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.chart}</div>
            <div class="w1-showcase-caption">PROYECTO DE HUERTO ESCOLAR</div>
            <div class="w1-showcase-sub">Invierte con prudencia sin comprometer tus necesidades</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-risk1">
              <span class="w1-choice-title">Aportar una cantidad que no comprometa tus necesidades básicas</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-risk2">
              <span class="w1-choice-title">Pedir dinero prestado con intereses para invertir el doble</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-risk1').onclick = () => {
        window.showFeedback('success', '¡Regla de oro de inversión! Solo se invierte capital que no arriesgue tus necesidades.');
        setTimeout(() => window.win(9, 60), 700);
      };
      document.getElementById('btn-risk2').onclick = () => {
        window.handleIncorrect('Endeudarse para especular es muy peligroso si el negocio tiene dificultades.');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Prueba de madurez económica: ¿Esperar 1 mes para comprar algo de calidad o comprar algo desechable hoy?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          <div class="w1-top-strip">
            <span class="w1-tag-pill">PODER DE LA PACIENCIA</span>
            <span class="w1-tag-pill is-gold">CALIDAD vs. PRISA</span>
          </div>
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W1_SVG.hourglass}</div>
            <div class="w1-showcase-caption">DOMINA EL TIEMPO</div>
            <div class="w1-showcase-sub">La paciencia es el superpoder del inversionista</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-wait1">
              <span class="w1-choice-title">Esperar con paciencia y adquirir lo que durará años</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-wait2">
              <span class="w1-choice-title">Gastar ya por impaciencia aunque se rompa mañana</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-wait1').onclick = () => {
        window.showFeedback('success', '¡Has dominado el tiempo! La paciencia es el superpoder del inversionista.');
        setTimeout(() => window.win(9, 70), 700);
      };
      document.getElementById('btn-wait2').onclick = () => {
        window.handleIncorrect('La impaciencia destruye el patrimonio familiar. ¡Aprende a esperar!');
      };
    }
  }

  // --- ISLA 10: Memoria del Ahorro (Edición 3D Foil Coleccionable) ---
  function game10(area) {
    document.getElementById('game-title').innerText = 'Isla 10: Memoria del Ahorro';
    document.getElementById('game-instructions').innerText = 'Voltea las cartas doradas y une las 8 parejas de hábitos financieros saludables. ¡Logra rachas seguidas para ganar 3 estrellas!';

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());

    const DECK_STANDARD = [
      {
        id: 'ahorro', title: 'AHORRO', sub: 'Alcancía', color: '#d97706', tint: '#fef3c7',
        tip: 'Apartar una parte de tu dinero hoy construye tus sueños de mañana.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><ellipse cx="24" cy="28" rx="15" ry="11" fill="#fb923c" stroke="#9a3412" stroke-width="2.2"/><circle cx="38" cy="26" r="4" fill="#fdba74" stroke="#9a3412" stroke-width="2"/><path d="M16 17l-3-5 6 2" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/><rect x="19" y="19" width="9" height="3" rx="1.5" fill="#7c2d12"/><circle cx="24" cy="11" r="6" fill="#facc15" stroke="#b45309" stroke-width="2"/><text x="24" y="14" text-anchor="middle" font-size="8" font-weight="900" fill="#78350f">$</text><circle cx="31" cy="25" r="2" fill="#0f172a"/><path d="M15 38v4M31 38v4" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        id: 'meta', title: 'META CLARA', sub: 'Objetivo', color: '#0284c7', tint: '#e0f2fe',
        tip: 'Ponerle nombre y precio a tu meta hace que ahorrar sea mucho más fácil.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><circle cx="23" cy="26" r="15" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/><circle cx="23" cy="26" r="9.5" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/><circle cx="23" cy="26" r="4.5" fill="#ef4444"/><path d="M23 26L39 10" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><path d="M35 8l6 0 0 6-3-1-2 2-2-2 1-5z" fill="#facc15" stroke="#b45309" stroke-width="1.5"/></svg>'
      },
      {
        id: 'necesidad', title: 'NECESIDAD', sub: 'Prioridad', color: '#059669', tint: '#d1fae5',
        tip: 'Primero cubrimos lo esencial: alimentación saludable, agua y escuela.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M11 23h26l-3 15a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3l-3-15z" fill="#34d399" stroke="#065f46" stroke-width="2.2"/><path d="M17 23c0-7 14-7 14 0" stroke="#065f46" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="20" r="5" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/><circle cx="29" cy="19" r="4.5" fill="#facc15" stroke="#b45309" stroke-width="1.6"/><path d="M20 14c1-3 4-3 5-2" stroke="#15803d" stroke-width="2" stroke-linecap="round"/></svg>'
      },
      {
        id: 'presupuesto', title: 'PLAN 50/30/20', sub: 'Presupuesto', color: '#4f46e5', tint: '#e0e7ff',
        tip: 'Dividir tu dinero en necesidades, gustos y ahorro mantiene todo en equilibrio.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="16" fill="#6366f1" stroke="#312e81" stroke-width="2.2"/><path d="M24 24V8a16 16 0 0 1 16 16H24z" fill="#38bdf8" stroke="#312e81" stroke-width="2"/><path d="M24 24h16a16 16 0 0 1-11 15.2L24 24z" fill="#facc15" stroke="#312e81" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="#ffffff" stroke="#312e81" stroke-width="1.8"/></svg>'
      },
      {
        id: 'banco', title: 'BANCO SEGURO', sub: 'Resguardo', color: '#0d9488', tint: '#ccfbf1',
        tip: 'Guardar tus ahorros en un lugar seguro los protege y puede generar intereses.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><polygon points="24 7 41 17 7 17" fill="#14b8a6" stroke="#115e59" stroke-width="2.2" stroke-linejoin="round"/><rect x="11" y="19" width="5" height="15" rx="1.5" fill="#99f6e4" stroke="#115e59" stroke-width="1.8"/><rect x="21.5" y="19" width="5" height="15" rx="1.5" fill="#99f6e4" stroke="#115e59" stroke-width="1.8"/><rect x="32" y="19" width="5" height="15" rx="1.5" fill="#99f6e4" stroke="#115e59" stroke-width="1.8"/><rect x="7" y="34" width="34" height="6" rx="2" fill="#0f766e" stroke="#115e59" stroke-width="2"/><circle cx="24" cy="13" r="2.2" fill="#fef08a"/></svg>'
      },
      {
        id: 'comparar', title: 'PRECIO JUSTO', sub: 'Comparar', color: '#ea580c', tint: '#ffedd5',
        tip: 'Comparar precios y revisar calidad evita caer en ofertas falsas.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M24 10v28M14 38h20" stroke="#9a3412" stroke-width="2.8" stroke-linecap="round"/><path d="M10 17h28" stroke="#ea580c" stroke-width="2.8" stroke-linecap="round"/><path d="M12 17l-5 11h10l-5-11z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8" stroke-linejoin="round"/><path d="M36 17l-5 11h10l-5-11z" fill="#fde047" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/><circle cx="24" cy="10" r="3" fill="#facc15" stroke="#9a3412" stroke-width="1.8"/></svg>'
      },
      {
        id: 'educacion', title: 'SABIDURÍA', sub: 'Aprender', color: '#7c3aed', tint: '#ede9fe',
        tip: 'Cada concepto que aprendes hoy te protege de trampas durante toda tu vida.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M8 14c6-2 11-1 16 3 5-4 10-5 16-3v22c-6-2-11-1-16 3-5-4-10-5-16-3V14z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 17v22" stroke="#5b21b6" stroke-width="2"/><polygon points="24 5 26 10 31 10.5 27 13.5 28.2 18 24 15.4 19.8 18 21 13.5 17 10.5 22 10" fill="#facc15" stroke="#b45309" stroke-width="1.4"/></svg>'
      },
      {
        id: 'calma', title: 'DECIDIR BIEN', sub: 'Sin Impulso', color: '#e11d48', tint: '#ffe4e6',
        tip: 'Respirar y pensar con calma antes de comprar frena los gastos impulsivos.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M24 7l14 6v10c0 9.5-6 15.5-14 18-8-2.5-14-8.5-14-18V13l14-6z" fill="#fda4af" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/><path d="M17.5 24.5l4.5 4.5 9-9.5" stroke="#9f1239" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      }
    ];

    const DECK_RURAL = [
      {
        id: 'cosecha', title: 'COSECHA', sub: 'Trabajo', color: '#d97706', tint: '#fef3c7',
        tip: 'Planear la siembra y cuidar la cosecha asegura alimento e ingresos.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><ellipse cx="24" cy="24" rx="8" ry="15" fill="#facc15" stroke="#a16207" stroke-width="2.2"/><path d="M16 25c-4 3-5 10-1 14 4-2 7-6 9-10M32 25c4 3 5 10 1 14-4-2-7-6-9-10" fill="#4ade80" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/><path d="M20 16h8M19 22h10M20 28h8" stroke="#ca8a04" stroke-width="1.8" stroke-linecap="round"/></svg>'
      },
      DECK_STANDARD[0],
      DECK_STANDARD[2],
      {
        id: 'trueque', title: 'MERCADO', sub: 'Intercambio', color: '#ea580c', tint: '#ffedd5',
        tip: 'El comercio justo en la comunidad beneficia a productores y familias.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M8 20l4-10h24l4 10H8z" fill="#fb923c" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/><rect x="11" y="20" width="26" height="19" rx="2" fill="#ffedd5" stroke="#9a3412" stroke-width="2.2"/><rect x="19" y="26" width="10" height="13" rx="1.5" fill="#fdba74" stroke="#9a3412" stroke-width="1.8"/><path d="M16 10v10M24 10v10M32 10v10" stroke="#9a3412" stroke-width="1.6"/></svg>'
      },
      DECK_STANDARD[6],
      {
        id: 'semilla', title: 'SEMILLA', sub: 'Inversión', color: '#16a34a', tint: '#dcfce7',
        tip: 'Guardar para semillas y herramientas hace crecer el ingreso futuro.',
        svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M10 38h28" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/><path d="M24 38V20" stroke="#15803d" stroke-width="3" stroke-linecap="round"/><path d="M24 24c-8-1-12-6-11-12 7 0 11 4 11 12z" fill="#4ade80" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/><path d="M24 20c8-1 12-6 11-12-7 0-11 4-11 12z" fill="#22c55e" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/></svg>'
      },
      DECK_STANDARD[3],
      DECK_STANDARD[7]
    ];

    const basePairs = isRural ? DECK_RURAL : DECK_STANDARD;
    const deck = [...basePairs, ...basePairs]
      .map(item => ({ ...item, _r: Math.random() }))
      .sort((a, b) => a._r - b._r);

    let selected = [];
    let matchedPairs = 0;
    let attempts = 0;
    let combo = 0;
    let bestCombo = 0;
    let peekUsed = false;
    let isLocked = false;

    const starSvg = (id) => `
      <svg class="mem-star-svg" id="${id}" viewBox="0 0 24 24" fill="#facc15" stroke="#b45309" stroke-width="1.5">
        <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3"/>
      </svg>`;

    area.innerHTML = `
      <div class="mem-arena-shell" id="mem-arena-shell">
        <div class="mem-hud-bar">
          <div class="mem-hud-stats">
            <span class="mem-pill">Parejas <strong id="mem-pairs-count">0 / 8</strong></span>
            <span class="mem-pill">Intentos <strong id="mem-attempts">0</strong></span>
            <span class="mem-pill is-combo" id="mem-combo-pill">Racha <strong id="mem-combo-val">x0</strong></span>
          </div>
          <div class="mem-hud-right">
            <div class="mem-stars" title="Estrellas según tus intentos">
              ${starSvg('mem-star-1')}${starSvg('mem-star-2')}${starSvg('mem-star-3')}
            </div>
            <button type="button" class="mem-peek-btn" id="mem-peek-btn" title="Ilumina una pareja sin voltear (1 uso)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              <span>Pista (1)</span>
            </button>
          </div>
        </div>

        <div class="mem-progress-track" aria-hidden="true">
          <div class="mem-progress-fill" id="mem-progress-fill"></div>
        </div>

        <div id="memory-grid" class="mem-pro-grid"></div>

        <div class="mem-insight-bar" id="mem-insight-bar">
          <div class="mem-insight-avatar"><img src="assets/mascots/pig.svg" alt="Pigcoin"></div>
          <div class="mem-insight-copy">
            <span class="mem-insight-title" id="mem-insight-title">PIGCOIN · DESAFÍO DE MEMORIA</span>
            <p class="mem-insight-text" id="mem-insight-text">Elige dos cartas doradas para descubrir cada hábito financiero saludable.</p>
          </div>
        </div>
      </div>
    `;

    const shell = document.getElementById('mem-arena-shell');
    const grid = document.getElementById('memory-grid');
    const pairsEl = document.getElementById('mem-pairs-count');
    const attEl = document.getElementById('mem-attempts');
    const comboPill = document.getElementById('mem-combo-pill');
    const comboVal = document.getElementById('mem-combo-val');
    const progFill = document.getElementById('mem-progress-fill');
    const insightBar = document.getElementById('mem-insight-bar');
    const insightTitle = document.getElementById('mem-insight-title');
    const insightText = document.getElementById('mem-insight-text');
    const peekBtn = document.getElementById('mem-peek-btn');

    function spawnCardSparks(cardEl) {
      if (!shell || !cardEl) return;
      const sr = shell.getBoundingClientRect();
      const cr = cardEl.getBoundingClientRect();
      const cx = cr.left - sr.left + cr.width / 2;
      const cy = cr.top - sr.top + cr.height / 2;
      const colors = ['#fde047', '#38bdf8', '#4ade80', '#fb923c'];
      for (let s = 0; s < 8; s++) {
        const sp = document.createElement('span');
        sp.className = 'mem-spark';
        const angle = (Math.PI * 2 * s) / 8 + (Math.random() * 0.35);
        const dist = 28 + Math.random() * 26;
        sp.style.left = `${cx}px`;
        sp.style.top = `${cy}px`;
        sp.style.background = colors[s % colors.length];
        sp.style.setProperty('--sx', `${Math.round(Math.cos(angle) * dist)}px`);
        sp.style.setProperty('--sy', `${Math.round(Math.sin(angle) * dist)}px`);
        shell.appendChild(sp);
        setTimeout(() => sp.remove(), 680);
      }
    }

    function updateStars() {
      const s2 = document.getElementById('mem-star-2');
      const s3 = document.getElementById('mem-star-3');
      if (s3) s3.classList.toggle('is-dim', attempts > 13);
      if (s2) s2.classList.toggle('is-dim', attempts > 19);
    }

    function updateHud() {
      if (pairsEl) pairsEl.textContent = `${matchedPairs} / ${basePairs.length}`;
      if (attEl) attEl.textContent = String(attempts);
      if (comboVal) comboVal.textContent = `x${combo}`;
      if (comboPill) comboPill.classList.toggle('is-hot', combo >= 2);
      if (progFill) progFill.style.width = `${Math.round((matchedPairs / basePairs.length) * 100)}%`;
      updateStars();
    }

    const cardEls = [];
    deck.forEach((card, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mem-card-3d';
      btn.dataset.symbol = card.id;
      btn.style.animationDelay = `${i * 10}ms`;
      btn.setAttribute('aria-label', `Carta financiera ${i + 1}`);
      btn.innerHTML = `
        <div class="mem-card-inner">
          <div class="mem-face mem-face-back">
            <span class="mem-corner-dot tl"></span>
            <span class="mem-corner-dot tr"></span>
            <span class="mem-corner-dot bl"></span>
            <span class="mem-corner-dot br"></span>
            <div class="mem-back-crest">
              <img src="assets/mascots/pig.svg" alt="">
            </div>
            <span class="mem-back-tag">AF · PRO</span>
          </div>
          <div class="mem-face mem-face-front" style="--pair-color:${card.color};--pair-tint:${card.tint};">
            <span class="mem-match-seal" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            <div class="mem-front-icon">${card.svg}</div>
            <span class="mem-front-title">${card.title}</span>
            <span class="mem-front-sub">${card.sub}</span>
          </div>
        </div>
      `;

      btn.onclick = () => {
        if (isLocked || btn.classList.contains('matched') || btn.classList.contains('revealed') || selected.length === 2) return;

        btn.classList.remove('is-peek');
        btn.classList.add('revealed');
        selected.push({ el: btn, card });
        if (window.playTone) window.playTone(selected.length === 1 ? 560 : 680, 65);

        if (selected.length === 2) {
          isLocked = true;
          attempts++;
          const [first, second] = selected;

          if (first.card.id === second.card.id) {
            combo++;
            if (combo > bestCombo) bestCombo = combo;
            matchedPairs++;
            updateHud();
            if (window.playCorrect) window.playCorrect();

            if (insightBar && insightTitle && insightText) {
              insightBar.classList.remove('is-miss');
              insightBar.classList.add('is-matched');
              insightTitle.textContent = `¡PAREJA ${matchedPairs}/8: ${first.card.title}!${combo >= 2 ? ` · RACHA x${combo}` : ''}`;
              insightText.textContent = first.card.tip;
            }

            setTimeout(() => {
              first.el.classList.add('matched');
              second.el.classList.add('matched');
              spawnCardSparks(first.el);
              spawnCardSparks(second.el);
              selected = [];
              isLocked = false;

              if (matchedPairs === basePairs.length) {
                if (peekBtn) peekBtn.disabled = true;
                window.AF.economy?.launchConfetti?.(70);
                const bonusMsg = bestCombo >= 3 ? ` ¡Racha máxima x${bestCombo}!` : '';
                window.showFeedback('success', `¡Memorama 3D completado en ${attempts} intentos!${bonusMsg}`);
                setTimeout(() => window.win(10, 170), 950);
              }
            }, 340);
          } else {
            combo = 0;
            updateHud();
            if (window.playWrong) window.playWrong();
            if (insightBar && insightTitle && insightText) {
              insightBar.classList.remove('is-matched');
              insightBar.classList.add('is-miss');
              insightTitle.textContent = 'CASI · RECUERDA DÓNDE ESTABAN';
              insightText.textContent = `${first.card.title} y ${second.card.title} son hábitos distintos. ¡Intenta otro par!`;
            }
            setTimeout(() => {
              first.el.classList.add('is-mismatch');
              second.el.classList.add('is-mismatch');
            }, 140);
            setTimeout(() => {
              first.el.classList.remove('revealed', 'is-mismatch');
              second.el.classList.remove('revealed', 'is-mismatch');
              selected = [];
              isLocked = false;
            }, 860);
          }
        }
      };

      cardEls.push({ el: btn, card });
      grid.appendChild(btn);
    });

    if (peekBtn) {
      peekBtn.onclick = () => {
        if (peekUsed || isLocked) return;
        const unmatched = cardEls.filter(c => !c.el.classList.contains('matched') && !c.el.classList.contains('revealed'));
        if (unmatched.length < 2) return;
        const targetId = unmatched[0].card.id;
        const pair = unmatched.filter(c => c.card.id === targetId).slice(0, 2);
        if (pair.length < 2) return;

        peekUsed = true;
        peekBtn.disabled = true;
        peekBtn.innerHTML = '<span>Pista usada</span>';
        isLocked = true;
        if (window.playTone) window.playTone(780, 110);
        pair.forEach(p => p.el.classList.add('revealed', 'is-peek'));
        if (insightBar && insightTitle && insightText) {
          insightBar.classList.remove('is-miss');
          insightBar.classList.add('is-matched');
          insightTitle.textContent = `PISTA DE PIGCOIN · ${pair[0].card.title}`;
          insightText.textContent = '¡Memoriza dónde está esta pareja dorada antes de que vuelva a girarse!';
        }
        setTimeout(() => {
          pair.forEach(p => p.el.classList.remove('revealed', 'is-peek'));
          isLocked = false;
        }, 1250);
      };
    }

    updateHud();
  }

  // --- ISLA 11: Cumbre de Maestría Financiera (Mini Examen Final del Mundo 1) ---
  function game11(area) {
    if (window.AF && typeof window.AF.runWorldFinalExam === 'function') {
      window.AF.runWorldFinalExam(1, 11, 200, area);
      return;
    }
    document.getElementById('game-title').innerText = 'Isla 11: Cumbre de Maestría Financiera';
    document.getElementById('game-instructions').innerText = '¡Felicidades! Has alcanzado la cima del archipiélago financiero.';

    area.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <img src="assets/islands/island-11.svg" width="180" height="150" alt="Isla 11" style="margin-bottom:14px;">
        <h3 style="font-family:var(--font-game);color:var(--orange-accent);font-size:1.8rem;">¡Gran Graduación del Archipiélago!</h3>
        <p style="font-size:1.1rem;max-width:540px;margin:10px auto 20px;color:var(--text-muted);">
          Demostraste dominio en las 10 islas anteriores. Ahora puedes reclamar tu Diploma Oficial y desbloquear la navegación hacia nuevos horizontes marinos.
        </p>
        <button class="btn large" id="btn-claim-diploma">Reclamar Diploma Oficial 📜</button>
      </div>
    `;

    document.getElementById('btn-claim-diploma').onclick = () => {
      window.win(11, 200);
    };
  }

  const world1Games = {
    1: game1,
    2: game2,
    3: game3,
    4: game4,
    5: game5,
    6: game6,
    7: game7,
    8: game8,
    9: game9,
    10: game10,
    11: game11
  };

  window.AF.games[1] = world1Games;
  Object.keys(world1Games).forEach(k => {
    window['game' + k] = world1Games[k];
  });
})();
