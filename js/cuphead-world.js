/**
 * ==============================================================================
 * AVENTURA FINANCIERA — ISLA TINTA 16-BIT DELUXE (ESTILO CUPHEAD)
 * ==============================================================================
 * Gran Archipiélago Explorable (1720x1140) con cámara fluida HD (768x432):
 *  - Física estricta de colisión tierra/puentes (imposible caminar sobre el agua).
 *  - 7 Islas + 8.ª Isla Secreta Norte ("Castillo del Rey Deuda-Fácil", 3 fases)
 *    desbloqueable al superar los 6 distritos + Cinemática de Victoria y Copa Tinta.
 *  - Modo Cooperativo Local 2 Jugadores (Pigcoin + Michimoney o Guaucoin) con
 *    rescate mediante Parry Rosa al compañero caído (estilo Cuphead & Mugman).
 *  - Tienda completa de Guaucoin con Monedas reales del juego:
 *      · 5 Armas desbloqueables (Moneda, Abanico, Guiada, Bumerán, Láser).
 *      · 5 Amuletos ("Charms") equipables (Alcancía Extra, Dash Fantasma,
 *        Parry Magnético, Carga Rápida de Súper, Escudo de Emergencia).
 *      · Consumibles estratégicos (Tónico de Energía y Pista Financiera).
 *  - Dificultades balanceadas (MEDIA · DIFÍCIL · AVANZADA) para acción y preguntas.
 *  - Soporte completo para Control / Gamepad P1 y P2 (Xbox, PlayStation, USB).
 *  - Cero emojis en todo el mundo 16-bit (iconos vectoriales/pixel limpios).
 */

window.AF = window.AF || {};

(function() {
  // ============================================================================
  // 1. ICONOS SVG LIMPIOS (CERO EMOJIS EN TODO EL MUNDO 16-BIT)
  // ============================================================================
  const ICO = {
    back: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><polyline points="15 18 9 12 15 6"/></svg>',
    heart: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fb7185" stroke="#181425" stroke-width="2"><path d="M12 21s-7-4.5-9.5-8.5C.5 9 2.5 5 6.5 5c2.2 0 4 1.3 5.5 3 1.5-1.7 3.3-3 5.5-3 4 0 6 4 4 7.5C19 16.5 12 21 12 21z"/></svg>',
    card: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fde047" stroke="#181425" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="12" r="3" fill="#dc2626"/></svg>',
    star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#facc15" stroke="#181425" stroke-width="2"><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.5 9 9"/></svg>',
    parry: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#f472b6" stroke="#181425" stroke-width="2"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9"/></svg>',
    bolt: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fde047" stroke="#181425" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>',
    book: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fde047" stroke-width="2.4"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    shield: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    coin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#facc15" stroke="#181425" stroke-width="2"><circle cx="12" cy="12" r="9"/><rect x="10" y="7" width="4" height="10" fill="#b45309"/></svg>',
    shop: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fef08a" stroke-width="2.2"><path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><line x1="9" y1="20" x2="9" y2="13"/><line x1="15" y1="20" x2="15" y2="13"/></svg>',
    coop: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#86efac" stroke-width="2.2"><circle cx="9" cy="8" r="3.5"/><circle cx="16.5" cy="9" r="3"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 14c3 0 6 2 6 5.5"/></svg>',
    trophy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#facc15" stroke="#181425" stroke-width="2"><path d="M6 4h12v5a6 6 0 0 1-12 0V4z"/><path d="M6 6H3v3a3 3 0 0 0 3 3"/><path d="M18 6h3v3a3 3 0 0 1-3 3"/><line x1="12" y1="15" x2="12" y2="20"/><line x1="8" y1="20" x2="16" y2="20"/></svg>',
    pad: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2.2"><rect x="2" y="7" width="20" height="10" rx="5"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="16" cy="11" r="1" fill="#fde047"/><circle cx="18" cy="13" r="1" fill="#f472b6"/></svg>'
  };

  // ============================================================================
  // 2. MOTOR DE PERSONAJES Y JEFES HD PIXEL-ART (ESTILO CARICATURA 1930s + 16-BIT)
  // ============================================================================
  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function pxCircle(ctx, cx, cy, r, fill, outline) {
    const r2 = r * r;
    const ro2 = (r + 2) * (r + 2);
    for (let dy = -r - 2; dy <= r + 2; dy += 2) {
      for (let dx = -r - 2; dx <= r + 2; dx += 2) {
        const d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          ctx.fillStyle = fill;
          ctx.fillRect(Math.round(cx + dx), Math.round(cy + dy), 2, 2);
        } else if (outline && d2 <= ro2) {
          ctx.fillStyle = outline;
          ctx.fillRect(Math.round(cx + dx), Math.round(cy + dy), 2, 2);
        }
      }
    }
  }

  function drawPigcoinHD(ctx, cx, cy, frame = 0, flipX = false, flashWhite = false, pose = 'normal') {
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));
    if (flipX) ctx.scale(-1, 1);

    const bob = pose === 'charge' ? -6 : (frame % 2 === 0 ? 0 : -2);
    const legSwing = pose === 'normal' ? (frame % 2 === 0 ? 0 : 3) : 0;
    const K = '#181425';
    const pink = flashWhite ? '#ffffff' : '#fda4af';
    const pinkHi = flashWhite ? '#ffffff' : '#ffe4e6';
    const pinkShade = flashWhite ? '#ffffff' : '#f472b6';
    const snout = flashWhite ? '#ffffff' : '#fbcfe8';
    const red = flashWhite ? '#ffffff' : '#e11d48';
    const redDark = flashWhite ? '#ffffff' : '#9f1239';
    const gold = '#facc15';

    if (pose === 'charge') {
      pxCircle(ctx, 0, -10, 26 + (frame % 2) * 3, 'rgba(250,204,21,0.35)', '#fef08a');
    }

    px(ctx, -15, 18, 30, 5, 'rgba(15,23,42,0.28)');
    px(ctx, -12 - legSwing, 12, 11, 8, K);
    px(ctx, -10 - legSwing, 14, 7, 4, '#92400e');
    px(ctx, -10 - legSwing, 14, 3, 2, '#f59e0b');
    px(ctx, 2 + legSwing, 12, 11, 8, K);
    px(ctx, 4 + legSwing, 14, 7, 4, '#92400e');
    px(ctx, 4 + legSwing, 14, 3, 2, '#f59e0b');

    px(ctx, -8 - Math.floor(legSwing / 2), 6, 5, 7, K);
    px(ctx, -7 - Math.floor(legSwing / 2), 7, 3, 5, pink);
    px(ctx, 3 + Math.floor(legSwing / 2), 6, 5, 7, K);
    px(ctx, 4 + Math.floor(legSwing / 2), 7, 3, 5, pink);

    px(ctx, -13, -3 + bob, 26, 12, K);
    px(ctx, -11, -1 + bob, 22, 8, red);
    px(ctx, -11, 5 + bob, 22, 2, redDark);
    px(ctx, -3, 0 + bob, 6, 6, gold);
    px(ctx, -1, 1 + bob, 2, 4, '#fef08a');

    const armY = pose === 'ready' ? -10 : pose === 'charge' ? -8 : -2;
    px(ctx, -20, armY + bob, 9, 8, K);
    px(ctx, -18, armY + 2 + bob, 5, 4, '#ffffff');
    px(ctx, 11, (pose === 'charge' ? -10 : armY - 1) - bob, 10, 8, K);
    px(ctx, 13, (pose === 'charge' ? -8 : armY + 1) - bob, 6, 4, '#ffffff');

    px(ctx, 1, -35 + bob, 6, 11, K);
    px(ctx, 3, -33 + bob, 3, 3, red);
    px(ctx, 3, -30 + bob, 3, 3, '#ffffff');
    px(ctx, 5, -37 + bob, 8, 5, K);
    px(ctx, 6, -35 + bob, 6, 2, red);

    pxCircle(ctx, -12, -23 + bob, 5, pink, K);
    px(ctx, -13, -24 + bob, 3, 3, pinkShade);
    pxCircle(ctx, 11, -23 + bob, 5, pink, K);
    px(ctx, 10, -24 + bob, 3, 3, pinkShade);

    pxCircle(ctx, 0, -13 + bob, 14, pink, K);
    px(ctx, -8, -24 + bob, 10, 3, pinkHi);
    px(ctx, -10, -7 + bob, 20, 4, pinkShade);
    px(ctx, -4, -26 + bob, 8, 3, K);

    px(ctx, -9, -21 + bob, 8, 9, K); px(ctx, -8, -20 + bob, 6, 7, '#ffffff');
    px(ctx, -5, -18 + bob, 3, 5, K); px(ctx, -4, -17 + bob, 2, 2, '#ffffff');
    px(ctx, 2, -21 + bob, 8, 9, K);  px(ctx, 3, -20 + bob, 6, 7, '#ffffff');
    px(ctx, 5, -18 + bob, 3, 5, K);  px(ctx, 6, -17 + bob, 2, 2, '#ffffff');

    px(ctx, -12, -12 + bob, 4, 3, '#fb7185');
    px(ctx, 9, -12 + bob, 4, 3, '#fb7185');
    px(ctx, -6, -13 + bob, 13, 8, K);
    px(ctx, -4, -11 + bob, 9, 5, snout);
    px(ctx, -3, -10 + bob, 2, 3, '#be185d');
    px(ctx, 2, -10 + bob, 2, 3, '#be185d');
    px(ctx, -3, -5 + bob, 7, 2, K);

    ctx.restore();
  }

  function drawClaraHD(ctx, cx, cy, frame = 0) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -2, K = '#181425';
    px(ctx, -14, 18, 28, 5, 'rgba(15,23,42,0.28)');
    px(ctx, -14, -4 + bob, 28, 22, K); px(ctx, -12, -2 + bob, 24, 18, '#dc2626');
    px(ctx, -8, 0 + bob, 16, 15, '#fffbeb');
    px(ctx, -5, 2 + bob, 3, 12, '#ef4444'); px(ctx, 2, 2 + bob, 3, 12, '#ef4444');
    px(ctx, -12, 13 + bob, 24, 3, '#facc15');
    pxCircle(ctx, 0, -28 + bob, 6, '#78350f', K);
    px(ctx, -6, -25 + bob, 12, 3, '#ef4444');
    pxCircle(ctx, 0, -15 + bob, 12, '#fed7aa', K);
    px(ctx, -12, -24 + bob, 24, 6, '#78350f');
    px(ctx, -6, -18 + bob, 4, 5, K); px(ctx, -5, -17 + bob, 2, 2, '#ffffff');
    px(ctx, 3, -18 + bob, 4, 5, K);  px(ctx, 4, -17 + bob, 2, 2, '#ffffff');
    px(ctx, -9, -13 + bob, 3, 2, '#fb7185'); px(ctx, 7, -13 + bob, 3, 2, '#fb7185');
    px(ctx, -3, -11 + bob, 7, 2, K);
    pxCircle(ctx, 16, 1 + bob, 5, '#22c55e', K); px(ctx, 15, -6 + bob, 2, 3, '#78350f');
    ctx.restore();
  }

  function drawLucasHD(ctx, cx, cy, frame = 0) {
    // Jorge el Inventor: niño blanco, pelo negro peinado en librito, pecas cafecitas, camisa celeste + chaleco naranja
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -2, K = '#181425';
    px(ctx, -14, 18, 28, 5, 'rgba(15,23,42,0.28)');
    px(ctx, -10, 12, 8, 7, K); px(ctx, -8, 14, 4, 3, '#78350f');
    px(ctx, 2, 12, 8, 7, K);  px(ctx, 4, 14, 4, 3, '#78350f');
    px(ctx, -12, -4 + bob, 24, 18, K); px(ctx, -10, -2 + bob, 20, 14, '#0284c7');
    px(ctx, -10, -2 + bob, 6, 14, '#f97316'); px(ctx, 4, -2 + bob, 6, 14, '#f97316');
    px(ctx, -4, -2 + bob, 8, 4, '#ffffff');
    pxCircle(ctx, 0, -15 + bob, 12, '#fde6d2', K);
    // Pelo totalmente negro peinado en librito (raya central)
    px(ctx, -13, -27 + bob, 12, 11, '#090c11');
    px(ctx, 1, -27 + bob, 12, 11, '#090c11');
    px(ctx, -12, -24 + bob, 6, 8, '#090c11');
    px(ctx, 6, -24 + bob, 6, 8, '#090c11');
    px(ctx, -2, -24 + bob, 4, 3, '#fde6d2');
    // Ojos y pecas cafecitas en los cachetes
    px(ctx, -6, -16 + bob, 4, 5, K); px(ctx, -5, -15 + bob, 2, 2, '#ffffff');
    px(ctx, 3, -16 + bob, 4, 5, K);  px(ctx, 4, -15 + bob, 2, 2, '#ffffff');
    px(ctx, -9, -11 + bob, 2, 2, '#9c5b31'); px(ctx, -6, -10 + bob, 2, 2, '#8c4e27');
    px(ctx, 7, -11 + bob, 2, 2, '#9c5b31');  px(ctx, 5, -10 + bob, 2, 2, '#8c4e27');
    px(ctx, -3, -9 + bob, 7, 2, '#b91c4a');
    ctx.restore();
  }

  function drawMateoHD(ctx, cx, cy, frame = 0) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -2, K = '#181425';
    px(ctx, -14, 18, 28, 5, 'rgba(15,23,42,0.28)');
    px(ctx, -10, 12, 8, 7, K); px(ctx, 2, 12, 8, 7, K);
    px(ctx, -13, -4 + bob, 26, 18, K); px(ctx, -11, -2 + bob, 22, 14, '#1e3a8a');
    px(ctx, -4, -2 + bob, 8, 12, '#ffffff'); px(ctx, -5, -2 + bob, 10, 4, '#dc2626');
    px(ctx, 3, 5 + bob, 7, 3, '#facc15');
    pxCircle(ctx, 0, -14 + bob, 11, '#fed7aa', K);
    px(ctx, -11, -11 + bob, 22, 4, '#ffffff');
    px(ctx, -6, -18 + bob, 4, 4, K);
    px(ctx, 2, -19 + bob, 7, 7, '#facc15'); px(ctx, 3, -18 + bob, 5, 5, '#bae6fd'); px(ctx, 4, -17 + bob, 3, 3, K);
    px(ctx, -16, -24 + bob, 32, 4, K); px(ctx, -11, -38 + bob, 22, 15, K);
    px(ctx, -9, -36 + bob, 18, 11, '#1e293b'); px(ctx, -9, -27 + bob, 18, 3, '#facc15');
    ctx.restore();
  }

  function drawSofiaHD(ctx, cx, cy, frame = 0) {
    // Licenciada María Paula: piel muy blanca porcelana, pelo castaño clarito, blazer ejecutivo celeste + broche naranja
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -2, K = '#181425';
    px(ctx, -14, 18, 28, 5, 'rgba(15,23,42,0.28)');
    px(ctx, -9, 12, 7, 7, K); px(ctx, 2, 12, 7, 7, K);
    px(ctx, -12, -4 + bob, 24, 18, K); px(ctx, -10, -2 + bob, 20, 14, '#0284c7');
    px(ctx, -5, -2 + bob, 10, 7, '#ffffff');
    px(ctx, 4, 2 + bob, 4, 4, '#f97316');
    px(ctx, 11, -6 + bob, 7, 16, K); px(ctx, 13, -4 + bob, 3, 12, '#38bdf8');
    // Melena castaño clarito cayendo a los hombros
    px(ctx, -14, -25 + bob, 28, 22, '#c89766');
    px(ctx, -12, -26 + bob, 24, 6, '#e5c195');
    pxCircle(ctx, 0, -14 + bob, 11, '#fff5f0', K);
    px(ctx, -12, -23 + bob, 6, 12, '#d4a777');
    px(ctx, 6, -23 + bob, 6, 12, '#d4a777');
    px(ctx, -10, -25 + bob, 20, 5, '#d4a777');
    px(ctx, -6, -17 + bob, 4, 5, '#4e311e'); px(ctx, -5, -16 + bob, 2, 2, '#ffffff');
    px(ctx, 3, -17 + bob, 4, 5, '#4e311e');  px(ctx, 4, -16 + bob, 2, 2, '#ffffff');
    px(ctx, -3, -10 + bob, 7, 2, '#c85a76');
    ctx.restore();
  }

  function drawMichiHD(ctx, cx, cy, frame = 0, flipX = false, flashWhite = false, pose = 'normal') {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    if (flipX) ctx.scale(-1, 1);
    const bob = pose === 'charge' ? -6 : (frame % 2 === 0 ? 0 : -2), K = '#181425';
    const fur = flashWhite ? '#ffffff' : '#fb923c';
    const suit = flashWhite ? '#ffffff' : '#0284c7';
    if (pose === 'charge') pxCircle(ctx, 0, -10, 25 + (frame % 2) * 3, 'rgba(56,189,248,0.35)', '#7dd3fc');
    px(ctx, -14, 16, 28, 5, 'rgba(15,23,42,0.28)');
    px(ctx, 10, 2 + bob * 2, 8, 4, K); px(ctx, 12, 3 + bob * 2, 5, 2, fur);
    px(ctx, -12, -2 + bob, 24, 18, K); px(ctx, -10, 0 + bob, 20, 14, suit);
    px(ctx, -4, 0 + bob, 8, 12, '#ffffff'); px(ctx, -3, 2 + bob, 6, 4, '#ef4444');
    px(ctx, -13, -27 + bob, 7, 9, K); px(ctx, -11, -25 + bob, 4, 6, fur);
    px(ctx, 6, -27 + bob, 7, 9, K);   px(ctx, 7, -25 + bob, 4, 6, fur);
    pxCircle(ctx, 0, -13 + bob, 12, fur, K);
    px(ctx, -8, -11 + bob, 16, 7, flashWhite ? '#ffffff' : '#ffedd5');
    px(ctx, -9, -29 + bob, 18, 6, K); px(ctx, -7, -27 + bob, 14, 4, '#ffffff');
    px(ctx, -6, -17 + bob, 4, 5, K); px(ctx, -5, -16 + bob, 2, 2, '#ffffff');
    px(ctx, 3, -17 + bob, 4, 5, K);  px(ctx, 4, -16 + bob, 2, 2, '#ffffff');
    px(ctx, -2, -12 + bob, 4, 3, '#db2777');
    ctx.restore();
  }

  function drawCapiHD(ctx, cx, cy, frame = 0) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -2, K = '#181425';
    px(ctx, -15, 17, 30, 5, 'rgba(15,23,42,0.28)');
    px(ctx, -14, -2 + bob, 28, 19, K); px(ctx, -12, 0 + bob, 24, 15, '#7c3aed');
    px(ctx, -6, 0 + bob, 12, 13, '#b45309'); px(ctx, -3, 2 + bob, 6, 5, '#facc15');
    px(ctx, -13, -23 + bob, 6, 6, K); px(ctx, 7, -23 + bob, 6, 6, K);
    px(ctx, -13, -21 + bob, 26, 20, K); px(ctx, -11, -19 + bob, 22, 16, '#b45309');
    px(ctx, -9, -11 + bob, 18, 8, '#d97706');
    px(ctx, -7, -15 + bob, 5, 3, K); px(ctx, 3, -15 + bob, 5, 3, K);
    px(ctx, -2, -10 + bob, 5, 3, K);
    pxCircle(ctx, 0, -25 + bob, 5, '#f97316', K); px(ctx, 0, -31 + bob, 3, 3, '#22c55e');
    ctx.restore();
  }

  function drawGuaucoinHD(ctx, cx, cy, frame = 0, flipX = false, flashWhite = false, pose = 'normal') {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    if (flipX) ctx.scale(-1, 1);
    const bob = pose === 'charge' ? -6 : (frame % 2 === 0 ? 0 : -2), K = '#181425';
    const fur = flashWhite ? '#ffffff' : '#d97706';
    const ear = flashWhite ? '#ffffff' : '#92400e';
    if (pose === 'charge') pxCircle(ctx, 0, -10, 25 + (frame % 2) * 3, 'rgba(56,189,248,0.35)', '#7dd3fc');
    px(ctx, -14, 16, 28, 5, 'rgba(15,23,42,0.28)');
    px(ctx, 11, 2 + bob * 2, 7, 5, K); px(ctx, 13, 3 + bob * 2, 4, 3, fur);
    px(ctx, -12, -2 + bob, 24, 18, K); px(ctx, -10, 0 + bob, 20, 14, fur);
    px(ctx, -6, 4 + bob, 12, 9, flashWhite ? '#ffffff' : '#fde68a');
    px(ctx, -11, -3 + bob, 22, 5, '#dc2626'); px(ctx, -3, 1 + bob, 6, 5, '#facc15');
    px(ctx, -17, -18 + bob, 8, 14, K); px(ctx, -15, -16 + bob, 4, 10, ear);
    px(ctx, 9, -18 + bob, 8, 14, K);   px(ctx, 11, -16 + bob, 4, 10, ear);
    pxCircle(ctx, 0, -13 + bob, 12, fur, K);
    px(ctx, -7, -12 + bob, 14, 9, flashWhite ? '#ffffff' : '#fde68a');
    px(ctx, -6, -18 + bob, 4, 5, K); px(ctx, -5, -17 + bob, 2, 2, '#ffffff');
    px(ctx, 3, -18 + bob, 4, 5, K);  px(ctx, 4, -17 + bob, 2, 2, '#ffffff');
    px(ctx, -3, -12 + bob, 6, 4, K); px(ctx, -2, -7 + bob, 5, 2, '#ef4444');
    ctx.restore();
  }

  // Fantasma Rosa del compañero caído (estilo Cuphead & Mugman: haz Parry Rosa para revivirlo!)
  function drawPartnerGhostHD(ctx, cx, cy, tick = 0, label = 'P2') {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const pulse = (tick % 16 < 8) ? 3 : 0;
    pxCircle(ctx, 0, -4, 24 + pulse, 'rgba(244,114,182,0.34)', '#fdf2f8');
    pxCircle(ctx, 0, -6, 15, '#f472b6', '#181425');
    px(ctx, -12, 4, 24, 10, '#f472b6');
    px(ctx, -12, 12, 6, 5, '#ec4899'); px(ctx, -3, 14, 6, 5, '#ec4899'); px(ctx, 6, 12, 6, 5, '#ec4899');
    // Halo dorado + alitas
    px(ctx, -9, -26, 18, 4, '#fde047');
    px(ctx, -24, -10 + (pulse ? -2 : 2), 10, 6, '#ffffff');
    px(ctx, 14, -10 + (pulse ? -2 : 2), 10, 6, '#ffffff');
    // Ojos tiernos
    px(ctx, -6, -11, 4, 5, '#181425'); px(ctx, 3, -11, 4, 5, '#181425');
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 9px monospace';
    ctx.fillText(`PARRY ${label}!`, -24, -32);
    ctx.restore();
  }

  function drawBiplaneHD(ctx, cx, cy, frame = 0, mini = false, isP2 = false) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    if (mini) ctx.scale(0.68, 0.68);
    const K = '#181425';
    const bodyCol = isP2 ? '#0284c7' : '#e11d48';
    const wingCol = isP2 ? '#0369a1' : '#dc2626';
    const pilotCol = isP2 ? '#fb923c' : '#fda4af';
    px(ctx, -14, -22, 30, 8, K); px(ctx, -12, -20, 26, 4, wingCol); px(ctx, -8, -19, 18, 2, '#facc15');
    pxCircle(ctx, -2, -10, 9, pilotCol, K);
    px(ctx, 1, -13, 3, 4, K); px(ctx, 2, -12, 1, 2, '#ffffff');
    px(ctx, -5, -24, 4, 7, bodyCol);
    px(ctx, -26, -6, 52, 16, K); px(ctx, -24, -4, 48, 12, bodyCol); px(ctx, -22, 1, 44, 4, '#facc15');
    px(ctx, -28, -12, 10, 12, K); px(ctx, -26, -10, 6, 8, '#facc15');
    px(ctx, -10, 8, 26, 7, K); px(ctx, -8, 10, 22, 3, '#1e293b'); px(ctx, 4, 15, 6, 6, K);
    px(ctx, 26, frame % 2 === 0 ? -14 : -9, 5, frame % 2 === 0 ? 30 : 20, K);
    px(ctx, 27, frame % 2 === 0 ? -12 : -7, 3, frame % 2 === 0 ? 26 : 16, '#e2e8f0');
    ctx.restore();
  }

  function drawGangaTronHD(ctx, cx, cy, frame = 0, phase2 = false, hurt = false) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -4, K = '#181425';
    px(ctx, -32, 42, 64, 8, 'rgba(15,23,42,0.32)');
    px(ctx, -22, 26, 14, 18, K); px(ctx, -20, 28, 10, 14, '#4c1d95');
    px(ctx, 8, 26, 14, 18, K);   px(ctx, 10, 28, 10, 14, '#4c1d95');
    px(ctx, -30, -2 + bob, 60, 32, K); px(ctx, -27, 1 + bob, 54, 26, hurt ? '#ffffff' : '#facc15');
    px(ctx, -18, 6 + bob, 36, 16, hurt ? '#ffffff' : '#10b981');
    pxCircle(ctx, -38, 6 + bob * 1.5, 9, '#ffffff', K);
    pxCircle(ctx, 38, 6 - bob * 1.5, 9, '#ffffff', K);
    pxCircle(ctx, 0, -24 + bob, 26, hurt ? '#ffffff' : (phase2 ? '#f97316' : '#dc2626'), K);
    px(ctx, -18, -36 + bob, 14, 14, K); px(ctx, -16, -34 + bob, 10, 10, '#ffffff'); px(ctx, -12, -31 + bob, 5, 6, K);
    px(ctx, 4, -36 + bob, 14, 14, K);   px(ctx, 6, -34 + bob, 10, 10, '#ffffff');   px(ctx, 8, -31 + bob, 5, 6, K);
    px(ctx, -18, -18 + bob, 36, 12, K); px(ctx, -15, -16 + bob, 30, 8, '#ffffff');
    px(ctx, -9, -16 + bob, 2, 8, K); px(ctx, -1, -16 + bob, 2, 8, K); px(ctx, 7, -16 + bob, 2, 8, K);
    px(ctx, -30, -48 + bob, 60, 7, K); px(ctx, -20, -74 + bob, 40, 28, K);
    px(ctx, -17, -71 + bob, 34, 22, hurt ? '#ffffff' : (phase2 ? '#b91c1c' : '#6d28d9'));
    px(ctx, -17, -54 + bob, 34, 5, '#facc15');
    ctx.restore();
  }

  function drawBlimpHD(ctx, cx, cy, frame = 0, hurt = false) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const K = '#181425';
    px(ctx, 26, -24, 20, 48, K); px(ctx, 28, -21, 15, 42, hurt ? '#ffffff' : '#dc2626');
    px(ctx, 46, frame % 2 === 0 ? -18 : -10, 6, frame % 2 === 0 ? 36 : 20, '#fde047');
    px(ctx, -44, -28, 78, 56, K); px(ctx, -40, -24, 70, 48, hurt ? '#ffffff' : '#6d28d9');
    px(ctx, -40, 10, 70, 14, hurt ? '#ffffff' : '#4c1d95'); px(ctx, -38, -22, 66, 6, hurt ? '#ffffff' : '#facc15');
    px(ctx, -32, -12, 14, 14, K); px(ctx, -30, -10, 10, 10, '#ffffff'); px(ctx, -28, -7, 5, 6, K);
    px(ctx, -12, -12, 14, 14, K); px(ctx, -10, -10, 10, 10, '#ffffff'); px(ctx, -8, -7, 5, 6, K);
    px(ctx, -30, 6, 30, 10, K); px(ctx, -28, 8, 26, 6, '#ffffff');
    px(ctx, -18, 28, 36, 16, K); px(ctx, -15, 30, 30, 11, hurt ? '#ffffff' : '#b91c1c');
    ctx.restore();
  }

  function drawPhishOctoHD(ctx, cx, cy, frame = 0, phase2 = false, hurt = false) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -5, K = '#181425';
    const body = hurt ? '#ffffff' : (phase2 ? '#be123c' : '#7e22ce');
    [-34, -14, 8, 28].forEach((ox, i) => {
      const sway = Math.round(Math.sin(frame * 1.5 + i) * 5);
      px(ctx, ox + sway, 16, 12, 26, K);
      px(ctx, ox + sway + 2, 18, 8, 22, body);
      px(ctx, ox + sway + 3, 28, 4, 4, '#22d3ee');
    });
    pxCircle(ctx, 0, -10 + bob, 30, body, K);
    px(ctx, -16, -46 + bob, 32, 10, K); px(ctx, -13, -44 + bob, 26, 6, '#facc15');
    px(ctx, -22, -20 + bob, 44, 14, K);
    px(ctx, -19, -17 + bob, 38, 8, hurt ? '#ffffff' : '#22d3ee');
    px(ctx, -13, -15 + bob, 6, 5, K); px(ctx, 7, -15 + bob, 6, 5, K);
    px(ctx, -14, 0 + bob, 28, 9, K); px(ctx, -11, 2 + bob, 22, 5, '#ffffff');
    ctx.restore();
  }

  function drawInflatoHD(ctx, cx, cy, frame = 0, phase2 = false, hurt = false) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -6, K = '#181425';
    const robe = hurt ? '#ffffff' : (phase2 ? '#b91c1c' : '#0f766e');
    px(ctx, -34, -4 + bob, 68, 44, K);
    px(ctx, -30, 0 + bob, 60, 36, robe);
    px(ctx, -12, 0 + bob, 24, 34, hurt ? '#ffffff' : '#facc15');
    pxCircle(ctx, -40, 2 + bob, 9, '#ffffff', K);
    pxCircle(ctx, 40, 2 - bob, 9, '#ffffff', K);
    pxCircle(ctx, -42, -22 + bob, 11, '#ef4444', K);
    pxCircle(ctx, 42, -22 - bob, 11, '#f472b6', K);
    pxCircle(ctx, 0, -24 + bob, 24, hurt ? '#ffffff' : '#fde047', K);
    px(ctx, -16, -34 + bob, 12, 12, K); px(ctx, -14, -32 + bob, 8, 8, '#ffffff'); px(ctx, -11, -30 + bob, 4, 5, K);
    px(ctx, 4, -34 + bob, 12, 12, K);   px(ctx, 6, -32 + bob, 8, 8, '#ffffff');   px(ctx, 8, -30 + bob, 4, 5, K);
    px(ctx, -14, -18 + bob, 28, 9, K);  px(ctx, -11, -16 + bob, 22, 5, '#dc2626');
    px(ctx, -22, -52 + bob, 44, 14, K); px(ctx, -19, -49 + bob, 38, 9, '#7c3aed');
    pxCircle(ctx, 0, -48 + bob, 5, '#ef4444', K);
    ctx.restore();
  }

  // JEFE FINAL SECRETO (3 FASES): REY DEUDA-FÁCIL (Monarca -> Trono Oscuro -> Dragón de Tinta Dorada!)
  function drawKingDebtHD(ctx, cx, cy, frame = 0, stagePhase = 1, hurt = false) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = frame % 2 === 0 ? 0 : -6, K = '#181425';

    if (stagePhase === 3) {
      // FASE 3: DRAGÓN DE TINTA DORADA (alas batientes + cuernos reales + llamas)
      const flap = frame % 2 === 0 ? -14 : 10;
      px(ctx, -64, -22 + flap, 36, 26, K); px(ctx, -60, -18 + flap, 28, 18, hurt ? '#ffffff' : '#dc2626');
      px(ctx, 28, -22 + flap, 36, 26, K);  px(ctx, 32, -18 + flap, 28, 18, hurt ? '#ffffff' : '#dc2626');
      px(ctx, -36, -12 + bob, 72, 54, K);  px(ctx, -32, -8 + bob, 64, 46, hurt ? '#ffffff' : '#b91c1c');
      px(ctx, -18, 2 + bob, 36, 34, hurt ? '#ffffff' : '#facc15');
      pxCircle(ctx, 0, -26 + bob, 28, hurt ? '#ffffff' : '#eab308', K);
      // Cuernos + corona
      px(ctx, -26, -58 + bob, 12, 22, K); px(ctx, -24, -56 + bob, 8, 16, '#fef08a');
      px(ctx, 14, -58 + bob, 12, 22, K);  px(ctx, 16, -56 + bob, 8, 16, '#fef08a');
      px(ctx, -14, -62 + bob, 28, 14, K); px(ctx, -11, -59 + bob, 22, 9, '#facc15');
      // Ojos ardientes
      px(ctx, -18, -36 + bob, 14, 12, K); px(ctx, -15, -34 + bob, 8, 8, '#fef08a'); px(ctx, -13, -32 + bob, 4, 4, '#dc2626');
      px(ctx, 4, -36 + bob, 14, 12, K);   px(ctx, 7, -34 + bob, 8, 8, '#fef08a');   px(ctx, 9, -32 + bob, 4, 4, '#dc2626');
      px(ctx, -18, -16 + bob, 36, 12, K); px(ctx, -14, -14 + bob, 28, 8, '#ffffff');
    } else if (stagePhase === 2) {
      // FASE 2: TRONO DEL INTERÉS OSCURO (aura violeta giratoria + trono mecánico)
      pxCircle(ctx, 0, -6 + bob, 48 + (frame % 2) * 3, 'rgba(168,85,247,0.32)', '#fde047');
      px(ctx, -42, -16 + bob, 84, 62, K); px(ctx, -38, -12 + bob, 76, 54, hurt ? '#ffffff' : '#4c1d95');
      px(ctx, -34, -8 + bob, 68, 10, '#facc15');
      pxCircle(ctx, 0, -24 + bob, 24, hurt ? '#ffffff' : '#f8fafc', K);
      px(ctx, -18, -56 + bob, 36, 18, K); px(ctx, -15, -53 + bob, 30, 12, '#facc15');
      px(ctx, -14, -32 + bob, 12, 12, K); px(ctx, -12, -30 + bob, 8, 8, '#a855f7');
      px(ctx, 2, -32 + bob, 12, 12, K);   px(ctx, 4, -30 + bob, 8, 8, '#a855f7');
      px(ctx, -14, -15 + bob, 28, 9, K);  px(ctx, -11, -13 + bob, 22, 5, '#fde047');
    } else {
      // FASE 1: REY DEUDA-FÁCIL (Capa real carmesí + corona dorada + cetro moneda)
      px(ctx, -38, -2 + bob, 76, 48, K); px(ctx, -34, 2 + bob, 68, 40, hurt ? '#ffffff' : '#991b1b');
      px(ctx, -20, 2 + bob, 40, 38, hurt ? '#ffffff' : '#1e293b');
      px(ctx, -6, 6 + bob, 12, 32, '#facc15');
      // Cetro real
      px(ctx, -46, -24 + bob, 8, 62, K); px(ctx, -44, -22 + bob, 4, 58, '#facc15');
      pxCircle(ctx, -42, -30 + bob, 10, '#f472b6', K);
      // Cabeza tarjeta dorada + corona real
      pxCircle(ctx, 0, -24 + bob, 26, hurt ? '#ffffff' : '#fef3c7', K);
      px(ctx, -20, -60 + bob, 40, 20, K); px(ctx, -17, -57 + bob, 34, 14, '#facc15');
      px(ctx, -14, -54 + bob, 6, 6, '#dc2626'); px(ctx, -3, -54 + bob, 6, 6, '#38bdf8'); px(ctx, 8, -54 + bob, 6, 6, '#22c55e');
      // Ojos + monóculo + bigote real
      px(ctx, -16, -34 + bob, 12, 12, K); px(ctx, -14, -32 + bob, 8, 8, '#ffffff'); px(ctx, -11, -30 + bob, 4, 5, K);
      px(ctx, 4, -34 + bob, 13, 13, '#facc15'); px(ctx, 6, -32 + bob, 9, 9, '#bae6fd'); px(ctx, 9, -30 + bob, 4, 5, K);
      px(ctx, -18, -16 + bob, 36, 7, K);
      px(ctx, -12, -10 + bob, 24, 7, '#ffffff');
    }
    ctx.restore();
  }

  // Copa Tinta 16-Bit exclusiva en Canvas pixelado
  function drawInkCupTrophyHD(ctx, cx, cy, tick = 0) {
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy));
    const bob = Math.round(Math.sin(tick * 0.12) * 5);
    const K = '#181425';
    pxCircle(ctx, 0, -4 + bob, 36 + (tick % 12 < 6 ? 3 : 0), 'rgba(250,204,21,0.28)', '#fef08a');
    // Asas
    px(ctx, -30, -18 + bob, 14, 22, K); px(ctx, -26, -14 + bob, 8, 14, '#facc15');
    px(ctx, 16, -18 + bob, 14, 22, K);  px(ctx, 18, -14 + bob, 8, 14, '#facc15');
    // Copa dorada
    px(ctx, -20, -24 + bob, 40, 32, K); px(ctx, -16, -20 + bob, 32, 24, '#facc15');
    px(ctx, -12, -18 + bob, 8, 18, '#fef08a');
    px(ctx, 6, -18 + bob, 8, 18, '#d97706');
    // Estrella central
    pxCircle(ctx, 0, -8 + bob, 6, '#dc2626', K);
    // Pedestal
    px(ctx, -8, 8 + bob, 16, 12, K); px(ctx, -5, 8 + bob, 10, 10, '#eab308');
    px(ctx, -22, 18 + bob, 44, 12, K); px(ctx, -18, 21 + bob, 36, 6, '#78350f');
    ctx.restore();
  }

  // ============================================================================
  // 3. DIFICULTADES REBALANCEADAS (MEDIA JUSTA · DIFÍCIL · AVANZADA)
  // ============================================================================
  const DIFFICULTIES = {
    media: {
      id: 'media',
      label: 'MEDIA',
      badgeColor: '#16a34a',
      playerHp: 5,
      bossHpMult: 0.68,
      speedMult: 0.72,
      fireDelayMult: 1.48,
      invulnFrames: 104,
      rewardMult: 1.0,
      maxGrade: 'A+',
      desc: '5 corazones, disparos más lentos y espaciados, invulnerabilidad larga y preguntas base.'
    },
    dificil: {
      id: 'dificil',
      label: 'DIFÍCIL',
      badgeColor: '#ea580c',
      playerHp: 4,
      bossHpMult: 0.95,
      speedMult: 0.95,
      fireDelayMult: 1.08,
      invulnFrames: 82,
      rewardMult: 1.4,
      maxGrade: 'S',
      desc: '4 corazones, ataques retadores con ráfagas en fase 2 y problemas financieros de 2 pasos.'
    },
    avanzada: {
      id: 'avanzada',
      label: 'AVANZADA',
      badgeColor: '#dc2626',
      playerHp: 3,
      bossHpMult: 1.25,
      speedMult: 1.18,
      fireDelayMult: 0.82,
      invulnFrames: 68,
      rewardMult: 1.85,
      maxGrade: 'S+',
      desc: 'Modo Experto estilo Cuphead: 3 corazones, ráfagas triples veloces y preguntas estratégicas.'
    }
  };

  // ============================================================================
  // 4. TIENDA REAL DE GUAUCOIN: 5 ARMAS, 5 AMULETOS ("CHARMS") Y CONSUMIBLES
  // ============================================================================
  const WEAPONS = {
    coin:      { id: 'coin',      name: 'Moneda Veloz',    price: 0,   color: '#facc15', desc: 'Disparo clásico veloz y preciso en línea recta.' },
    spread:    { id: 'spread',    name: 'Triple Abanico',  price: 60,  color: '#4ade80', desc: 'Dispara 3 monedas en abanico de gran poder cercano.' },
    chaser:    { id: 'chaser',    name: 'Estrella Guiada', price: 80,  color: '#38bdf8', desc: 'Proyectiles que persiguen automáticamente al jefe o enemigos.' },
    boomerang: { id: 'boomerang', name: 'Bumerán Dorado',  price: 110, color: '#fb923c', desc: 'Avanza con fuerza y regresa golpeando doble a los villanos.' },
    laser:     { id: 'laser',     name: 'Rayo de Ahorro',  price: 140, color: '#c084fc', desc: 'Haz de luz penetrante súper rápido que atraviesa enemigos.' }
  };

  const CHARMS = {
    extra_hp:         { id: 'extra_hp',         name: 'Alcancía Extra',       price: 75,  color: '#fb7185', desc: 'Inicias cada combate con +1 HP adicional permanente (ambos jugadores en 2P).' },
    smoke_dash:       { id: 'smoke_dash',       name: 'Dash Fantasma',        price: 90,  color: '#94a3b8', desc: 'Tu Dash se vuelve invisible, atraviesa ataques sin daño y llega más lejos.' },
    magnet_parry:     { id: 'magnet_parry',     name: 'Parry Magnético',      price: 95,  color: '#f472b6', desc: 'Rango de Parry +55% y hace Parry automático al saltar cerca de orbes rosas.' },
    fast_super:       { id: 'fast_super',       name: 'Carga Rápida Súper',   price: 100, color: '#fde047', desc: 'Empiezas con 1 Carta lista y cargas tus Súper Ataques un 60% más rápido.' },
    emergency_shield: { id: 'emergency_shield', name: 'Escudo de Emergencia', price: 120, color: '#38bdf8', desc: 'Absorbe automáticamente el primer golpe de cada reto sin perder vida.' }
  };

  const SHOP_ITEMS = {
    tonic: { id: 'tonic', name: 'Tónico de Energía', price: 40, color: '#22c55e', desc: 'Consumible: úsalo en un Contrato para comenzar con +1 HP extra.' },
    hint:  { id: 'hint',  name: 'Pista Financiera',  price: 35, color: '#38bdf8', desc: 'Consumible: elimina 1 opción incorrecta en el Golpe de Sabiduría.' }
  };

  function ensureCupState() {
    const state = window.AF.gameState;
    if (!state) {
      return {
        grades: {}, weapon: 'coin', ownedWeapons: ['coin'],
        charm: null, ownedCharms: [], items: { tonic: 0, hint: 0 },
        coopEnabled: false, p2Char: 'michi', kingDefeated: false, totalParries: 0
      };
    }
    if (!state.cupheadWorld || typeof state.cupheadWorld !== 'object') {
      state.cupheadWorld = {};
    }
    const cw = state.cupheadWorld;
    if (!cw.grades || typeof cw.grades !== 'object') cw.grades = {};
    if (!cw.weapon || !WEAPONS[cw.weapon]) cw.weapon = 'coin';
    if (!Array.isArray(cw.ownedWeapons)) cw.ownedWeapons = ['coin'];
    if (!cw.ownedWeapons.includes('coin')) cw.ownedWeapons.unshift('coin');
    if (!cw.ownedWeapons.includes(cw.weapon)) cw.ownedWeapons.push(cw.weapon);
    if (!Array.isArray(cw.ownedCharms)) cw.ownedCharms = [];
    if (cw.charm && !CHARMS[cw.charm]) cw.charm = null;
    if (!cw.items || typeof cw.items !== 'object') cw.items = { tonic: 0, hint: 0 };
    if (typeof cw.items.tonic !== 'number') cw.items.tonic = 0;
    if (typeof cw.items.hint !== 'number') cw.items.hint = 0;
    if (typeof cw.coopEnabled !== 'boolean') cw.coopEnabled = false;
    if (cw.p2Char !== 'michi' && cw.p2Char !== 'guau') cw.p2Char = 'michi';
    if (typeof cw.kingDefeated !== 'boolean') cw.kingDefeated = false;
    if (typeof cw.totalParries !== 'number') cw.totalParries = 0;
    return cw;
  }

  function getMainDistrictIds() {
    return ['clara_boss', 'lucas_plane', 'mateo_parry', 'michi_harbor', 'sofia_run', 'capi_theater'];
  }

  function isKingUnlocked(cw) {
    return getMainDistrictIds().every(id => Boolean(cw.grades[id]));
  }

  // ============================================================================
  // 5. GEOMETRÍA DEL GRAN ARCHIPIÉLAGO (1720x1140) — 8 ISLAS + 7 PUENTES EXACTOS
  // ============================================================================
  const WORLD_W = 1720;
  const WORLD_H = 1140;
  const VIEW_W = 768;
  const VIEW_H = 432;

  const ISLAND_ZONES = [
    { id: 'secret', x: 720,  y: 40,  w: 280, h: 170, theme: 'castle', secretOnly: true },
    { id: 'nw',     x: 370,  y: 235, w: 345, h: 190, theme: 'airfield' },
    { id: 'ne',     x: 1005, y: 235, w: 345, h: 190, theme: 'bank' },
    { id: 'center', x: 640,  y: 520, w: 440, h: 250, theme: 'plaza' },
    { id: 'west',   x: 130,  y: 520, w: 360, h: 250, theme: 'market' },
    { id: 'east',   x: 1230, y: 520, w: 360, h: 250, theme: 'theater' },
    { id: 'sw',     x: 420,  y: 865, w: 340, h: 190, theme: 'harbor' },
    { id: 'se',     x: 960,  y: 865, w: 340, h: 190, theme: 'metro' }
  ];

  const BRIDGE_ZONES = [
    { x: 466,  y: 626, w: 196, h: 48,  horiz: true },  // Oeste <-> Centro
    { x: 1058, y: 626, w: 196, h: 48,  horiz: true },  // Centro <-> Este
    { x: 654,  y: 402, w: 46,  h: 142, horiz: false }, // Noroeste <-> Centro
    { x: 1020, y: 402, w: 46,  h: 142, horiz: false }, // Noreste <-> Centro
    { x: 668,  y: 746, w: 48,  h: 144, horiz: false }, // Centro <-> Suroeste
    { x: 1004, y: 746, w: 48,  h: 144, horiz: false }, // Centro <-> Sureste
    { x: 836,  y: 186, w: 48,  h: 358, horiz: false, secretOnly: true } // Puente Dorado -> Rey Deuda-Fácil
  ];

  function isWalkable(x, y) {
    const unlocked = isKingUnlocked(ensureCupState());
    const pad = 14;
    for (const isl of ISLAND_ZONES) {
      if (isl.secretOnly && !unlocked) continue;
      if (x >= isl.x + pad && x <= isl.x + isl.w - pad && y >= isl.y + pad && y <= isl.y + isl.h - pad) {
        return true;
      }
    }
    for (const br of BRIDGE_ZONES) {
      if (br.secretOnly && !unlocked) continue;
      if (x >= br.x + 2 && x <= br.x + br.w - 2 && y >= br.y + 2 && y <= br.y + br.h - 2) {
        return true;
      }
    }
    return false;
  }

  function getIslandId(x, y) {
    for (const isl of ISLAND_ZONES) {
      if (x >= isl.x && x <= isl.x + isl.w && y >= isl.y && y <= isl.y + isl.h) return isl.id;
    }
    return 'bridge';
  }

  function buildBridgeWaypoints(fromX, fromY, toX, toY) {
    const fromIsl = getIslandId(fromX, fromY);
    const toIsl = getIslandId(toX, toY);
    if (fromIsl === toIsl && fromIsl !== 'bridge') return [{ x: toX, y: toY }];
    const bridgeEntry = {
      west:   [{ x: 472, y: 650 }, { x: 658, y: 650 }],
      east:   [{ x: 1248, y: 650 }, { x: 1062, y: 650 }],
      nw:     [{ x: 677, y: 406 }, { x: 677, y: 540 }],
      ne:     [{ x: 1043, y: 406 }, { x: 1043, y: 540 }],
      sw:     [{ x: 692, y: 882 }, { x: 692, y: 752 }],
      se:     [{ x: 1028, y: 882 }, { x: 1028, y: 752 }],
      secret: [{ x: 860, y: 192 }, { x: 860, y: 540 }]
    };
    const pts = [];
    if (bridgeEntry[fromIsl]) pts.push(bridgeEntry[fromIsl][0], bridgeEntry[fromIsl][1]);
    if (bridgeEntry[toIsl]) pts.push(bridgeEntry[toIsl][1], bridgeEntry[toIsl][0]);
    pts.push({ x: toX, y: toY });
    return pts;
  }

  // ============================================================================
  // 6. LOS 6 DISTRITOS + JEFE FINAL SECRETO + TIENDA DE GUAUCOIN
  // ============================================================================
  const OVERWORLD_SPOTS = [
    {
      id: 'clara_boss',
      kind: 'boss_ground',
      x: 310, y: 665,
      npcName: 'Doña Clara',
      stageTitle: 'Feria de Ganga-Tron',
      shortTag: 'MERCADO',
      skillTag: 'PRECIO UNITARIO Y OFERTAS FALSAS',
      takeaway: 'Comparar el precio por kilo o pieza y comprobar el cambio exacto te protege siempre de falsas promociones.',
      color: '#dc2626',
      quote: 'El Señor Ganga-Tron infla etiquetas para fingir descuentos. Usa Parry Rosa y tu Sabiduría para vencerlo.',
      drawNpc: drawClaraHD,
      wisdomBank: {
        media: [
          { q: 'Pagas una compra de $65 con un billete de $100. ¿Cuánto cambio exacto debes revisar?', opts: ['$35 exactos', '$45 exactos', '$25 exactos'], correct: 0 },
          { q: 'Un cuaderno costaba $30 ayer y hoy dice "$60 con 50% OFF = $30". ¿Es una rebaja real?', opts: ['No, inflaron el precio original para engañar', 'Sí, ahorraste $30 reales', 'Sí, es el doble de barato'], correct: 0 }
        ],
        dificil: [
          { q: 'Puesto A vende 2 kg de arroz en $46 y Puesto B vende 3 kg en $63. ¿Dónde sale más barato el kilo?', opts: ['Puesto B ($21/kg vs $23/kg)', 'Puesto A ($23/kg)', 'Cuestan exactamente lo mismo por kilo'], correct: 0 },
          { q: 'Compras 3 libretas de $24 y 2 lápices de $8 con $100. ¿Cuánto cambio recibes?', opts: ['$12 ($72 + $16 = $88; $100 - $88)', '$22 de cambio', '$8 de cambio'], correct: 0 }
        ],
        avanzada: [
          { q: 'Una mochila de $240 tiene 25% de descuento en Tienda A, y en Tienda B cuesta $175 sin descuento. ¿Cuál conviene y por cuánto?', opts: ['Tienda B ahorra $5 ($240 - 25% = $180 vs $175)', 'Tienda A ahorra $25', 'Ambas quedan en $180'], correct: 0 },
          { q: 'Paquete A trae 500 g en $28. Paquete B trae 1.25 kg (1250 g) en $65. ¿Cuál ofrece mejor precio por cada 250 g?', opts: ['Paquete B ($13 por 250 g vs $14 en Paquete A)', 'Paquete A ($14 por 250 g)', 'Rinden exactamente igual'], correct: 0 }
        ]
      }
    },
    {
      id: 'lucas_plane',
      kind: 'plane_boss',
      x: 540, y: 355,
      npcName: 'Jorge el Inventor',
      stageTitle: 'Vuelo del Ahorro',
      shortTag: 'AERÓDROMO',
      skillTag: 'COSTOS, GANANCIA NETA Y DEUDAS',
      takeaway: 'Un negocio sano siempre resta costos a sus ingresos para conocer la utilidad neta y evita intereses abusivos.',
      color: '#0284c7',
      quote: 'Pilota el Biplano Rojo entre las nubes, esquiva gastos hormiga alados y derriba al Dirigible Deuda.',
      drawNpc: drawLucasHD,
      wisdomBank: {
        media: [
          { q: 'Vendiste $100 en aguas frescas y gastaste $40 en insumos. ¿Cuál es tu ganancia neta?', opts: ['$60 de ganancia real', '$100 completos', '$140 de ganancia'], correct: 0 },
          { q: 'Si producir cada galleta cuesta $8, ¿qué sucede si la vendes a $6?', opts: ['Pierdes $2 en cada venta y el negocio quiebra', 'Ganas $14 por galleta', 'Recuperas el doble'], correct: 0 }
        ],
        dificil: [
          { q: 'Vendes 14 limonadas a $12 cada una. Si gastaste $58 en limones y vasos más $30 de mesa, ¿cuál es tu utilidad limpia?', opts: ['$80 ($168 ingresos - $88 costos)', '$110 de utilidad', '$50 de utilidad'], correct: 0 },
          { q: 'Pides $200 prestados con 15% de interés mensual. ¿Cuánto dinero de más pagarías por 1 mes de interés?', opts: ['$30 extra (total $230)', '$15 extra (total $215)', '$60 extra (total $260)'], correct: 0 }
        ],
        avanzada: [
          { q: 'Tienes $60 de costos fijos diarios y cada cuaderno artesanal te deja $15 de margen. ¿Cuántos debes vender al día para alcanzar tu punto de equilibrio?', opts: ['4 cuadernos exactos ($60 / $15)', '6 cuadernos', '2 cuadernos'], correct: 0 },
          { q: 'Tu taller ganó $240 netos este mes. Decides reinvertir el 40% en herramientas y ahorrar el resto. ¿Cuánto reinviertes?', opts: ['$96 para herramientas y $144 al ahorro', '$40 para herramientas y $200 al ahorro', '$120 para herramientas'], correct: 0 }
        ]
      }
    },
    {
      id: 'mateo_parry',
      kind: 'parry_vault',
      x: 1180, y: 355,
      npcName: 'Don Mateo',
      stageTitle: 'Bóveda del Interés',
      shortTag: 'BANCO',
      skillTag: 'INTERÉS COMPUESTO Y EMERGENCIAS',
      takeaway: 'El interés compuesto multiplica tus ahorros sobre sus propias ganancias, y el Fondo de Emergencia evita deudas.',
      color: '#db2777',
      quote: 'Salta y pulsa ESPACIO sobre las chispas rosas de Interés Compuesto para multiplicar la bóveda mientras esquivas imprevistos.',
      drawNpc: drawMateoHD,
      wisdomBank: {
        media: [
          { q: '¿Para qué sirve principalmente un Fondo de Emergencia?', opts: ['Cubrir imprevistos urgentes sin pedir préstamos caros', 'Comprar dulces cada tarde', 'Apostar en rifas'], correct: 0 },
          { q: 'Si guardas $100 al 10% anual, ¿cuánto dinero tendrás al completar el primer año?', opts: ['$110 ($100 + $10 de interés)', '$90', '$100 exactos'], correct: 0 }
        ],
        dificil: [
          { q: 'Depositas $100 al 10% anual con INTERÉS COMPUESTO. Año 1 = $110. ¿Cuánto tendrás al finalizar el Año 2?', opts: ['$121 ($110 + 10% de $110 = $11)', '$120 (interés simple)', '$115'], correct: 0 },
          { q: 'Con ingresos semanales de $150 aplicando la regla 50 / 30 / 20, ¿cuánto corresponde al 20% de ahorro?', opts: ['$30 para ahorro', '$15 para ahorro', '$45 para ahorro'], correct: 0 }
        ],
        avanzada: [
          { q: 'Si tu Fondo de Emergencia meta equivale a 3 meses de gastos esenciales ($450/mes) y hoy tienes $550, ¿cuánto te falta reunir?', opts: ['$800 ($1,350 meta - $550 actuales)', '$450 restantes', '$900 restantes'], correct: 0 },
          { q: '¿Por qué un ahorro de $200 al 10% compuesto durante 3 años supera al interés simple ($260)?', opts: ['Porque cada año el 10% se calcula sobre un saldo mayor ($266.20)', 'Porque el banco duplica el saldo cada mes', 'No lo supera, ambos dan $260'], correct: 0 }
        ]
      }
    },
    {
      id: 'michi_harbor',
      kind: 'boss_octo',
      x: 590, y: 975,
      npcName: 'Michimoney',
      stageTitle: 'Muelle Ciber-Escudo',
      shortTag: 'PUERTO',
      skillTag: 'ANTI-ESTAFAS Y SEGURIDAD DIGITAL',
      takeaway: 'Nunca compartas NIP ni contraseñas, desconfía de premios que exigen depósitos y revisa siempre las condiciones con un adulto.',
      color: '#7c3aed',
      quote: 'El Pulpo Phish-King lanza anzuelos de premios falsos desde el mar. Esquiva sus trampas y haz Parry sobre burbujas seguras.',
      drawNpc: drawMichiHD,
      wisdomBank: {
        media: [
          { q: 'Un mensaje dice: "Ganaste una consola, solo deposita $50 para enviarla". ¿Qué señal delata el fraude?', opts: ['Un premio real jamás te exige pagar dinero primero', 'Porque llegó muy rápido', 'Es real si tiene muchos signos de exclamación'], correct: 0 },
          { q: '¿Con quién puedes compartir el NIP de una tarjeta o contraseña bancaria?', opts: ['Con nadie fuera de tus padres o tutores responsables', 'Con cualquier amigo de un videojuego', 'En un formulario que promete monedas gratis'], correct: 0 }
        ],
        dificil: [
          { q: 'Una app ofrece "3 días gratis" pero en letra chiquita activa un cobro automático de $180 al mes. ¿Qué debes hacer?', opts: ['Revisar términos con un adulto antes de aceptar suscripciones', 'Aceptar sin leer porque dice gratis', 'Ingresar la tarjeta para probar suerte'], correct: 0 },
          { q: '¿Qué riesgo real esconden las "cajas misteriosas al azar" en videojuegos?', opts: ['Te incitan a gastar dinero real repetidamente sin garantía de valor', 'Siempre te devuelven más dinero del que pagas', 'Son cuentas de ahorro oficiales'], correct: 0 }
        ],
        avanzada: [
          { q: 'Recibes un correo que imita a tu banco desde "soporte@banc0-premio.xyz" pidiendo verificar tu clave en 10 minutos. ¿Qué dos focos rojos aparecen?', opts: ['Dominio falso sospechoso y urgencia artificial para pedir claves', 'El color del botón y la hora del día', 'Ninguno, siempre hay que obedecer en 10 minutos'], correct: 0 },
          { q: 'Una página promete "duplicar tu dinero cada semana sin ningún riesgo". ¿Por qué es una estafa piramidal?', opts: ['Ninguna inversión real garantiza rendimientos gigantes sin riesgo', 'Porque los bancos nunca usan internet', 'Porque solo funciona los martes'], correct: 0 }
        ]
      }
    },
    {
      id: 'sofia_run',
      kind: 'run_gun',
      x: 1130, y: 975,
      npcName: 'Licenciada María Paula',
      stageTitle: 'Azoteas de Metrópolis',
      shortTag: 'METRÓPOLIS',
      skillTag: 'NECESIDADES, PRESUPUESTO Y METAS',
      takeaway: 'Cubrir necesidades primero, respetar tu presupuesto mensual y planear metas en pasos constantes asegura tu estabilidad.',
      color: '#16a34a',
      quote: 'Cruza las azoteas recolectando cajas de Necesidades (+1 HP cada 4 cajas), frenando robots de impulso y llegando a la meta.',
      drawNpc: drawSofiaHD,
      wisdomBank: {
        media: [
          { q: 'Si quieres reunir $120 en 4 semanas iguales, ¿cuánto debes ahorrar cada semana?', opts: ['$30 por semana', '$15 por semana', '$60 por semana'], correct: 0 },
          { q: '¿Cuál opción representa una NECESIDAD prioritaria dentro de un presupuesto?', opts: ['Alimento saludable, salud y útiles escolares', 'Un juguete de moda', 'Golosinas diarias'], correct: 0 }
        ],
        dificil: [
          { q: 'Tu presupuesto semanal es $200. Gastas $95 en alimentos, $45 en transporte y $30 en ahorro. ¿Cuánto te queda libre para gustos?', opts: ['$30 exactos ($200 - $170)', '$60 libres', '$15 libres'], correct: 0 },
          { q: 'Unos tenis baratos de $40 duran 2 meses; unos resistentes de $90 duran 6 meses. En 6 meses, ¿cuánto ahorras eligiendo calidad?', opts: ['$30 ahorrados ($120 en 3 pares vs $90)', '$50 de pérdida', 'Cuestan exactamente lo mismo'], correct: 0 }
        ],
        avanzada: [
          { q: 'Planeas una feria escolar con $600: 45% materiales, 35% premios y 20% fondo imprevistos. ¿Cuánto asignas a imprevistos?', opts: ['$120 (20% de $600)', '$60', '$180'], correct: 0 },
          { q: 'Recibes un ingreso extra de $250. Si ya cubriste necesidades y ahorras 60% para tu meta escolar, ¿cuánto sumas a tu meta?', opts: ['$150 a tu meta y $100 libres', '$100 a tu meta', '$200 a tu meta'], correct: 0 }
        ]
      }
    },
    {
      id: 'capi_theater',
      kind: 'boss_theater',
      x: 1410, y: 665,
      npcName: 'Capibanco',
      stageTitle: 'Gran Teatro Inflación',
      shortTag: 'TEATRO',
      skillTag: 'INFLACIÓN, DIVERSIFICACIÓN E INVERSIÓN',
      takeaway: 'La inflación reduce el poder de compra del dinero quieto; diversificar e invertir a largo plazo protege tu patrimonio.',
      color: '#d97706',
      quote: 'El Gran Mago Inflato sube todos los precios en escena. Vence sus globos con calma, Parry Rosa e inversión inteligente.',
      drawNpc: drawCapiHD,
      wisdomBank: {
        media: [
          { q: '¿Qué provoca la INFLACIÓN sobre el dinero guardado sin generar rendimientos?', opts: ['Con los años los precios suben y el mismo dinero compra menos', 'Duplica tus billetes automáticamente', 'Baja todos los precios a la mitad'], correct: 0 },
          { q: '¿Qué significa DIVERSIFICAR tus ahorros o inversiones?', opts: ['Repartir tu dinero en distintas opciones seguras para bajar riesgos', 'Poner el 100% en una sola apuesta', 'Gastar todo hoy'], correct: 0 }
        ],
        dificil: [
          { q: 'Hoy una canasta cuesta $100. Si la inflación anual es del 10%, ¿cuánto costará esa misma canasta en 1 año?', opts: ['$110', '$90', '$100 exactamente'], correct: 0 },
          { q: 'Si tu dinero gana 8% al año en inversión y la inflación es de 5%, ¿tu poder de compra crece o se encoge?', opts: ['Crece (+3% real por encima de la inflación)', 'Se encoge a la mitad', 'Desaparece por completo'], correct: 0 }
        ],
        avanzada: [
          { q: 'Tienes $500 para invertir a 5 años. ¿Cuál cartera aplica mejor la diversificación prudente?', opts: ['50% renta fija segura, 30% fondo diversificado, 20% fondo líquido', '100% en una criptomoneda desconocida de alto riesgo', '100% en billetes sin rendimiento bajo el colchón'], correct: 0 },
          { q: 'Si la inflación es de 6% anual y tu cuenta paga 2% anual, ¿qué ocurre con tu poder adquisitivo real cada año?', opts: ['Pierdes aprox. 4% de poder de compra real al año', 'Ganas 8% real al año', 'No cambia en absoluto'], correct: 0 }
        ]
      }
    },
    {
      id: 'king_debt',
      kind: 'boss_king',
      x: 860, y: 155,
      secretOnly: true,
      npcName: 'Rey Deuda-Fácil',
      stageTitle: 'Castillo del Rey Deuda-Fácil',
      shortTag: 'JEFE FINAL',
      skillTag: 'MAESTRÍA FINANCIERA SUPREMA (3 FASES)',
      takeaway: 'Dominar el ahorro, presupuesto, interés compuesto, seguridad digital e inversión te hace dueño de tu futuro financiero.',
      color: '#eab308',
      quote: 'El Jefe Supremo de Isla Tinta en 3 Fases. Véncele para desbloquear la Cinemática de Victoria y la Copa Tinta 16-Bit.',
      drawNpc: (ctx, x, y, f) => drawKingDebtHD(ctx, x, y + 6, f, 1, false),
      wisdomBank: {
        media: [
          { q: '¿Cuál combinación representa el hábito financiero más inteligente al recibir tu mesada o ingreso?', opts: ['Separar ahorro primero, cubrir necesidades y planear tus gustos', 'Gastar todo hoy y pedir prestado mañana', 'Comprar lo primero que tenga un letrero llamativo'], correct: 0 },
          { q: 'Si una tienda ofrece un juguete a crédito pagando el doble en intereses, ¿qué conviene más?', opts: ['Ahorrar con meta semanal y comprarlo al contado sin pagar intereses', 'Aceptar la deuda inmediatamente', 'Pedir prestado a tres personas'], correct: 0 }
        ],
        dificil: [
          { q: 'Tienes $300 ahorrados: destinas 50% a tu meta escolar, 30% a un fondo de emergencia y 20% a reinvertir en un proyecto. ¿Cuánto va a cada uno?', opts: ['$150 meta, $90 emergencia y $60 proyecto', '$100 a cada uno', '$200 meta y $100 dulces'], correct: 0 },
          { q: 'Una tarjeta cobra 5% de interés mensual si pagas solo el mínimo. ¿Cómo evitas pagar un solo peso de interés?', opts: ['Pagando el saldo total para no generar intereses antes de la fecha límite', 'Pagando solo la mitad cada mes', 'Ignorando el estado de cuenta'], correct: 0 }
        ],
        avanzada: [
          { q: 'Comparas dos opciones a 2 años con $1,000: Opción A da 10% compuesto anual; Opción B promete 80% al mes si depositas a un desconocido. ¿Cuál eliges y por qué?', opts: ['Opción A ($1,210 reales y seguros); Opción B presenta señales clásicas de fraude', 'Opción B porque promete más dinero', 'Guardar billetes quietos aunque haya 7% de inflación'], correct: 0 },
          { q: 'Un negocio escolar vende $800 al mes, paga $420 en insumos y $80 fijos. Si ahorra 25% de su utilidad neta, ¿cuánto ahorra al mes?', opts: ['$75 exactos (utilidad $300 x 25%)', '$200', '$125'], correct: 0 }
        ]
      }
    },
    {
      id: 'guau_armory',
      kind: 'armory',
      x: 860, y: 665,
      npcName: 'Guaucoin',
      stageTitle: 'Tienda y Armería de Guaucoin',
      shortTag: 'TIENDA',
      skillTag: 'ARMAS, AMULETOS Y TÓNICOS CON TUS MONEDAS',
      color: '#b45309',
      isArmory: true,
      quote: 'Usa tus Monedas de Aventura Financiera para comprar Armas nuevas, Amuletos ("Charms") y Tónicos de ayuda.',
      drawNpc: drawGuaucoinHD
    }
  ];

  // ============================================================================
  // 7. MENÚ INDEPENDIENTE "MUNDOS 16-BIT" (FUERA DEL MENÚ NORMAL)
  // ============================================================================
  function openRetroWorldsMenu() {
    document.querySelectorAll('#af-retro-worlds-modal').forEach(el => el.remove());
    const bt = window.AF.gameState?.bossTower || { defeatedFloors: [] };
    const cw = ensureCupState();
    const cupCleared = getMainDistrictIds().filter(id => Boolean(cw.grades[id])).length;

    const modal = document.createElement('div');
    modal.id = 'af-retro-worlds-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="retro-hub-dialog">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <div class="retro-hub-head">
          <span class="retro-hub-tag">ZONA INDEPENDIENTE • MUNDOS RETRO 16-BIT</span>
          <h3>Mundos Retro 16-Bit</h3>
          <p>Experiencias completas a pantalla total con soporte para Teclado y Control / Gamepad.</p>
        </div>

        <div class="retro-hub-cards">
          <article class="retro-hub-card is-tower">
            <div class="retro-hub-badge">ESTILO MARIO 16-BIT</div>
            <h4>Torre de los 7 Jefes</h4>
            <p>Mapa horizontal con 7 villanos por concepto financiero + Boss Rush cronometrado con Trofeo Dorado 16-Bit.</p>
            <div class="retro-hub-meta">Progreso: <strong>${(bt.defeatedFloors || []).length} / 7 Pisos</strong></div>
            <button type="button" class="cup-retro-btn cup-btn-back" style="width:100%;"
                    onclick="this.closest('.modal-backdrop').remove(); window.showScreen('screen-boss-tower');">
              Entrar a la Torre 16-Bit
            </button>
          </article>

          <article class="retro-hub-card is-cuphead">
            <div class="retro-hub-badge">ESTILO CUPHEAD 16-BIT • 1P / 2P CO-OP</div>
            <h4>Isla Tinta 16-Bit</h4>
            <p>Archipiélago con 6 retos, Tienda de Armas y Amuletos, Cooperativo 2 Jugadores, Jefe Final Secreto y 3 dificultades.</p>
            <div class="retro-hub-meta">
              Distritos: <strong>${cupCleared} / 6</strong>
              ${cw.kingDefeated ? ' • <strong style="color:#fde047;">COPA TINTA DESBLOQUEADA</strong>' : ''}
            </div>
            <button type="button" class="cup-retro-btn cup-btn-enter" style="width:100%;"
                    onclick="this.closest('.modal-backdrop').remove(); window.showScreen('screen-cuphead-world');">
              Entrar a Isla Tinta 16-Bit
            </button>
          </article>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // ============================================================================
  // 8. TIENDA REAL DE GUAUCOIN (ARMAS, AMULETOS "CHARMS" Y CONSUMIBLES)
  // ============================================================================
  function openGuaucoinShop(onCloseRefresh) {
    document.querySelectorAll('#cup-shop-modal').forEach(el => el.remove());
    const cw = ensureCupState();
    let activeTab = 'charms';

    const overlay = document.createElement('div');
    overlay.id = 'cup-shop-modal';
    overlay.className = 'cup-result-overlay';
    document.getElementById('cuphead-world-root')?.querySelector('.cup-stage-center')?.appendChild(overlay);

    function spendCoins(amount, label) {
      const state = window.AF.gameState;
      if (!state || (state.coins || 0) < amount) {
        window.AF.dynamicAudio?.playPixelHurt?.();
        return false;
      }
      state.coins -= amount;
      window.AF.economy?.recordTransaction?.('spent', amount, `Tienda Isla Tinta: ${label}`);
      window.AF.saveSystem?.saveState?.();
      if (typeof window.updateUI === 'function') window.updateUI();
      window.AF.dynamicAudio?.playPixelCoin?.();
      return true;
    }

    const renderShop = () => {
      const coins = window.AF.gameState?.coins || 0;
      const curWeapon = WEAPONS[cw.weapon] || WEAPONS.coin;
      const curCharm = cw.charm ? CHARMS[cw.charm] : null;

      let gridHtml = '';
      if (activeTab === 'weapons') {
        gridHtml = Object.values(WEAPONS).map(w => {
          const owned = cw.ownedWeapons.includes(w.id);
          const equipped = cw.weapon === w.id;
          const canBuy = coins >= w.price;
          return `
            <div class="cup-shop-item ${equipped ? 'is-equipped' : ''}" style="--ic:${w.color};">
              <div class="cup-shop-item-top">
                <strong>${w.name}</strong>
                <span class="cup-shop-price">${owned ? (equipped ? 'EQUIPADA' : 'EN MOCHILA') : `${w.price} Monedas`}</span>
              </div>
              <p>${w.desc}</p>
              <button type="button" class="cup-retro-btn ${equipped ? 'cup-btn-back' : owned ? 'cup-btn-enter' : 'cup-btn-weapon'}"
                      data-buy-weapon="${w.id}" ${!owned && !canBuy ? 'disabled' : ''}>
                ${equipped ? 'En uso' : owned ? 'Equipar Arma' : `Comprar (${w.price})`}
              </button>
            </div>
          `;
        }).join('');
      } else if (activeTab === 'charms') {
        gridHtml = Object.values(CHARMS).map(ch => {
          const owned = cw.ownedCharms.includes(ch.id);
          const equipped = cw.charm === ch.id;
          const canBuy = coins >= ch.price;
          return `
            <div class="cup-shop-item ${equipped ? 'is-equipped' : ''}" style="--ic:${ch.color};">
              <div class="cup-shop-item-top">
                <strong>${ch.name}</strong>
                <span class="cup-shop-price">${owned ? (equipped ? 'ACTIVO' : 'COMPRADO') : `${ch.price} Monedas`}</span>
              </div>
              <p>${ch.desc}</p>
              <button type="button" class="cup-retro-btn ${equipped ? 'cup-btn-back' : owned ? 'cup-btn-enter' : 'cup-btn-weapon'}"
                      data-buy-charm="${ch.id}" ${!owned && !canBuy ? 'disabled' : ''}>
                ${equipped ? 'Quitar Amuleto' : owned ? 'Equipar Amuleto' : `Comprar (${ch.price})`}
              </button>
            </div>
          `;
        }).join('');
      } else {
        gridHtml = Object.values(SHOP_ITEMS).map(it => {
          const qty = cw.items[it.id] || 0;
          const canBuy = coins >= it.price;
          return `
            <div class="cup-shop-item" style="--ic:${it.color};">
              <div class="cup-shop-item-top">
                <strong>${it.name} (Tienes: ${qty})</strong>
                <span class="cup-shop-price">${it.price} Monedas</span>
              </div>
              <p>${it.desc}</p>
              <button type="button" class="cup-retro-btn cup-btn-weapon" data-buy-item="${it.id}" ${!canBuy ? 'disabled' : ''}>
                Comprar 1 (+${it.price} Monedas)
              </button>
            </div>
          `;
        }).join('');
      }

      overlay.innerHTML = `
        <div class="cup-shop-dialog">
          <div class="cup-shop-header">
            <div>
              <small>TIENDA &amp; ARMERÍA DE GUAUCOIN — USA TUS MONEDAS REALES</small>
              <h3>Equipamiento de Isla Tinta</h3>
            </div>
            <div class="cup-shop-wallet">${ICO.coin} <span>${coins} Monedas</span></div>
          </div>

          <div class="cup-shop-loadout">
            <span><strong>Arma activa:</strong> ${curWeapon.name}</span>
            <span><strong>Amuleto activo:</strong> ${curCharm ? curCharm.name : 'Ninguno'}</span>
            <span><strong>Tónicos:</strong> ${cw.items.tonic} | <strong>Pistas:</strong> ${cw.items.hint}</span>
          </div>

          <div class="cup-shop-tabs">
            <button type="button" class="cup-shop-tab ${activeTab === 'charms' ? 'is-active' : ''}" data-tab="charms">Amuletos (Charms)</button>
            <button type="button" class="cup-shop-tab ${activeTab === 'weapons' ? 'is-active' : ''}" data-tab="weapons">Armas (${cw.ownedWeapons.length}/5)</button>
            <button type="button" class="cup-shop-tab ${activeTab === 'items' ? 'is-active' : ''}" data-tab="items">Tónicos y Pistas</button>
          </div>

          <div class="cup-shop-grid">${gridHtml}</div>

          <div class="cup-res-actions" style="margin-top:14px;">
            <button type="button" class="cup-retro-btn cup-btn-back" id="cup-shop-close">Cerrar Tienda</button>
          </div>
        </div>
      `;

      overlay.querySelectorAll('[data-tab]').forEach(btn => {
        btn.onclick = () => {
          activeTab = btn.dataset.tab;
          window.AF.audio?.playTone?.(640, 45, 'triangle', 0.1);
          renderShop();
        };
      });

      overlay.querySelectorAll('[data-buy-weapon]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.buyWeapon;
          const w = WEAPONS[id];
          if (!w) return;
          if (!cw.ownedWeapons.includes(id)) {
            if (!spendCoins(w.price, w.name)) return;
            cw.ownedWeapons.push(id);
          } else {
            window.AF.dynamicAudio?.playCupParry?.();
          }
          cw.weapon = id;
          window.AF.saveSystem?.saveState?.();
          renderShop();
        };
      });

      overlay.querySelectorAll('[data-buy-charm]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.buyCharm;
          const ch = CHARMS[id];
          if (!ch) return;
          if (!cw.ownedCharms.includes(id)) {
            if (!spendCoins(ch.price, `Amuleto ${ch.name}`)) return;
            cw.ownedCharms.push(id);
            cw.charm = id;
          } else {
            cw.charm = cw.charm === id ? null : id;
            window.AF.dynamicAudio?.playCupParry?.();
          }
          window.AF.saveSystem?.saveState?.();
          renderShop();
        };
      });

      overlay.querySelectorAll('[data-buy-item]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.buyItem;
          const it = SHOP_ITEMS[id];
          if (!it) return;
          if (!spendCoins(it.price, it.name)) return;
          cw.items[id] = (cw.items[id] || 0) + 1;
          window.AF.saveSystem?.saveState?.();
          renderShop();
        };
      });

      overlay.querySelector('#cup-shop-close').onclick = () => {
        overlay.remove();
        if (typeof onCloseRefresh === 'function') onCloseRefresh();
      };
    };

    renderShop();
  }

  // ============================================================================
  // 9. MOTOR DEL OVERWORLD (1720x1140) CON FÍSICA ESTRICTA DE AGUA + 2P + GAMEPAD
  // ============================================================================
  let activeRaf = null;
  let keyDownFn = null;
  let keyUpFn = null;
  let activeKeys = {};
  let mode = 'overworld';
  let owPlayer = { x: 860, y: 690, waypoints: [], facingLeft: false, walkTick: 0 };
  let owPartner = { x: 820, y: 695, facingLeft: false, walkTick: 0 };
  let cam = { x: 476, y: 460 };
  let owSplashes = [];

  function stopCupheadWorld(keepMusic = false) {
    if (activeRaf) { cancelAnimationFrame(activeRaf); activeRaf = null; }
    if (keyDownFn) { window.removeEventListener('keydown', keyDownFn); keyDownFn = null; }
    if (keyUpFn) { window.removeEventListener('keyup', keyUpFn); keyUpFn = null; }
    activeKeys = {};
    if (!keepMusic && window.AF.dynamicAudio?.exitCupheadMusicMode) {
      window.AF.dynamicAudio.exitCupheadMusicMode();
    }
  }

  function bindKeys(onKeyPress) {
    if (keyDownFn) window.removeEventListener('keydown', keyDownFn);
    if (keyUpFn) window.removeEventListener('keyup', keyUpFn);
    activeKeys = {};
    keyDownFn = (e) => {
      const k = e.key.toLowerCase();
      const code = (e.code || '').toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      const firstDown = !activeKeys[k];
      activeKeys[k] = true;
      if (code) activeKeys[code] = true;
      if (firstDown && typeof onKeyPress === 'function') onKeyPress(k, code, e);
    };
    keyUpFn = (e) => {
      const k = e.key.toLowerCase();
      const code = (e.code || '').toLowerCase();
      activeKeys[k] = false;
      if (code) activeKeys[code] = false;
    };
    window.addEventListener('keydown', keyDownFn);
    window.addEventListener('keyup', keyUpFn);
  }

  function drawArchipelagoLandmarks(ctx, tick, kingOpen) {
    const K = '#181425';

    // 1. MERCADO DE DOÑA CLARA (Oeste: 310, 585)
    const cx = 310, cy = 585;
    px(ctx, cx - 76, cy + 44, 152, 12, 'rgba(15,23,42,0.22)');
    px(ctx, cx - 66, cy - 2, 132, 52, K); px(ctx, cx - 62, cy + 2, 124, 44, '#fffbeb');
    px(ctx, cx - 56, cy + 24, 112, 22, '#92400e'); px(ctx, cx - 52, cy + 26, 104, 4, '#d97706');
    for (let i = 0; i < 4; i++) {
      px(ctx, cx - 44 + i * 24, cy + 16, 16, 10, i % 2 === 0 ? '#ef4444' : '#22c55e');
      px(ctx, cx - 42 + i * 24, cy + 18, 4, 4, '#fef08a');
    }
    px(ctx, cx - 72, cy - 34, 144, 36, K);
    for (let s = 0; s < 7; s++) px(ctx, cx - 68 + s * 20, cy - 30, 18, 28, s % 2 === 0 ? '#dc2626' : '#fef3c7');
    px(ctx, cx - 32, cy - 48, 64, 16, K); px(ctx, cx - 28, cy - 45, 56, 10, '#facc15');
    ctx.fillStyle = K; ctx.font = 'bold 9px monospace'; ctx.fillText('MERCADO', cx - 20, cy - 37);

    // 2. AERÓDROMO DE JORGE (Noroeste: 540, 288)
    const lx = 540, ly = 288;
    px(ctx, lx - 78, ly + 40, 156, 10, 'rgba(15,23,42,0.22)');
    px(ctx, lx - 70, ly - 20, 140, 62, K); px(ctx, lx - 66, ly - 16, 132, 54, '#0369a1');
    px(ctx, lx - 58, ly - 32, 116, 16, K); px(ctx, lx - 54, ly - 28, 108, 12, '#0284c7');
    px(ctx, lx - 44, ly - 12, 88, 9, '#facc15');
    px(ctx, lx - 34, ly + 4, 68, 34, '#0f172a');
    px(ctx, lx + 82, ly - 22, 4, 62, '#475569');
    const wind = Math.round(Math.sin(tick * 0.14) * 3);
    px(ctx, lx + 86, ly - 20 + wind, 12, 7, '#ef4444'); px(ctx, lx + 98, ly - 19 + wind, 10, 6, '#ffffff');

    // 3. GRAN BANCO DE DON MATEO (Noreste: 1180, 288)
    const mx = 1180, my = 288;
    px(ctx, mx - 76, my + 42, 152, 10, 'rgba(15,23,42,0.22)');
    px(ctx, mx - 72, my - 18, 144, 10, K); px(ctx, mx - 54, my - 28, 108, 12, K); px(ctx, mx - 34, my - 38, 68, 12, K);
    px(ctx, mx - 68, my - 16, 136, 7, '#cbd5e1'); px(ctx, mx - 50, my - 26, 100, 10, '#e2e8f0'); px(ctx, mx - 30, my - 35, 60, 9, '#f8fafc');
    pxCircle(ctx, mx, my - 22, 6, '#facc15', K);
    px(ctx, mx - 64, my - 8, 128, 52, K); px(ctx, mx - 60, my - 4, 120, 44, '#1e293b');
    [-50, -24, 14, 40].forEach(ox => { px(ctx, mx + ox, my - 4, 10, 44, '#e2e8f0'); px(ctx, mx + ox + 6, my - 4, 4, 44, '#94a3b8'); });
    pxCircle(ctx, mx, my + 18, 13, '#facc15', K); pxCircle(ctx, mx, my + 18, 7, '#f472b6', K);

    // 4. MUELLE & FARO DE MICHIMONEY (Suroeste: 590, 912)
    const hx = 590, hy = 912;
    px(ctx, hx - 74, hy + 42, 148, 10, 'rgba(15,23,42,0.22)');
    px(ctx, hx - 64, hy - 6, 86, 48, K); px(ctx, hx - 60, hy - 2, 78, 40, '#1e3a8a');
    px(ctx, hx - 68, hy - 18, 94, 16, K); px(ctx, hx - 64, hy - 14, 86, 10, '#7c3aed');
    px(ctx, hx - 48, hy + 10, 22, 28, '#0f172a'); px(ctx, hx - 14, hy + 10, 20, 14, '#38bdf8');
    px(ctx, hx + 32, hy - 34, 28, 76, K); px(ctx, hx + 35, hy - 30, 22, 68, '#ffffff');
    px(ctx, hx + 35, hy - 16, 22, 12, '#dc2626'); px(ctx, hx + 35, hy + 8, 22, 12, '#dc2626');
    px(ctx, hx + 34, hy - 44, 24, 12, '#facc15'); px(ctx, hx + 30, hy - 50, 32, 6, '#991b1b');

    // 5. TORRE METRÓPOLIS DE LIC. MARÍA PAULA (Sureste: 1130, 912)
    const sx = 1130, sy = 912;
    px(ctx, sx - 68, sy + 42, 136, 10, 'rgba(15,23,42,0.22)');
    px(ctx, sx - 58, sy - 22, 116, 66, K); px(ctx, sx - 54, sy - 18, 108, 58, '#0f766e');
    px(ctx, sx - 36, sy - 40, 72, 20, K); px(ctx, sx - 32, sy - 36, 64, 16, '#14b8a6');
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) px(ctx, sx - 42 + c * 24, sy - 10 + r * 20, 12, 10, '#fef08a');
    px(ctx, sx + 60, sy - 48, 8, 90, '#f59e0b'); px(ctx, sx + 28, sy - 50, 68, 8, '#facc15');

    // 6. GRAN TEATRO DE CAPIBANCO (Este: 1410, 585)
    const tx = 1410, ty = 585;
    px(ctx, tx - 78, ty + 46, 156, 10, 'rgba(15,23,42,0.22)');
    px(ctx, tx - 68, ty - 14, 136, 62, K); px(ctx, tx - 64, ty - 10, 128, 54, '#581c87');
    px(ctx, tx - 56, ty - 34, 112, 24, K); px(ctx, tx - 52, ty - 30, 104, 16, '#b91c1c');
    for (let b = 0; b < 9; b++) px(ctx, tx - 48 + b * 12, ty - 28, 4, 4, (tick + b * 3) % 16 < 8 ? '#fef08a' : '#f59e0b');
    ctx.fillStyle = '#fef08a'; ctx.font = 'bold 9px monospace'; ctx.fillText('TEATRO', tx - 18, ty - 18);
    px(ctx, tx - 26, ty + 8, 52, 36, '#0f172a');
    px(ctx, tx - 26, ty + 8, 12, 36, '#dc2626'); px(ctx, tx + 14, ty + 8, 12, 36, '#dc2626');
    px(ctx, tx - 26, ty + 8, 52, 8, '#facc15');

    // 7. TIENDA / ARMERÍA DE GUAUCOIN EN LA PLAZA CENTRAL (Centro: 860, 595)
    const fx = 860, fy = 595;
    px(ctx, fx - 54, fy - 24, 108, 46, K); px(ctx, fx - 50, fy - 20, 100, 38, '#78350f');
    px(ctx, fx - 58, fy - 38, 116, 18, K);
    for (let s = 0; s < 6; s++) px(ctx, fx - 54 + s * 18, fy - 34, 16, 12, s % 2 === 0 ? '#facc15' : '#b91c1c');
    px(ctx, fx - 22, fy - 4, 44, 22, '#0f172a');
    ctx.fillStyle = '#fef08a'; ctx.font = 'bold 9px monospace'; ctx.fillText('TIENDA', fx - 17, fy - 25);

    // 8. CASTILLO SECRETO DEL REY DEUDA-FÁCIL (Norte Centro: 860, 100)
    const kx = 860, ky = 96;
    px(ctx, kx - 82, ky - 26, 164, 68, K);
    px(ctx, kx - 78, ky - 22, 156, 60, kingOpen ? '#450a0a' : '#334155');
    // Torres laterales con banderines
    px(ctx, kx - 88, ky - 44, 28, 84, K); px(ctx, kx - 84, ky - 40, 20, 76, kingOpen ? '#7f1d1d' : '#475569');
    px(ctx, kx + 60, ky - 44, 28, 84, K); px(ctx, kx + 64, ky - 40, 20, 76, kingOpen ? '#7f1d1d' : '#475569');
    px(ctx, kx - 30, ky - 48, 60, 26, K); px(ctx, kx - 26, ky - 44, 52, 20, kingOpen ? '#facc15' : '#64748b');
    px(ctx, kx - 24, ky + 6, 48, 34, '#09090b');
    if (kingOpen) {
      ctx.fillStyle = '#181425'; ctx.font = 'bold 9px monospace'; ctx.fillText('REY FINAL', kx - 24, ky - 31);
    } else {
      px(ctx, kx - 16, ky - 40, 32, 14, '#181425');
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 9px monospace'; ctx.fillText('6/6 LOCK', kx - 22, ky - 30);
    }
  }

  // Modal de Contrato de Dificultad (MEDIA · DIFÍCIL · AVANZADA + 2P Co-op + Consumibles)
  function openDifficultyContract(stageId) {
    document.querySelectorAll('#cup-contract-modal').forEach(el => el.remove());
    const spot = OVERWORLD_SPOTS.find(s => s.id === stageId);
    if (!spot) return;
    const cw = ensureCupState();
    if (spot.secretOnly && !isKingUnlocked(cw)) {
      window.AF.dynamicAudio?.playPixelHurt?.();
      return;
    }

    let chosenDiff = 'media';
    let useTonic = false;
    let useHint = false;

    const overlay = document.createElement('div');
    overlay.id = 'cup-contract-modal';
    overlay.className = 'cup-result-overlay';
    document.getElementById('cuphead-world-root')?.querySelector('.cup-stage-center')?.appendChild(overlay);

    const renderContract = () => {
      const dCfg = DIFFICULTIES[chosenDiff];
      const charmBonusHp = cw.charm === 'extra_hp' ? 1 : 0;
      const tonicBonusHp = useTonic ? 1 : 0;
      const totalHp = dCfg.playerHp + charmBonusHp + tonicBonusHp;
      const baseCoins = spot.kind === 'boss_king'
        ? Math.round(250 * dCfg.rewardMult)
        : Math.round(80 * dCfg.rewardMult);
      const prevGrade = cw.grades[`${stageId}_${chosenDiff}`] || (chosenDiff === 'media' ? cw.grades[stageId] : null);
      const curCharm = cw.charm ? CHARMS[cw.charm] : null;
      const curWeapon = WEAPONS[cw.weapon] || WEAPONS.coin;

      overlay.innerHTML = `
        <div class="cup-contract-card">
          <div class="cup-contract-header">
            <small>CONTRATO DE DESAFÍO — ${spot.npcName.toUpperCase()}</small>
            <h3>${spot.stageTitle}</h3>
            <span class="cup-contract-skill">${ICO.book} <span>${spot.skillTag}</span></span>
          </div>

          <p class="cup-contract-quote">${spot.quote}</p>

          <div class="cup-diff-selector">
            ${['media', 'dificil', 'avanzada'].map(dk => {
              const df = DIFFICULTIES[dk];
              const g = cw.grades[`${stageId}_${dk}`];
              return `
                <button type="button" class="cup-diff-btn ${chosenDiff === dk ? 'is-active' : ''}" data-diff="${dk}" style="--dc:${df.badgeColor};">
                  <strong>${df.label}</strong>
                  <small>${g ? `Rango: ${g}` : 'Sin completar'}</small>
                </button>
              `;
            }).join('')}
          </div>

          <div class="cup-diff-details">
            <p>${dCfg.desc}</p>
            <div class="cup-diff-pills">
              <span>${ICO.heart} ${totalHp} HP</span>
              <span>${ICO.bolt} ${curWeapon.name}</span>
              <span>${ICO.shield} ${curCharm ? curCharm.name : 'Sin amuleto'}</span>
              <span>${ICO.star} Máx: ${dCfg.maxGrade}</span>
              <span>+${baseCoins} Monedas</span>
              ${prevGrade ? `<span>Tu mejor: ${prevGrade}</span>` : ''}
            </div>
          </div>

          <div class="cup-contract-options">
            <button type="button" class="cup-opt-toggle ${cw.coopEnabled ? 'is-on' : ''}" id="cup-toggle-coop">
              ${ICO.coop} <span>${cw.coopEnabled ? `CO-OP 2P ACTIVO (${cw.p2Char === 'michi' ? 'Michimoney' : 'Guaucoin'})` : 'Modo 1 Jugador (Clic para 2P Co-op)'}</span>
            </button>
            ${cw.items.tonic > 0 ? `
              <button type="button" class="cup-opt-toggle ${useTonic ? 'is-on' : ''}" id="cup-toggle-tonic">
                ${ICO.heart} <span>Usar Tónico +1 HP (${cw.items.tonic} disp.)</span>
              </button>
            ` : ''}
            ${cw.items.hint > 0 ? `
              <button type="button" class="cup-opt-toggle ${useHint ? 'is-on' : ''}" id="cup-toggle-hint">
                ${ICO.book} <span>Usar Pista Financiera (${cw.items.hint} disp.)</span>
              </button>
            ` : ''}
          </div>

          <div class="cup-res-actions">
            <button type="button" class="cup-retro-btn cup-btn-enter" id="cup-contract-go">COMENZAR RETO (${dCfg.label})</button>
            <button type="button" class="cup-retro-btn cup-btn-weapon" id="cup-contract-shop">${ICO.shop} <span>Tienda</span></button>
            <button type="button" class="cup-retro-btn cup-btn-back" id="cup-contract-cancel">Cancelar</button>
          </div>
        </div>
      `;

      overlay.querySelectorAll('[data-diff]').forEach(btn => {
        btn.onclick = () => {
          chosenDiff = btn.dataset.diff;
          window.AF.audio?.playTone?.(680, 50, 'triangle', 0.12);
          renderContract();
        };
      });
      overlay.querySelector('#cup-toggle-coop').onclick = () => {
        if (!cw.coopEnabled) { cw.coopEnabled = true; cw.p2Char = 'michi'; }
        else if (cw.p2Char === 'michi') { cw.p2Char = 'guau'; }
        else { cw.coopEnabled = false; }
        window.AF.saveSystem?.saveState?.();
        window.AF.audio?.playTone?.(740, 50, 'triangle', 0.12);
        renderContract();
      };
      const tBtn = overlay.querySelector('#cup-toggle-tonic');
      if (tBtn) tBtn.onclick = () => { useTonic = !useTonic; renderContract(); };
      const hBtn = overlay.querySelector('#cup-toggle-hint');
      if (hBtn) hBtn.onclick = () => { useHint = !useHint; renderContract(); };

      overlay.querySelector('#cup-contract-shop').onclick = () => {
        overlay.remove();
        openGuaucoinShop(() => openDifficultyContract(stageId));
      };
      overlay.querySelector('#cup-contract-cancel').onclick = () => overlay.remove();
      overlay.querySelector('#cup-contract-go').onclick = () => {
        if (useTonic && cw.items.tonic > 0) cw.items.tonic--;
        if (useHint && cw.items.hint > 0) cw.items.hint--;
        window.AF.saveSystem?.saveState?.();
        overlay.remove();
        launchStage(stageId, chosenDiff, { useTonic, useHint });
      };
    };

    renderContract();
  }

  function renderCupheadWorldScreen() {
    stopCupheadWorld(true);
    mode = 'overworld';
    const root = document.getElementById('cuphead-world-root');
    if (!root) return;

    if (window.AF.dynamicAudio?.enterCupheadMusicMode) {
      window.AF.dynamicAudio.enterCupheadMusicMode();
    }

    if (!isWalkable(owPlayer.x, owPlayer.y)) {
      owPlayer.x = 860;
      owPlayer.y = 690;
    }
    owPartner.x = owPlayer.x - 34;
    owPartner.y = owPlayer.y + 4;

    const cw = ensureCupState();
    const mainIds = getMainDistrictIds();
    const completedStages = mainIds.filter(id => Boolean(cw.grades[id])).length;
    const kingOpen = isKingUnlocked(cw);
    const curWeapon = WEAPONS[cw.weapon] || WEAPONS.coin;
    const curCharm = cw.charm ? CHARMS[cw.charm] : null;
    const coins = window.AF.gameState?.coins || 0;
    const playableSpots = OVERWORLD_SPOTS.filter(s => !s.isArmory && (!s.secretOnly || kingOpen));

    root.innerHTML = `
      <div class="cup-fs-shell">
        <header class="cup-topbar">
          <button type="button" class="cup-retro-btn cup-btn-back" onclick="window.AF.cupheadWorld.exitToMainGame()">
            ${ICO.back} <span>Aventura Financiera</span>
          </button>

          <div class="cup-top-brand">
            <span class="cup-title-main">ISLA TINTA 16-BIT</span>
            <span class="cup-badge-pill">${ICO.star} <span>${completedStages}/6</span></span>
            <span class="cup-badge-pill" id="cup-coins-hud">${ICO.coin} <span>${coins}</span></span>
            <span class="cup-badge-pill" id="cup-weapon-hud" style="border-color:${curWeapon.color};">${ICO.bolt} <span>${curWeapon.name}</span></span>
            ${curCharm ? `<span class="cup-badge-pill" style="border-color:${curCharm.color};">${ICO.shield} <span>${curCharm.name}</span></span>` : ''}
            ${cw.kingDefeated ? `<span class="cup-badge-pill cup-trophy-pill" id="cup-replay-victory" style="cursor:pointer;" title="Ver Cinemática de Victoria">${ICO.trophy} <span>COPA TINTA</span></span>` : ''}
            <span class="cup-badge-pill cup-gp-pill" data-gp-status>CONECTA CONTROL USB / BT</span>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="cup-retro-btn cup-btn-coop ${cw.coopEnabled ? 'is-on' : ''}" id="cup-top-coop-btn">
              ${ICO.coop} <span>${cw.coopEnabled ? `2P: ${cw.p2Char === 'michi' ? 'Michi' : 'Guau'}` : '1P Solo'}</span>
            </button>
            <button type="button" class="cup-retro-btn cup-btn-weapon" id="cup-open-shop-btn">
              ${ICO.shop} <span>Tienda</span>
            </button>
          </div>
        </header>

        <div class="cup-stage-center">
          <canvas id="cup-overworld-canvas" width="${VIEW_W}" height="${VIEW_H}" class="cup-pixel-canvas"></canvas>
          <div class="cup-film-vignette" aria-hidden="true"></div>
          <div id="cup-ow-prompt" class="cup-ow-prompt hidden"></div>
        </div>

        <footer class="cup-bottom-bar">
          <div class="cup-ow-help">
            <strong>WASD / Flechas / Control</strong> caminar por tierra y puentes · <strong>Tienda de Guaucoin</strong> para comprar Armas y Amuletos · ${kingOpen ? '<strong style="color:#fde047;">¡Puente Dorado abierto al Rey Final!</strong>' : `Vence los 6 retos (${completedStages}/6) para abrir el Castillo Secreto.`}
          </div>
          <div class="cup-ow-quick-btns">
            ${playableSpots.map(s => {
              const gr = cw.grades[s.id];
              return `
                <button type="button" class="cup-mini-stage-btn ${gr ? 'is-cleared' : ''} ${s.secretOnly ? 'is-king' : ''}" data-spot-jump="${s.id}">
                  ${s.shortTag} ${gr ? `<b>[${gr}]</b>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </footer>
      </div>
    `;

    window.AF.gamepad?.refreshBadges?.();

    root.querySelector('#cup-open-shop-btn').onclick = () => openGuaucoinShop(() => renderCupheadWorldScreen());
    root.querySelector('#cup-top-coop-btn').onclick = () => {
      if (!cw.coopEnabled) { cw.coopEnabled = true; cw.p2Char = 'michi'; }
      else if (cw.p2Char === 'michi') { cw.p2Char = 'guau'; }
      else { cw.coopEnabled = false; }
      window.AF.saveSystem?.saveState?.();
      window.AF.dynamicAudio?.playCupParry?.();
      renderCupheadWorldScreen();
    };
    const replayVic = root.querySelector('#cup-replay-victory');
    if (replayVic) replayVic.onclick = () => playVictoryCinematic(cw.grades.king_debt || 'S', 0, 'RECUERDO');

    root.querySelectorAll('[data-spot-jump]').forEach(btn => {
      btn.onclick = () => openDifficultyContract(btn.dataset.spotJump);
    });

    const canvas = root.querySelector('#cup-overworld-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const promptEl = root.querySelector('#cup-ow-prompt');

    let nearestSpot = null;
    let tick = 0;

    canvas.onclick = (ev) => {
      if (document.getElementById('cup-contract-modal') || document.getElementById('cup-shop-modal')) return;
      const rect = canvas.getBoundingClientRect();
      const vx = ((ev.clientX - rect.left) / rect.width) * VIEW_W;
      const vy = ((ev.clientY - rect.top) / rect.height) * VIEW_H;
      const wx = vx + cam.x;
      const wy = vy + cam.y;

      for (const sp of OVERWORLD_SPOTS) {
        if (sp.secretOnly && !kingOpen) continue;
        if (Math.hypot(wx - sp.x, wy - sp.y) < 62) {
          if (Math.hypot(owPlayer.x - sp.x, owPlayer.y - sp.y) < 92) {
            if (sp.isArmory) openGuaucoinShop(() => renderCupheadWorldScreen());
            else openDifficultyContract(sp.id);
            return;
          }
          owPlayer.waypoints = buildBridgeWaypoints(owPlayer.x, owPlayer.y, sp.x, sp.y + 24);
          return;
        }
      }
      if (isWalkable(wx, wy)) {
        owPlayer.waypoints = buildBridgeWaypoints(owPlayer.x, owPlayer.y, wx, wy);
      } else {
        owSplashes.push({ x: wx, y: wy, life: 18 });
      }
    };

    bindKeys((k) => {
      if (document.getElementById('cup-contract-modal') || document.getElementById('cup-shop-modal')) return;
      if ((k === ' ' || k === 'enter' || k === 'z') && nearestSpot) {
        if (nearestSpot.isArmory) openGuaucoinShop(() => renderCupheadWorldScreen());
        else openDifficultyContract(nearestSpot.id);
      }
    });

    function moveEntityWithCollision(ent, vx, vy) {
      let moved = false;
      if (vx !== 0) {
        const nx = ent.x + vx;
        if (isWalkable(nx, ent.y)) { ent.x = nx; moved = true; }
      }
      if (vy !== 0) {
        const ny = ent.y + vy;
        if (isWalkable(ent.x, ny)) { ent.y = ny; moved = true; }
      }
      return moved;
    }

    function drawOverworldFrame() {
      if (mode !== 'overworld' || !document.getElementById('cup-overworld-canvas')) return;
      tick++;

      const modalOpen = Boolean(document.getElementById('cup-contract-modal') || document.getElementById('cup-shop-modal'));
      const gp1 = window.AF.gamepad?.getPlayerState?.(0);
      const gp2 = window.AF.gamepad?.getPlayerState?.(1);

      if (!modalOpen && gp1 && gp1.connected && gp1.jumpPressed && nearestSpot) {
        if (nearestSpot.isArmory) openGuaucoinShop(() => renderCupheadWorldScreen());
        else openDifficultyContract(nearestSpot.id);
      }

      let dx = 0, dy = 0;
      if (!modalOpen) {
        if (activeKeys['a'] || (!cw.coopEnabled && activeKeys['arrowleft'])) dx -= 1;
        if (activeKeys['d'] || (!cw.coopEnabled && activeKeys['arrowright'])) dx += 1;
        if (activeKeys['w'] || (!cw.coopEnabled && activeKeys['arrowup'])) dy -= 1;
        if (activeKeys['s'] || (!cw.coopEnabled && activeKeys['arrowdown'])) dy += 1;
        if (gp1 && gp1.connected) {
          if (Math.abs(gp1.dx) > 0.2) dx += gp1.dx;
          if (Math.abs(gp1.dy) > 0.2) dy += gp1.dy;
        }
      }

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        owPlayer.waypoints = [];
        const len = Math.hypot(dx, dy) || 1;
        const moved = moveEntityWithCollision(owPlayer, (dx / len) * 4.2, (dy / len) * 4.2);
        if (dx < -0.1) owPlayer.facingLeft = true;
        if (dx > 0.1) owPlayer.facingLeft = false;
        if (moved) owPlayer.walkTick++;
      } else if (owPlayer.waypoints && owPlayer.waypoints.length > 0) {
        const wp = owPlayer.waypoints[0];
        const tx = wp.x - owPlayer.x;
        const ty = wp.y - owPlayer.y;
        const dist = Math.hypot(tx, ty);
        if (dist < 6) {
          owPlayer.waypoints.shift();
        } else {
          const moved = moveEntityWithCollision(owPlayer, (tx / dist) * 4.5, (ty / dist) * 4.5);
          owPlayer.facingLeft = tx < 0;
          if (moved) owPlayer.walkTick++;
          else owPlayer.waypoints = [];
        }
      }

      // Compañero 2P en el mapa (sigue por tierra/puentes o se controla con Flechas / Control P2)
      if (cw.coopEnabled) {
        let p2dx = 0, p2dy = 0;
        if (!modalOpen) {
          if (activeKeys['arrowleft']) p2dx -= 1;
          if (activeKeys['arrowright']) p2dx += 1;
          if (activeKeys['arrowup']) p2dy -= 1;
          if (activeKeys['arrowdown']) p2dy += 1;
          if (gp2 && gp2.connected) {
            if (Math.abs(gp2.dx) > 0.2) p2dx += gp2.dx;
            if (Math.abs(gp2.dy) > 0.2) p2dy += gp2.dy;
          }
        }
        if (Math.abs(p2dx) > 0.1 || Math.abs(p2dy) > 0.1) {
          const len2 = Math.hypot(p2dx, p2dy) || 1;
          const m2 = moveEntityWithCollision(owPartner, (p2dx / len2) * 4.0, (p2dy / len2) * 4.0);
          if (p2dx < -0.1) owPartner.facingLeft = true;
          if (p2dx > 0.1) owPartner.facingLeft = false;
          if (m2) owPartner.walkTick++;
        } else {
          const ftx = owPlayer.x - owPartner.x;
          const fty = owPlayer.y - owPartner.y;
          const fd = Math.hypot(ftx, fty);
          if (fd > 42) {
            const m2 = moveEntityWithCollision(owPartner, (ftx / fd) * 3.8, (fty / fd) * 3.8);
            owPartner.facingLeft = ftx < 0;
            if (m2) owPartner.walkTick++;
            else if (fd > 170) { owPartner.x = owPlayer.x; owPartner.y = owPlayer.y; }
          }
        }
      }

      const targetCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, owPlayer.x - VIEW_W / 2));
      const targetCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, owPlayer.y - VIEW_H / 2));
      cam.x += (targetCamX - cam.x) * 0.12;
      cam.y += (targetCamY - cam.y) * 0.12;

      ctx.save();
      ctx.translate(-Math.round(cam.x), -Math.round(cam.y));

      // 1. Océano profundo vintage
      const seaGrad = ctx.createLinearGradient(0, 0, 0, WORLD_H);
      seaGrad.addColorStop(0, '#0369a1');
      seaGrad.addColorStop(0.5, '#0284c7');
      seaGrad.addColorStop(1, '#075985');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      for (let w = 0; w < 62; w++) {
        const wx = ((w * 72 + Math.floor(tick * 0.55)) % (WORLD_W + 70)) - 35;
        const wy = 24 + (w % 16) * 68;
        px(ctx, wx, wy, 30, 3, '#38bdf8');
        px(ctx, wx + 8, wy + 3, 14, 2, '#bae6fd');
      }

      [[200 + Math.sin(tick * 0.01) * 32, 325], [1510 + Math.cos(tick * 0.011) * 30, 335], [220 + Math.cos(tick * 0.01) * 26, 970], [1480 + Math.sin(tick * 0.012) * 28, 980]].forEach(([bx, by]) => {
        px(ctx, bx, by, 30, 8, '#78350f');
        px(ctx, bx + 13, by - 20, 3, 20, '#fef3c7');
        px(ctx, bx + 16, by - 18, 14, 14, '#ffffff');
      });

      // 2. Las 8 Islas Esculpidas
      ISLAND_ZONES.forEach(isl => {
        const foam = Math.round(Math.sin(tick * 0.07) * 2);
        const isSec = Boolean(isl.secretOnly);
        px(ctx, isl.x - 10 - foam, isl.y - 8, isl.w + 20 + foam * 2, isl.h + 26, isSec ? 'rgba(254,240,138,0.62)' : 'rgba(224,242,254,0.72)');
        px(ctx, isl.x - 4, isl.y + 10, isl.w + 8, isl.h + 10, isSec ? '#451a03' : '#78350f');
        px(ctx, isl.x - 4, isl.y - 4, isl.w + 8, isl.h + 8, isSec ? '#facc15' : '#fde68a');
        px(ctx, isl.x + 8, isl.y + 6, isl.w - 16, isl.h - 16, isSec ? (kingOpen ? '#7f1d1d' : '#475569') : '#4ade80');
        px(ctx, isl.x + 14, isl.y + 12, isl.w - 28, isl.h - 32, isSec ? (kingOpen ? '#991b1b' : '#64748b') : '#86efac');
        px(ctx, isl.x + 8, isl.y + isl.h - 20, isl.w - 16, 10, isSec ? '#450a0a' : '#22c55e');
      });

      // 3. Los 7 Puentes de Madera / Puente Dorado Secreto
      BRIDGE_ZONES.forEach(br => {
        if (br.secretOnly && !kingOpen) {
          // Puente sellado translúcido + candado indicando 6 contratos requeridos
          ctx.fillStyle = 'rgba(250,204,21,0.22)';
          ctx.fillRect(br.x, br.y, br.w, br.h);
          px(ctx, br.x - 16, 480, 80, 22, '#181425');
          px(ctx, br.x - 14, 482, 76, 18, '#78350f');
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 9px monospace';
          ctx.fillText(`BLOQ ${completedStages}/6`, br.x - 6, 494);
          return;
        }
        const mainCol = br.secretOnly ? '#eab308' : '#b45309';
        const plankCol = br.secretOnly ? '#92400e' : '#78350f';
        const railCol = br.secretOnly ? '#fef08a' : '#f59e0b';
        px(ctx, br.x - 2, br.y - 2, br.w + 4, br.h + 4, '#181425');
        px(ctx, br.x, br.y, br.w, br.h, mainCol);
        if (br.horiz) {
          for (let x = br.x + 8; x < br.x + br.w; x += 14) px(ctx, x, br.y, 3, br.h, plankCol);
          px(ctx, br.x, br.y, br.w, 5, railCol);
          px(ctx, br.x, br.y + br.h - 5, br.w, 5, railCol);
        } else {
          for (let y = br.y + 8; y < br.y + br.h; y += 14) px(ctx, br.x, y, br.w, 3, plankCol);
          px(ctx, br.x, br.y, 5, br.h, railCol);
          px(ctx, br.x + br.w - 5, br.y, 5, br.h, railCol);
        }
      });

      // 4. Caminos Empedrados Vintage
      px(ctx, 260, 634, 1200, 30, '#fef3c7');
      px(ctx, 661, 355, 32, 290, '#fef3c7');
      px(ctx, 1027, 355, 32, 290, '#fef3c7');
      px(ctx, 676, 650, 32, 325, '#fef3c7');
      px(ctx, 1012, 650, 32, 325, '#fef3c7');
      px(ctx, 790, 565, 140, 125, '#fef3c7');

      [[165, 555], [430, 700], [740, 555], [965, 555], [740, 705], [965, 705], [1270, 700], [1525, 555], [410, 300], [1285, 300], [460, 970], [1235, 970]].forEach(([tx, ty]) => {
        px(ctx, tx + 8, ty + 16, 10, 20, '#78350f');
        pxCircle(ctx, tx + 13, ty + 8, 15, '#15803d', '#181425');
        pxCircle(ctx, tx + 10, ty + 3, 10, '#22c55e', null);
        px(ctx, tx + 6, ty - 2, 6, 4, '#86efac');
      });

      // 5. Edificios
      drawArchipelagoLandmarks(ctx, tick, kingOpen);

      // 6. Personajes HD + Calificaciones
      let closest = null;
      let minDist = 92;
      const animF = Math.floor(tick / 16) % 2;

      OVERWORLD_SPOTS.forEach(sp => {
        if (sp.secretOnly && !kingOpen) return;
        sp.drawNpc(ctx, sp.x, sp.y, animF);
        const gr = cw.grades[sp.id];
        if (gr) {
          px(ctx, sp.x + 20, sp.y - 36, 26, 16, '#181425');
          px(ctx, sp.x + 22, sp.y - 34, 22, 12, '#facc15');
          ctx.fillStyle = '#181425'; ctx.font = 'bold 10px monospace';
          ctx.fillText(gr, sp.x + 26, sp.y - 25);
        }
        ctx.font = 'bold 10px monospace';
        const tw = ctx.measureText(sp.npcName).width + 14;
        px(ctx, sp.x - tw / 2, sp.y + 24, tw, 16, 'rgba(15,23,42,0.9)');
        px(ctx, sp.x - tw / 2, sp.y + 24, tw, 2, sp.color);
        ctx.fillStyle = '#fef9c3';
        ctx.fillText(sp.npcName, sp.x - tw / 2 + 7, sp.y + 35);

        const d = Math.hypot(owPlayer.x - sp.x, owPlayer.y - sp.y);
        if (d < minDist) { minDist = d; closest = sp; }
      });

      for (let i = owSplashes.length - 1; i >= 0; i--) {
        const s = owSplashes[i];
        s.life--;
        const r = (18 - s.life) * 1.4;
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.strokeRect(Math.round(s.x - r), Math.round(s.y - r / 2), Math.round(r * 2), Math.round(r));
        if (s.life <= 0) owSplashes.splice(i, 1);
      }

      // 7. Pigcoin (+ Compañero P2 en Co-op!)
      if (cw.coopEnabled) {
        const p2F = Math.floor(owPartner.walkTick / 7) % 2;
        if (cw.p2Char === 'guau') drawGuaucoinHD(ctx, owPartner.x, owPartner.y, p2F, owPartner.facingLeft, false, 'normal');
        else drawMichiHD(ctx, owPartner.x, owPartner.y, p2F, owPartner.facingLeft, false, 'normal');
        px(ctx, owPartner.x - 10, owPartner.y - 42, 20, 12, '#0284c7');
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 9px monospace'; ctx.fillText('P2', owPartner.x - 5, owPartner.y - 33);
      }

      const pFrame = Math.floor(owPlayer.walkTick / 7) % 2;
      drawPigcoinHD(ctx, owPlayer.x, owPlayer.y, pFrame, owPlayer.facingLeft, false, 'normal');
      if (cw.coopEnabled) {
        px(ctx, owPlayer.x - 10, owPlayer.y - 46, 20, 12, '#dc2626');
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 9px monospace'; ctx.fillText('P1', owPlayer.x - 5, owPlayer.y - 37);
      }

      ctx.restore();

      // 8. Mini-Mapa de las 8 Islas
      const mmX = VIEW_W - 146, mmY = 12, mmW = 134, mmH = 88;
      px(ctx, mmX - 3, mmY - 3, mmW + 6, mmH + 6, '#181425');
      px(ctx, mmX, mmY, mmW, mmH, '#0369a1');
      BRIDGE_ZONES.forEach(br => {
        if (br.secretOnly && !kingOpen) return;
        px(ctx, mmX + (br.x / WORLD_W) * mmW, mmY + (br.y / WORLD_H) * mmH, Math.max(2, (br.w / WORLD_W) * mmW), Math.max(2, (br.h / WORLD_H) * mmH), br.secretOnly ? '#facc15' : '#d97706');
      });
      ISLAND_ZONES.forEach(isl => {
        px(ctx, mmX + (isl.x / WORLD_W) * mmW, mmY + (isl.y / WORLD_H) * mmH, (isl.w / WORLD_W) * mmW, (isl.h / WORLD_H) * mmH, isl.secretOnly ? (kingOpen ? '#ef4444' : '#64748b') : '#4ade80');
      });
      OVERWORLD_SPOTS.forEach(sp => {
        if (sp.secretOnly && !kingOpen) return;
        const sx = mmX + (sp.x / WORLD_W) * mmW, sy = mmY + (sp.y / WORLD_H) * mmH;
        px(ctx, sx - 2, sy - 2, 4, 4, cw.grades[sp.id] ? '#facc15' : '#ffffff');
      });
      px(ctx, mmX + (owPlayer.x / WORLD_W) * mmW - 3, mmY + (owPlayer.y / WORLD_H) * mmH - 3, 6, 6, tick % 18 < 9 ? '#ef4444' : '#fef08a');

      // 9. Cartel Interactivo
      if (closest !== nearestSpot) {
        nearestSpot = closest;
        if (nearestSpot && promptEl) {
          promptEl.classList.remove('hidden');
          promptEl.innerHTML = `
            <div class="cup-prompt-box" style="border-color:${nearestSpot.color};">
              <div>
                <small>${nearestSpot.npcName.toUpperCase()} — ${nearestSpot.skillTag}</small>
                <strong>${nearestSpot.stageTitle}</strong>
                <p>${nearestSpot.quote}</p>
              </div>
              <button type="button" class="cup-retro-btn cup-btn-enter" id="cup-prompt-go-btn">
                ${nearestSpot.isArmory ? 'Abrir Tienda [ESPACIO]' : 'Elegir Dificultad [ESPACIO]'}
              </button>
            </div>
          `;
          promptEl.querySelector('#cup-prompt-go-btn').onclick = () => {
            if (nearestSpot.isArmory) openGuaucoinShop(() => renderCupheadWorldScreen());
            else openDifficultyContract(nearestSpot.id);
          };
        } else if (promptEl) {
          promptEl.classList.add('hidden');
        }
      }

      activeRaf = requestAnimationFrame(drawOverworldFrame);
    }

    drawOverworldFrame();
  }

  // ============================================================================
  // 10. CINEMÁTICA DE VICTORIA DEL JEFE FINAL + ENTREGA DE LA COPA TINTA 16-BIT
  // ============================================================================
  function playVictoryCinematic(grade = 'S', reward = 300, diffLabel = 'MEDIA') {
    stopCupheadWorld(true);
    mode = 'victory';
    const root = document.getElementById('cuphead-world-root');
    if (!root) return;

    window.AF.dynamicAudio?.playCupKnockout?.();
    window.AF.economy?.launchConfetti?.(160);

    root.innerHTML = `
      <div class="cup-fs-shell">
        <header class="cup-topbar">
          <button type="button" class="cup-retro-btn cup-btn-back" id="cup-vic-back">
            ${ICO.back} <span>Volver a Isla Tinta</span>
          </button>
          <div class="cup-top-brand">
            <span class="cup-title-main">GRAN FINAL DE ISLA TINTA 16-BIT — COPA TINTA DESBLOQUEADA</span>
          </div>
          <span class="cup-badge-pill">${ICO.trophy} <span>RANGO ${grade}</span></span>
        </header>

        <div class="cup-stage-center">
          <canvas id="cup-victory-canvas" width="${VIEW_W}" height="${VIEW_H}" class="cup-pixel-canvas"></canvas>
          <div class="cup-film-vignette" aria-hidden="true"></div>
          <div class="cup-victory-caption">
            <strong>¡CAMPEÓN DE ISLA TINTA 16-BIT! (${diffLabel})</strong>
            <p>Venciste al Rey Deuda-Fácil en sus 3 fases y ganaste la <b>Copa Tinta 16-Bit</b>${reward > 0 ? ` (+${reward} Monedas)` : ''}. ¡Toda la isla celebra tu sabiduría financiera!</p>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#cup-vic-back').onclick = () => renderCupheadWorldScreen();

    const canvas = root.querySelector('#cup-victory-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    let t = 0;
    const fireworks = [];

    function drawVictoryFrame() {
      if (mode !== 'victory' || !document.getElementById('cup-victory-canvas')) return;
      t++;

      if (t % 26 === 0) {
        const fx = 110 + Math.random() * (VIEW_W - 220);
        const fy = 55 + Math.random() * 140;
        const cols = ['#fde047', '#f472b6', '#38bdf8', '#4ade80', '#fb923c'];
        const col = cols[Math.floor(Math.random() * cols.length)];
        for (let i = 0; i < 18; i++) {
          const a = (Math.PI * 2 * i) / 18;
          const spd = 1.4 + Math.random() * 2.8;
          fireworks.push({ x: fx, y: fy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, color: col, life: 42 });
        }
      }

      // Amanecer dorado de celebración
      const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.55, '#9d174d');
      sky.addColorStop(1, '#f59e0b');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);

      // Rayos solares giratorios detrás de la Copa Tinta
      ctx.save();
      ctx.translate(VIEW_W / 2, 175);
      ctx.rotate(t * 0.014);
      for (let r = 0; r < 16; r++) {
        ctx.rotate((Math.PI * 2) / 16);
        ctx.fillStyle = r % 2 === 0 ? 'rgba(254,240,138,0.16)' : 'transparent';
        ctx.fillRect(0, -14, 520, 28);
      }
      ctx.restore();

      // Fuegos artificiales
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const f = fireworks[i];
        f.x += f.vx; f.y += f.vy; f.vy += 0.04; f.life--;
        px(ctx, f.x, f.y, 4, 4, f.color);
        if (f.life <= 0) fireworks.splice(i, 1);
      }

      // Escenario real de la Plaza Dorada
      px(ctx, 0, 326, VIEW_W, 12, '#facc15');
      px(ctx, 0, 338, VIEW_W, 94, '#78350f');
      for (let c = 0; c < 22; c++) px(ctx, c * 36, 338, 34, 94, c % 2 === 0 ? '#92400e' : '#78350f');

      // Todos los héroes y mentores saltando de alegría!
      const hop = (idx) => Math.abs(Math.round(Math.sin(t * 0.14 + idx * 0.9) * 14));
      const f = Math.floor(t / 14) % 2;
      drawClaraHD(ctx, 96, 306 - hop(0), f);
      drawLucasHD(ctx, 176, 306 - hop(1), f);
      drawMichiHD(ctx, 256, 306 - hop(2), f, false, false, 'normal');
      drawPigcoinHD(ctx, 384, 302 - hop(3), f, false, false, 'ready');
      drawGuaucoinHD(ctx, 512, 306 - hop(4), f, true, false, 'normal');
      drawMateoHD(ctx, 592, 306 - hop(5), f);
      drawSofiaHD(ctx, 672, 306 - hop(6), f);
      drawCapiHD(ctx, 448, 308 - hop(7), f);

      // Copa Tinta 16-Bit descendiendo suavemente al centro
      const cupY = Math.min(168, 40 + t * 2.2);
      drawInkCupTrophyHD(ctx, VIEW_W / 2, cupY, t);

      // Banderín Vintage
      px(ctx, 184, 28, 400, 40, '#181425');
      px(ctx, 188, 32, 392, 32, '#b91c1c');
      px(ctx, 188, 32, 392, 4, '#fef08a');
      ctx.fillStyle = '#fef08a'; ctx.font = 'bold 18px monospace';
      ctx.fillText('COPA TINTA 16-BIT GANADA!', 244, 54);

      activeRaf = requestAnimationFrame(drawVictoryFrame);
    }

    drawVictoryFrame();
  }

  // ============================================================================
  // 11. LOS 7 RETOS DE ACCIÓN (1P / 2P CO-OP + AMULETOS + GAMEPAD + 3 FASES REY)
  // ============================================================================
  function launchStage(stageId, diffKey = 'media', extras = {}) {
    stopCupheadWorld(true);
    mode = 'stage';
    const root = document.getElementById('cuphead-world-root');
    if (!root) return;

    const spot = OVERWORLD_SPOTS.find(s => s.id === stageId) || OVERWORLD_SPOTS[0];
    const diff = DIFFICULTIES[diffKey] || DIFFICULTIES.media;
    const cw = ensureCupState();
    const weaponId = cw.weapon || 'coin';
    const charmId = cw.charm || null;
    const isCoop = Boolean(cw.coopEnabled);

    const startHp = diff.playerHp + (charmId === 'extra_hp' ? 1 : 0) + (extras.useTonic ? 1 : 0);
    const startCards = charmId === 'fast_super' ? 1 : 0;
    const p2Name = cw.p2Char === 'guau' ? 'Guaucoin' : 'Michimoney';

    root.innerHTML = `
      <div class="cup-fs-shell">
        <header class="cup-topbar">
          <button type="button" class="cup-retro-btn cup-btn-back" id="cup-stage-back-ow">
            ${ICO.back} <span>Isla Tinta</span>
          </button>

          <div class="cup-top-brand">
            <span class="cup-title-main">${spot.stageTitle.toUpperCase()}</span>
            <span class="cup-badge-pill" style="background:${diff.badgeColor};border-color:#fef08a;">${diff.label}</span>
            <span class="cup-badge-pill" id="cup-hud-hp">${ICO.heart} <span>P1 ${startHp}/${startHp}</span></span>
            ${isCoop ? `<span class="cup-badge-pill" id="cup-hud-hp2" style="border-color:#38bdf8;">${ICO.heart} <span>P2 ${startHp}/${startHp}</span></span>` : ''}
            <span class="cup-badge-pill" id="cup-hud-cards">${ICO.card} <span>${startCards}/5</span></span>
            <span class="cup-badge-pill" id="cup-hud-parry">${ICO.parry} <span>PARRY 0</span></span>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="cup-retro-btn cup-btn-back" id="cup-stage-pause-btn">PAUSA [ESC]</button>
            <button type="button" class="cup-retro-btn cup-btn-super" id="cup-trigger-super-btn" disabled>
              ${ICO.bolt} <span>SÚPER [E]</span>
            </button>
          </div>
        </header>

        <div class="cup-stage-center">
          <canvas id="cup-action-canvas" width="${VIEW_W}" height="${VIEW_H}" class="cup-pixel-canvas"></canvas>
          <div class="cup-film-vignette" aria-hidden="true"></div>
          <div id="cup-announcer-banner" class="cup-announcer-banner">
            <div class="cup-starburst-bg"></div>
            <span class="cup-ann-sub">${spot.kind === 'boss_king' ? 'COMBATE SUPREMO DE 3 FASES' : 'ESTE COMBATE ESTÁ POR COMENZAR'}</span>
            <strong class="cup-ann-big">¡EN SUS MARCAS!</strong>
          </div>
          <div id="cup-pause-overlay" class="cup-result-overlay hidden">
            <div class="cup-chalkboard" style="max-width:430px;">
              <div class="cup-ko-stamp" style="color:#7dd3fc;">COMBATE EN PAUSA</div>
              <h3>${spot.stageTitle} — ${diff.label}</h3>
              <div class="cup-res-actions">
                <button type="button" class="cup-retro-btn cup-btn-enter" id="cup-pause-resume">Continuar</button>
                <button type="button" class="cup-retro-btn cup-btn-weapon" id="cup-pause-retry">Reiniciar</button>
                <button type="button" class="cup-retro-btn cup-btn-back" id="cup-pause-island">Volver a la Isla</button>
              </div>
            </div>
          </div>
          <div id="cup-wisdom-overlay" class="cup-result-overlay hidden"></div>
          <div id="cup-result-overlay" class="cup-result-overlay hidden"></div>
        </div>

        <footer class="cup-bottom-bar cup-controls-bar">
          <div class="cup-touch-dpad">
            <button type="button" class="cup-pad-btn" data-hold="a">◀</button>
            <button type="button" class="cup-pad-btn" data-hold="w">▲</button>
            <button type="button" class="cup-pad-btn" data-hold="s">▼</button>
            <button type="button" class="cup-pad-btn" data-hold="d">▶</button>
          </div>
          <div class="cup-ow-help">
            ${isCoop
              ? `<strong>P1 Pigcoin:</strong> WASD + ESPACIO (Saltar/Parry) + SHIFT (Dash) · <strong>P2 ${p2Name}:</strong> Flechas + ENTER/M (Saltar/Parry) + CTRL/. (Dash) · <strong>¡Haz Parry Rosa al fantasma para revivir!</strong>`
              : spot.kind === 'plane_boss'
                ? '<strong>WASD / Flechas / Control</strong> Volar · <strong>SHIFT / B</strong> Mini-Avión · <strong>Toca orbes rosas</strong> para Súper'
                : '<strong>WASD / Flechas / Control</strong> Mover · <strong>ESPACIO / A</strong> Saltar y Parry Rosa · <strong>SHIFT / B</strong> Dash · <strong>E / X</strong> Súper'}
          </div>
          <div class="cup-touch-actions">
            <button type="button" class="cup-act-btn cup-act-jump" id="cup-btn-jump">SALTAR / PARRY</button>
            <button type="button" class="cup-act-btn cup-act-dash" id="cup-btn-dash">DASH</button>
          </div>
        </footer>
      </div>
    `;

    root.querySelector('#cup-stage-back-ow').onclick = () => renderCupheadWorldScreen();
    root.querySelectorAll('[data-hold]').forEach(btn => {
      const k = btn.dataset.hold;
      btn.onpointerdown = () => { activeKeys[k] = true; };
      btn.onpointerup = btn.onpointerleave = () => { activeKeys[k] = false; };
    });

    const canvas = root.querySelector('#cup-action-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const bannerEl = root.querySelector('#cup-announcer-banner');
    const pauseEl = root.querySelector('#cup-pause-overlay');
    const wisdomEl = root.querySelector('#cup-wisdom-overlay');
    const resultEl = root.querySelector('#cup-result-overlay');
    let stagePaused = false;
    function toggleStagePause() {
      if (st.phase !== 'play') return;
      stagePaused = !stagePaused;
      if (pauseEl) pauseEl.classList.toggle('hidden', !stagePaused);
    }
    root.querySelector('#cup-stage-pause-btn').onclick = toggleStagePause;
    root.querySelector('#cup-pause-resume').onclick = toggleStagePause;
    root.querySelector('#cup-pause-retry').onclick = () => launchStage(stageId, diffKey, {});
    root.querySelector('#cup-pause-island').onclick = () => renderCupheadWorldScreen();
    const hpHud = root.querySelector('#cup-hud-hp');
    const hpHud2 = root.querySelector('#cup-hud-hp2');
    const cardsHud = root.querySelector('#cup-hud-cards');
    const parryHud = root.querySelector('#cup-hud-parry');
    const superBtn = root.querySelector('#cup-trigger-super-btn');

    const groundY = 342;
    const isBossKind = ['boss_ground', 'plane_boss', 'boss_octo', 'boss_theater', 'boss_king'].includes(spot.kind);
    const baseBossHp = spot.kind === 'boss_king' ? 165 : spot.kind === 'boss_theater' ? 115 : spot.kind === 'boss_octo' ? 108 : spot.kind === 'boss_ground' ? 100 : 95;
    // En 2P escalamos ligeramente el HP del jefe (+28%) para que sea divertido en equipo sin hacerse eterno
    const finalBossHp = Math.round(baseBossHp * diff.bossHpMult * (isCoop ? 1.28 : 1));

    function makePlayer(slot) {
      return {
        slot,
        isP2: slot === 1,
        charId: slot === 0 ? 'pig' : cw.p2Char,
        label: slot === 0 ? 'P1' : 'P2',
        x: slot === 0 ? 128 : 82,
        y: spot.kind === 'plane_boss' ? (slot === 0 ? 175 : 245) : groundY,
        vx: 0, vy: 0, onGround: true, facingLeft: false,
        hp: startHp, maxHp: startHp, invuln: 0,
        shield: charmId === 'emergency_shield' ? 1 : 0,
        dashTimer: 0, dashCd: 0, shootCd: 0, parryFlash: 0,
        dead: false, ghostX: 0, ghostY: 0, revives: 0
      };
    }

    const st = {
      t: 0, phase: 'intro', introTicks: 0, startMs: Date.now(),
      players: isCoop ? [makePlayer(0), makePlayer(1)] : [makePlayer(0)],
      cards: startCards, supersUsed: 0, parries: 0,
      wisdomAsked: false, wisdomWon: false,
      superAnimTimer: 0,
      vaultMoney: 100,
      needsCollected: 0,
      shake: 0, hitstop: 0,
      bullets: [], eBullets: [], enemies: [], pickups: [], particles: [], floats: [],
      bossHp: isBossKind ? finalBossHp : 0,
      bossMaxHp: isBossKind ? finalBossHp : 1,
      bossX: 840, bossTargetX: 612,
      bossY: spot.kind === 'plane_boss' ? 195 : 278,
      bossVy: 1.55 * diff.speedMult, bossHurt: 0,
      kingPhaseAnnounced: 1,
      goalProgress: 0,
      goalMax: spot.kind === 'parry_vault' ? (diffKey === 'avanzada' ? 15 : diffKey === 'dificil' ? 12 : 8) : 100,
      runDistTarget: diffKey === 'avanzada' ? 2750 : diffKey === 'dificil' ? 2350 : 1950,
      scrollX: 0
    };

    // Secuencia Cinematográfica de Entrada estilo Cuphead
    window.AF.dynamicAudio?.playCupWallop?.();
    setTimeout(() => {
      if (mode !== 'stage' || !bannerEl || !bannerEl.isConnected) return;
      bannerEl.innerHTML = `
        <div class="cup-starburst-bg"></div>
        <span class="cup-ann-sub">${spot.skillTag} • ${diff.label}${isCoop ? ' • 2P CO-OP' : ''}</span>
        <strong class="cup-ann-big" style="color:#fde047;">¡LISTO!</strong>
      `;
    }, 850);
    setTimeout(() => {
      if (mode !== 'stage' || !bannerEl || !bannerEl.isConnected) return;
      bannerEl.innerHTML = `
        <div class="cup-starburst-bg is-hot"></div>
        <strong class="cup-ann-wallop">¡A DARLE!</strong>
      `;
      st.shake = 14;
      window.AF.dynamicAudio?.playCupParry?.();
    }, 1550);
    setTimeout(() => {
      if (mode !== 'stage' || !bannerEl || !bannerEl.isConnected) return;
      bannerEl.classList.add('hidden');
      st.phase = 'play';
      st.startMs = Date.now();
    }, 2250);

    function syncHud() {
      const p1 = st.players[0];
      const p2 = st.players[1];
      if (hpHud && p1) hpHud.innerHTML = `${ICO.heart} <span>${isCoop ? 'P1' : 'HP'} ${Math.max(0, p1.hp)}/${p1.maxHp}${p1.shield ? '+ESC' : ''}</span>`;
      if (hpHud2 && p2) hpHud2.innerHTML = `${ICO.heart} <span>P2 ${p2.dead ? 'FANTASMA' : `${Math.max(0, p2.hp)}/${p2.maxHp}${p2.shield ? '+ESC' : ''}`}</span>`;
      if (cardsHud) cardsHud.innerHTML = `${ICO.card} <span>${Math.floor(st.cards)}/5</span>`;
      if (parryHud) parryHud.innerHTML = `${ICO.parry} <span>PARRY ${st.parries}</span>`;
      if (superBtn) superBtn.disabled = st.cards < 2 || st.phase !== 'play';
    }

    function addParticles(x, y, color, count = 12) {
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 1.8 + Math.random() * 3.6;
        st.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, color, life: 24 });
      }
    }

    function addFloat(x, y, text, color) {
      st.floats.push({ x, y, text, color, life: 46 });
    }

    // PREGUNTA "GOLPE DE SABIDURÍA" (Con soporte de Pista Financiera + Revive en 2P + Doble Rayo!)
    function triggerWisdomMoment() {
      if (st.wisdomAsked || st.phase !== 'play') return;
      st.wisdomAsked = true;
      st.phase = 'wisdom';
      activeKeys = {};

      const bankByDiff = spot.wisdomBank?.[diffKey] || spot.wisdomBank?.media || [];
      const item = bankByDiff[Math.floor(Math.random() * bankByDiff.length)];
      if (!item || !wisdomEl) { st.phase = 'play'; return; }

      let opts = item.opts.map((txt, idx) => ({ txt, ok: idx === item.correct }));
      if (extras.useHint && opts.length > 2) {
        const wrongIdx = opts.findIndex(o => !o.ok);
        if (wrongIdx >= 0) opts.splice(wrongIdx, 1);
      }
      opts = opts.sort(() => Math.random() - 0.5);

      wisdomEl.classList.remove('hidden');
      wisdomEl.innerHTML = `
        <div class="cup-chalkboard" style="max-width:590px;">
          <div class="cup-wisdom-kicker">${ICO.book} <span>GOLPE DE SABIDURÍA (${diff.label}) — ${spot.skillTag}</span></div>
          <h3 style="margin:6px 0 10px;font-size:1.1rem;line-height:1.36;">${item.q}</h3>
          <p style="font-family:var(--font-ui,sans-serif);font-size:0.82rem;color:#cbd5e1;margin:0 0 12px;">
            ${extras.useHint ? '<strong style="color:#7dd3fc;">[Pista Financiera aplicada: se eliminó 1 opción falsa]</strong> ' : ''}
            Si aciertas, desatarás el <strong>${isCoop ? 'Doble Súper Rayo Dorado' : 'Súper Rayo Dorado de Sabiduría'}</strong> y recuperarás salud.
          </p>
          <div class="cup-wisdom-opts">
            ${opts.map((o, i) => `
              <button type="button" class="cup-wisdom-btn" data-wok="${o.ok}">
                <span class="cup-wisdom-num">${i + 1}</span>
                <span>${o.txt}</span>
              </button>
            `).join('')}
          </div>
          <div id="cup-wisdom-fb" style="margin-top:10px;font-family:var(--font-ui,sans-serif);font-size:0.86rem;font-weight:800;min-height:1.3em;"></div>
        </div>
      `;

      wisdomEl.querySelectorAll('.cup-wisdom-btn').forEach(btn => {
        btn.onclick = () => {
          wisdomEl.querySelectorAll('.cup-wisdom-btn').forEach(b => b.disabled = true);
          const ok = btn.dataset.wok === 'true';
          const fb = wisdomEl.querySelector('#cup-wisdom-fb');
          if (ok) {
            st.wisdomWon = true;
            btn.classList.add('is-ok');
            if (fb) { fb.style.color = '#86efac'; fb.textContent = '¡CORRECTO! ¡PREPARANDO SÚPER GOLPE DE SABIDURÍA!'; }
            window.AF.dynamicAudio?.playCupSuper?.();
            setTimeout(() => {
              wisdomEl.classList.add('hidden');
              st.phase = 'super_cinematic';
              st.superAnimTimer = 135;
              st.eBullets = [];
              st.enemies = [];
              st.cards = Math.min(5, Math.floor(st.cards) + 2);
              st.players.forEach(p => {
                if (p.dead) { p.dead = false; p.hp = 2; p.x = 120; p.y = spot.kind === 'plane_boss' ? 210 : groundY; p.invuln = 90; }
                else if (p.hp < p.maxHp) p.hp++;
              });
              syncHud();
            }, 620);
          } else {
            btn.classList.add('is-bad');
            if (fb) { fb.style.color = '#fda4af'; fb.textContent = 'Respuesta incorrecta. Tu racha vuelve a 0; sigue luchando.'; }
            window.AF.dynamicAudio?.playPixelHurt?.();
            if (window.AF.gameState) {
              window.AF.gameState.streak = 0;
              window.AF.saveSystem?.saveState?.();
              if (typeof window.updateUI === 'function') window.updateUI();
            }
            setTimeout(() => {
              wisdomEl.classList.add('hidden');
              st.phase = 'play';
              syncHud();
            }, 1100);
          }
        };
      });
    }

    function hurtPlayer(p) {
      if (!p || p.dead || p.invuln > 0 || p.dashTimer > 0 || st.phase !== 'play') return;
      if (p.shield > 0) {
        p.shield--;
        p.invuln = diff.invulnFrames;
        addParticles(p.x, p.y, '#38bdf8', 18);
        addFloat(p.x - 24, p.y - 34, 'ESCUDO!', '#7dd3fc');
        window.AF.dynamicAudio?.playCupParry?.();
        syncHud();
        return;
      }
      p.hp--;
      p.invuln = diff.invulnFrames;
      st.shake = 12;
      addParticles(p.x, p.y, '#ef4444', 16);
      addFloat(p.x - 18, p.y - 32, `${p.label} -1 HP`, '#fda4af');
      window.AF.dynamicAudio?.playPixelHurt?.();

      if (p.hp <= 0) {
        p.dead = true;
        p.ghostX = p.x;
        p.ghostY = p.y - 16;
        if (st.players.every(pl => pl.dead)) {
          syncHud();
          finishStage(false);
          return;
        } else {
          addFloat(p.x - 30, p.y - 46, 'PARRY PARA REVIVIR!', '#f9a8d4');
        }
      }
      syncHud();
    }

    function tryParryForPlayer(p, autoOnly = false) {
      if (!p || p.dead || st.phase !== 'play') return false;
      const parryR = charmId === 'magnet_parry' ? 95 : 62;
      const cardGain = charmId === 'fast_super' ? 1.6 : 1;

      // 1. Prioridad máxima: ¡REVIVIR AL COMPAÑERO FANTASMA CON PARRY ROSA!
      for (const mate of st.players) {
        if (mate !== p && mate.dead && mate.ghostY > 14 && Math.hypot(mate.ghostX - p.x, mate.ghostY - p.y) < parryR + 14) {
          mate.dead = false;
          mate.hp = 2;
          mate.invuln = 115;
          mate.x = mate.ghostX;
          mate.y = spot.kind === 'plane_boss' ? mate.ghostY : Math.min(groundY, mate.ghostY);
          mate.vy = -6;
          p.vy = -10.8;
          p.parryFlash = 16;
          p.revives++;
          st.parries++;
          st.cards = Math.min(5, st.cards + cardGain);
          st.hitstop = 5;
          addParticles(mate.x, mate.y, '#f472b6', 24);
          addParticles(mate.x, mate.y, '#fde047', 16);
          addFloat(mate.x - 32, mate.y - 36, 'REVIVIDO!!', '#fde047');
          window.AF.dynamicAudio?.playCupParry?.();
          syncHud();
          return true;
        }
      }

      // 2. Parry sobre orbes rosas enemigos
      for (let i = st.eBullets.length - 1; i >= 0; i--) {
        const b = st.eBullets[i];
        if (b.pink && Math.hypot(b.x - p.x, b.y - p.y) < (autoOnly ? parryR - 14 : parryR)) {
          st.eBullets.splice(i, 1);
          if (spot.kind !== 'plane_boss') p.vy = -10.8;
          st.parries++;
          st.cards = Math.min(5, st.cards + cardGain);
          p.parryFlash = 14;
          st.hitstop = 4;
          addParticles(b.x, b.y, '#f472b6', 18);
          addFloat(b.x - 24, b.y - 18, 'PARRY +1', '#f9a8d4');
          window.AF.dynamicAudio?.playCupParry?.();
          if (spot.kind === 'parry_vault') {
            st.goalProgress++;
            st.vaultMoney = Math.round(st.vaultMoney * 1.1);
            if (st.goalProgress >= Math.floor(st.goalMax / 2) && !st.wisdomAsked) triggerWisdomMoment();
            if (st.goalProgress >= st.goalMax) finishStage(true);
          }
          syncHud();
          return true;
        }
      }
      return false;
    }

    function triggerJumpOrParry(p) {
      if (!p || p.dead || st.phase !== 'play' || spot.kind === 'plane_boss') return;
      if (!p.onGround) {
        tryParryForPlayer(p, false);
        return;
      }
      p.vy = -11.6;
      p.onGround = false;
      addParticles(p.x, p.y + 16, '#fef3c7', 7);
      window.AF.dynamicAudio?.playPixelJump?.();
    }

    function triggerDash(p) {
      if (!p || p.dead || st.phase !== 'play' || p.dashCd > 0) return;
      p.dashTimer = charmId === 'smoke_dash' ? 19 : 14;
      p.dashCd = charmId === 'smoke_dash' ? 32 : 38;
      if (charmId === 'smoke_dash') p.invuln = Math.max(p.invuln, 22);
      addParticles(p.x, p.y, charmId === 'smoke_dash' ? '#cbd5e1' : '#ffffff', 12);
      window.AF.dynamicAudio?.playCupDash?.();
    }

    function triggerSuper(caster) {
      const p = caster && !caster.dead ? caster : st.players.find(pl => !pl.dead);
      if (!p || st.phase !== 'play' || st.cards < 2) return;
      st.cards -= 2; st.supersUsed++;
      st.shake = 18; st.hitstop = 5;
      window.AF.dynamicAudio?.playCupSuper?.();
      addFloat(p.x - 10, p.y - 46, 'SUPER ALCANCIA!', '#fde047');
      addParticles(p.x + 28, p.y, '#facc15', 24);
      st.eBullets = st.eBullets.filter(b => b.pink);
      st.bullets.push({ x: p.x + 22, y: p.y - 8, vx: 11, vy: 0, dmg: 22, big: true, color: '#facc15' });
      if (spot.kind === 'parry_vault') {
        st.goalProgress = Math.min(st.goalMax, st.goalProgress + 2);
        st.vaultMoney = Math.round(st.vaultMoney * 1.21);
        if (st.goalProgress >= st.goalMax) finishStage(true);
      }
      syncHud();
    }

    function firePlayerWeapon(p) {
      if (spot.kind === 'parry_vault' || p.dead) return;
      const sx = p.x + 20, sy = p.y - 8;
      if (weaponId === 'spread') {
        [-2.0, 0, 2.0].forEach(vy => st.bullets.push({ x: sx, y: sy, vx: 9.8, vy, dmg: 1.35, color: '#4ade80' }));
      } else if (weaponId === 'chaser') {
        st.bullets.push({ x: sx, y: sy, vx: 8.6, vy: 0, dmg: 1.3, homing: true, color: '#38bdf8' });
      } else if (weaponId === 'boomerang') {
        st.bullets.push({ x: sx, y: sy, vx: 10.4, vy: 0, dmg: 2.1, boom: true, age: 0, color: '#fb923c' });
      } else if (weaponId === 'laser') {
        st.bullets.push({ x: sx, y: sy, vx: 15.5, vy: 0, dmg: 2.25, pierce: true, laser: true, color: '#c084fc' });
      } else {
        st.bullets.push({ x: sx, y: sy, vx: 11.6, vy: 0, dmg: 1.85, color: '#facc15' });
      }
    }

    function finishStage(won) {
      if (st.phase === 'ko' || st.phase === 'lose') return;
      st.phase = won ? 'ko' : 'lose';
      const elapsedSec = Math.max(1, (Date.now() - st.startMs) / 1000);
      const bestHp = Math.max(...st.players.map(p => p.hp));
      const allFull = st.players.every(p => !p.dead && p.hp === p.maxHp);

      if (won) {
        window.AF.dynamicAudio?.playCupKnockout?.();
        window.AF.economy?.launchConfetti?.(100);
        let grade = 'B';
        if (allFull && st.wisdomWon && st.parries >= 2) grade = diff.maxGrade;
        else if (bestHp >= 2 && (st.wisdomWon || st.parries >= 2)) grade = diffKey === 'avanzada' ? 'S' : 'A+';
        else if (bestHp >= 2) grade = 'A';

        const rankOrder = { B: 1, A: 2, 'A+': 3, S: 4, 'S+': 5 };
        const prevMain = cw.grades[stageId];
        if (!prevMain || (rankOrder[grade] || 0) > (rankOrder[prevMain] || 0)) cw.grades[stageId] = grade;
        const diffGradeKey = `${stageId}_${diffKey}`;
        const prevDiff = cw.grades[diffGradeKey];
        if (!prevDiff || (rankOrder[grade] || 0) > (rankOrder[prevDiff] || 0)) cw.grades[diffGradeKey] = grade;
        cw.totalParries = (cw.totalParries || 0) + st.parries;
        if (spot.kind === 'boss_king') cw.kingDefeated = true;

        const baseReward = spot.kind === 'boss_king'
          ? 260
          : (grade === 'S+' ? 115 : grade === 'S' ? 100 : grade === 'A+' ? 85 : 70);
        const reward = Math.round(baseReward * diff.rewardMult);
        const state = window.AF.gameState;
        if (state) {
          state.coins = (state.coins || 0) + reward;
          state.totalCoinsEarned = (state.totalCoinsEarned || 0) + reward;
          state.xp = (state.xp || 0) + Math.round((spot.kind === 'boss_king' ? 180 : 75) * diff.rewardMult);
          window.AF.economy?.recordTransaction?.('earned', reward, `Isla Tinta (${diff.label}): ${spot.stageTitle} [${grade}]`);
          window.AF.saveSystem?.saveState?.();
          if (typeof window.updateUI === 'function') window.updateUI();
        }

        // ¡SI VENCIÓ AL REY DEUDA-FÁCIL, LANZAR LA CINEMÁTICA DE VICTORIA DE LA COPA TINTA!
        if (spot.kind === 'boss_king') {
          setTimeout(() => playVictoryCinematic(grade, reward, diff.label), 700);
          return;
        }

        const justUnlockedKing = isKingUnlocked(cw) && !cw.kingDefeated;

        if (resultEl) {
          resultEl.classList.remove('hidden');
          resultEl.innerHTML = `
            <div class="cup-chalkboard">
              <div class="cup-ko-stamp">KNOCKOUT!</div>
              <h3>${spot.stageTitle} — ${diff.label}</h3>
              ${justUnlockedKing ? '<div class="cup-king-unlock-alert">¡6/6 CONTRATOS COMPLETOS! EL PUENTE DORADO AL REY DEUDA-FÁCIL ESTÁ ABIERTO</div>' : ''}
              <div class="cup-score-rows">
                <div><span>TIEMPO</span><strong>${elapsedSec.toFixed(1)}s</strong></div>
                <div><span>SALUD RESTANTE</span><strong>${bestHp} / ${startHp}</strong></div>
                <div><span>PARRIES ROSAS</span><strong>${st.parries}</strong></div>
                <div><span>GOLPE DE SABIDURÍA</span><strong>${st.wisdomWon ? 'EJECUTADO' : 'NO ACTIVADO'}</strong></div>
                <div><span>PREMIO OBTENIDO</span><strong style="color:#fde047;">+${reward} Monedas</strong></div>
              </div>
              <div class="cup-takeaway-box">
                <small>LECCIÓN FINANCIERA — ${spot.skillTag}</small>
                <p>${spot.takeaway}</p>
              </div>
              <div class="cup-grade-seal">CALIFICACIÓN: <strong>${grade}</strong></div>
              <div class="cup-res-actions">
                <button type="button" class="cup-retro-btn cup-btn-enter" id="cup-res-island">Volver a la Isla</button>
                <button type="button" class="cup-retro-btn cup-btn-weapon" id="cup-res-retry">Cambiar Dificultad / Repetir</button>
              </div>
            </div>
          `;
          resultEl.querySelector('#cup-res-island').onclick = () => renderCupheadWorldScreen();
          resultEl.querySelector('#cup-res-retry').onclick = () => {
            renderCupheadWorldScreen();
            setTimeout(() => openDifficultyContract(stageId), 60);
          };
        }
      } else {
        if (resultEl) {
          resultEl.classList.remove('hidden');
          resultEl.innerHTML = `
            <div class="cup-chalkboard is-lose">
              <div class="cup-ko-stamp" style="color:#fda4af;">INTENTO FALLIDO</div>
              <h3>${spot.stageTitle} — ${diff.label}</h3>
              <div class="cup-takeaway-box">
                <small>CONSEJO DE ${spot.npcName.toUpperCase()}</small>
                <p>${spot.takeaway} Puedes equipar Amuletos o comprar un Tónico +1 HP en la Tienda de Guaucoin.</p>
              </div>
              <div class="cup-res-actions">
                <button type="button" class="cup-retro-btn cup-btn-enter" id="cup-res-retry">Reintentar (${diff.label})</button>
                <button type="button" class="cup-retro-btn cup-btn-weapon" id="cup-res-shop">Ir a la Tienda</button>
                <button type="button" class="cup-retro-btn cup-btn-back" id="cup-res-island">Volver a la Isla</button>
              </div>
            </div>
          `;
          resultEl.querySelector('#cup-res-retry').onclick = () => launchStage(stageId, diffKey, {});
          resultEl.querySelector('#cup-res-shop').onclick = () => {
            renderCupheadWorldScreen();
            setTimeout(() => openGuaucoinShop(() => renderCupheadWorldScreen()), 60);
          };
          resultEl.querySelector('#cup-res-island').onclick = () => renderCupheadWorldScreen();
        }
      }
      syncHud();
    }

    root.querySelector('#cup-btn-jump').onclick = () => triggerJumpOrParry(st.players[0]);
    root.querySelector('#cup-btn-dash').onclick = () => triggerDash(st.players[0]);
    superBtn.onclick = () => triggerSuper(st.players[0]);

    bindKeys((k, code) => {
      if (k === 'escape' || k === 'p') { toggleStagePause(); return; }
      if (stagePaused) return;
      const p1 = st.players[0];
      const p2 = st.players[1];
      if (!isCoop) {
        if (k === ' ' || k === 'arrowup' || k === 'w') triggerJumpOrParry(p1);
        else if (k === 'shift' || k === 'x') triggerDash(p1);
        else if (k === 'e' || k === 'c') triggerSuper(p1);
      } else {
        // P1 (WASD + Espacio + ShiftLeft/Q + E)
        if (k === ' ' || k === 'w') triggerJumpOrParry(p1);
        else if (code === 'shiftleft' || k === 'q') triggerDash(p1);
        else if (k === 'e') triggerSuper(p1);
        // P2 (Flechas + Enter/M/0 + Control/./N + K/L)
        if (p2) {
          if (k === 'arrowup' || k === 'enter' || k === 'm' || k === '0') triggerJumpOrParry(p2);
          else if (k === 'control' || code === 'shiftright' || k === '.' || k === 'n') triggerDash(p2);
          else if (k === 'k' || k === 'l') triggerSuper(p2);
        }
      }
    });

    function stepActionFrame() {
      if (mode !== 'stage' || !document.getElementById('cup-action-canvas')) return;
      if (stagePaused) {
        activeRaf = requestAnimationFrame(stepActionFrame);
        return;
      }
      st.t++;

      if (st.hitstop > 0) {
        st.hitstop--;
        activeRaf = requestAnimationFrame(stepActionFrame);
        return;
      }

      if (st.phase === 'intro') {
        st.introTicks++;
        if (st.bossX > st.bossTargetX) st.bossX = Math.max(st.bossTargetX, st.bossX - 4.5);
      }

      // Navegación con Control dentro del modal de Golpe de Sabiduría
      if (st.phase === 'wisdom' && wisdomEl) {
        const gp1 = window.AF.gamepad?.getPlayerState?.(0);
        if (gp1 && gp1.connected) {
          const wBtns = Array.from(wisdomEl.querySelectorAll('.cup-wisdom-btn:not(:disabled)'));
          if (wBtns.length > 0) {
            if (typeof st.wisdomGpIdx !== 'number') st.wisdomGpIdx = 0;
            if (gp1.downPressed) st.wisdomGpIdx = (st.wisdomGpIdx + 1) % wBtns.length;
            if (gp1.upPressed) st.wisdomGpIdx = (st.wisdomGpIdx - 1 + wBtns.length) % wBtns.length;
            wBtns.forEach((b, i) => b.classList.toggle('is-gp-focus', i === st.wisdomGpIdx));
            if (gp1.jumpPressed) wBtns[st.wisdomGpIdx]?.click();
          }
        }
      }

      // ESCENA CINEMATOGRÁFICA DEL SÚPER GOLPE DE SABIDURÍA (135 frames!)
      if (st.phase === 'super_cinematic') {
        st.superAnimTimer--;
        if (st.superAnimTimer > 95) {
          if (st.superAnimTimer % 4 === 0) {
            st.players.forEach(p => { if (!p.dead) addParticles(p.x + 10, p.y - 12, '#fde047', 6); });
          }
        } else if (st.superAnimTimer > 25) {
          st.shake = 10;
          st.bossHurt = 8;
          if (st.superAnimTimer % 6 === 0) {
            if (isBossKind) {
              const dmgTick = Math.max(2.4, (st.bossMaxHp * 0.28) / 11);
              st.bossHp = Math.max(6, st.bossHp - dmgTick);
              addParticles(st.bossX - 20, st.bossY, '#facc15', 14);
              addParticles(st.bossX, st.bossY - 10, '#ffffff', 8);
              window.AF.dynamicAudio?.playPixelHit?.();
            } else if (spot.kind === 'parry_vault') {
              st.vaultMoney = Math.round(st.vaultMoney * 1.04);
              addParticles(384, 210, '#facc15', 10);
            } else {
              st.scrollX += 46;
              addParticles(520, 260, '#fde047', 12);
            }
          }
        }
        if (st.superAnimTimer <= 0) {
          if (spot.kind === 'parry_vault') st.goalProgress = Math.min(st.goalMax - 1, st.goalProgress + 2);
          addFloat(isBossKind ? st.bossX - 50 : 310, 150, 'GOLPE DE SABIDURIA!', '#fef08a');
          st.phase = 'play';
          syncHud();
        }
      }

      // LÓGICA NORMAL DE COMBATE (1P o 2P + GAMEPAD P1/P2)
      if (st.phase === 'play') {
        if (st.bossHurt > 0) st.bossHurt--;

        const gpStates = [
          window.AF.gamepad?.getPlayerState?.(0),
          window.AF.gamepad?.getPlayerState?.(1)
        ];

        st.players.forEach((p, idx) => {
          const gp = gpStates[idx];
          if (p.dead) {
            // Fantasma rosa asciende lentamente dando oportunidad de Parry Rosa
            if (p.ghostY > -30) p.ghostY -= 0.72;
            return;
          }

          if (p.invuln > 0) p.invuln--;
          if (p.dashCd > 0) p.dashCd--;
          if (p.parryFlash > 0) p.parryFlash--;

          if (gp && gp.connected) {
            if (gp.jumpPressed) triggerJumpOrParry(p);
            if (gp.dashPressed) triggerDash(p);
            if (gp.superPressed) triggerSuper(p);
          }

          let mvX = 0, mvY = 0;
          if (!isCoop) {
            if (activeKeys['a'] || activeKeys['arrowleft']) mvX -= 1;
            if (activeKeys['d'] || activeKeys['arrowright']) mvX += 1;
            if (activeKeys['w'] || activeKeys['arrowup']) mvY -= 1;
            if (activeKeys['s'] || activeKeys['arrowdown']) mvY += 1;
          } else if (idx === 0) {
            if (activeKeys['a']) mvX -= 1;
            if (activeKeys['d']) mvX += 1;
            if (activeKeys['w']) mvY -= 1;
            if (activeKeys['s']) mvY += 1;
          } else {
            if (activeKeys['arrowleft']) mvX -= 1;
            if (activeKeys['arrowright']) mvX += 1;
            if (activeKeys['arrowup']) mvY -= 1;
            if (activeKeys['arrowdown']) mvY += 1;
          }
          if (gp && gp.connected) {
            if (Math.abs(gp.dx) > 0.22) mvX += gp.dx;
            if (Math.abs(gp.dy) > 0.22) mvY += gp.dy;
          }

          if (spot.kind === 'plane_boss') {
            const isMini = (!isCoop && Boolean(activeKeys['shift'] || activeKeys['x'])) ||
              (isCoop && idx === 0 && Boolean(activeKeys['shiftleft'] || activeKeys['q'])) ||
              (isCoop && idx === 1 && Boolean(activeKeys['control'] || activeKeys['shiftright'] || activeKeys['.'])) ||
              Boolean(gp && gp.dash);
            const spd = isMini ? 6.4 : 4.9;
            p.x += Math.max(-1, Math.min(1, mvX)) * spd;
            p.y += Math.max(-1, Math.min(1, mvY)) * spd;
            p.x = Math.max(44, Math.min(440, p.x));
            p.y = Math.max(46, Math.min(378, p.y));
            tryParryForPlayer(p, true);
          } else {
            if (p.dashTimer > 0) {
              p.dashTimer--;
              const dashSpd = charmId === 'smoke_dash' ? 10.6 : 9.2;
              p.x += (p.facingLeft ? -dashSpd : dashSpd);
              p.vy = 0;
            } else {
              const spd = 5.1;
              if (mvX < -0.15) { p.x -= spd; p.facingLeft = true; }
              if (mvX > 0.15) { p.x += spd; p.facingLeft = false; }
              p.vy += 0.56; p.y += p.vy;
              if (p.y >= groundY) { p.y = groundY; p.vy = 0; p.onGround = true; }
              // Amuleto Parry Magnético: auto-parry al estar en el aire cerca de un orbe rosa o fantasma!
              if (!p.onGround && charmId === 'magnet_parry') {
                tryParryForPlayer(p, true);
              }
            }
            const maxX = isBossKind ? 495 : 716;
            p.x = Math.max(40, Math.min(maxX, p.x));
          }

          p.shootCd--;
          if (p.shootCd <= 0 && spot.kind !== 'parry_vault') {
            firePlayerWeapon(p);
            p.shootCd = weaponId === 'spread' ? 13 : weaponId === 'boomerang' ? 15 : weaponId === 'laser' ? 12 : 9;
          }
        });

        const alivePlayers = st.players.filter(p => !p.dead);
        const focusPlayer = alivePlayers[st.t % Math.max(1, alivePlayers.length)] || st.players[0];

        // Patrones de los 7 retos (con 3 Fases reales para el Rey Deuda-Fácil!)
        if (isBossKind) {
          const hpFrac = st.bossHp / st.bossMaxHp;
          const kingStage = spot.kind === 'boss_king' ? (hpFrac <= 0.34 ? 3 : hpFrac <= 0.67 ? 2 : 1) : (hpFrac <= 0.5 ? 2 : 1);
          if (spot.kind === 'boss_king' && kingStage > st.kingPhaseAnnounced) {
            st.kingPhaseAnnounced = kingStage;
            st.shake = 18;
            addParticles(st.bossX, st.bossY, '#facc15', 28);
            addFloat(st.bossX - 75, st.bossY - 62, kingStage === 2 ? 'FASE 2: TRONO OSCURO!' : 'FASE 3: DRAGON DORADO!', '#fde047');
            window.AF.dynamicAudio?.playCupSuper?.();
          }

          const phase2 = kingStage >= 2;
          if (phase2 && !st.wisdomAsked) triggerWisdomMoment();

          if (spot.kind === 'plane_boss') {
            st.bossY = 195 + Math.sin(st.t * 0.042 * diff.speedMult) * 102;
          } else {
            const mult = kingStage === 3 ? 1.55 : phase2 ? 1.28 : 1;
            st.bossY += st.bossVy * mult;
            if (st.bossY < 126 || st.bossY > 296) st.bossVy *= -1;
          }

          const baseRate = kingStage === 3 ? 34 : phase2 ? 40 : 52;
          const fireRate = Math.max(22, Math.round(baseRate * diff.fireDelayMult));
          if (st.t % fireRate === 0) {
            const isPink = st.t % (fireRate * 3) === 0;
            const ang = Math.atan2((focusPlayer.y - 12) - st.bossY, focusPlayer.x - st.bossX);
            const spd = (kingStage === 3 ? 5.2 : phase2 ? 4.7 : 4.0) * diff.speedMult;
            st.eBullets.push({ x: st.bossX - 30, y: st.bossY, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, pink: isPink, r: isPink ? 13 : 8 });
            if ((diffKey === 'avanzada' || (diffKey === 'dificil' && phase2) || kingStage === 3) && !isPink) {
              st.eBullets.push({ x: st.bossX - 30, y: st.bossY, vx: Math.cos(ang + 0.27) * spd, vy: Math.sin(ang + 0.27) * spd, pink: false, r: 8 });
              if (diffKey === 'avanzada' || kingStage === 3) {
                st.eBullets.push({ x: st.bossX - 30, y: st.bossY, vx: Math.cos(ang - 0.27) * spd, vy: Math.sin(ang - 0.27) * spd, pink: false, r: 8 });
              }
            }
          }
          if (spot.kind === 'plane_boss' && st.t % Math.round(86 * diff.fireDelayMult) === 0) {
            st.enemies.push({ x: VIEW_W + 10, y: 64 + Math.random() * 290, vx: -3.2 * diff.speedMult, hp: diffKey === 'media' ? 2 : 3, kind: 'ant' });
          }
        } else if (spot.kind === 'parry_vault') {
          if (st.t % Math.round(48 * diff.fireDelayMult) === 0) {
            const fromRight = Math.random() > 0.25;
            st.eBullets.push({ x: fromRight ? VIEW_W + 6 : -6, y: 186 + Math.random() * 88, vx: (fromRight ? -3.0 : 3.0) * diff.speedMult, vy: 0, pink: true, r: 14 });
          }
          const trapPeriod = Math.round((diffKey === 'media' ? 105 : 78) * diff.fireDelayMult);
          if (st.t % trapPeriod === 0) {
            st.eBullets.push({ x: VIEW_W + 6, y: groundY + 4, vx: -3.8 * diff.speedMult, vy: 0, pink: false, r: 9 });
          }
        } else if (spot.kind === 'run_gun') {
          st.scrollX += 2.5 * diff.speedMult;
          st.goalProgress = Math.min(100, (st.scrollX / st.runDistTarget) * 100);
          if (st.goalProgress >= 50 && !st.wisdomAsked) triggerWisdomMoment();
          if (st.goalProgress >= 100) finishStage(true);
          if (st.t % Math.round(62 * diff.fireDelayMult) === 0) {
            st.enemies.push({ x: VIEW_W + 10, y: groundY - 4, vx: -3.5 * diff.speedMult, hp: diffKey === 'media' ? 2 : diffKey === 'dificil' ? 4 : 5, kind: 'bot' });
          }
          if (st.t % 82 === 0) st.eBullets.push({ x: VIEW_W + 10, y: 234, vx: -3.8 * diff.speedMult, vy: 0, pink: true, r: 13 });
          if (st.t % 90 === 0) st.pickups.push({ x: VIEW_W + 10, y: 256, vx: -3.2 * diff.speedMult });
        }

        // Balas de jugadores (incluye Bumerán Dorado y Rayo Penetrante!)
        const cardHitGain = charmId === 'fast_super' ? 0.24 : 0.15;
        for (let i = st.bullets.length - 1; i >= 0; i--) {
          const b = st.bullets[i];
          if (b.homing) {
            const tx = (spot.kind === 'run_gun' && st.enemies[0]) ? st.enemies[0].x : st.bossX;
            const ty = (spot.kind === 'run_gun' && st.enemies[0]) ? st.enemies[0].y : st.bossY;
            const ang = Math.atan2(ty - b.y, tx - b.x);
            b.vx = Math.cos(ang) * 8.8; b.vy = Math.sin(ang) * 8.8;
          } else if (b.boom) {
            b.age++;
            b.vx -= 0.34;
          }
          b.x += b.vx; b.y += b.vy;
          if (b.x > VIEW_W + 30 || b.x < -30 || b.y < -30 || b.y > VIEW_H + 30) { st.bullets.splice(i, 1); continue; }

          if (isBossKind && Math.hypot(b.x - st.bossX, b.y - st.bossY) < (b.big ? 62 : 48)) {
            st.bossHp -= b.dmg; st.bossHurt = 6;
            if (!b.big && st.t % 4 === 0) st.cards = Math.min(5, st.cards + cardHitGain);
            addParticles(b.x, b.y, '#fef08a', b.big ? 20 : 5);
            if (!b.boom && !b.pierce) st.bullets.splice(i, 1);
            else if (b.pierce) b.dmg *= 0.4;
            syncHud();
            if (st.bossHp <= 0) finishStage(true);
            continue;
          }

          for (let j = st.enemies.length - 1; j >= 0; j--) {
            const en = st.enemies[j];
            if (Math.hypot(b.x - en.x, b.y - en.y) < 26) {
              en.hp -= b.dmg; addParticles(en.x, en.y, '#facc15', 6);
              if (!b.big && !b.pierce && !b.boom) st.bullets.splice(i, 1);
              if (en.hp <= 0) {
                st.enemies.splice(j, 1); st.cards = Math.min(5, st.cards + (charmId === 'fast_super' ? 1.4 : 1));
                addFloat(en.x - 10, en.y - 16, '+100', '#fef08a');
                window.AF.dynamicAudio?.playPixelCoin?.(); syncHud();
              }
              break;
            }
          }
        }

        // Cajas de Necesidades (+1 HP cada 4 cajas en Azoteas!)
        for (let i = st.pickups.length - 1; i >= 0; i--) {
          const pk = st.pickups[i]; pk.x += pk.vx;
          const picker = alivePlayers.find(p => Math.hypot(pk.x - p.x, pk.y - p.y) < 34);
          if (picker) {
            st.pickups.splice(i, 1);
            st.cards = Math.min(5, st.cards + 1);
            st.needsCollected++;
            if (st.needsCollected % 4 === 0 && picker.hp < picker.maxHp) {
              picker.hp++;
              addFloat(pk.x - 24, pk.y - 20, '+1 HP NECESIDAD!', '#86efac');
            } else {
              addFloat(pk.x - 20, pk.y - 16, 'NECESIDAD +1', '#86efac');
            }
            window.AF.dynamicAudio?.playPixelCoin?.(); syncHud(); continue;
          }
          if (pk.x < -30) st.pickups.splice(i, 1);
        }

        for (let i = st.enemies.length - 1; i >= 0; i--) {
          const en = st.enemies[i]; en.x += en.vx;
          const hitP = alivePlayers.find(p => Math.hypot(en.x - p.x, en.y - p.y) < 22);
          if (hitP) { st.enemies.splice(i, 1); hurtPlayer(hitP); continue; }
          if (en.x < -40) st.enemies.splice(i, 1);
        }

        for (let i = st.eBullets.length - 1; i >= 0; i--) {
          const b = st.eBullets[i]; b.x += b.vx; b.y += b.vy;
          if (b.x < -30 || b.x > VIEW_W + 30 || b.y < -30 || b.y > VIEW_H + 30) { st.eBullets.splice(i, 1); continue; }
          const hitRad = spot.kind === 'plane_boss' ? (b.r + 7) : (b.r + 9);
          const hitP = alivePlayers.find(p => Math.hypot(b.x - p.x, b.y - p.y) < hitRad);
          if (hitP) {
            st.eBullets.splice(i, 1);
            if (!b.pink || spot.kind !== 'plane_boss') hurtPlayer(hitP);
          }
        }
      }

      // ======================================================================
      // RENDER HD 16-BIT (768x432) + DOBLE RAYO SÚPER + FANTASMA 2P
      // ======================================================================
      ctx.save();
      if (st.shake > 0) {
        st.shake--;
        ctx.translate(Math.round((Math.random() - 0.5) * 9), Math.round((Math.random() - 0.5) * 7));
      }

      const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      if (spot.kind === 'boss_king') { sky.addColorStop(0, '#1e1b4b'); sky.addColorStop(0.55, '#7f1d1d'); sky.addColorStop(1, '#d97706'); }
      else if (spot.kind === 'boss_ground') { sky.addColorStop(0, '#7c2d12'); sky.addColorStop(1, '#fbbf24'); }
      else if (spot.kind === 'plane_boss') { sky.addColorStop(0, '#0284c7'); sky.addColorStop(1, '#bae6fd'); }
      else if (spot.kind === 'parry_vault') { sky.addColorStop(0, '#1e1b4b'); sky.addColorStop(1, '#4338ca'); }
      else if (spot.kind === 'boss_octo') { sky.addColorStop(0, '#0f172a'); sky.addColorStop(1, '#0e7490'); }
      else if (spot.kind === 'boss_theater') { sky.addColorStop(0, '#3b0764'); sky.addColorStop(1, '#991b1b'); }
      else { sky.addColorStop(0, '#0f172a'); sky.addColorStop(1, '#0d9488'); }
      ctx.fillStyle = sky; ctx.fillRect(0, 0, VIEW_W, VIEW_H);

      if (st.phase === 'super_cinematic') {
        ctx.fillStyle = 'rgba(8, 11, 28, 0.78)';
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        const anchor = st.players[0];
        ctx.save();
        ctx.translate(anchor.x + 20, anchor.y - 12);
        ctx.rotate(st.t * 0.045);
        for (let r = 0; r < 14; r++) {
          ctx.rotate((Math.PI * 2) / 14);
          ctx.fillStyle = r % 2 === 0 ? 'rgba(250,204,21,0.2)' : 'rgba(56,189,248,0.13)';
          ctx.fillRect(0, -14, 920, 28);
        }
        ctx.restore();
        px(ctx, 0, 0, VIEW_W, 28, '#09090b');
        px(ctx, 0, VIEW_H - 28, VIEW_W, 28, '#09090b');
      } else {
        // Escenografía 16-bit de estudio única para cada uno de los 7 escenarios!
        if (spot.kind === 'boss_theater') {
          // Telones rojos de teatro + focos dorados barridos
          const sw = Math.sin(st.t * 0.03) * 110;
          ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
          ctx.beginPath(); ctx.moveTo(220, 0); ctx.lineTo(130 + sw, 370); ctx.lineTo(290 + sw, 370); ctx.fill();
          ctx.beginPath(); ctx.moveTo(548, 0); ctx.lineTo(460 - sw, 370); ctx.lineTo(620 - sw, 370); ctx.fill();
          px(ctx, 0, 0, 52, 362, '#7f1d1d'); px(ctx, 42, 0, 12, 362, '#b91c1c');
          px(ctx, VIEW_W - 52, 0, 52, 362, '#7f1d1d'); px(ctx, VIEW_W - 54, 0, 12, 362, '#b91c1c');
          px(ctx, 0, 0, VIEW_W, 24, '#991b1b'); px(ctx, 0, 22, VIEW_W, 4, '#facc15');
        } else if (spot.kind === 'boss_ground') {
          // Carpa de feria rayada y banderines de mercado
          for (let c = 0; c < 12; c++) {
            px(ctx, c * 68, 224, 68, 138, c % 2 === 0 ? 'rgba(185,28,28,0.34)' : 'rgba(254,243,199,0.22)');
          }
          for (let b = 0; b < 16; b++) {
            px(ctx, b * 50 + 8, 42 + ((b % 2) * 8), 22, 12, b % 2 === 0 ? '#dc2626' : '#facc15');
          }
        } else if (spot.kind === 'parry_vault') {
          // Columnas bancarias + engranaje dorado giratorio de bóveda
          [90, 250, 510, 670].forEach(bx => { px(ctx, bx, 60, 26, 302, 'rgba(226,232,240,0.16)'); });
          ctx.save(); ctx.translate(384, 210); ctx.rotate(st.t * 0.01);
          ctx.strokeStyle = 'rgba(250,204,21,0.26)'; ctx.lineWidth = 10;
          ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.stroke();
          for (let g = 0; g < 8; g++) { ctx.rotate(Math.PI / 4); px(ctx, -8, -108, 16, 22, 'rgba(250,204,21,0.25)'); }
          ctx.restore();
        } else if (spot.kind === 'boss_octo') {
          // Luna llena, haz de faro y olas nocturnas
          pxCircle(ctx, 130, 88, 28, 'rgba(254,249,195,0.45)', null);
          const beam = Math.sin(st.t * 0.03) * 90;
          ctx.fillStyle = 'rgba(254,240,138,0.12)';
          ctx.beginPath(); ctx.moveTo(64, 140); ctx.lineTo(540, 230 + beam); ctx.lineTo(540, 320 + beam); ctx.fill();
          for (let w = 0; w < 14; w++) {
            const wx = ((w * 64 + st.t) % (VIEW_W + 60)) - 30;
            px(ctx, wx, 318 + (w % 3) * 14, 34, 4, 'rgba(56,189,248,0.45)');
          }
        } else if (spot.kind === 'run_gun') {
          // Rascacielos en parallax desplazándose tras las azoteas
          const shift = Math.floor(st.scrollX * 0.3) % 120;
          for (let b = -1; b < 9; b++) {
            const bx = b * 120 - shift;
            const bh = 110 + ((b * 47 + 90) % 110);
            px(ctx, bx, 362 - bh, 86, bh, 'rgba(15,23,42,0.55)');
            for (let r = 0; r < 4; r++) px(ctx, bx + 14 + (r % 2) * 32, 362 - bh + 18 + r * 22, 16, 10, 'rgba(254,240,138,0.42)');
          }
        } else if (spot.kind === 'boss_king') {
          // Vitrales reales góticos del Castillo del Rey Deuda-Fácil
          [130, 384, 638].forEach(gx => {
            px(ctx, gx - 40, 72, 80, 220, 'rgba(250,204,21,0.12)');
            px(ctx, gx - 32, 82, 64, 200, 'rgba(127,29,29,0.34)');
            px(ctx, gx - 2, 82, 4, 200, 'rgba(254,240,138,0.28)');
          });
        }
        for (let i = 0; i < 7; i++) {
          const cx = ((i * 136 - Math.floor(st.t * (spot.kind === 'plane_boss' ? 2.2 : 0.6))) % 920 + 920) % 920 - 80;
          const cy = 44 + (i % 3) * 44;
          const col = spot.kind === 'boss_king' ? 'rgba(254,240,138,0.2)' : spot.kind === 'boss_theater' ? 'rgba(250,204,21,0.14)' : 'rgba(255,255,255,0.36)';
          px(ctx, cx + 14, cy, 48, 12, col); px(ctx, cx, cy + 8, 76, 14, col);
        }
      }

      if (spot.kind !== 'plane_boss') {
        const floorShift = spot.kind === 'run_gun' ? Math.floor(st.scrollX) % 36 : 0;
        const trimCol = spot.kind === 'boss_king' ? '#facc15' : spot.kind === 'boss_octo' ? '#38bdf8' : spot.kind === 'boss_theater' ? '#dc2626' : spot.kind === 'parry_vault' ? '#facc15' : '#22c55e';
        px(ctx, 0, 362, VIEW_W, 8, trimCol);
        for (let col = -1; col < 24; col++) {
          const tx = col * 36 - floorShift;
          px(ctx, tx, 370, 34, 62, spot.kind === 'boss_king' ? (col % 2 === 0 ? '#450a0a' : '#7f1d1d') : (col % 2 === 0 ? '#78350f' : '#92400e'));
          px(ctx, tx, 370, 34, 4, 'rgba(255,255,255,0.16)');
        }
      }

      const bFrame = Math.floor(st.t / 15) % 2;
      if (spot.kind === 'boss_ground') drawClaraHD(ctx, 42, 340, bFrame);
      if (spot.kind === 'boss_octo') drawMichiHD(ctx, 42, 340, bFrame);
      if (spot.kind === 'boss_theater') drawCapiHD(ctx, 42, 340, bFrame);
      if (spot.kind === 'parry_vault') {
        drawMateoHD(ctx, 384, 340, bFrame);
        px(ctx, 274, 52, 220, 34, 'rgba(15,23,42,0.88)');
        px(ctx, 274, 52, 220, 3, '#facc15');
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 13px monospace';
        ctx.fillText(`INTERES COMPUESTO: $${st.vaultMoney}`, 288, 74);
      }

      // Barra superior de progreso / Jefe
      px(ctx, 214, 16, 340, 20, '#181425');
      const ratio = isBossKind ? Math.max(0, st.bossHp / st.bossMaxHp) : Math.min(1, st.goalProgress / st.goalMax);
      px(ctx, 218, 20, Math.round(332 * ratio), 12, spot.kind === 'boss_king' ? '#eab308' : isBossKind ? '#ef4444' : '#22c55e');
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px monospace';
      const kingPh = spot.kind === 'boss_king' ? (ratio <= 0.34 ? 3 : ratio <= 0.67 ? 2 : 1) : 1;
      const barTxt = spot.kind === 'boss_king'
        ? `REY DEUDA FASE ${kingPh}/3 — HP: ${Math.max(0, Math.ceil(st.bossHp))}`
        : isBossKind
          ? `JEFE HP: ${Math.max(0, Math.ceil(st.bossHp))}`
          : spot.kind === 'parry_vault'
            ? `PARRIES: ${st.goalProgress} / ${st.goalMax}`
            : `DISTANCIA A LA META: ${Math.round(st.goalProgress)}%`;
      ctx.fillText(barTxt, spot.kind === 'boss_king' ? 278 : 310, 30);

      // Jefe HD
      const p2 = st.bossHp <= st.bossMaxHp * 0.5;
      if (spot.kind === 'boss_ground') drawGangaTronHD(ctx, st.bossX, st.bossY, bFrame, p2, st.bossHurt > 0);
      else if (spot.kind === 'plane_boss') drawBlimpHD(ctx, st.bossX, st.bossY, bFrame, st.bossHurt > 0);
      else if (spot.kind === 'boss_octo') drawPhishOctoHD(ctx, st.bossX, st.bossY, bFrame, p2, st.bossHurt > 0);
      else if (spot.kind === 'boss_theater') drawInflatoHD(ctx, st.bossX, st.bossY, bFrame, p2, st.bossHurt > 0);
      else if (spot.kind === 'boss_king') drawKingDebtHD(ctx, st.bossX, st.bossY, bFrame, kingPh, st.bossHurt > 0);

      // ESCENA SÚPER GOLPE DE SABIDURÍA (1 o 2 Rayos Dorados en Cooperativo!)
      if (st.phase === 'super_cinematic') {
        if (st.superAnimTimer > 95) {
          const chargeRatio = (st.superAnimTimer - 95) / 40;
          const orbDist = 14 + chargeRatio * 96;
          st.players.forEach(p => {
            if (p.dead) return;
            const beamY = spot.kind === 'plane_boss' ? p.y : p.y - 16;
            for (let k = 0; k < 8; k++) {
              const ang = (st.t * 0.22) + (k * Math.PI) / 4;
              pxCircle(ctx, p.x + 8 + Math.cos(ang) * orbDist, beamY + Math.sin(ang) * orbDist, 7, k % 2 === 0 ? '#fde047' : '#38bdf8', '#181425');
            }
          });
          px(ctx, 184, 52, 400, 34, '#181425');
          px(ctx, 188, 56, 392, 26, '#1e3a8a');
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 14px monospace';
          ctx.fillText('CARGANDO SABIDURIA FINANCIERA...', 244, 74);
        } else if (st.superAnimTimer > 25) {
          if (st.superAnimTimer > 92) {
            ctx.fillStyle = 'rgba(255,255,255,0.62)';
            ctx.fillRect(0, 0, VIEW_W, VIEW_H);
          }
          const pulse = (st.t % 4 < 2) ? 10 : 0;
          st.players.forEach(p => {
            if (p.dead) return;
            const beamY = spot.kind === 'plane_boss' ? p.y : p.y - 16;
            px(ctx, p.x + 18, beamY - 46 - pulse / 2, VIEW_W - p.x, 92 + pulse, p.isP2 ? 'rgba(56,189,248,0.34)' : 'rgba(56,189,248,0.28)');
            px(ctx, p.x + 18, beamY - 34 - pulse / 2, VIEW_W - p.x, 68 + pulse, p.isP2 ? 'rgba(14,165,233,0.58)' : 'rgba(249,115,22,0.58)');
            px(ctx, p.x + 18, beamY - 22 - pulse / 2, VIEW_W - p.x, 44 + pulse, p.isP2 ? '#38bdf8' : '#facc15');
            px(ctx, p.x + 18, beamY - 10, VIEW_W - p.x, 20, '#ffffff');
            pxCircle(ctx, p.x + 26, beamY, 22 + (st.t % 4), '#fef08a', p.isP2 ? '#0284c7' : '#ea580c');
          });
          for (let r = 0; r < 6; r++) {
            const rx = 140 + (((st.t * 24) + r * 118) % (VIEW_W - 140));
            const by = spot.kind === 'plane_boss' ? st.players[0].y : groundY - 16;
            px(ctx, rx, by - 44, 10, 88, 'rgba(254,240,138,0.85)');
            px(ctx, rx + 2, by - 34, 6, 68, '#ffffff');
          }
          if (isBossKind) {
            pxCircle(ctx, st.bossX - 10, st.bossY, 36 + (st.t % 6) * 2, 'rgba(254,240,138,0.75)', '#ffffff');
          }
          px(ctx, 166, 52, 436, 40, '#181425');
          px(ctx, 170, 56, 428, 32, '#dc2626');
          px(ctx, 170, 56, 428, 5, '#fef08a');
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 18px monospace';
          ctx.fillText(isCoop ? 'DOBLE GOLPE DE SABIDURIA!' : 'SUPER GOLPE DE SABIDURIA!', 244, 78);
        }
      }

      // Pickups, enemigos y proyectiles
      st.pickups.forEach(pk => {
        px(ctx, pk.x - 14, pk.y - 14, 28, 28, '#181425');
        px(ctx, pk.x - 11, pk.y - 11, 22, 22, '#22c55e');
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 13px monospace'; ctx.fillText('+', pk.x - 4, pk.y + 5);
      });
      st.enemies.forEach(en => {
        px(ctx, en.x - 16, en.y - 16, 32, 32, '#181425');
        px(ctx, en.x - 13, en.y - 13, 26, 26, en.kind === 'ant' ? '#9333ea' : '#dc2626');
        px(ctx, en.x - 8, en.y - 6, 6, 6, '#fef08a'); px(ctx, en.x + 3, en.y - 6, 6, 6, '#fef08a');
      });
      st.bullets.forEach(b => {
        if (b.laser) {
          px(ctx, b.x - 16, b.y - 5, 34, 10, '#181425');
          px(ctx, b.x - 14, b.y - 3, 30, 6, b.color);
          px(ctx, b.x - 12, b.y - 1, 26, 2, '#ffffff');
          return;
        }
        const s = b.big ? 24 : b.boom ? 14 : 10;
        px(ctx, b.x - s / 2 - 2, b.y - s / 2 - 2, s + 4, s + 4, '#181425');
        px(ctx, b.x - s / 2, b.y - s / 2, s, s, b.color);
        px(ctx, b.x - s / 4, b.y - s / 4, 4, 4, '#ffffff');
      });
      st.eBullets.forEach(b => {
        pxCircle(ctx, b.x, b.y, b.r, b.pink ? '#f472b6' : '#ef4444', '#181425');
        px(ctx, b.x - 3, b.y - 3, 6, 6, b.pink ? '#fdf2f8' : '#fef08a');
      });

      // Jugadores (P1 y opcional P2 + Fantasma Rosa si cayó!)
      st.players.forEach(p => {
        if (p.dead) {
          if (p.ghostY > -26) drawPartnerGhostHD(ctx, p.ghostX, p.ghostY, st.t, p.label);
          return;
        }
        const blink = p.invuln > 0 && Math.floor(p.invuln / 4) % 2 === 0;
        if (blink) return;
        if (p.dashTimer > 0 && charmId === 'smoke_dash') {
          pxCircle(ctx, p.x, p.y - 8, 18, 'rgba(226,232,240,0.68)', '#94a3b8');
          return;
        }
        if (p.shield > 0) {
          pxCircle(ctx, p.x, p.y - 10, 24, 'rgba(56,189,248,0.18)', '#38bdf8');
        }
        if (spot.kind === 'plane_boss') {
          const isMini = (!isCoop && Boolean(activeKeys['shift'] || activeKeys['x'])) || (isCoop && !p.isP2 && Boolean(activeKeys['shiftleft'])) || (isCoop && p.isP2 && Boolean(activeKeys['control']));
          drawBiplaneHD(ctx, p.x, p.y, bFrame, isMini, p.isP2);
        } else {
          const heroPose = st.phase === 'super_cinematic' ? 'charge' : st.phase === 'intro' ? 'ready' : 'normal';
          if (p.charId === 'michi') drawMichiHD(ctx, p.x, p.y, bFrame, p.facingLeft, p.parryFlash > 0, heroPose);
          else if (p.charId === 'guau') drawGuaucoinHD(ctx, p.x, p.y, bFrame, p.facingLeft, p.parryFlash > 0, heroPose);
          else drawPigcoinHD(ctx, p.x, p.y, bFrame, p.facingLeft, p.parryFlash > 0, heroPose);
        }
        if (isCoop) {
          px(ctx, p.x - 10, p.y - 46, 20, 11, p.isP2 ? '#0284c7' : '#dc2626');
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 9px monospace'; ctx.fillText(p.label, p.x - 5, p.y - 37);
        }
      });

      // Iris circular de entrada estilo Cuphead
      if (st.phase === 'intro' && st.introTicks < 28) {
        const rad = (st.introTicks / 28) * 520;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, VIEW_W, VIEW_H);
        ctx.arc(VIEW_W / 2, VIEW_H / 2, Math.max(4, rad), 0, Math.PI * 2, true);
        ctx.fillStyle = '#09090b';
        ctx.fill();
        ctx.restore();
      }

      for (let i = st.particles.length - 1; i >= 0; i--) {
        const pt = st.particles[i]; pt.x += pt.vx; pt.y += pt.vy; pt.life--;
        px(ctx, pt.x, pt.y, 4, 4, pt.color);
        if (pt.life <= 0) st.particles.splice(i, 1);
      }
      for (let i = st.floats.length - 1; i >= 0; i--) {
        const f = st.floats[i]; f.y -= 1.0; f.life--;
        ctx.font = 'bold 13px monospace';
        ctx.fillStyle = '#181425'; ctx.fillText(f.text, Math.round(f.x) + 2, Math.round(f.y) + 2);
        ctx.fillStyle = f.color; ctx.fillText(f.text, Math.round(f.x), Math.round(f.y));
        if (f.life <= 0) st.floats.splice(i, 1);
      }

      ctx.restore();
      activeRaf = requestAnimationFrame(stepActionFrame);
    }

    syncHud();
    stepActionFrame();
  }

  function exitToMainGame() {
    stopCupheadWorld(false);
    if (typeof window.showScreen === 'function') window.showScreen('screen-map');
  }

  window.AF.cupheadWorld = {
    openRetroWorldsMenu,
    openGuaucoinShop,
    openDifficultyContract,
    renderCupheadWorldScreen,
    playVictoryCinematic,
    stopCupheadWorld,
    exitToMainGame,
    launchStage
  };
})();
