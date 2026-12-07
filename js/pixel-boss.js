/**
 * ==============================================================================
 * AVENTURA FINANCIERA — TORRE DE LOS JEFES 16-BIT & BATALLAS PIXEL-ART (MARIO STYLE)
 * ==============================================================================
 * Pantalla dedicada 100% en estética Pixel-Art 16-Bit con Mapa Vertical de
 * Castillo de 7 Pisos, donde cada Villano se enfoca en un concepto financiero:
 *   Piso 1: REY HORMIGA GASTONA — Gastos Hormiga y Necesidades vs. Deseos
 *   Piso 2: DON TRAMPAS 99%     — Precio Unitario y Ofertas Falsas
 *   Piso 3: CAPITÁN DEUDA       — Deudas Malas e Intereses Abusivos
 *   Piso 4: BARÓN TORMENTA      — Fondo de Emergencia y Presupuesto 50/30/20
 *   Piso 5: MECHA-COSTO 3000    — Costos, Ganancia Neta y Emprendimiento
 *   Piso 6: PHISH-BOT CYBER     — Prevención de Estafas y Ciber-Seguridad
 *   Piso 7: TITÁN INFLACIÓN     — Inflación, Interés Compuesto e Inversión
 * Incluye:
 *  - Modo Mapa 16-Bit (desafía cada piso individualmente)
 *  - Modo BOSS RUSH 16-Bit (los 7 jefes seguidos con cronómetro y Trofeo Dorado 16-Bit)
 *  - Oferta opcional al finalizar el Mini Examen de cada Mundo (Mundos 1–5)
 */

window.AF = window.AF || {};

(function() {
  // ============================================================================
  // 1. SPRITES PIXEL-ART 16-BIT DISEÑADOS PÍXEL A PÍXEL (SUPER PIGCOIN + 7 JEFES + TROFEO)
  // ============================================================================

  const PAL_PIGCOIN = {
    K: '#1e1b2e', R: '#e11d48', r: '#9f1239', W: '#ffffff',
    G: '#facc15', Y: '#fef08a', P: '#fda4af', p: '#f472b6',
    S: '#fbcfe8', s: '#db2777', B: '#2563eb', b: '#1d4ed8',
    N: '#78350f', n: '#b45309'
  };

  // Super Pigcoin 16-Bit (20x20, 2 frames)
  const SPRITE_PIGCOIN_1 = [
    '......KKKKKKKK......',
    '....KKRRRRRRRRKK....',
    '...KRRRRWGGWRRRRK...',
    '...KRRRRWGGWRRRRRKK.',
    '..KKrrrrrrrrrrrrrKK.',
    '.KPKKKKKKKKKKKKKKPK.',
    '.KPPKPPPPPPPPPPKPPK.',
    '..KKPPKWPPPPKWPPKK..',
    '...KPPKKPPPPKKPPK...',
    '...KPPPKSSSSKPPPK...',
    '..KYKPPKsSSsKPPPK...',
    '.KGGKppKSSSSKppK....',
    '.KGYKKKBBBBBBKKK....',
    'KGGYKBBGBBBBGBBK....',
    'KGGKPPBBBBBBBBPPK...',
    '.KK.KKBBBBBBBBKK....',
    '.....KbbbKKbbbK.....',
    '.....KNNK..KNNK.....',
    '....KnNNK..KnNNK....',
    '....KKKK....KKKK....'
  ];
  const SPRITE_PIGCOIN_2 = [
    '....................',
    '......KKKKKKKK......',
    '....KKRRRRRRRRKK....',
    '...KRRRRWGGWRRRRK...',
    '...KRRRRWGGWRRRRRKK.',
    '..KKrrrrrrrrrrrrrKK.',
    '.KPKKKKKKKKKKKKKKPK.',
    '.KPPKPPPPPPPPPPKPPK.',
    '..KKPPKWPPPPKWPPKK..',
    '...KPPKKPPPPKKPPK...',
    '.KGYKPPKSSSSKPPPK...',
    'KGGYKPPKsSSsKPPPK...',
    'KGGKKppKSSSSKppK....',
    '.KK.KKKBBBBBBKKK....',
    '....KBBGBBBBGBBK....',
    '....KPPBBBBBBPPK....',
    '.....KKbbbbbbKK.....',
    '....KNNK....KNNK....',
    '...KnNNK....KnNNK...',
    '...KKKK......KKKK...'
  ];

  // Trofeo Dorado 16-Bit Exclusivo (16x16)
  const PAL_TROPHY = {
    K: '#1e1b2e', G: '#facc15', Y: '#fef08a', O: '#d97706',
    W: '#ffffff', R: '#e11d48', N: '#78350f', n: '#b45309'
  };
  const SPRITE_GOLD_TROPHY = [
    '....KKKKKKKK....',
    '...KYYYYGGGGK...',
    '.KKKGWYGGGGGKKK.',
    'KGGKGYYGRRGGKGGK',
    'KGKKGYYGRRGGKKGK',
    'KGGKGGGGGGOGKGGK',
    '.KKKGGGGGOOGKKK.',
    '...KKGGGGOGKK...',
    '....KKGGOOKK....',
    '.....KKGGKK.....',
    '......KGGK......',
    '.....KGYYGK.....',
    '....KNNNNNNK....',
    '...KnNYYYYNnK...',
    '...KNNNNNNNNK...',
    '...KKKKKKKKKK...'
  ];

  // PISO 1: REY HORMIGA GASTONA (22x20)
  const PAL_BOSS_1 = {
    K: '#1a0b24', G: '#facc15', Y: '#fef08a', O: '#f97316',
    R: '#ef4444', r: '#991b1b', M: '#9333ea', m: '#581c87',
    P: '#c084fc', W: '#ffffff', C: '#38bdf8', N: '#92400e', n: '#d97706'
  };
  const SPRITE_BOSS1_1 = [
    '.....K..KK..K.........',
    '....KGKKGGKKGK........',
    '....KGYRGGYRGK........',
    '....KGGGGGGGGK....KK..',
    '..K..KKKKKKKK....KnnK.',
    '...K.KMMMPMMK...KnGGnK',
    '....KKMMMMMMKK..KnCGnK',
    '...KMMKYKKYKMMK.KnRGnK',
    '...KMMKKKKKKMMK.KnnnnK',
    '...KmmMWWWWMmmK..KKKK.',
    '....KKmKKKKmKK..KmmK..',
    '..KKmmRRRRRRmmKKmmK...',
    '.KmmMRRGGGGRRMmmmK....',
    '.KmmMRRRRRRRRMMKK.....',
    '..KKmMRRRRRRMMK.......',
    '...KmmMMMMMMmmK.......',
    '..KmmK.KmmK.KmmK......',
    '.KmmK..KmmK..KmmK.....',
    '.KKK...KKK....KKK.....',
    '......................'
  ];
  const SPRITE_BOSS1_2 = [
    '......................',
    '.....K..KK..K.........',
    '....KGKKGGKKGK...KK...',
    '....KGYRGGYRGK..KnnK..',
    '....KGGGGGGGGK.KnGGnK.',
    '..K..KKKKKKKK..KnCGnK.',
    '...K.KMMMPMMK..KnRGnK.',
    '....KKMMMMMMKK.KnnnnK.',
    '...KMMKYKKYKMMK.KKKK..',
    '...KMMKKKKKKMMKKmmK...',
    '...KmmMWWWWMmmKmmK....',
    '....KKmKKKKmKKmmK.....',
    '..KKmmRRRRRRmmmK......',
    '.KmmMRRGGGGRRMK.......',
    '.KmmMRRRRRRRRMMK......',
    '..KKmMRRRRRRMMK.......',
    '...KmmK.KmmK.KmmK.....',
    '..KmmK..KmmK..KmmK....',
    '..KKK...KKK....KKK....',
    '......................'
  ];

  // PISO 2: DON TRAMPAS 99% (22x20)
  const PAL_BOSS_2 = {
    K: '#18181b', V: '#7c3aed', v: '#4c1d95', G: '#facc15', Y: '#fef08a',
    T: '#fed7aa', t: '#fb923c', E: '#10b981', e: '#065f46',
    R: '#ef4444', r: '#b91c1c', W: '#ffffff'
  };
  const SPRITE_BOSS2_1 = [
    '......KKKKKKKK........',
    '.....KVVVVVVVVK.......',
    '.....KVVVGYVVVK.......',
    '.....KVVVVVVVVK.......',
    '.....KGGGGGGGGK.......',
    '...KKvvvvvvvvvvKK.....',
    '...KKKKKKKKKKKKKK.....',
    '.....KTTTTTTTTK.......',
    '....KTKWEKKWEKTK......',
    '....KTKEEKKKEKTK......',
    '....KTTKKKKKKTTK.KKKK.',
    '.....KtKWWWWKtK.KRRRRK',
    '....KKeeeeeeeeKKKRWWRK',
    '...KeeEGGGGGGEEeKRWWRK',
    '..KeeEEEVVVVEEEeKRRRRK',
    '..KeeEEEVVVVEEEe.KKKK.',
    '...KKeeEEEEEEeeK......',
    '.....KvvK..KvvK.......',
    '....KKKKK..KKKKK......',
    '......................'
  ];
  const SPRITE_BOSS2_2 = [
    '......................',
    '......KKKKKKKK........',
    '.....KVVVVVVVVK.......',
    '.....KVVVGYVVVK..KKKK.',
    '.....KVVVVVVVVK.KRRRRK',
    '.....KGGGGGGGGK.KRWWRK',
    '...KKvvvvvvvvvvKKRWWRK',
    '...KKKKKKKKKKKKKKRRRRK',
    '.....KTTTTTTTTK..KKKK.',
    '....KTKWEKKWEKTK......',
    '....KTKEEKKKEKTK......',
    '....KTTKKKKKKTTK......',
    '.....KtKWWWWKtK.......',
    '...KKeeeeeeeeeeKK.....',
    '..KeeEEGGGGGGEEEeK....',
    '..KeeEEEVVVVEEEEeK....',
    '...KKeeEEEEEEeeKK.....',
    '....KvvK....KvvK......',
    '...KKKKK....KKKKK.....',
    '......................'
  ];

  // PISO 3 (NUEVO): CAPITÁN DEUDA — Pirata Bomba de Intereses Abusivos (22x20)
  const PAL_BOSS_3_DEBT = {
    K: '#09090b', D: '#27272a', d: '#3f3f46', S: '#94a3b8', s: '#cbd5e1',
    R: '#dc2626', r: '#991b1b', O: '#f97316', Y: '#facc15', W: '#ffffff', G: '#eab308'
  };
  const SPRITE_DEBT_1 = [
    '.........KYW..........',
    '........KOYK..........',
    '....KKKKKKGKKKKKK.....',
    '...KDDDDDGWGDDDDDK....',
    '..KDDGGDDDDDDGGDDK....',
    '..KKKKKKKKKKKKKKKK....',
    '....KRRRRRRRRRRK......',
    '...KRRDDDDDDDDKRRK....',
    '...KDDDDKKKYWDDDDK....',
    '...KDDDDKKKYYDDDDK....',
    '...KDDDWWWWWWDDDK.....',
    '..KSKDDDDDDDDDDKSK....',
    '.KssKDRRGGGGGRDKssK...',
    '.KSsKDRRGGGGGRDKsSK...',
    '..KKKDDDDDDDDDDKKK....',
    '....KddddDDddddK......',
    '....KDDDK..KDDDK......',
    '...KRRRRK..KRRRRK.....',
    '...KKKKKK..KKKKKK.....',
    '......................'
  ];
  const SPRITE_DEBT_2 = [
    '........KYOY..........',
    '.........KWK..........',
    '....KKKKKKGKKKKKK.....',
    '...KDDDDDGWGDDDDDK....',
    '..KDDGGDDDDDDGGDDK....',
    '..KKKKKKKKKKKKKKKK....',
    '....KRRRRRRRRRRK......',
    '...KRRDDDDDDDDKRRK....',
    '...KDDDDKKKYWDDDDK....',
    '...KDDDDKKKYYDDDDK....',
    '..KSKDDWWWWWWDDKSK....',
    '.KssKDDDDDDDDDDKssK...',
    '.KSsKDRRGGGGGRDKsSK...',
    '..KKKDRRGGGGGRDKKK....',
    '....KDDDDDDDDDDK......',
    '.....KddK..KddK.......',
    '...KDDDK....KDDDK.....',
    '..KRRRRK....KRRRRK....',
    '..KKKKKK....KKKKKK....',
    '......................'
  ];

  // PISO 4: BARÓN TORMENTA (22x20)
  const PAL_BOSS_STORM = {
    K: '#0f172a', D: '#1e3a8a', d: '#172554', S: '#64748b', s: '#94a3b8',
    Y: '#facc15', W: '#fef9c3', C: '#38bdf8', B: '#0284c7'
  };
  const SPRITE_STORM_1 = [
    '....K...KK...K........',
    '...KYK.KYYK.KYK.......',
    '...KYYKKWWKKYYK.......',
    '....KKYYYYYYKK........',
    '..KKKKssssssKKKK......',
    '.KssSSDDDDDDSSssK.....',
    'KssDDDDDDDDDDDDssK....',
    'KsDDDKWYKKYWKDDDsK....',
    'KsDDDKYYKKYYKDDDsK....',
    'KDDDDDDDDDDDDDDDDK....',
    '.KDDDKYKYKYKYKDDK.....',
    '.KdDDKKKKKKKKDDdK.....',
    'KCYKdDDDDDDDDdKYCK....',
    'KYYK.KddDDDDddKYYK....',
    '.KK...KddDDddK.KK.....',
    '......KYK..KYK........',
    '.....KYYK..KYYK.......',
    '......KY....KY........',
    '.......K....K.........',
    '......................'
  ];
  const SPRITE_STORM_2 = [
    '......................',
    '....K...KK...K........',
    '...KYK.KYYK.KYK.......',
    '...KYYKKWWKKYYK.......',
    '....KKYYYYYYKK........',
    '..KKKKssssssKKKK......',
    '.KssSSDDDDDDSSssK.....',
    'KssDDDDDDDDDDDDssK....',
    'KsDDDKWYKKYWKDDDsK....',
    'KsDDDKYYKKYYKDDDsK....',
    'KDDDDDDDDDDDDDDDDK....',
    'KCYKKYKYKYKYKYKCYK....',
    'KYYKdKKKKKKKKdKYYK....',
    '.KK..KddDDDDddK.KK....',
    '......KddDDddK........',
    '.....KYK....KYK.......',
    '....KYYK....KYYK......',
    '.....KY......KY.......',
    '......K......K........',
    '......................'
  ];

  // PISO 5: MECHA-COSTO 3000 (22x20)
  const PAL_BOSS_MECHA = {
    K: '#111827', A: '#94a3b8', a: '#475569', L: '#e2e8f0',
    R: '#ef4444', O: '#f97316', G: '#facc15', Y: '#fef08a',
    W: '#ffffff', D: '#334155'
  };
  const SPRITE_MECHA_1 = [
    '........KKKK..........',
    '...KK..KRRRRK..KK.....',
    '..KDDK.KRWWRK.KDDK....',
    '..KaaKKKAAAAKKKaaK....',
    '...KKLLLLLLLLLLKK.....',
    '...KLAAAAAAAAAAAL.....',
    '...KAKRRRRRRRRKAK.....',
    '...KAKROOOWOORKAK.....',
    '...KAKRRRRRRRRKAK.....',
    '...KaAAAAAAAAAAAAK....',
    '.KKaDDDDDDDDDDDDaKK...',
    'KAAaDDKGGGGGGKDDaAAK..',
    'KRKaDDKGKYYKGKDDaKRK..',
    'K.KaDDKGGGGGGKDDaK.K..',
    '...KaaDDDDDDDDaaK.....',
    '....KKaaaaaaaaKK......',
    '....KaaK....KaaK......',
    '...KAAAK....KAAAK.....',
    '...KKKKK....KKKKK.....',
    '......................'
  ];
  const SPRITE_MECHA_2 = [
    '.......KW..WK.........',
    '...KK...KKKK...KK.....',
    '..KDDK.KRRRRK.KDDK....',
    '..KaaKKKRWWRKKKaaK....',
    '...KKLLLLLLLLLLKK.....',
    '...KLAAAAAAAAAAAL.....',
    '...KAKRRRRRRRRKAK.....',
    '...KAKRROWWORRKAK.....',
    '...KAKRRRRRRRRKAK.....',
    '.KKaAAAAAAAAAAAAAaKK..',
    'KAAaDDDDDDDDDDDDDDaAAK',
    'KRKaDDKGGYYGGKDDaKRK..',
    'K.KaDDKGKGGKGKDDaK.K..',
    '...KaaKGGGGGGKaaK.....',
    '....KKaDDDDDDaKK......',
    '.....KKaaaaaaKK.......',
    '....KaaK....KaaK......',
    '...KAAAK....KAAAK.....',
    '...KKKKK....KKKKK.....',
    '......................'
  ];

  // PISO 6 (NUEVO): PHISH-BOT CYBER — Hacker de Estafas Digitales (22x20)
  const PAL_BOSS_PHISH = {
    K: '#09091a', V: '#6d28d9', v: '#4c1d95', D: '#1e1b4b',
    C: '#22d3ee', c: '#0891b2', M: '#ec4899', W: '#ffffff',
    G: '#facc15', Y: '#fef08a'
  };
  const SPRITE_PHISH_1 = [
    '.........KCK..........',
    '........KCWCK.........',
    '.........KCK......KK..',
    '.....KKKKKKKK....KGGK.',
    '....KVVVVVVVVK...KG.K.',
    '...KVVDDDDDDVVK..KGGK.',
    '...KVDCMMWCMCVK...KGK.',
    '...KVDCMCWCMCVK...KGK.',
    '...KVVDDDDDDVVK..KGGK.',
    '....KvvCCCCvvK..KGYK..',
    '...KKVVVVVVVVKKKGGK...',
    '..KCCVVMMVVMMVVKKK....',
    '..KCVVVVVVVVVVVVK.....',
    '...KKvvVVVVVVvvK......',
    '...KCVK.KvvK.KCVK.....',
    '..KCVK..KCVK..KCVK....',
    '..KCK...KCK...KCK.....',
    '..KK.....KK....KK.....',
    '......................',
    '......................'
  ];
  const SPRITE_PHISH_2 = [
    '........KCWCK.........',
    '.........KCK......KK..',
    '.........KCK.....KGGK.',
    '.....KKKKKKKK....KG.K.',
    '....KVVVVVVVVK...KGGK.',
    '...KVVDDDDDDVVK...KGK.',
    '...KVDMWCCMWCVK...KGK.',
    '...KVDCMCWCMCVK..KGGK.',
    '...KVVDDDDDDVVK.KGYK..',
    '....KvvMMMMvvKKKGGK...',
    '...KKVVVVVVVVVKKK.....',
    '..KCCVVCCVVCCVVK......',
    '..KCVVVVVVVVVVVVK.....',
    '...KKvvVVVVVVvvK......',
    '..KCVK..KvvK..KCVK....',
    '.KCVK...KCVK...KCVK...',
    '.KCK....KCK....KCK....',
    '.KK......KK.....KK....',
    '......................',
    '......................'
  ];

  // PISO 7 (CUMBRE): TITÁN INFLACIÓN (24x20)
  const PAL_BOSS_TITAN = {
    K: '#14111d', E: '#16a34a', e: '#166534', L: '#4ade80',
    O: '#f97316', R: '#dc2626', G: '#facc15', Y: '#fef08a',
    W: '#ffffff', S: '#cbd5e1'
  };
  const SPRITE_TITAN_1 = [
    '....KK...KKKK...KK......',
    '...KWWK.KROORK.KWWK.....',
    '...KWSKKROYYORKKSWK.....',
    '....KKKKEEEEEEKKKK......',
    '...KROOEEEEEEEEOORK.....',
    '..KROEEELKKKKLEEEORK....',
    '..KKEEEKWKKKKWKEEEKK....',
    '...KEEEKYKKKKYKEEEK.....',
    '...KEEEEEEEEEEEEEEK.....',
    '..KKeEEKKWWWWKKEEeKK....',
    '.KGWKeEKKKKKKKKeEKWGK...',
    '.KGGGKeGGGGGGGGeKGGGK...',
    '..KKKeGYGGGGGGYGeKKK....',
    '..KeeEGYYYYYYYYGEeeK....',
    '.KeeEEGYYYYYYYYGEEeeK...',
    '.KWWKeEGGGGGGGGeEKWWK...',
    '..KK.KeEEEEEEEEeK.KK....',
    '.....KeeK....KeeK.......',
    '....KWWWK....KWWWK......',
    '....KKKKK....KKKKK......'
  ];
  const SPRITE_TITAN_2 = [
    '........................',
    '....KK...KKKK...KK......',
    '...KWWK.KROORK.KWWK.....',
    '...KWSKKROYYORKKSWK.....',
    '....KKKKEEEEEEKKKK......',
    '..KROOOEEEEEEEEOOORK....',
    '.KROEEEELKKKKLEEEEORK...',
    '..KKEEEKWKKKKWKEEEKK....',
    '...KEEEKYKKKKYKEEEK.....',
    '...KEEEEEEEEEEEEEEK.....',
    '.KGWKeEKKWWWWKKEEKWGK...',
    '.KGGGKeKKKKKKKKKeKGGGK..',
    '..KKKeGGGGGGGGGGGeKKK...',
    '..KeeEGYGGGGGGYGEeeK....',
    '.KeeEEGYYYYYYYYGEEeeK...',
    '.KWWKeEGGGGGGGGeEKWWK...',
    '..KK..KeEEEEEEeK..KK....',
    '.....KeeK....KeeK.......',
    '....KWWWK....KWWWK......',
    '....KKKKK....KKKKK......'
  ];

  // ============================================================================
  // 2. LOS 7 PISOS DE LA TORRE DE LOS JEFES (CADA UNO EN UN CONCEPTO FINANCIERO)
  // ============================================================================
  const TOWER_FLOORS = [
    {
      floor: 1,
      worldLink: 1,
      name: 'REY HORMIGA GASTONA',
      conceptBadge: '💸 GASTOS HORMIGA Y NECESIDADES',
      conceptDesc: 'Domina la diferencia entre necesidades y gustos y frena los gastos pequeños diarios.',
      arenaSkyTop: '#0369a1', arenaSkyBot: '#38bdf8',
      brickA: '#b45309', brickB: '#92400e', accent: '#a855f7', projColor: '#f43f5e',
      sprites: [SPRITE_BOSS1_1, SPRITE_BOSS1_2], palette: PAL_BOSS_1,
      introQuote: '¡JAJA! ¡Gasta todas tus monedas en dulces cada día y nunca ahorrarás!',
      defeatQuote: '¡NOOO! ¡Tu disciplina aplastó mis gastos hormiga!',
      waves: [
        { taunt: '¡Un refresco de $15 diarios no se nota! ¿O sí?', q: 'Si gastas $15 diarios en antojos durante 10 días, ¿cuánto dinero se fugó en gastos hormiga?', opts: ['$150 en total', '$15 nada más', '$45 en total'], correct: 0 },
        { taunt: '¡Cómpralo ya en el primer segundo sin pensarlo!', q: '¿Cuál es el mejor escudo contra una compra por impulso?', opts: ['Esperar 24 horas y evaluar si de verdad lo necesito', 'Comprar dos por si acaso', 'Pedir prestado para llevarlo hoy'], correct: 0 },
        { taunt: '¡Tienes $50! ¡Gasta $65 y luego ves cómo pagas!', q: 'Con presupuesto de $50, ¿qué compra respeta tu límite sin deudas?', opts: ['Almuerzo ($30) + Cuaderno ($20) = $50', 'Videojuego ($45) + Dulces ($20) = $65', 'Juguete ($55) = $55'], correct: 0 },
        { taunt: '¡Primero gasta en antojos y ahorra solo si sobra!', q: 'Si recibes $40 y tienes una meta de ahorro, ¿qué debes hacer primero?', opts: ['Apartar primero tu ahorro en la alcancía y planear el resto', 'Gastar todo hoy en golosinas', 'No contar cuánto dinero tienes'], correct: 0 },
        { taunt: '¡Las necesidades pueden esperar, los dulces no!', q: '¿Cuál opción representa una NECESIDAD real y no un deseo?', opts: ['Alimentación saludable, agua potable y útiles escolares', 'Una calcomanía coleccionable', 'Un refresco extra en el recreo'], correct: 0 }
      ]
    },
    {
      floor: 2,
      worldLink: 2,
      name: 'DON TRAMPAS 99%',
      conceptBadge: '🏷️ PRECIO UNITARIO Y OFERTAS FALSAS',
      conceptDesc: 'Calcula el precio por kilo, revisa tu cambio y detecta descuentos inflados.',
      arenaSkyTop: '#7c2d12', arenaSkyBot: '#fb923c',
      brickA: '#9a3412', brickB: '#7c2d12', accent: '#10b981', projColor: '#ef4444',
      sprites: [SPRITE_BOSS2_1, SPRITE_BOSS2_2], palette: PAL_BOSS_2,
      introQuote: '¡Pásele! ¡Subí el precio al doble y le puse letrero gigante de OFERTA!',
      defeatQuote: '¡Agh! ¡Sabes dividir precio unitario y no caes en mis trucos!',
      waves: [
        { taunt: '¡1 kilo en $25 o mi bolsa de 2 kilos en $42!', q: '¿Cuál opción tiene mejor precio por kilogramo?', opts: ['La bolsa de 2 kilos en $42 ($21 por kilo)', 'La de 1 kilo en $25 ($25 por kilo)', 'Cuestan exactamente lo mismo'], correct: 0 },
        { taunt: '¡Ayer costaba $60, hoy dice "$120 con 50% OFF = $60"!', q: '¿Qué trampa está usando Don Trampas con esa etiqueta?', opts: ['Falso descuento: infló el precio original para fingir rebaja', 'Es una ganga real de mitad de precio', 'Regala el producto gratis'], correct: 0 },
        { taunt: '¡Págame $68 con billete de $100 y no cuentes tu cambio!', q: '¿Cuánto cambio exacto debe devolverte Don Trampas ($100 − $68)?', opts: ['$32 exactos', '$22 exactos', '$42 exactos'], correct: 0 },
        { taunt: '¡Tenis desechables de $35 que duran 1 mes! ¡Compra 3 pares!', q: '¿Qué conviene más: 3 pares desechables de $35 ($105) o 1 par resistente de $70 todo el año?', opts: ['El par resistente de $70 (ahorras $35 y dura más)', 'Los 3 pares desechables de $35', 'El más caro sin revisar calidad'], correct: 0 },
        { taunt: '¡Una caja de 4 jugos en $48 o el jugo suelto en $10!', q: '¿Cuánto cuesta cada jugo en la caja ($48 ÷ 4) comparado con el suelto ($10)?', opts: ['Conviene el suelto ($10), la caja sale en $12 cada uno', 'Conviene la caja porque es más grande', 'Ambos cuestan $10'], correct: 0 }
      ]
    },
    {
      floor: 3,
      worldLink: null,
      name: 'CAPITÁN DEUDA',
      conceptBadge: '💳 DEUDAS MALAS E INTERESES',
      conceptDesc: 'Evita préstamos abusivos, comprende el costo del interés y protege tu libertad.',
      arenaSkyTop: '#18181b', arenaSkyBot: '#991b1b',
      brickA: '#52525b', brickB: '#27272a', accent: '#ef4444', projColor: '#f97316',
      sprites: [SPRITE_DEBT_1, SPRITE_DEBT_2], palette: PAL_BOSS_3_DEBT,
      introQuote: '¡ARR! ¡Te presto $100 hoy y me devuelves $160 la otra semana!',
      defeatQuote: '¡Rayos! ¡Sabes ahorrar en vez de encadenarte a deudas caras!',
      waves: [
        { taunt: '¡Firma rápido! ¡Solo 50% de interés semanal sobre $100!', q: 'Si pides $100 prestados con 50% de interés semanal, ¿cuánto tendrás que devolver en una semana?', opts: ['$150 ($100 prestados + $50 de interés)', '$100 exactos', '$50 nada más'], correct: 0 },
        { taunt: '¡Pide prestado para comprar dulces y juguetes hoy mismo!', q: '¿Cuándo se considera que una deuda es una "deuda mala"?', opts: ['Cuando te endeudas con intereses altos por antojos o cosas que no necesitas', 'Cuando ahorras en tu propia alcancía', 'Cuando pagas de contado dentro de tu presupuesto'], correct: 0 },
        { taunt: '¡Paga solo el mínimo y deja que el interés crezca como bola de nieve!', q: '¿Qué pasa si te atrasas pagando un préstamo con intereses altos?', opts: ['La deuda crece cada periodo y terminas pagando mucho más de lo que pediste', 'La deuda desaparece sola', 'El prestamista te regala dinero extra'], correct: 0 },
        { taunt: '¡Ahorrar tarda 3 semanas, mejor endeudarte hoy al doble!', q: 'Si un balón cuesta $90 y puedes ahorrar $30 por semana, ¿qué vence al Capitán Deuda?', opts: ['Esperar 3 semanas y comprarlo con tus ahorros sin pagar intereses', 'Pedir prestado y devolver $140', 'Gastar los $30 cada semana en dulces'], correct: 0 },
        { taunt: '¡Las tarjetas de crédito son dinero infinito gratis!', q: '¿Cuál es la verdad sobre una tarjeta de crédito?', opts: ['Es dinero prestado que debes devolver a tiempo para no pagar intereses', 'Es dinero gratis que nunca se paga', 'Multiplica tu saldo automáticamente'], correct: 0 }
      ]
    },
    {
      floor: 4,
      worldLink: 3,
      name: 'BARÓN TORMENTA',
      conceptBadge: '🛡️ FONDO DE EMERGENCIA Y 50/30/20',
      conceptDesc: 'Construye tu escudo contra imprevistos y equilibra tu presupuesto familiar.',
      arenaSkyTop: '#0f172a', arenaSkyBot: '#1d4ed8',
      brickA: '#334155', brickB: '#1e293b', accent: '#38bdf8', projColor: '#facc15',
      sprites: [SPRITE_STORM_1, SPRITE_STORM_2], palette: PAL_BOSS_STORM,
      introQuote: '¡BOOM! ¡Llegó un imprevisto urgente y no tienes ahorro guardado!',
      defeatQuote: '¡Imposible! ¡Tu Fondo de Emergencia resistió todos mis rayos!',
      waves: [
        { taunt: '¡Se ponchó la bici y necesitas medicina hoy mismo!', q: '¿Para qué sirve principalmente un Fondo de Emergencia?', opts: ['Resolver imprevistos urgentes sin pedir préstamos con intereses caros', 'Comprar golosinas todos los viernes', 'Apostar en sorteos callejeros'], correct: 0 },
        { taunt: '¡Mezcla todos tus porcentajes hasta quedarte en cero!', q: 'En la Regla de Oro 50 / 30 / 20, ¿cómo se divide un presupuesto sano?', opts: ['50% Necesidades, 30% Deseos y al menos 20% Ahorro', '50% Dulces, 30% Juguetes, 20% Deudas', '50% Deudas, 30% Multas, 20% Azar'], correct: 0 },
        { taunt: '¡Guardar $100 en el banco al 10% anual no sirve de nada!', q: 'Si depositas $100 al 10% anual en el banco, ¿cuánto tendrás al cabo de 1 año?', opts: ['$110 ($100 propios + $10 de interés)', '$90 (pierdes dinero)', '$100 congelados'], correct: 0 },
        { taunt: '¡Jamás lograrás juntar $120 en 4 semanas!', q: 'Para reunir $120 en 4 semanas iguales, ¿cuánto debes ahorrar por semana?', opts: ['$30 cada semana', '$15 cada semana', '$60 cada semana'], correct: 0 },
        { taunt: '¡Usa tu Fondo de Emergencia para comprar unos audífonos de moda!', q: '¿En qué situación SÍ debes usar tu Fondo de Emergencia?', opts: ['Una urgencia real (salud, reparación necesaria o imprevisto familiar)', 'Un antojo pasajero en el recreo', 'Comprar un juego repetido'], correct: 0 }
      ]
    },
    {
      floor: 5,
      worldLink: 4,
      name: 'MECHA-COSTO 3000',
      conceptBadge: '🏪 COSTOS, GANANCIA Y EMPRENDIMIENTO',
      conceptDesc: 'Calcula márgenes reales, separa finanzas del negocio y reinvierte con estrategia.',
      arenaSkyTop: '#1e293b', arenaSkyBot: '#475569',
      brickA: '#64748b', brickB: '#334155', accent: '#f97316', projColor: '#fb923c',
      sprites: [SPRITE_MECHA_1, SPRITE_MECHA_2], palette: PAL_BOSS_MECHA,
      introQuote: 'BEEP-BOOP: ¡Vende más barato que tu costo para quebrar tu negocio!',
      defeatQuote: 'ERROR 404: ¡Tus márgenes netos y reinversión me dejaron sin energía!',
      waves: [
        { taunt: 'BEEP: ¡Cada galleta te cuesta $6! ¡Véndela a $5!', q: 'Si producir cada galleta cuesta $6 y la vendes a $5, ¿qué ocurre?', opts: ['Pierdes $1 en cada venta y el negocio quiebra', 'Ganas $11 por galleta', 'Ganas el doble'], correct: 0 },
        { taunt: 'BEEP: ¡Vendiste $90 en limonadas y gastaste $40 en insumos!', q: '¿Cuál fue tu GANANCIA NETA real ($90 ingresos − $40 costos)?', opts: ['$50 de ganancia neta', '$90 completos', '$130 de ganancia'], correct: 0 },
        { taunt: 'BEEP: ¡Gasta el 100% de la caja hoy y no compres más fruta!', q: '¿Qué significa REINVERTIR en un emprendimiento?', opts: ['Usar parte de la ganancia para comprar más insumos o mejorar el negocio', 'Cerrar el puesto y esconder las monedas', 'Regalar las herramientas del taller'], correct: 0 },
        { taunt: 'BEEP: ¡Mezcla el dinero de tu negocio con tus gastos de antojos!', q: '¿Por qué es clave separar el dinero del negocio del dinero personal?', opts: ['Para saber con exactitud si el negocio está ganando o perdiendo dinero', 'Para olvidar cuánto costaron los insumos', 'No hace ninguna diferencia'], correct: 0 },
        { taunt: 'BEEP: ¡Costos fijos $40 y vendes 10 libretas con $6 de margen cada una!', q: 'Si ganas $60 de margen (10 × $6) y pagas $40 de renta, ¿cuál es tu utilidad limpia?', opts: ['$20 de utilidad final', '$100 de utilidad', 'Perdiste $20'], correct: 0 }
      ]
    },
    {
      floor: 6,
      worldLink: null,
      name: 'PHISH-BOT CYBER',
      conceptBadge: '🔐 ANTI-ESTAFAS Y CIBER-SEGURIDAD',
      conceptDesc: 'Detecta premios falsos, robo de contraseñas y trampas en internet o videojuegos.',
      arenaSkyTop: '#1e1b4b', arenaSkyBot: '#701a75',
      brickA: '#4c1d95', brickB: '#2e1065', accent: '#22d3ee', projColor: '#ec4899',
      sprites: [SPRITE_PHISH_1, SPRITE_PHISH_2], palette: PAL_BOSS_PHISH,
      introQuote: '¡CLICK AQUÍ! ¡GANASTE 10,000 MONEDAS GRATIS, SOLO DAME TU CONTRASEÑA!',
      defeatQuote: '¡BZZZT! ¡Ninguna estafa digital logra engañar tu Ciber-Escudo!',
      waves: [
        { taunt: '¡MENSAJE URGENTE: Ganaste un premio, deposita $50 para reclamarlo!', q: '¿Qué foco rojo delata al instante esta estafa?', opts: ['Un premio real jamás te exige depositar dinero para recibirlo', 'Trae muchos signos de exclamación y eso lo hace oficial', 'Llegó por mensaje, así que siempre es verdad'], correct: 0 },
        { taunt: '¡Envíame el NIP y la foto de la tarjeta de tus papás para darte diamantes!', q: '¿Cuál es la regla de oro de seguridad con contraseñas, NIP y tarjetas?', opts: ['Jamás compartir contraseñas, NIP ni datos de tarjetas con desconocidos o juegos', 'Compartirlos solo si prometen monedas gratis', 'Publicarlos en un chat público'], correct: 0 },
        { taunt: '¡Duplica tu dinero en 5 minutos con mi fórmula mágica secreta!', q: '¿Qué debes pensar de cualquiera que prometa duplicar dinero al instante sin riesgo?', opts: ['Es una estafa garantizada: el dinero real crece con ahorro y paciencia', 'Es la mejor oportunidad de inversión', 'Debo pedir prestado para darle todo'], correct: 0 },
        { taunt: '¡Prueba gratis de 3 días! (Letra chiquita: cobra $200 cada mes)', q: '¿Qué debes revisar antes de aceptar una "prueba gratis" en una app?', opts: ['Leer las condiciones con un adulto para evitar cobros automáticos ocultos', 'Darle aceptar sin leer nada', 'Instalarla 5 veces seguidas'], correct: 0 },
        { taunt: '¡Compra esta caja misteriosa al azar, tal vez te salga un premio!', q: '¿Por qué las "cajas misteriosas" (azar) en videojuegos pueden vaciar tu alcancía?', opts: ['Porque pagas sin saber qué recibirás y te incitan a gastar una y otra vez', 'Porque siempre te devuelven más dinero', 'Porque son una forma segura de ahorrar'], correct: 0 }
      ]
    },
    {
      floor: 7,
      worldLink: 5,
      name: 'TITÁN INFLACIÓN',
      conceptBadge: '📈 INFLACIÓN, INTERÉS COMPUESTO E INVERSIÓN',
      conceptDesc: 'El Jefe Supremo de la Cumbre: protege tu patrimonio frente al tiempo y la inflación.',
      arenaSkyTop: '#090d1f', arenaSkyBot: '#312e81',
      brickA: '#7f1d1d', brickB: '#450a0a', accent: '#facc15', projColor: '#22c55e',
      sprites: [SPRITE_TITAN_1, SPRITE_TITAN_2], palette: PAL_BOSS_TITAN,
      introQuote: '¡ROAAAR! ¡Haré que todo cueste el doble mientras tu dinero duerme sin crecer!',
      defeatQuote: '¡GRAAAH! ¡Tu inversión diversificada e interés compuesto me derrotaron!',
      waves: [
        { taunt: '¡ROAR! ¡Hoy una manzana cuesta $10, en unos años costará $14!', q: '¿Qué efecto provoca la INFLACIÓN sobre el dinero guardado sin rendimiento?', opts: ['Con el tiempo los precios suben y el mismo billete compra menos cosas', 'Hace que todos los productos bajen a cero', 'Duplica tus billetes automáticamente'], correct: 0 },
        { taunt: '¡Pon el 100% de tus ahorros en un solo proyecto súper riesgoso!', q: '¿Qué significa DIVERSIFICAR tus inversiones?', opts: ['Repartir tu dinero en distintas opciones seguras para reducir el riesgo', 'Apostar todo en una sola idea', 'Gastar todo antes de fin de mes'], correct: 0 },
        { taunt: '¡Los intereses jamás generan nuevos intereses!', q: '¿Por qué el INTERÉS COMPUESTO es tan poderoso a largo plazo?', opts: ['Porque las ganancias que generas se suman al capital y producen nuevas ganancias', 'Porque cobra comisiones dobles', 'Porque borra tus ahorros cada año'], correct: 0 },
        { taunt: '¡Empieza a ahorrar hasta dentro de 20 años, el tiempo no importa!', q: '¿Por qué conviene empezar a ahorrar e invertir desde joven?', opts: ['Porque el tiempo multiplica el crecimiento del interés compuesto', 'Porque así gastas menos tiempo contando', 'No sirve de nada empezar temprano'], correct: 0 },
        { taunt: '¡ÚLTIMO RUGIDO! ¡Nadie domina los 7 conceptos financieros!', q: '¿Cuál es la fórmula completa de un Maestro Financiero?', opts: ['Presupuestar, evitar gastos hormiga y deudas malas, prevenir estafas e invertir con constancia', 'Gastar todo hoy y pedir prestado mañana', 'Depender únicamente de la suerte'], correct: 0 }
      ]
    }
  ];

  // Mapa rápido de Mundo 1..5 -> Piso correspondiente (para oferta al fin de Examen de Mundo)
  const WORLD_TO_FLOOR = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7 };

  // Perfiles vocales dramáticos únicos (tono + filtro FX) para cada uno de los 7 Jefes Financieros
  const BOSS_VOICE_PROFILES = {
    1: { gender: 'male',   pitch: 1.32, rate: 1.12, fx: 'hero'    }, // Rey Hormiga Gastona (chillón y travieso)
    2: { gender: 'male',   pitch: 1.10, rate: 1.14, fx: 'normal'  }, // Don Trampas 99% (vendedor rápido y astuto)
    3: { gender: 'male',   pitch: 0.74, rate: 0.92, fx: 'villain' }, // Capitán Deuda (grave con eco amenazante)
    4: { gender: 'male',   pitch: 0.78, rate: 0.96, fx: 'villain' }, // Barón Tormenta (retumbante)
    5: { gender: 'male',   pitch: 0.94, rate: 1.06, fx: 'robot'   }, // Mecha-Costo 3000 (voz robótica metálica)
    6: { gender: 'female', pitch: 1.22, rate: 1.12, fx: 'cyber'   }, // Phish-Bot Cyber (voz sintética cibernética)
    7: { gender: 'male',   pitch: 0.67, rate: 0.88, fx: 'titan'   }  // Titán Inflación (colosal con sub-graves)
  };

  function speakBossLine(floorNum, line, forceSpeak = false) {
    if (!line || !window.AF.audio?.speakText) return;
    const vp = BOSS_VOICE_PROFILES[Number(floorNum)] || { gender: 'male', pitch: 0.76, rate: 0.95, fx: 'villain' };
    window.AF.audio.speakText(line, {
      gender: vp.gender,
      pitch: vp.pitch,
      rate: vp.rate,
      fx: vp.fx,
      force: forceSpeak
    });
  }

  // ============================================================================
  // 3. MOTOR DE RENDER PIXEL-ART 16-BIT (CANVAS 320x168 SIN SUAVIZADO)
  // ============================================================================
  function drawSpriteMatrix(ctx, matrix, palette, ox, oy, pxSize, flashWhite = false) {
    for (let r = 0; r < matrix.length; r++) {
      const row = matrix[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.' || !palette[ch]) continue;
        ctx.fillStyle = flashWhite ? '#ffffff' : palette[ch];
        ctx.fillRect(Math.round(ox + c * pxSize), Math.round(oy + r * pxSize), pxSize, pxSize);
      }
    }
  }

  function spriteToPreviewUrl(matrix, palette, scale = 4) {
    const h = matrix.length;
    const w = matrix[0].length;
    const c = document.createElement('canvas');
    c.width = w * scale;
    c.height = h * scale;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    drawSpriteMatrix(ctx, matrix, palette, 0, 0, scale, false);
    return c.toDataURL('image/png');
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const mins = Math.floor(s / 60);
    const rem = Math.floor(s % 60);
    const dec = Math.floor((s - Math.floor(s)) * 10);
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}.${dec}`;
  }

  function ensureTowerState() {
    const state = window.AF.gameState;
    if (!state) return { defeatedFloors: [], rushCleared: false, bestRushSeconds: null };
    if (!state.bossTower || typeof state.bossTower !== 'object') {
      state.bossTower = { defeatedFloors: [], rushCleared: false, bestRushSeconds: null };
    }
    if (!Array.isArray(state.bossTower.defeatedFloors)) state.bossTower.defeatedFloors = [];
    // Migrar defeatedBosses previos (Mundos 1..5) hacia los pisos correspondientes
    if (Array.isArray(state.defeatedBosses)) {
      state.defeatedBosses.forEach(wId => {
        const f = WORLD_TO_FLOOR[wId];
        if (f && !state.bossTower.defeatedFloors.includes(f)) {
          state.bossTower.defeatedFloors.push(f);
        }
      });
    }
    return state.bossTower;
  }

  // ============================================================================
  // 4. PANTALLA COMPLETA 16-BIT HORIZONTAL: MAPA ESTILO MARIO WORLD DE LOS 7 JEFES
  // ============================================================================
  let towerSkyRaf = null;
  let selectedTowerFloor = null;

  function stopTowerSkyAnim() {
    if (towerSkyRaf) {
      cancelAnimationFrame(towerSkyRaf);
      towerSkyRaf = null;
    }
  }

  function renderBossTowerScreen() {
    stopTowerSkyAnim();
    const root = document.getElementById('boss-tower-root');
    if (!root) return;

    const bt = ensureTowerState();
    const defeatedCount = bt.defeatedFloors.length;
    const heroUrl = spriteToPreviewUrl(SPRITE_PIGCOIN_1, PAL_PIGCOIN, 3);
    const trophyUrl = spriteToPreviewUrl(SPRITE_GOLD_TROPHY, PAL_TROPHY, 4);

    // Piso activo inicial (primer piso sin vencer, o Piso 7 si ya venció todos)
    if (!selectedTowerFloor || selectedTowerFloor < 1 || selectedTowerFloor > 7) {
      selectedTowerFloor = 7;
      for (let f = 1; f <= 7; f++) {
        if (!bt.defeatedFloors.includes(f)) {
          selectedTowerFloor = f;
          break;
        }
      }
    }

    const activeBoss = TOWER_FLOORS.find(f => f.floor === selectedTowerFloor) || TOWER_FLOORS[0];
    const activeBossBeaten = bt.defeatedFloors.includes(activeBoss.floor);
    const activeBossImg = spriteToPreviewUrl(activeBoss.sprites[0], activeBoss.palette, 4);

    // Elevaciones horizontales estilo mapa de Mario World (sube de izquierda a derecha hacia el castillo final)
    const stageOffsetsY = [24, -12, 16, -20, 14, -16, -30];

    root.innerHTML = `
      <div class="ptower-fs-shell">
        <!-- Barra Superior 16-Bit: ÚNICO botón de regreso + marcador + Boss Rush -->
        <header class="ptower-fs-topbar">
          <button type="button" class="ptower-pixel-btn ptower-btn-exit-af" onclick="window.showScreen('screen-map')">
            ◀ Regresar a Aventura Financiera
          </button>

          <div class="ptower-fs-center-hud">
            <span class="ptower-fs-logo">🏰 TORRE DE LOS 7 JEFES 16-BIT</span>
            <span class="ptower-fs-chip">★ ${defeatedCount}/7 VENCIDOS</span>
            <span class="ptower-fs-chip">⏱️ RÉCORD: ${bt.bestRushSeconds !== null ? formatSeconds(bt.bestRushSeconds) : '--:--.-'}</span>
            <span class="ptower-fs-chip ptower-gp-chip" data-gp-status>CONECTA CONTROL USB / BT</span>
          </div>

          <button type="button" class="ptower-pixel-btn ptower-btn-rush" id="btn-start-boss-rush">
            ⏱️ BOSS RUSH (7 SEGUIDOS) 👑
          </button>
        </header>

        <!-- Escenario Horizontal 16-Bit a Pantalla Completa (Canvas pixelado de fondo + 7 Etapas Izquierda → Derecha) -->
        <div class="ptower-horiz-viewport">
          <canvas id="ptower-overworld-canvas" width="640" height="220" class="ptower-overworld-canvas"></canvas>

          <div class="ptower-horiz-track" id="ptower-horiz-track">
            ${TOWER_FLOORS.map((fl, idx) => {
              const beaten = bt.defeatedFloors.includes(fl.floor);
              const isSelected = fl.floor === selectedTowerFloor;
              const bossImg = spriteToPreviewUrl(fl.sprites[0], fl.palette, 3);
              const shortConcept = fl.conceptBadge.split(' ').slice(0, 3).join(' ');
              return `
                <div class="ptower-hnode-wrap" style="--node-y:${stageOffsetsY[idx]}px;">
                  ${idx > 0 ? '<span class="ptower-hbridge" aria-hidden="true"></span>' : ''}
                  <div class="ptower-hnode ${beaten ? 'is-beaten' : ''} ${isSelected ? 'is-selected' : ''} ${fl.floor === 7 ? 'is-final-castle' : ''}"
                       data-floor="${fl.floor}" style="--fl-accent:${fl.accent};" tabindex="0" role="button" aria-label="Piso ${fl.floor}: ${fl.name}">
                    <div class="ptower-hnode-head">
                      <span class="ptower-hnode-num">${fl.floor === 7 ? '👑 PISO 7' : `PISO ${fl.floor}`}</span>
                      <span class="ptower-hnode-state ${beaten ? 'ok' : ''}">${beaten ? '★ CLEAR' : 'JEFE'}</span>
                    </div>

                    <div class="ptower-hnode-stage">
                      ${isSelected ? `<img src="${heroUrl}" alt="Super Pigcoin" class="pxboss-pixel-img ptower-hero-stand" width="48" height="48">` : ''}
                      <img src="${bossImg}" alt="${fl.name}" class="pxboss-pixel-img ptower-boss-stand" width="64" height="58">
                    </div>

                    <strong class="ptower-hnode-name">${fl.name}</strong>
                    <span class="ptower-hnode-concept">${shortConcept}</span>

                    <button type="button" class="ptower-pixel-btn ptower-hnode-go ${beaten ? 'ptower-btn-rematch' : 'ptower-btn-fight'}"
                            data-fight-floor="${fl.floor}">
                      ${beaten ? '🔁 REVANCHA' : '⚔️ PELEAR'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Consola Inferior Horizontal: Ficha del Jefe Seleccionado + Trofeo Dorado 16-Bit -->
        <footer class="ptower-fs-dock">
          <div class="ptower-dock-boss">
            <img src="${activeBossImg}" alt="${activeBoss.name}" class="pxboss-pixel-img ptower-dock-sprite" width="76" height="68" id="ptower-dock-img">
            <div class="ptower-dock-info">
              <span class="ptower-concept-pill" id="ptower-dock-concept" style="--fl-accent:${activeBoss.accent};">PISO ${activeBoss.floor} • ${activeBoss.conceptBadge}</span>
              <h3 id="ptower-dock-name">${activeBoss.name}</h3>
              <p id="ptower-dock-desc">${activeBoss.conceptDesc} — <em style="color:#fef08a;">"${activeBoss.introQuote}"</em></p>
            </div>
            <button type="button" class="ptower-pixel-btn ptower-btn-fight ptower-dock-fight-btn" id="ptower-dock-fight-btn">
              ⚔️ ${activeBossBeaten ? 'REVANCHA PISO ' + activeBoss.floor : '¡COMBATIR PISO ' + activeBoss.floor + '!'}
            </button>
          </div>

          <div class="ptower-dock-trophy ${bt.rushCleared ? 'is-unlocked' : ''}">
            <img src="${trophyUrl}" alt="Trofeo Dorado 16-Bit" class="pxboss-pixel-img ${bt.rushCleared ? 'ptower-trophy-lit' : 'ptower-trophy-dim'}" width="58" height="58">
            <div>
              <strong>${bt.rushCleared ? '🏆 TROFEO 16-BIT DESBLOQUEADO' : '🏆 TROFEO DORADO 16-BIT'}</strong>
              <small>${bt.rushCleared ? `Campeón Boss Rush (${formatSeconds(bt.bestRushSeconds)})` : 'Vence los 7 jefes seguidos en Boss Rush (+300 🪙)'}</small>
            </div>
          </div>
        </footer>
      </div>
    `;

    // Wiring de botones
    const rushBtn = root.querySelector('#btn-start-boss-rush');
    if (rushBtn) rushBtn.onclick = () => startBossRush();

    const dockFight = root.querySelector('#ptower-dock-fight-btn');
    if (dockFight) dockFight.onclick = () => startFloorBattle(selectedTowerFloor);

    root.querySelectorAll('.ptower-hnode').forEach(card => {
      card.onclick = (ev) => {
        if (ev.target.closest('[data-fight-floor]')) return;
        const flNum = Number(card.dataset.floor);
        if (flNum !== selectedTowerFloor) {
          selectedTowerFloor = flNum;
          window.AF.dynamicAudio?.playPixelJump?.();
          renderBossTowerScreen();
        }
      };
      card.ondblclick = () => startFloorBattle(Number(card.dataset.floor));
    });

    root.querySelectorAll('[data-fight-floor]').forEach(btn => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const flNum = Number(btn.dataset.fightFloor);
        selectedTowerFloor = flNum;
        startFloorBattle(flNum);
      };
    });

    window.AF.gamepad?.refreshBadges?.();

    // Animar Fondo Horizontal 16-Bit Multi-Bioma Estilo Mario World (640x220 pixelado)
    const owCanvas = root.querySelector('#ptower-overworld-canvas');
    if (owCanvas) {
      const sctx = owCanvas.getContext('2d');
      sctx.imageSmoothingEnabled = false;
      let st = 0;
      const stars = Array.from({ length: 48 }, (_, i) => ({
        x: (i * 43 + 13) % 634,
        y: (i * 23 + 7) % 110,
        phase: i * 0.65
      }));

      const drawOverworld = () => {
        if (!document.getElementById('ptower-overworld-canvas')) { stopTowerSkyAnim(); return; }
        st++;

        // Cielo horizontal degradado de izquierda (noche azul tropical) a derecha (castillo volcánico rojo/morado)
        const g = sctx.createLinearGradient(0, 0, 640, 220);
        g.addColorStop(0, '#0c2461');
        g.addColorStop(0.38, '#1e1b4b');
        g.addColorStop(0.72, '#3b0764');
        g.addColorStop(1, '#450a0a');
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 640, 220);

        // Estrellas pixeladas parpadeando
        stars.forEach(sr => {
          const lit = Math.sin(st * 0.07 + sr.phase) > -0.15;
          sctx.fillStyle = lit ? '#fef08a' : '#475569';
          sctx.fillRect(sr.x, sr.y, lit ? 2 : 1, lit ? 2 : 1);
        });

        // Luna pixelada a la izquierda y Sol volcánico rojo a la derecha
        sctx.fillStyle = '#fef08a';
        sctx.fillRect(46, 18, 20, 20);
        sctx.fillStyle = '#0c2461';
        sctx.fillRect(54, 18, 12, 12);

        // Nubes pixeladas cruzando todo el horizonte
        for (let c = 0; c < 5; c++) {
          const cx = ((st * 0.22 + c * 140) % 700) - 50;
          const cy = 22 + (c % 3) * 20;
          sctx.fillStyle = c >= 3 ? 'rgba(248,113,113,0.22)' : 'rgba(147,197,253,0.22)';
          sctx.fillRect(Math.round(cx) + 8, cy, 28, 6);
          sctx.fillRect(Math.round(cx), cy + 5, 44, 8);
        }

        // Siluetas de colinas y torres de castillo pixeladas a lo largo del horizonte
        for (let i = 0; i < 16; i++) {
          const mx = i * 42;
          const mh = 34 + ((i * 19) % 44);
          sctx.fillStyle = i >= 12 ? '#290909' : '#0f172a';
          sctx.fillRect(mx, 186 - mh, 38, mh);
          // Almenas pixeladas arriba de cada torre
          sctx.fillRect(mx, 180 - mh, 10, 6);
          sctx.fillRect(mx + 14, 180 - mh, 10, 6);
          sctx.fillRect(mx + 28, 180 - mh, 10, 6);
          // Ventanas iluminadas pixeladas
          sctx.fillStyle = i >= 12 ? '#f97316' : '#fde047';
          sctx.fillRect(mx + 8, 186 - mh + 10, 4, 6);
          sctx.fillRect(mx + 24, 186 - mh + 10, 4, 6);
        }

        // Bloques "?" flotando en el cielo de fondo
        [105, 295, 485].forEach((qx, idx) => {
          const qy = 58 + Math.round(Math.sin(st * 0.06 + idx * 2) * 3);
          sctx.fillStyle = '#090b1e';
          sctx.fillRect(qx - 1, qy - 1, 14, 14);
          sctx.fillStyle = '#f59e0b';
          sctx.fillRect(qx, qy, 12, 12);
          sctx.fillStyle = '#fef08a';
          sctx.fillRect(qx + 4, qy + 2, 4, 2);
          sctx.fillRect(qx + 6, qy + 4, 2, 3);
          sctx.fillRect(qx + 5, qy + 8, 2, 2);
        });

        // Suelo pixelado horizontal (pasto verde -> ladrillo -> lava en la derecha)
        for (let col = 0; col < 40; col++) {
          const tx = col * 16;
          const isLava = col >= 32;
          const isStone = col >= 16 && col < 32;
          sctx.fillStyle = isLava ? '#ef4444' : isStone ? '#38bdf8' : '#22c55e';
          sctx.fillRect(tx, 186, 16, 4);
          sctx.fillStyle = isLava ? '#7f1d1d' : isStone ? '#334155' : '#92400e';
          sctx.fillRect(tx, 190, 15, 14);
          sctx.fillRect(tx, 205, 15, 15);
          sctx.fillStyle = 'rgba(255,255,255,0.14)';
          sctx.fillRect(tx, 190, 15, 2);
          sctx.fillRect(tx, 205, 15, 2);
        }

        towerSkyRaf = requestAnimationFrame(drawOverworld);
      };
      drawOverworld();
    }
  }

  // ============================================================================
  // 5. MOTOR DE COMBATE PIXEL-ART 16-BIT (PISO INDIVIDUAL, EXAMEN Y BOSS RUSH)
  // ============================================================================
  let bossRafId = null;
  let rushClockTimer = null;

  function stopBossLoop() {
    if (bossRafId) {
      cancelAnimationFrame(bossRafId);
      bossRafId = null;
    }
    if (rushClockTimer) {
      clearInterval(rushClockTimer);
      rushClockTimer = null;
    }
    if (window.AF.dynamicAudio?.exitBossMusicMode) {
      window.AF.dynamicAudio.exitBossMusicMode();
    }
    window.AF.audio?.stopSpeaking?.();
  }

  function startFloorBattle(floorNum, onClose = null, rushCtx = null) {
    stopBossLoop();
    document.querySelectorAll('#af-pixel-boss-modal').forEach(el => el.remove());

    const boss = TOWER_FLOORS.find(f => f.floor === Number(floorNum)) || TOWER_FLOORS[0];
    const isRush = Boolean(rushCtx);

    if (window.AF.dynamicAudio?.enterBossMusicMode) {
      window.AF.dynamicAudio.enterBossMusicMode();
    }

    const maxBossHp = isRush ? 3 : 4;
    const maxHeroHp = isRush ? rushCtx.maxHearts : 3;
    let bossHp = maxBossHp;
    let heroHp = isRush ? rushCtx.hearts : 3;
    let waveIdx = 0;
    let inputLocked = false;
    let battleOver = false;

    const anim = {
      t: 0, heroJumpY: 0, heroHurtTimer: 0, bossHurtTimer: 0,
      bossLungeX: 0, bossDefeatShrink: 0, shakeTimer: 0, qBlockBump: 0,
      projectiles: [], particles: [], floatTexts: []
    };

    const modal = document.createElement('div');
    modal.id = 'af-pixel-boss-modal';
    modal.className = 'pxboss-backdrop';
    modal.innerHTML = `
      <div class="pxboss-cabinet">
        <div class="pxboss-top-bar">
          <div class="pxboss-title-chip">
            <span>${isRush ? `⏱️ BOSS RUSH • PISO ${boss.floor} DE 7` : `🏰 TORRE 16-BIT • PISO ${boss.floor} • ${boss.conceptBadge}`}</span>
            <strong>${boss.name}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${isRush ? `<span class="pxboss-rush-clock" id="pxboss-rush-clock">⏱️ ${formatSeconds((Date.now() - rushCtx.startMs) / 1000)}</span>` : ''}
            <button type="button" class="pxboss-exit-btn" id="pxboss-voice-replay" style="border-color:#38bdf8;color:#bae6fd;">Voz Jefe</button>
            <button type="button" class="pxboss-exit-btn" id="pxboss-close-btn">✕ Salir</button>
          </div>
        </div>

        <div class="pxboss-hud">
          <div class="pxboss-hud-side">
            <span class="pxboss-hud-name">🐷 SUPER PIGCOIN</span>
            <div class="pxboss-hearts" id="pxboss-hero-hearts"></div>
          </div>
          <div class="pxboss-vs-badge">VS</div>
          <div class="pxboss-hud-side pxboss-hud-right">
            <span class="pxboss-hud-name">👾 ${boss.name}</span>
            <div class="pxboss-hp-track">
              <div class="pxboss-hp-fill" id="pxboss-boss-hp-fill" style="width:100%;"></div>
            </div>
          </div>
        </div>

        <div class="pxboss-stage-wrap">
          <canvas id="pxboss-canvas" width="320" height="168" class="pxboss-canvas"></canvas>
          <div class="pxboss-speech-ribbon" id="pxboss-speech">${boss.introQuote}</div>
        </div>

        <div class="pxboss-battle-box" id="pxboss-battle-box"></div>
      </div>
    `;
    document.body.appendChild(modal);

    if (isRush) {
      rushClockTimer = setInterval(() => {
        const el = modal.querySelector('#pxboss-rush-clock');
        if (el) el.textContent = `⏱️ ${formatSeconds((Date.now() - rushCtx.startMs) / 1000)}`;
      }, 100);
    }

    const canvas = modal.querySelector('#pxboss-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    function closeBattle() {
      stopBossLoop();
      modal.remove();
      const towerScr = document.getElementById('screen-boss-tower');
      if (towerScr && !towerScr.classList.contains('hidden')) {
        renderBossTowerScreen();
      }
      if (typeof onClose === 'function') onClose();
    }
    let lastBossSpokenLine = boss.introQuote;
    modal.querySelector('#pxboss-close-btn').onclick = closeBattle;
    const voiceReplayBtn = modal.querySelector('#pxboss-voice-replay');
    if (voiceReplayBtn) {
      voiceReplayBtn.onclick = () => speakBossLine(boss.floor, lastBossSpokenLine, true);
    }

    function updateHud() {
      const heartsEl = modal.querySelector('#pxboss-hero-hearts');
      if (heartsEl) {
        heartsEl.innerHTML = Array.from({ length: maxHeroHp }, (_, i) =>
          `<span class="pxboss-heart ${i < heroHp ? 'full' : 'empty'}">${i < heroHp ? '♥' : '♡'}</span>`
        ).join('');
      }
      const hpFill = modal.querySelector('#pxboss-boss-hp-fill');
      if (hpFill) {
        hpFill.style.width = `${Math.max(0, Math.round((bossHp / maxBossHp) * 100))}%`;
      }
    }

    function spawnParticles(x, y, color, count = 12) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 1.2 + Math.random() * 2.4;
        anim.particles.push({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2,
          color: i % 2 === 0 ? color : '#fef08a',
          life: 24 + Math.floor(Math.random() * 14),
          size: 3 + (i % 2)
        });
      }
    }

    function renderCanvasFrame() {
      anim.t++;
      const W = 320;
      ctx.save();
      if (anim.shakeTimer > 0) {
        anim.shakeTimer--;
        ctx.translate(Math.round((Math.random() - 0.5) * 6), Math.round((Math.random() - 0.5) * 4));
      }

      // Cielo 16-Bit
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 134);
      skyGrad.addColorStop(0, boss.arenaSkyTop);
      skyGrad.addColorStop(1, boss.arenaSkyBot);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, 134);

      const cloudShift = Math.floor(anim.t * 0.25) % (W + 64);
      for (let i = 0; i < 3; i++) {
        const cx = ((i * 118 + cloudShift) % (W + 56)) - 32;
        const cy = 18 + (i % 2) * 16;
        if (boss.floor >= 6) {
          ctx.fillStyle = 'rgba(254,240,138,0.55)';
          ctx.fillRect(Math.round(cx), cy, 3, 3);
          ctx.fillRect(Math.round(cx) + 20, cy + 11, 2, 2);
        } else {
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.fillRect(Math.round(cx) + 6, cy, 20, 6);
          ctx.fillRect(Math.round(cx), cy + 4, 32, 8);
        }
      }

      // Silueta de torres pixeladas de fondo
      ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
      for (let b = 0; b < 8; b++) {
        const bx = b * 44 - 4;
        const bh = 22 + ((b * 17 + boss.floor * 11) % 34);
        ctx.fillRect(bx, 134 - bh, 32, bh);
        ctx.fillStyle = boss.floor >= 6 ? '#22d3ee' : 'rgba(254,240,138,0.35)';
        ctx.fillRect(bx + 6, 134 - bh + 6, 4, 4);
        ctx.fillRect(bx + 18, 134 - bh + 6, 4, 4);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
      }

      // Bloques "?" estilo Mario Bros
      const qbY = 34 - (anim.qBlockBump > 0 ? Math.sin((anim.qBlockBump / 10) * Math.PI) * 8 : 0);
      if (anim.qBlockBump > 0) anim.qBlockBump--;
      [130, 152, 174].forEach((bx, idx) => {
        const isQ = idx === 1;
        const by = Math.round(isQ ? qbY : 34);
        ctx.fillStyle = '#1e1b2e';
        ctx.fillRect(bx - 1, by - 1, 18, 18);
        ctx.fillStyle = isQ ? '#f59e0b' : '#b45309';
        ctx.fillRect(bx, by, 16, 16);
        ctx.fillStyle = isQ ? '#fef08a' : '#d97706';
        ctx.fillRect(bx + 1, by + 1, 14, 2);
        ctx.fillRect(bx + 1, by + 1, 2, 14);
        if (isQ) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(bx + 5, by + 3, 6, 2);
          ctx.fillRect(bx + 9, by + 5, 2, 3);
          ctx.fillRect(bx + 7, by + 7, 3, 2);
          ctx.fillRect(bx + 7, by + 11, 2, 2);
        } else {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(bx, by + 7, 16, 2);
          ctx.fillRect(bx + 7, by, 2, 7);
          ctx.fillRect(bx + 3, by + 9, 2, 7);
          ctx.fillRect(bx + 11, by + 9, 2, 7);
        }
      });

      // Suelo de ladrillos 16-bit
      ctx.fillStyle = boss.floor === 7 ? '#f97316' : boss.floor === 6 ? '#22d3ee' : boss.floor === 3 ? '#ef4444' : '#22c55e';
      ctx.fillRect(0, 134, W, 4);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, 138, W, 2);
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 20; col++) {
          const tx = col * 16;
          const ty = 140 + row * 14;
          ctx.fillStyle = (row + col) % 2 === 0 ? boss.brickA : boss.brickB;
          ctx.fillRect(tx, ty, 15, 13);
          ctx.fillStyle = 'rgba(255,255,255,0.16)';
          ctx.fillRect(tx, ty, 15, 2);
          ctx.fillStyle = 'rgba(0,0,0,0.35)';
          ctx.fillRect(tx, ty + 12, 16, 2);
          ctx.fillRect(tx + 15, ty, 1, 14);
        }
      }

      // Super Pigcoin
      const frame = Math.floor(anim.t / 18) % 2;
      const heroBaseY = 74 - anim.heroJumpY;
      if (anim.heroJumpY > 0) anim.heroJumpY = Math.max(0, anim.heroJumpY - 2.2);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(36, 130, 44, 4);
      const heroBlink = anim.heroHurtTimer > 0 && Math.floor(anim.heroHurtTimer / 3) % 2 === 0;
      if (anim.heroHurtTimer > 0) anim.heroHurtTimer--;
      if (!heroBlink) {
        drawSpriteMatrix(ctx, frame === 0 ? SPRITE_PIGCOIN_1 : SPRITE_PIGCOIN_2, PAL_PIGCOIN, 28, Math.round(heroBaseY), 3, false);
      }

      // Villano Jefe
      const bossBob = Math.round(Math.sin(anim.t * 0.08) * 3);
      if (anim.bossLungeX > 0) anim.bossLungeX = Math.max(0, anim.bossLungeX - 2.5);
      const bossScale = anim.bossDefeatShrink > 0 ? Math.max(0, 3.5 * (1 - anim.bossDefeatShrink / 45)) : 3.5;
      if (bossScale > 0.35) {
        const bossMat = boss.sprites[frame];
        const bw = bossMat[0].length * bossScale;
        const bh = bossMat.length * bossScale;
        const bx = Math.round(244 - bw / 2 - anim.bossLungeX);
        const by = Math.round(134 - bh + bossBob);
        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.fillRect(bx + 8, 130, Math.max(12, bw - 16), 5);
        const bossFlash = anim.bossHurtTimer > 0 && Math.floor(anim.bossHurtTimer / 3) % 2 === 0;
        if (anim.bossHurtTimer > 0) anim.bossHurtTimer--;
        drawSpriteMatrix(ctx, bossMat, boss.palette, bx, by, Math.max(1, Math.round(bossScale)), bossFlash);
      }
      if (anim.bossDefeatShrink > 0 && anim.bossDefeatShrink < 45) {
        anim.bossDefeatShrink++;
        if (anim.bossDefeatShrink % 6 === 0) spawnParticles(242, 94, '#facc15', 8);
      }

      // Proyectiles, Partículas y Daño Flotante
      for (let i = anim.projectiles.length - 1; i >= 0; i--) {
        const p = anim.projectiles[i];
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = '#1e1b2e'; ctx.fillRect(Math.round(p.x - 1), Math.round(p.y - 1), 14, 14);
        ctx.fillStyle = p.color; ctx.fillRect(Math.round(p.x), Math.round(p.y), 12, 12);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(p.x + 2), Math.round(p.y + 2), 4, 4);
        if ((p.vx > 0 && p.x >= p.targetX) || (p.vx < 0 && p.x <= p.targetX)) {
          if (typeof p.onHit === 'function') p.onHit();
          anim.projectiles.splice(i, 1);
        }
      }
      for (let i = anim.particles.length - 1; i >= 0; i--) {
        const pt = anim.particles[i];
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.12; pt.life--;
        ctx.fillStyle = pt.color; ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
        if (pt.life <= 0) anim.particles.splice(i, 1);
      }
      for (let i = anim.floatTexts.length - 1; i >= 0; i--) {
        const ft = anim.floatTexts[i];
        ft.y -= 0.7; ft.life--;
        ctx.font = 'bold 12px monospace';
        ctx.fillStyle = '#111827'; ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
        ctx.fillStyle = ft.color; ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
        if (ft.life <= 0) anim.floatTexts.splice(i, 1);
      }

      ctx.restore();
      bossRafId = requestAnimationFrame(renderCanvasFrame);
    }

    function recordFloorVictory() {
      const state = window.AF.gameState;
      if (!state) return 0;
      const bt = ensureTowerState();
      const firstFloor = !bt.defeatedFloors.includes(boss.floor);
      if (firstFloor) bt.defeatedFloors.push(boss.floor);
      if (boss.worldLink) {
        state.defeatedBosses = Array.isArray(state.defeatedBosses) ? state.defeatedBosses : [];
        if (!state.defeatedBosses.includes(boss.worldLink)) state.defeatedBosses.push(boss.worldLink);
      }
      const rewardCoins = firstFloor ? 120 : 45;
      state.coins = (state.coins || 0) + rewardCoins;
      state.totalCoinsEarned = (state.totalCoinsEarned || 0) + rewardCoins;
      state.xp = (state.xp || 0) + (firstFloor ? 90 : 35);
      window.AF.collections?.grantPack?.('premium', 1);
      window.AF.economy?.recordTransaction?.('earned', rewardCoins, `Torre 16-Bit Piso ${boss.floor}: ${boss.name}`);
      window.AF.saveSystem?.saveState?.();
      if (typeof window.updateUI === 'function') window.updateUI();
      return rewardCoins;
    }

    function renderWave() {
      const box = modal.querySelector('#pxboss-battle-box');
      const speech = modal.querySelector('#pxboss-speech');
      if (!box) return;

      // VICTORIA SOBRE EL JEFE
      if (bossHp <= 0) {
        battleOver = true;
        anim.bossDefeatShrink = 1;
        if (speech) speech.textContent = `💥 ${boss.name}: "${boss.defeatQuote}"`;
        lastBossSpokenLine = boss.defeatQuote;
        speakBossLine(boss.floor, boss.defeatQuote);
        window.AF.dynamicAudio?.playPixelBossClear?.();
        window.AF.economy?.launchConfetti?.(75);
        const rewardCoins = recordFloorVictory();

        // Si estamos en BOSS RUSH
        if (isRush) {
          if (boss.floor < 7) {
            const nextHearts = Math.min(rushCtx.maxHearts, heroHp + 1);
            const nextBoss = TOWER_FLOORS[boss.floor]; // siguiente piso
            box.innerHTML = `
              <div class="pxboss-result-card is-win">
                <div style="font-size:2rem;">⚔️✨</div>
                <h3>¡PISO ${boss.floor} DE 7 SUPERADO! (+1 ♥ RECUPERADO)</h3>
                <p>Siguiente desafío: <strong>PISO ${nextBoss.floor} — ${nextBoss.name}</strong> (${nextBoss.conceptBadge})</p>
                <div style="margin-top:12px;">
                  <button type="button" class="pxboss-btn-primary" id="pxboss-rush-next">🚀 ¡SUBIR AL PISO ${nextBoss.floor}!</button>
                </div>
              </div>
            `;
            box.querySelector('#pxboss-rush-next').onclick = () => {
              startFloorBattle(boss.floor + 1, onClose, { ...rushCtx, hearts: nextHearts });
            };
            return;
          } else {
            // ¡COMPLETÓ LOS 7 JEFES SEGUIDOS DEL BOSS RUSH!
            if (rushClockTimer) { clearInterval(rushClockTimer); rushClockTimer = null; }
            const totalSecs = (Date.now() - rushCtx.startMs) / 1000;
            const bt = ensureTowerState();
            bt.rushCleared = true;
            const isNewBest = bt.bestRushSeconds === null || totalSecs < bt.bestRushSeconds;
            if (isNewBest) bt.bestRushSeconds = Number(totalSecs.toFixed(1));
            const state = window.AF.gameState;
            if (state) {
              state.coins = (state.coins || 0) + 300;
              state.totalCoinsEarned = (state.totalCoinsEarned || 0) + 300;
              state.xp = (state.xp || 0) + 200;
              window.AF.economy?.recordTransaction?.('earned', 300, '¡Trofeo Dorado 16-Bit — Boss Rush de 7 Jefes!');
              window.AF.saveSystem?.saveState?.();
              if (typeof window.updateUI === 'function') window.updateUI();
            }
            window.AF.economy?.launchConfetti?.(130);
            const trophyUrl = spriteToPreviewUrl(SPRITE_GOLD_TROPHY, PAL_TROPHY, 5);
            box.innerHTML = `
              <div class="pxboss-result-card is-win">
                <img src="${trophyUrl}" alt="Trofeo Dorado 16-Bit" class="pxboss-pixel-img" width="74" height="74" style="margin-bottom:4px;">
                <h3>👑 ¡TROFEO DORADO 16-BIT DESBLOQUEADO!</h3>
                <p>Derrotaste a los <strong>7 Jefes Financieros seguidos</strong> en <strong>⏱️ ${formatSeconds(totalSecs)}</strong>${isNewBest ? ' (¡NUEVO RÉCORD!)' : ''}.<br>Premio de Campeón: <strong>+300 🪙</strong> y tu Trofeo en la Cumbre de la Torre.</p>
                <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
                  ${window.AF.reyDeudaBoss?.isFinalBattleUnlocked?.() ? `<button type="button" class="pxboss-btn-primary" id="pxboss-rush-rey-deuda" style="background:linear-gradient(135deg,#be123c,#7e22ce);border-color:#fde047;">👑 ¡Batalla Final vs. Rey Deuda!</button>` : ''}
                  <button type="button" class="pxboss-btn-primary" id="pxboss-rush-finish">🏰 Ver Mi Trofeo en la Torre</button>
                </div>
              </div>
            `;
            const rushRdBtn = box.querySelector('#pxboss-rush-rey-deuda');
            if (rushRdBtn) {
              rushRdBtn.onclick = () => {
                closeBattle();
                setTimeout(() => window.AF.reyDeudaBoss?.startFinalBattle?.(), 150);
              };
            }
            box.querySelector('#pxboss-rush-finish').onclick = closeBattle;
            return;
          }
        }

        // Victoria individual de piso o examen
        const hasNextFloor = boss.floor < 7;
        const bossSpriteUrl = spriteToPreviewUrl(boss.sprites[0], boss.palette, 6);
        const launchDefeatCutscene = () => {
          if (window.AF.storyMode?.playBossDefeatCutscene) {
            window.AF.storyMode.playBossDefeatCutscene({
              floor: boss.floor,
              worldLink: boss.worldLink,
              name: boss.name,
              conceptBadge: boss.conceptBadge,
              defeatQuote: boss.defeatQuote,
              spriteUrl: bossSpriteUrl,
              voiceProfile: BOSS_VOICE_PROFILES[boss.floor]
            });
          }
        };

        // Reproducir automáticamente la Cinemática de Derrota tras el efecto de explosión del jefe
        setTimeout(() => {
          if (document.getElementById('pxboss-battle-modal')) {
            launchDefeatCutscene();
          }
        }, 1150);

        box.innerHTML = `
          <div class="pxboss-result-card is-win">
            <div style="font-size:2.1rem;">🏆👾✨</div>
            <h3>¡VICTORIA 16-BIT! VENCISTE A ${boss.name}</h3>
            <p>Dominaste <strong>${boss.conceptBadge}</strong> y ganaste <strong>+${rewardCoins} 🪙</strong>.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              ${boss.floor === 7 && window.AF.reyDeudaBoss?.isFinalBattleUnlocked?.() ? `<button type="button" class="pxboss-btn-primary" id="pxboss-rey-deuda-btn" style="background:linear-gradient(135deg,#be123c,#7e22ce);border-color:#fde047;">👑 ¡Enfrentar al Rey Deuda (Batalla Final)!</button>` : ''}
              ${hasNextFloor ? `<button type="button" class="pxboss-btn-primary" id="pxboss-next-floor-btn">⬆️ Subir al Piso ${boss.floor + 1}</button>` : ''}
              <button type="button" class="pxboss-btn-ghost" id="pxboss-defeat-scene-btn">🎬 Cinemática de Derrota</button>
              <button type="button" class="pxboss-btn-ghost" id="pxboss-win-continue">✅ Volver</button>
              <button type="button" class="pxboss-btn-ghost" id="pxboss-replay-btn">🔁 Revancha</button>
            </div>
          </div>
        `;
        const rdBtn = box.querySelector('#pxboss-rey-deuda-btn');
        if (rdBtn) {
          rdBtn.onclick = () => {
            closeBattle();
            setTimeout(() => window.AF.reyDeudaBoss?.startFinalBattle?.(), 150);
          };
        }
        if (hasNextFloor) {
          box.querySelector('#pxboss-next-floor-btn').onclick = () => startFloorBattle(boss.floor + 1, onClose);
        }
        const sceneBtn = box.querySelector('#pxboss-defeat-scene-btn');
        if (sceneBtn) sceneBtn.onclick = launchDefeatCutscene;
        box.querySelector('#pxboss-win-continue').onclick = closeBattle;
        box.querySelector('#pxboss-replay-btn').onclick = () => startFloorBattle(boss.floor, onClose);
        return;
      }

      // DERROTA
      if (heroHp <= 0) {
        battleOver = true;
        if (rushClockTimer) { clearInterval(rushClockTimer); rushClockTimer = null; }
        const loseLine = '¡Casi me vences! ¡Vuelve más fuerte, Super Pigcoin!';
        if (speech) speech.textContent = `😈 ${boss.name}: "${loseLine}"`;
        lastBossSpokenLine = loseLine;
        speakBossLine(boss.floor, loseLine);
        box.innerHTML = `
          <div class="pxboss-result-card is-lose">
            <div style="font-size:2.1rem;">💔👾</div>
            <h3>${isRush ? `¡BOSS RUSH DETENIDO EN EL PISO ${boss.floor} DE 7!` : `¡${boss.name} ESCAPÓ POR ESTA VEZ!`}</h3>
            <p>Repasa <strong>${boss.conceptBadge}</strong> y vuelve a intentarlo cuando quieras.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              <button type="button" class="pxboss-btn-primary" id="pxboss-retry-btn">⚔️ ${isRush ? 'Reintentar Boss Rush' : '¡Intentar de Nuevo!'}</button>
              <button type="button" class="pxboss-btn-ghost" id="pxboss-lose-exit">Volver</button>
            </div>
          </div>
        `;
        box.querySelector('#pxboss-retry-btn').onclick = () => isRush ? startBossRush() : startFloorBattle(boss.floor, onClose);
        box.querySelector('#pxboss-lose-exit').onclick = closeBattle;
        return;
      }

      const wave = boss.waves[waveIdx % boss.waves.length];
      const spokenText = waveIdx === 0 ? `${boss.introQuote} ${wave.taunt}` : wave.taunt;
      if (speech) speech.textContent = `👾 ${boss.name}: "${waveIdx === 0 ? boss.introQuote : wave.taunt}"`;
      lastBossSpokenLine = spokenText;
      speakBossLine(boss.floor, spokenText);

      const indexedOpts = wave.opts.map((txt, i) => ({ txt, isCorrect: i === wave.correct }));
      for (let i = indexedOpts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexedOpts[i], indexedOpts[j]] = [indexedOpts[j], indexedOpts[i]];
      }

      box.innerHTML = `
        <div class="pxboss-q-meta">⚡ ${boss.conceptBadge} • Faltan ${bossHp} golpes para vencer</div>
        <h4 class="pxboss-q-text">${wave.q}</h4>
        <div class="pxboss-opts-grid">
          ${indexedOpts.map((o, idx) => `
            <button type="button" class="pxboss-opt-btn" data-ok="${o.isCorrect}">
              <span class="pxboss-opt-key">${idx + 1}</span>
              <span>${o.txt}</span>
            </button>
          `).join('')}
        </div>
      `;

      box.querySelectorAll('.pxboss-opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (inputLocked || battleOver) return;
          inputLocked = true;
          const ok = btn.dataset.ok === 'true';

          if (ok) {
            btn.classList.add('is-hit');
            anim.heroJumpY = 22;
            anim.qBlockBump = 10;
            window.AF.dynamicAudio?.playPixelJump?.();
            anim.projectiles.push({
              x: 78, y: 92, vx: 6.5, vy: -0.4, targetX: 224, color: '#facc15',
              onHit: () => {
                bossHp--;
                anim.bossHurtTimer = 24;
                anim.shakeTimer = 14;
                spawnParticles(242, 92, '#facc15', 16);
                anim.floatTexts.push({ x: 220, y: 66, text: '-250 CRIT!', color: '#fef08a', life: 38 });
                window.AF.dynamicAudio?.playPixelHit?.();
                window.AF.dynamicAudio?.playPixelCoin?.();
                updateHud();
                waveIdx++;
                setTimeout(() => { inputLocked = false; renderWave(); }, 650);
              }
            });
          } else {
            btn.classList.add('is-miss');
            anim.bossLungeX = 28;
            if (window.AF.gameState) {
              window.AF.gameState.streak = 0;
              window.AF.saveSystem?.saveState?.();
              if (typeof window.updateUI === 'function') window.updateUI();
            }
            anim.projectiles.push({
              x: 214, y: 96, vx: -6.2, vy: 0.2, targetX: 62, color: boss.projColor,
              onHit: () => {
                heroHp--;
                anim.heroHurtTimer = 26;
                anim.shakeTimer = 14;
                spawnParticles(56, 98, '#ef4444', 14);
                anim.floatTexts.push({ x: 34, y: 64, text: '-1 ♥ OUCH!', color: '#fda4af', life: 38 });
                window.AF.dynamicAudio?.playPixelHurt?.();
                updateHud();
                waveIdx++;
                setTimeout(() => { inputLocked = false; renderWave(); }, 720);
              }
            });
          }
        };
      });
    }

    updateHud();
    renderWave();
    renderCanvasFrame();
  }

  // Compatibilidad con la oferta al terminar el Mini Examen de cada Mundo (1..5)
  function startBossBattle(worldId = 1, onComplete = null) {
    const floorNum = WORLD_TO_FLOOR[Number(worldId)] || 1;
    startFloorBattle(floorNum, onComplete, null);
  }

  function startBossRush() {
    startFloorBattle(1, null, {
      startMs: Date.now(),
      hearts: 5,
      maxHearts: 5
    });
  }

  function openBossArenaHub() {
    if (typeof window.showScreen === 'function') {
      window.showScreen('screen-boss-tower');
    }
  }

  function stepTowerSelection(delta) {
    const cur = selectedTowerFloor || 1;
    const next = Math.max(1, Math.min(7, cur + delta));
    if (next !== cur) {
      selectedTowerFloor = next;
      window.AF.dynamicAudio?.playPixelJump?.();
      renderBossTowerScreen();
    }
  }

  function fightSelectedFloor() {
    startFloorBattle(selectedTowerFloor || 1);
  }

  window.AF.pixelBoss = {
    TOWER_FLOORS,
    startBossBattle,
    startFloorBattle,
    startBossRush,
    renderBossTowerScreen,
    stopTowerSkyAnim,
    openBossArenaHub,
    stopBossLoop,
    stepTowerSelection,
    fightSelectedFloor
  };
})();
