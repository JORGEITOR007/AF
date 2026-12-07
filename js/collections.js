/**
 * ==============================================================================
 * AVENTURA FINANCIERA — COLLECTIONS (ÁLBUM REAL DE 36 CARTAS TCG Y DIPLOMAS)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const albumChapters = [
    { page: 1, title: 'Cap. 1 • Semillas del Ahorro' },
    { page: 2, title: 'Cap. 2 • Mercado Inteligente' },
    { page: 3, title: 'Cap. 3 • Escudo y Equilibrio' },
    { page: 4, title: 'Cap. 4 • El Poder del Tiempo' },
    { page: 5, title: 'Cap. 5 • Visión e Innovación' },
    { page: 6, title: 'Cap. 6 • Leyendas de Pigcoin' },
    { page: 7, title: 'Cap. 7 • Héroes y Villanos del Archipiélago' }
  ];

  // 36 Cartas Coleccionables (c1..c20 conservan IDs originales + c21..c36 nuevas)
  const cardPool = [
    // PÁGINA 1 — SEMILLAS DEL AHORRO (#01 - #06)
    { id: 'c1',  num: 1,  chapter: 1, art: 'sprout',     name: 'Semilla del Ahorro',         emoji: '🌱', rarity: 'Común',      lore: 'Guardar hoy permite cosechar tranquilidad mañana.' },
    { id: 'c2',  num: 2,  chapter: 1, art: 'piggy',      name: 'Alcancía de Arcilla',        emoji: '🏺', rarity: 'Común',      lore: 'El recipiente más noble: protege tus monedas del impulso inmediato.' },
    { id: 'c3',  num: 3,  chapter: 1, art: 'pouch',      name: 'Bolsa de Monedas',           emoji: '🪙', rarity: 'Común',      lore: 'Un flujo constante de pequeñas cantidades construye una gran meta.' },
    { id: 'c4',  num: 4,  chapter: 1, art: 'checklist',  name: 'Lista de Compras',           emoji: '📝', rarity: 'Común',      lore: 'Comprar con lista evita gastar en distracciones de pasillo.' },
    { id: 'c5',  num: 5,  chapter: 1, art: 'water',      name: 'Gota de Agua Vital',         emoji: '💧', rarity: 'Común',      lore: 'Símbolo de las necesidades básicas que siempre tienen prioridad.' },
    { id: 'c21', num: 6,  chapter: 1, art: 'jar',        name: 'Frasco de Metas',            emoji: '🫙', rarity: 'Común',      lore: 'Ponerle nombre y meta a tu ahorro te motiva cada semana.' },

    // PÁGINA 2 — MERCADO INTELIGENTE (#07 - #12)
    { id: 'c6',  num: 7,  chapter: 2, art: 'compass',    name: 'Brújula del Presupuesto',    emoji: '🧭', rarity: 'Poco común', lore: 'Te orienta entre el 50% indispensable y el 20% de ahorro.' },
    { id: 'c7',  num: 8,  chapter: 2, art: 'magnifier',  name: 'Lupa del Precio Unitario',   emoji: '🔍', rarity: 'Poco común', lore: 'Permite calcular cuánto cuesta cada kilo o litro real.' },
    { id: 'c8',  num: 9,  chapter: 2, art: 'hourglass',  name: 'Reloj de la Paciencia',      emoji: '⏳', rarity: 'Poco común', lore: 'Esperar 24 horas antes de comprar un gusto aclara la mente.' },
    { id: 'c9',  num: 10, chapter: 2, art: 'shield',     name: 'Escudo del Descuento',       emoji: '🛡️', rarity: 'Poco común', lore: 'Protege tu bolsillo verificando si la rebaja es real o simulada.' },
    { id: 'c10', num: 11, chapter: 2, art: 'barter',     name: 'Baladí del Trueque',         emoji: '🔄', rarity: 'Poco común', lore: 'El intercambio inteligente aprovecha recursos que ya posees.' },
    { id: 'c22', num: 12, chapter: 2, art: 'register',   name: 'Cambio Exacto',              emoji: '🧾', rarity: 'Poco común', lore: 'Revisar tu cambio al pagar cuida cada moneda ganada con esfuerzo.' },

    // PÁGINA 3 — ESCUDO Y EQUILIBRIO (#13 - #18)
    { id: 'c11', num: 13, chapter: 3, art: 'tree',       name: 'Árbol de Rendimiento',       emoji: '🌳', rarity: 'Raro',       lore: 'Invertir en conocimiento o proyectos rinde frutos a mediano plazo.' },
    { id: 'c12', num: 14, chapter: 3, art: 'scale',      name: 'Balanza Equitativa',         emoji: '⚖️', rarity: 'Raro',       lore: 'Equilibrio perfecto entre disfrutar el presente y asegurar el mañana.' },
    { id: 'c13', num: 15, chapter: 3, art: 'chest',      name: 'Cofre de Emergencia',        emoji: '📦', rarity: 'Raro',       lore: 'Un fondo para imprevistos que evita endeudarte ante urgencias.' },
    { id: 'c14', num: 16, chapter: 3, art: 'lighthouse', name: 'Faro de la Constancia',      emoji: '🏮', rarity: 'Raro',       lore: 'La luz que guía 30 días seguidos de hábitos financieros sanos.' },
    { id: 'c23', num: 17, chapter: 3, art: 'piechart',   name: 'Regla de Oro 50/30/20',      emoji: '📊', rarity: 'Poco común', lore: 'Divide tus ingresos con armonía: necesidades, gustos y ahorro.' },
    { id: 'c24', num: 18, chapter: 3, art: 'umbrella',   name: 'Paraguas de Prevención',     emoji: '☂️', rarity: 'Raro',       lore: 'Ahorrar en días soleados te cubre cuando llegan lluvias inesperadas.' },

    // PÁGINA 4 — EL PODER DEL TIEMPO (#19 - #24)
    { id: 'c25', num: 19, chapter: 4, art: 'balloon',    name: 'Globo de la Inflación',      emoji: '🎈', rarity: 'Poco común', lore: 'Recuerda que los precios suben con los años: no dejes tu dinero quieto.' },
    { id: 'c26', num: 20, chapter: 4, art: 'snowball',   name: 'Bola de Nieve Compuesta',    emoji: '❄️', rarity: 'Raro',       lore: 'Tus monedas ganan nuevas monedas, y esas también crean más.' },
    { id: 'c27', num: 21, chapter: 4, art: 'calendar',   name: 'Calendario Semanal',         emoji: '📅', rarity: 'Común',      lore: 'Apartar un poquito cada semana vence siempre a los impulsos.' },
    { id: 'c28', num: 22, chapter: 4, art: 'coop',       name: 'Semillero Cooperativo',      emoji: '🤝', rarity: 'Raro',       lore: 'Cuando la comunidad ahorra y trabaja unida, todos prosperan.' },
    { id: 'c29', num: 23, chapter: 4, art: 'workshop',   name: 'Taller del Emprendedor',     emoji: '🛠️', rarity: 'Raro',       lore: 'Calcula tus costos antes de fijar el precio de tu creación.' },
    { id: 'c30', num: 24, chapter: 4, art: 'bridge',     name: 'Puente del Comercio Justo',  emoji: '🌉', rarity: 'Épico',      lore: 'Un trato honesto hace ganar tanto al creador como al comprador.' },

    // PÁGINA 5 — VISIÓN E INNOVACIÓN (#25 - #30)
    { id: 'c15', num: 25, chapter: 5, art: 'crystal',    name: 'Cristal de la Racha',        emoji: '💎', rarity: 'Épico',      lore: 'Multiplica la satisfacción de cumplir tus metas día tras día.' },
    { id: 'c16', num: 26, chapter: 5, art: 'telescope',  name: 'Telescopio del Futuro',      emoji: '🔭', rarity: 'Épico',      lore: 'Visualizar tus metas educativas y personales a largo plazo.' },
    { id: 'c17', num: 27, chapter: 5, art: 'windmill',   name: 'Molino Sostenible',          emoji: '⚙️', rarity: 'Épico',      lore: 'Administrar los recursos cuidando el planeta para que no se agoten.' },
    { id: 'c31', num: 28, chapter: 5, art: 'worldmap',   name: 'Mapa de los 5 Mundos',       emoji: '🗺️', rarity: 'Épico',      lore: 'Cada región conquistada te da una herramienta nueva para la vida.' },
    { id: 'c32', num: 29, chapter: 5, art: 'bulb',       name: 'Lámpara del Ingenio',        emoji: '💡', rarity: 'Raro',       lore: 'Las mejores ideas nacen al resolver un problema real de tu entorno.' },
    { id: 'c33', num: 30, chapter: 5, art: 'sailboat',   name: 'Velero de Oportunidades',    emoji: '⛵', rarity: 'Épico',      lore: 'Quien se prepara con conocimiento navega seguro cualquier mar.' },

    // PÁGINA 6 — LEYENDAS DE PIGCOIN (#31 - #36)
    { id: 'c18', num: 31, chapter: 6, art: 'crown',      name: 'Corona del Maestro',         emoji: '👑', rarity: 'Legendario', lore: 'El pináculo del dominio: controlar tus finanzas sin que te controlen.' },
    { id: 'c19', num: 32, chapter: 6, art: 'phoenix',    name: 'Fénix del Ahorro',           emoji: '🦅', rarity: 'Legendario', lore: 'Capaz de reconstruir cualquier presupuesto tras una dificultad.' },
    { id: 'c20', num: 33, chapter: 6, art: 'treasure',   name: 'Tesoro del Buen Vivir',      emoji: '🌟', rarity: 'Legendario', lore: 'La verdadera riqueza: paz mental, libertad y bienestar comunitario.' },
    { id: 'c34', num: 34, chapter: 6, art: 'goldpig',    name: 'Pigcoin Dorado',             emoji: '🐷', rarity: 'Legendario', lore: 'Símbolo eterno del ahorro alegre, sabio y constante.' },
    { id: 'c35', num: 35, chapter: 6, art: 'goldtree',   name: 'Árbol Milenario de Oro',     emoji: '🌳', rarity: 'Legendario', lore: 'El fruto supremo de años de paciencia e interés compuesto.' },
    { id: 'c36', num: 36, chapter: 6, art: 'titanstar',  name: 'Estrella del Titán',         emoji: '🏆', rarity: 'Legendario', lore: 'Emblema reservado a los jóvenes líderes de los 5 mundos.' },

    // PÁGINA 7 — HÉROES Y VILLANOS DEL ARCHIPIÉLAGO (#37 - #42 · LEGENDARIAS DE PERSONAJES)
    { id: 'c37', num: 37, chapter: 7, art: 'hero_pig',     charVoice: 'pig',       img: 'assets/mascots/pig.svg',                name: 'Super Pigcoin',                emoji: '🐷', rarity: 'Legendario', lore: 'El valiente guardián del ahorro que unió a los cinco mundos contra el Rey Deuda.' },
    { id: 'c38', num: 38, chapter: 7, art: 'villain_rey',  charVoice: 'rey_deuda', img: 'assets/characters/rey-deuda.svg',       name: 'Rey Deuda Supremo',            emoji: '👑', rarity: 'Legendario', lore: 'Señor de las trampas y préstamos al 90%. Solo la sabiduría financiera logra vencerlo.' },
    { id: 'c39', num: 39, chapter: 7, art: 'mentor_clara', charVoice: 'clara',     img: 'assets/characters/clara-merchant.svg',  name: 'Doña Clara, Comerciante Sabia',emoji: '🏪', rarity: 'Legendario', lore: 'Maestra del precio unitario y los tratos justos en la Isla del Comercio.' },
    { id: 'c40', num: 40, chapter: 7, art: 'mentor_mateo', charVoice: 'mateo',     img: 'assets/characters/mateo-banker.svg',    name: 'Don Mateo, Banquero de Metas', emoji: '🏦', rarity: 'Legendario', lore: 'Guardián de la regla 50/30/20 y del Fondo de Emergencia en Ciudad del Ahorro.' },
    { id: 'c41', num: 41, chapter: 7, art: 'mentor_lucas', charVoice: 'lucas',     img: 'assets/characters/lucas-inventor.svg',  name: 'Jorge el Inventor',      emoji: '⚙️', rarity: 'Legendario', lore: 'Emprendedor incansable que transforma buenas ideas en negocios rentables y sostenibles.' },
    { id: 'c42', num: 42, chapter: 7, art: 'mentor_sofia', charVoice: 'sofia',     img: 'assets/characters/sofia-architect.svg', name: 'Licenciada María Paula', emoji: '📈', rarity: 'Legendario', lore: 'Estratega de la inversión diversificada, el interés compuesto y la seguridad digital.' }
  ];

  const PACK_PRICES = { basic: 40, premium: 90, gold: 180 };

  function ensurePackInventory() {
    const state = window.AF.gameState;
    if (!state) return { basic: 0, premium: 0, gold: 0 };
    if (!state.cards) state.cards = { owned: [], dailyQuizDate: '', dailyQuizCount: 0 };
    if (!state.cards.unopenedPacks || typeof state.cards.unopenedPacks !== 'object') {
      state.cards.unopenedPacks = { basic: 2, premium: 1, gold: 1 };
    }
    return state.cards.unopenedPacks;
  }

  function grantPack(packType = 'basic', count = 1) {
    const packs = ensurePackInventory();
    const key = packs[packType] !== undefined ? packType : 'basic';
    packs[key] = (Number(packs[key]) || 0) + Math.max(1, Number(count) || 1);
    if (window.AF.saveSystem?.saveState) window.AF.saveSystem.saveState();
    else if (window.AF.saveState) window.AF.saveState();
  }

  const packProfiles = {
    basic: { label: 'Sobre básico', weights: { Común: 46, 'Poco común': 30, Raro: 16, Épico: 6, Legendario: 2 } },
    premium: { label: 'Sobre premium', weights: { Común: 18, 'Poco común': 32, Raro: 27, Épico: 16, Legendario: 7 } },
    gold: { label: 'Sobre dorado', weights: { Común: 4, 'Poco común': 14, Raro: 32, Épico: 30, Legendario: 20 } }
  };

  let activeRarityFilter = 'all';
  let currentAlbumPage = 1;
  let lastTurnDir = '';

  const RARITY_STARS = {
    'Común': '★',
    'Poco común': '★★',
    'Raro': '★★★',
    'Épico': '★★★★',
    'Legendario': '★★★★★'
  };

  const RARITY_PALETTES = {
    'Común':      ['#d9f99d', '#4ade80', '#15803d'],
    'Poco común': ['#bae6fd', '#38bdf8', '#0369a1'],
    'Raro':       ['#e9d5ff', '#a855f7', '#6b21a8'],
    'Épico':      ['#fed7aa', '#fb923c', '#c2410c'],
    'Legendario': ['#fef08a', '#f59e0b', '#92400e']
  };

  // Motor de Arte Vectorial SVG a medida para las 36 Cartas (100% Vector, 0 JPG)
  function buildCardArtSvg(card, uidPrefix = 'a') {
    const pal = RARITY_PALETTES[card.rarity] || RARITY_PALETTES['Común'];
    const gid = `cg_${uidPrefix}_${card.id}`;
    const isLeg = card.rarity === 'Legendario';

    let motif = '';
    switch (card.art) {
      case 'sprout':
        motif = `
          <ellipse cx="90" cy="98" rx="46" ry="10" fill="#92400e"/>
          <circle cx="90" cy="92" r="9" fill="#facc15" stroke="#b45309" stroke-width="2"/>
          <path d="M90 86 L90 50" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
          <path d="M90 64 Q60 44 52 60 Q68 74 90 66 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>
          <path d="M90 58 Q120 38 128 54 Q112 68 90 60 Z" fill="#4ade80" stroke="#14532d" stroke-width="1.8"/>
          <circle cx="90" cy="36" r="10" fill="#fde047" stroke="#d97706" stroke-width="2"/>
          <text x="90" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#92400e">$</text>
        `;
        break;
      case 'piggy':
        motif = `
          <ellipse cx="90" cy="96" rx="44" ry="8" fill="rgba(0,0,0,0.16)"/>
          <ellipse cx="90" cy="68" rx="38" ry="26" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>
          <ellipse cx="126" cy="68" rx="11" ry="9" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
          <circle cx="129" cy="66" r="2" fill="#7c2d12"/><circle cx="129" cy="71" r="2" fill="#7c2d12"/>
          <circle cx="106" cy="60" r="3.5" fill="#1e293b"/>
          <path d="M62 48 L56 36 L72 44 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>
          <rect x="78" y="43" width="20" height="4.5" rx="2" fill="#7c2d12"/>
          <circle cx="88" cy="28" r="10" fill="#facc15" stroke="#b45309" stroke-width="2"/>
          <text x="88" y="32" text-anchor="middle" font-size="11" font-weight="900" fill="#92400e">$</text>
          <rect x="66" y="88" width="9" height="11" rx="3" fill="#c2410c"/>
          <rect x="102" y="88" width="9" height="11" rx="3" fill="#c2410c"/>
        `;
        break;
      case 'pouch':
        motif = `
          <path d="M72 34 L108 34 L98 46 L82 46 Z" fill="#d97706" stroke="#78350f" stroke-width="2"/>
          <path d="M60 88 Q56 54 82 46 L98 46 Q124 54 120 88 Q116 102 90 102 Q64 102 60 88 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
          <rect x="76" y="43" width="28" height="6" rx="3" fill="#dc2626"/>
          <circle cx="90" cy="74" r="14" fill="#fef08a" stroke="#b45309" stroke-width="2"/>
          <text x="90" y="79" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">$</text>
          <circle cx="50" cy="94" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="130" cy="94" r="8" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        `;
        break;
      case 'checklist':
        motif = `
          <rect x="56" y="22" width="68" height="82" rx="10" fill="#92400e" stroke="#78350f" stroke-width="2"/>
          <rect x="63" y="30" width="54" height="67" rx="5" fill="#ffffff"/>
          <rect x="76" y="16" width="28" height="12" rx="4" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <path d="M71 45 L75 49 L82 41" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
          <line x1="87" y1="45" x2="109" y2="45" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <path d="M71 63 L75 67 L82 59" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
          <line x1="87" y1="63" x2="109" y2="63" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <path d="M71 81 L75 85 L82 77" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
          <line x1="87" y1="81" x2="104" y2="81" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
        `;
        break;
      case 'water':
        motif = `
          <ellipse cx="90" cy="96" rx="46" ry="8" fill="rgba(2,132,199,0.28)"/>
          <ellipse cx="90" cy="96" rx="28" ry="5" fill="rgba(56,189,248,0.45)"/>
          <path d="M90 18 C90 18 122 56 122 74 C122 92 108 102 90 102 C72 102 58 92 58 74 C58 56 90 18 90 18 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.5"/>
          <path d="M77 64 Q73 78 82 86" fill="none" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round"/>
          <circle cx="80" cy="54" r="3.5" fill="#ffffff"/>
        `;
        break;
      case 'jar':
        motif = `
          <rect x="62" y="34" width="56" height="68" rx="14" fill="rgba(255,255,255,0.75)" stroke="#0284c7" stroke-width="2.5"/>
          <rect x="68" y="22" width="44" height="12" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
          <circle cx="78" cy="86" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="94" cy="88" r="8" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="104" cy="82" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="86" cy="74" r="8" fill="#fef08a" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="98" cy="70" r="7.5" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>
          <rect x="70" y="48" width="40" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
          <text x="90" y="59" text-anchor="middle" font-size="9" font-weight="900" fill="#15803d">META</text>
        `;
        break;
      case 'compass':
        motif = `
          <circle cx="90" cy="60" r="38" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
          <circle cx="90" cy="60" r="30" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <polygon points="90,34 98,60 90,66 82,60" fill="#ef4444"/>
          <polygon points="90,86 98,60 90,54 82,60" fill="#0284c7"/>
          <circle cx="90" cy="60" r="5" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
          <text x="90" y="28" text-anchor="middle" font-size="8" font-weight="900" fill="#78350f">N</text>
        `;
        break;
      case 'magnifier':
        motif = `
          <rect x="40" y="46" width="52" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="66" y="68" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">$10/kg</text>
          <line x1="112" y1="74" x2="136" y2="98" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <circle cx="96" cy="56" r="24" fill="rgba(224,242,254,0.65)" stroke="#0284c7" stroke-width="4.5"/>
          <path d="M84 44 Q90 38 98 40" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        `;
        break;
      case 'hourglass':
        motif = `
          <rect x="62" y="20" width="56" height="8" rx="4" fill="#b45309"/>
          <rect x="62" y="92" width="56" height="8" rx="4" fill="#b45309"/>
          <path d="M70 28 L110 28 L94 60 L110 92 L70 92 L86 60 Z" fill="rgba(255,255,255,0.85)" stroke="#d97706" stroke-width="2.5"/>
          <polygon points="76,34 104,34 90,54" fill="#facc15"/>
          <polygon points="75,90 105,90 90,72" fill="#f59e0b"/>
          <line x1="90" y1="54" x2="90" y2="76" stroke="#facc15" stroke-width="2.5" stroke-dasharray="3,2"/>
        `;
        break;
      case 'shield':
        motif = `
          <path d="M90 18 L128 32 L124 68 C120 88 90 104 90 104 C90 104 60 88 56 68 L52 32 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="3"/>
          <path d="M90 26 L120 38 L116 66 C113 82 90 95 90 95 C90 95 67 82 64 66 L60 38 Z" fill="#38bdf8"/>
          <text x="90" y="67" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">50%</text>
        `;
        break;
      case 'barter':
        motif = `
          <circle cx="56" cy="60" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <text x="56" y="67" text-anchor="middle" font-size="22">🍎</text>
          <circle cx="124" cy="60" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
          <text x="124" y="67" text-anchor="middle" font-size="22">📚</text>
          <path d="M74 36 Q90 22 106 36" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
          <polygon points="108,38 105,28 97,36" fill="#16a34a"/>
          <path d="M106 84 Q90 98 74 84" fill="none" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>
          <polygon points="72,82 75,92 83,84" fill="#ea580c"/>
        `;
        break;
      case 'register':
        motif = `
          <rect x="48" y="54" width="84" height="44" rx="8" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.5"/>
          <rect x="64" y="26" width="52" height="28" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
          <rect x="72" y="33" width="36" height="14" rx="3" fill="#dcfce7"/>
          <text x="90" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">$25.00</text>
          <rect x="56" y="76" width="68" height="15" rx="4" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="90" cy="83" r="3" fill="#92400e"/>
        `;
        break;
      case 'tree':
        motif = `
          <ellipse cx="90" cy="100" rx="50" ry="8" fill="#15803d" opacity="0.4"/>
          <rect x="82" y="64" width="16" height="36" rx="4" fill="#92400e"/>
          <circle cx="68" cy="54" r="22" fill="#16a34a"/><circle cx="112" cy="54" r="22" fill="#16a34a"/>
          <circle cx="90" cy="40" r="26" fill="#22c55e"/>
          <circle cx="72" cy="50" r="7" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="106" cy="52" r="7" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="90" cy="34" r="7.5" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>
        `;
        break;
      case 'scale':
        motif = `
          <rect x="86" y="28" width="8" height="66" rx="3" fill="#b45309"/>
          <rect x="64" y="92" width="52" height="9" rx="4" fill="#92400e"/>
          <line x1="46" y1="40" x2="134" y2="40" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
          <line x1="52" y1="40" x2="44" y2="68" stroke="#78350f" stroke-width="2"/>
          <line x1="52" y1="40" x2="60" y2="68" stroke="#78350f" stroke-width="2"/>
          <path d="M36 68 Q52 80 68 68 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/>
          <line x1="128" y1="40" x2="120" y2="68" stroke="#78350f" stroke-width="2"/>
          <line x1="128" y1="40" x2="136" y2="68" stroke="#78350f" stroke-width="2"/>
          <path d="M112 68 Q128 80 144 68 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/>
          <circle cx="90" cy="34" r="7" fill="#fde047" stroke="#b45309" stroke-width="2"/>
        `;
        break;
      case 'chest':
        motif = `
          <rect x="46" y="46" width="88" height="52" rx="10" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>
          <rect x="46" y="64" width="88" height="9" fill="#facc15"/>
          <path d="M50 46 Q90 22 130 46 Z" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
          <rect x="80" y="57" width="20" height="22" rx="5" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>
          <rect x="88" y="61" width="4" height="14" fill="#ffffff"/>
          <rect x="83" y="66" width="14" height="4" fill="#ffffff"/>
        `;
        break;
      case 'lighthouse':
        motif = `
          <polygon points="90,32 168,14 168,52" fill="#fef08a" opacity="0.55"/>
          <path d="M30 98 Q60 88 90 98 T150 98 L150 112 L30 112 Z" fill="#0284c7"/>
          <polygon points="78,94 82,36 98,36 102,94" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <polygon points="80,76 81,62 99,62 100,76" fill="#ef4444"/>
          <rect x="83" y="26" width="14" height="10" fill="#fef08a" stroke="#f59e0b" stroke-width="1.5"/>
          <polygon points="79,26 90,14 101,26" fill="#dc2626"/>
        `;
        break;
      case 'piechart':
        motif = `
          <circle cx="90" cy="60" r="38" fill="#16a34a" stroke="#ffffff" stroke-width="2.5"/>
          <path d="M90 60 L90 22 A38 38 0 0 1 90 98 Z" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>
          <path d="M90 60 L90 98 A38 38 0 0 1 56 42 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
          <circle cx="90" cy="60" r="11" fill="#ffffff"/>
          <text x="108" y="64" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">50%</text>
          <text x="72" y="76" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">30%</text>
          <text x="76" y="42" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">20%</text>
        `;
        break;
      case 'umbrella':
        motif = `
          <path d="M44 62 Q90 12 136 62 Z" fill="#8b5cf6" stroke="#5b21b6" stroke-width="2.5"/>
          <path d="M68 62 Q90 22 112 62 Z" fill="#a78bfa"/>
          <path d="M90 62 L90 92 Q90 100 81 100 Q75 100 75 94" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
          <circle cx="62" cy="84" r="7" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="116" cy="84" r="7" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
          <line x1="48" y1="22" x2="44" y2="34" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="132" y1="20" x2="128" y2="32" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
        `;
        break;
      case 'balloon':
        motif = `
          <ellipse cx="76" cy="42" rx="18" ry="22" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
          <ellipse cx="106" cy="36" rx="16" ry="20" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
          <line x1="76" y1="64" x2="88" y2="82" stroke="#64748b" stroke-width="1.8"/>
          <line x1="106" y1="56" x2="92" y2="82" stroke="#64748b" stroke-width="1.8"/>
          <rect x="70" y="80" width="40" height="22" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="90" y="95" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">↑ $18</text>
        `;
        break;
      case 'snowball':
        motif = `
          <polygon points="16,104 164,104 164,40" fill="#e0f2fe"/>
          <circle cx="54" cy="82" r="10" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="84" cy="70" r="16" fill="#ffffff" stroke="#0ea5e9" stroke-width="2"/>
          <circle cx="122" cy="54" r="24" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
          <circle cx="122" cy="54" r="11" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <text x="122" y="58" text-anchor="middle" font-size="11" font-weight="900" fill="#92400e">$</text>
        `;
        break;
      case 'calendar':
        motif = `
          <rect x="52" y="26" width="76" height="74" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
          <rect x="52" y="26" width="76" height="20" rx="8" fill="#ef4444"/>
          <circle cx="70" cy="24" r="4" fill="#475569"/><circle cx="110" cy="24" r="4" fill="#475569"/>
          <text x="90" y="40" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">7 DÍAS</text>
          <text x="90" y="79" text-anchor="middle" font-size="24">⭐</text>
        `;
        break;
      case 'coop':
        motif = `
          <polygon points="48,58 90,26 132,58" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
          <rect x="56" y="58" width="68" height="42" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
          <rect x="78" y="72" width="24" height="28" rx="4" fill="#b45309"/>
          <circle cx="90" cy="46" r="8" fill="#facc15" stroke="#92400e" stroke-width="1.6"/>
          <text x="90" y="50" text-anchor="middle" font-size="9" font-weight="900" fill="#78350f">$</text>
        `;
        break;
      case 'workshop':
        motif = `
          <rect x="44" y="68" width="92" height="12" rx="4" fill="#b45309"/>
          <rect x="52" y="80" width="8" height="22" fill="#78350f"/><rect x="120" y="80" width="8" height="22" fill="#78350f"/>
          <circle cx="72" cy="46" r="16" fill="#f59e0b" stroke="#92400e" stroke-width="2.5" stroke-dasharray="6,4"/>
          <circle cx="72" cy="46" r="6" fill="#fffbeb"/>
          <circle cx="108" cy="48" r="14" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.5" stroke-dasharray="5,4"/>
          <circle cx="108" cy="48" r="5" fill="#e0f2fe"/>
        `;
        break;
      case 'bridge':
        motif = `
          <rect x="18" y="84" width="144" height="24" fill="#0ea5e9"/>
          <path d="M22 84 Q56 44 90 84 Q124 44 158 84" fill="none" stroke="#f59e0b" stroke-width="7"/>
          <rect x="18" y="64" width="144" height="8" rx="3" fill="#b45309"/>
          <circle cx="90" cy="42" r="12" fill="#fde047" stroke="#d97706" stroke-width="2"/>
        `;
        break;
      case 'crystal':
        motif = `
          <polygon points="90,14 124,48 90,104 56,48" fill="#a855f7" stroke="#581c87" stroke-width="2.5"/>
          <polygon points="90,14 108,48 90,104 72,48" fill="#d8b4fe"/>
          <polygon points="90,14 124,48 108,48" fill="#c084fc"/>
          <circle cx="62" cy="28" r="3" fill="#ffffff"/><circle cx="122" cy="30" r="3.5" fill="#fef08a"/>
        `;
        break;
      case 'telescope':
        motif = `
          <line x1="90" y1="68" x2="68" y2="102" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
          <line x1="90" y1="68" x2="112" y2="102" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
          <g transform="rotate(-24 90 56)">
            <rect x="46" y="48" width="84" height="16" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
            <rect x="118" y="44" width="14" height="24" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          </g>
          <text x="144" y="34" font-size="16">⭐</text><text x="128" y="22" font-size="11">✨</text>
        `;
        break;
      case 'windmill':
        motif = `
          <path d="M26 106 Q90 80 154 106 Z" fill="#22c55e"/>
          <polygon points="82,96 86,44 94,44 98,96" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
          <g stroke="#0284c7" stroke-width="5" stroke-linecap="round">
            <line x1="90" y1="44" x2="90" y2="16"/>
            <line x1="90" y1="44" x2="116" y2="58"/>
            <line x1="90" y1="44" x2="64" y2="58"/>
          </g>
          <circle cx="90" cy="44" r="6" fill="#facc15" stroke="#b45309" stroke-width="2"/>
        `;
        break;
      case 'worldmap':
        motif = `
          <rect x="34" y="24" width="112" height="72" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>
          <path d="M48 76 Q72 42 92 64 T132 42" fill="none" stroke="#ea580c" stroke-width="3" stroke-dasharray="5,4"/>
          <circle cx="48" cy="76" r="5" fill="#16a34a"/><circle cx="76" cy="54" r="5" fill="#0284c7"/>
          <circle cx="104" cy="64" r="5" fill="#9333ea"/><circle cx="132" cy="42" r="7" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
        `;
        break;
      case 'bulb':
        motif = `
          <circle cx="90" cy="48" r="24" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>
          <rect x="80" y="72" width="20" height="14" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
          <rect x="83" y="86" width="14" height="7" rx="3" fill="#64748b"/>
          <path d="M84 52 Q90 40 96 52" fill="none" stroke="#b45309" stroke-width="2.5"/>
          <g stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round">
            <line x1="90" y1="12" x2="90" y2="18"/><line x1="56" y1="48" x2="48" y2="48"/>
            <line x1="124" y1="48" x2="132" y2="48"/><line x1="65" y1="24" x2="59" y2="18"/>
            <line x1="115" y1="24" x2="121" y2="18"/>
          </g>
        `;
        break;
      case 'sailboat':
        motif = `
          <path d="M22 94 Q56 84 90 94 T158 94 L158 112 L22 112 Z" fill="#0ea5e9"/>
          <polygon points="58,76 122,76 112,92 68,92" fill="#b45309" stroke="#78350f" stroke-width="2"/>
          <line x1="90" y1="76" x2="90" y2="22" stroke="#78350f" stroke-width="3.5"/>
          <polygon points="92,24 124,70 92,70" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <polygon points="88,32 62,70 88,70" fill="#f97316"/>
        `;
        break;
      case 'crown':
        motif = `
          <path d="M44 82 L38 38 L66 58 L90 26 L114 58 L142 38 L136 82 Z" fill="#facc15" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>
          <rect x="44" y="80" width="92" height="12" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
          <circle cx="90" cy="60" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
          <circle cx="64" cy="68" r="5" fill="#0ea5e9"/><circle cx="116" cy="68" r="5" fill="#10b981"/>
          <circle cx="90" cy="24" r="5" fill="#fef9c3"/>
        `;
        break;
      case 'phoenix':
        motif = `
          <path d="M90 88 Q46 72 34 34 Q64 42 84 62 Q90 36 90 22 Q90 36 96 62 Q116 42 146 34 Q134 72 90 88 Z" fill="#f97316" stroke="#b91c1c" stroke-width="2.5"/>
          <path d="M90 82 Q60 66 50 42 Q74 52 90 66 Q106 52 130 42 Q120 66 90 82 Z" fill="#fde047"/>
          <circle cx="90" cy="48" r="9" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
        `;
        break;
      case 'treasure':
        motif = `
          <rect x="44" y="54" width="92" height="44" rx="8" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
          <circle cx="66" cy="52" r="10" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="84" cy="46" r="11" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="102" cy="48" r="10" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
          <circle cx="116" cy="54" r="9" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
          <polygon points="84,36 90,22 96,36" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
          <rect x="44" y="68" width="92" height="7" fill="#facc15"/>
          <rect x="82" y="64" width="16" height="16" rx="4" fill="#fde047" stroke="#92400e" stroke-width="2"/>
        `;
        break;
      case 'goldpig':
        motif = `
          <circle cx="90" cy="58" r="36" fill="#facc15" stroke="#92400e" stroke-width="3"/>
          <circle cx="90" cy="58" r="29" fill="#fde047" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3"/>
          <ellipse cx="90" cy="60" rx="22" ry="18" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
          <ellipse cx="90" cy="64" rx="9" ry="6.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>
          <circle cx="87" cy="64" r="1.6" fill="#78350f"/><circle cx="93" cy="64" r="1.6" fill="#78350f"/>
          <circle cx="81" cy="53" r="3" fill="#451a03"/><circle cx="99" cy="53" r="3" fill="#451a03"/>
        `;
        break;
      case 'goldtree':
        motif = `
          <ellipse cx="90" cy="100" rx="52" ry="9" fill="#b45309" opacity="0.45"/>
          <rect x="82" y="60" width="16" height="40" rx="4" fill="#92400e"/>
          <circle cx="64" cy="52" r="22" fill="#f59e0b"/><circle cx="116" cy="52" r="22" fill="#f59e0b"/>
          <circle cx="90" cy="38" r="28" fill="#facc15" stroke="#d97706" stroke-width="2"/>
          <circle cx="72" cy="48" r="6.5" fill="#fef9c3"/><circle cx="106" cy="48" r="6.5" fill="#fef9c3"/>
          <circle cx="90" cy="30" r="7.5" fill="#ffffff"/>
        `;
        break;
      case 'hero_pig':
      case 'villain_rey':
      case 'mentor_clara':
      case 'mentor_mateo':
      case 'mentor_lucas':
      case 'mentor_sofia': {
        const isVil = card.art === 'villain_rey';
        const bgA = isVil ? '#1e0636' : '#0b1d45';
        const bgB = isVil ? '#7f1d1d' : '#0284c7';
        const ring = isVil ? '#f43f5e' : '#fde047';
        return `
          <svg viewBox="0 0 180 116" class="tcg-art-svg" aria-hidden="true">
            <defs>
              <radialGradient id="${gid}" cx="50%" cy="48%" r="65%">
                <stop offset="0%" stop-color="${bgB}"/>
                <stop offset="100%" stop-color="${bgA}"/>
              </radialGradient>
            </defs>
            <rect width="180" height="116" fill="url(#${gid})"/>
            <g opacity="0.28" fill="${ring}">
              <polygon points="90,58 10,0 45,0"/><polygon points="90,58 135,0 170,0"/>
              <polygon points="90,58 180,45 180,75"/><polygon points="90,58 0,45 0,75"/>
              <polygon points="90,58 25,116 60,116"/><polygon points="90,58 120,116 155,116"/>
            </g>
            <circle cx="90" cy="58" r="44" fill="rgba(255,255,255,0.1)" stroke="${ring}" stroke-width="2" stroke-dasharray="4 3"/>
            <image href="${card.img}" x="46" y="12" width="88" height="92" preserveAspectRatio="xMidYMid meet"/>
            <polygon points="20,14 22.5,20 29,20.5 24,24.5 25.5,31 20,27.5 14.5,31 16,24.5 11,20.5 17.5,20" fill="${ring}"/>
            <polygon points="160,16 162,21 167,21.5 163,24.5 164,29.5 160,26.8 156,29.5 157,24.5 153,21.5 158,21" fill="${ring}"/>
          </svg>
        `;
      }
      case 'titanstar':
      default:
        motif = `
          <polygon points="90,12 103,44 138,46 110,68 120,102 90,82 60,102 70,68 42,46 77,44"
                   fill="#fde047" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="90" cy="58" r="14" fill="#f59e0b" stroke="#fef9c3" stroke-width="2"/>
          <text x="90" y="64" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">$</text>
        `;
        break;
    }

    return `
      <svg viewBox="0 0 180 116" class="tcg-art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${pal[0]}"/>
            <stop offset="100%" stop-color="${pal[1]}"/>
          </linearGradient>
        </defs>
        <rect width="180" height="116" fill="url(#${gid})"/>
        <!-- Rayos geométricos sutiles de carta coleccionable -->
        <g opacity="${isLeg ? '0.32' : '0.18'}" fill="#ffffff">
          <polygon points="90,58 0,0 45,0"/>
          <polygon points="90,58 135,0 180,0"/>
          <polygon points="90,58 180,90 180,116"/>
          <polygon points="90,58 0,90 0,116"/>
        </g>
        <circle cx="90" cy="58" r="46" fill="rgba(255,255,255,0.28)"/>
        ${motif}
        ${isLeg ? '<text x="14" y="22" font-size="12">✦</text><text x="156" y="24" font-size="12">✦</text>' : ''}
      </svg>
    `;
  }

  function rarityCssKey(rarity) {
    return rarity === 'Poco común' ? 'Poco' : rarity;
  }

  function buildMiniCardHtml(card, isOwned) {
    const numStr = `#${String(card.num).padStart(2, '0')}`;
    if (!isOwned) {
      return `
        <article class="card-tile tcg-card locked" data-rarity="${card.rarity}" onclick="window.AF.collections.inspectCard('${card.id}')" tabindex="0">
          <div class="tcg-sleeve-num">${numStr}</div>
          <div class="tcg-sleeve-lock">🔒</div>
          <div class="tcg-sleeve-hint">Espacio ${numStr}<br>${card.rarity}</div>
        </article>
      `;
    }

    const stars = RARITY_STARS[card.rarity] || '★';
    const rKey = rarityCssKey(card.rarity);
    return `
      <article class="card-tile tcg-card unlocked tcg-holo-target" data-rarity="${card.rarity}" onclick="window.AF.collections.inspectCard('${card.id}')" tabindex="0">
        <div class="tcg-holo-foil" aria-hidden="true"></div>
        <div class="tcg-inner-frame">
          <div class="tcg-top-bar">
            <span class="tcg-serial">${numStr}/${cardPool.length}</span>
            <span class="tcg-stars" aria-label="${card.rarity}">${stars}</span>
          </div>
          <div class="tcg-art-window">
            ${buildCardArtSvg(card, 'mini')}
          </div>
          <div class="tcg-title-band">${card.name}</div>
          <div class="tcg-footer-bar">
            <span class="tcg-rarity-pill tcg-rarity-${rKey}">${card.rarity}</span>
            <span class="tcg-bonus-chip">+1% 🪙</span>
          </div>
        </div>
      </article>
    `;
  }

  function buildBigCardHtml(card, isOwned, uidPrefix = 'big') {
    const numStr = `#${String(card.num).padStart(2, '0')}/${cardPool.length}`;
    if (!isOwned) {
      return `
        <div class="tcg-big-card" data-rarity="${card.rarity}" style="background:linear-gradient(155deg,#e2e8f0,#cbd5e1);border-color:#64748b;">
          <div class="tcg-inner-frame" style="text-align:center;padding:24px 14px;">
            <div class="tcg-serial" style="margin:0 auto;">${numStr} • ${card.rarity}</div>
            <div style="font-size:3.2rem;margin:14px 0;">🔒</div>
            <div class="tcg-title-band">Carta por Descubrir</div>
            <p class="tcg-big-lore">Abre sobres en la Tienda con tus monedas para coleccionar esta carta y sumar +1% de monedas permanentes en cada nivel.</p>
          </div>
        </div>
      `;
    }

    const stars = RARITY_STARS[card.rarity] || '★';
    const rKey = rarityCssKey(card.rarity);
    return `
      <div class="tcg-big-card card-reveal-panel tcg-holo-target" data-rarity="${card.rarity}">
        <div class="tcg-holo-foil" aria-hidden="true"></div>
        <div class="tcg-inner-frame">
          <div class="tcg-top-bar">
            <span class="tcg-serial">${numStr}</span>
            <span class="tcg-stars">${stars}</span>
          </div>
          <div class="tcg-art-window">
            ${buildCardArtSvg(card, uidPrefix)}
          </div>
          <div class="tcg-title-band">${card.name}</div>
          <p class="tcg-big-lore">“${card.lore}”</p>
          <div class="tcg-footer-bar" style="font-size:0.76rem;">
            <span class="tcg-rarity-pill tcg-rarity-${rKey}">${card.rarity}</span>
            <span class="tcg-bonus-chip">Bono activo: +1% 🪙</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderCardAlbum() {
    const grid = document.getElementById('cards-grid');
    const summary = document.getElementById('cards-summary');
    if (!grid) return;

    const ownedSet = new Set(window.AF.gameState.cards?.owned || []);
    const synergyBonusPct = ownedSet.size;
    if (summary) {
      summary.innerText = `Has reunido ${ownedSet.size} de ${cardPool.length} cartas (${Math.round((ownedSet.size / cardPool.length) * 100)}%) • Bono pasivo del Álbum: +${synergyBonusPct}% monedas en niveles`;
    }

    const filtered = activeRarityFilter === 'all'
      ? cardPool
      : cardPool.filter(c => c.rarity === activeRarityFilter);

    const perSpread = 6;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perSpread));
    if (currentAlbumPage > totalPages) currentAlbumPage = totalPages;
    if (currentAlbumPage < 1) currentAlbumPage = 1;

    const startIdx = (currentAlbumPage - 1) * perSpread;
    const pageCards = filtered.slice(startIdx, startIdx + perSpread);
    const leftCards = pageCards.slice(0, 3);
    const rightCards = pageCards.slice(3, 6);

    const chapterObj = activeRarityFilter === 'all'
      ? (albumChapters[currentAlbumPage - 1] || { title: `Página ${currentAlbumPage}` })
      : { title: `Filtro: ${activeRarityFilter} (${filtered.length} cartas)` };

    const ownedOnPage = pageCards.filter(c => ownedSet.has(c.id)).length;
    const turnCls = lastTurnDir === 'next' ? 'turn-next' : lastTurnDir === 'prev' ? 'turn-prev' : '';
    lastTurnDir = '';

    const packs = ensurePackInventory();
    const totalPacks = (packs.basic || 0) + (packs.premium || 0) + (packs.gold || 0);
    const coinsNow = window.AF.gameState?.coins || 0;
    const allCollected = ownedSet.size >= cardPool.length;

    const vaultPacks = [
      { key: 'basic',   name: 'Sobre Básico',   sub: 'Común · Poco Común · Raro',  price: PACK_PRICES.basic,   cls: 'is-basic',   emblem: 'assets/mascots/pig.svg' },
      { key: 'premium', name: 'Sobre Premium',  sub: 'Alta probabilidad Épica',     price: PACK_PRICES.premium, cls: 'is-premium', emblem: 'assets/characters/sofia-architect.svg' },
      { key: 'gold',    name: 'Sobre Dorado',   sub: '¡Probabilidad Legendaria!',   price: PACK_PRICES.gold,    cls: 'is-gold',    emblem: 'assets/characters/rey-deuda.svg' }
    ];

    // Usamos #cards-grid como host de la Bóveda de Sobres + Álbum Abierto
    grid.style.display = 'block';
    grid.innerHTML = `
      <div class="tcg-pack-vault">
        <div class="tcg-vault-head">
          <div>
            <strong>BÓVEDA DE SOBRES HOLOGRÁFICOS 3D</strong>
            <small>Gana sobres gratis superando islas, venciendo jefes y derrotando al Rey Deuda • Toca un sobre para rasgarlo</small>
          </div>
          <span class="tcg-vault-count">${totalPacks} ${totalPacks === 1 ? 'Sobre listo' : 'Sobres listos'}</span>
        </div>
        <div class="tcg-vault-row">
          ${vaultPacks.map(p => {
            const qty = packs[p.key] || 0;
            const canBuy = coinsNow >= p.price && !allCollected;
            return `
              <div class="tcg-vault-pack-card ${p.cls}">
                <div class="tcg-mini-foil-pack ${p.cls}" onclick="${qty > 0 ? `window.AF.collections.openStoredPack('${p.key}')` : `window.AF.collections.buyAndOpenPack('${p.key}')`}" role="button" tabindex="0" title="Abrir ${p.name}">
                  <span class="tcg-mini-crimp"></span>
                  ${qty > 0 ? `<span class="tcg-pack-qty-badge">×${qty}</span>` : ''}
                  <img src="${p.emblem}" alt="${p.name}">
                  <strong>${p.name}</strong>
                </div>
                <small class="tcg-vault-sub">${p.sub}</small>
                ${qty > 0 ? `
                  <button type="button" class="tcg-vault-btn is-open" ${allCollected ? 'disabled' : ''} onclick="window.AF.collections.openStoredPack('${p.key}')">
                    ${allCollected ? 'Álbum Completo' : `Rasgar Sobre (×${qty})`}
                  </button>
                ` : `
                  <button type="button" class="tcg-vault-btn is-buy" ${!canBuy ? 'disabled' : ''} onclick="window.AF.collections.buyAndOpenPack('${p.key}')">
                    ${allCollected ? 'Álbum Completo' : `Comprar y Rasgar (${p.price} 🪙)`}
                  </button>
                `}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="album-controls-strip">
        <button type="button" class="btn small" onclick="window.AF.collections.prevPage()" ${currentAlbumPage <= 1 ? 'disabled' : ''}>
          ◀ Página Anterior
        </button>

        <div class="album-page-tabs" role="tablist" aria-label="Páginas del Álbum">
          ${Array.from({ length: totalPages }, (_, idx) => {
            const p = idx + 1;
            return `
              <button type="button" class="album-page-tab ${p === currentAlbumPage ? 'active' : ''}"
                      onclick="window.AF.collections.goToPage(${p})">
                Pág. ${p}
              </button>
            `;
          }).join('')}
        </div>

        <button type="button" class="btn small" onclick="window.AF.collections.nextPage()" ${currentAlbumPage >= totalPages ? 'disabled' : ''}>
          Página Siguiente ▶
        </button>
      </div>

      <div class="album-binder-shell">
        <div class="album-spread ${turnCls}">
          <!-- Página Izquierda -->
          <div class="album-page album-page-left">
            <div class="album-page-head">
              <span class="album-chapter-title">📖 ${chapterObj.title}</span>
              <span class="album-page-num">Hoja ${currentAlbumPage * 2 - 1}</span>
            </div>
            <div class="album-pockets-grid">
              ${leftCards.map(c => buildMiniCardHtml(c, ownedSet.has(c.id))).join('')}
            </div>
          </div>

          <!-- Lomo Central con 5 Argollas Metálicas -->
          <div class="album-spine" aria-hidden="true">
            <span class="album-ring"></span>
            <span class="album-ring"></span>
            <span class="album-ring"></span>
            <span class="album-ring"></span>
            <span class="album-ring"></span>
          </div>

          <!-- Página Derecha -->
          <div class="album-page album-page-right">
            <div class="album-page-head">
              <span class="album-chapter-title">✨ Pliego ${currentAlbumPage} de ${totalPages} (${ownedOnPage}/${pageCards.length})</span>
              <span class="album-page-num">Hoja ${currentAlbumPage * 2}</span>
            </div>
            <div class="album-pockets-grid">
              ${rightCards.length > 0
                ? rightCards.map(c => buildMiniCardHtml(c, ownedSet.has(c.id))).join('')
                : `<div style="grid-column:1/-1;display:flex;align-items:center;justify-content:center;color:var(--text-muted);font-weight:800;font-size:0.88rem;padding:30px;">✨ Fin de esta categoría</div>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function goToPage(p) {
    const target = Number(p) || 1;
    if (target === currentAlbumPage) return;
    lastTurnDir = target > currentAlbumPage ? 'next' : 'prev';
    currentAlbumPage = target;
    window.AF.audio?.playTone?.(620, 45, 'triangle', 0.1);
    renderCardAlbum();
  }

  function nextPage() {
    goToPage(currentAlbumPage + 1);
  }

  function prevPage() {
    goToPage(currentAlbumPage - 1);
  }

  const cardTriviaQuestions = {
    c1:  { q: 'Según la carta "Semilla del Ahorro", ¿para qué sirve guardar una parte de tus monedas hoy?', a: 'Para cosechar tranquilidad y cumplir metas mañana', w: 'Para nunca volver a usarlas jamás' },
    c2:  { q: '¿De qué te protege la "Alcancía de Arcilla"?', a: 'De gastar tus monedas por un impulso inmediato', w: 'De aprender matemáticas' },
    c3:  { q: 'Según la "Bolsa de Monedas", ¿cómo se construye una gran meta?', a: 'Con un flujo constante de pequeñas cantidades ahorradas', w: 'Esperando ganar la lotería sin esfuerzo' },
    c4:  { q: '¿Qué beneficio tiene usar la "Lista de Compras" en el mercado?', a: 'Evita gastar en distracciones y antojos de pasillo', w: 'Hace que todo cueste el doble' },
    c5:  { q: '¿Qué simboliza la carta "Gota de Agua Vital"?', a: 'Las necesidades básicas que siempre tienen prioridad uno', w: 'Los juguetes de moda opcionales' },
    c6:  { q: '¿Cómo reparte tu ingreso la "Brújula del Presupuesto"?', a: '50% necesidades, 30% gustos y 20% ahorro', w: '100% en dulces el primer día' },
    c7:  { q: '¿Qué calcula la "Lupa del Precio Unitario"?', a: 'Cuánto cuesta cada kilo, gramo o litro real de un producto', w: 'El color del empaque más brillante' },
    c8:  { q: '¿Qué aconseja el "Reloj de la Paciencia" antes de comprar un gusto?', a: 'Esperar 24 horas para pensar con mente clara', w: 'Comprarlo en 5 segundos sin mirar el precio' },
    c9:  { q: '¿Cómo actúa el "Escudo del Descuento"?', a: 'Verifica si una rebaja del 50% es real antes de pagar', w: 'Compra todo lo que tenga un cartel rojo' },
    c10: { q: '¿En qué consiste el "Trueque Inteligente"?', a: 'Intercambiar con justicia recursos o habilidades que ya posees', w: 'Esconder los precios en la tienda' },
    c11: { q: 'Según el "Árbol de Rendimiento", ¿dónde conviene invertir?', a: 'En conocimientos y proyectos productivos que dan frutos', w: 'En apuestas de azar riesgosas' },
    c12: { q: '¿Qué enseña la "Balanza Equitativa"?', a: 'Equilibrar disfrutar el presente y ahorrar para el mañana', w: 'Gastar más de lo que tienes pidiendo prestado' },
    c13: { q: '¿Cuál es la misión del "Cofre de Emergencia"?', a: 'Cubrir imprevistos urgentes sin tener que endeudarte', w: 'Comprar golosinas de fin de semana' },
    c14: { q: '¿Qué ilumina el "Faro de la Constancia"?', a: '30 días seguidos cumpliendo tu plan de ahorro semanal', w: 'Ahorrar solo una vez al año' },
    c15: { q: '¿Qué multiplica el "Cristal de la Racha"?', a: 'La satisfacción y bonos por acertar con disciplina día tras día', w: 'Los gastos hormiga diarios' },
    c16: { q: '¿Qué permite ver el "Telescopio del Futuro"?', a: 'Tus metas educativas y proyectos personales a largo plazo', w: 'Solamente los antojos de hoy' },
    c17: { q: '¿Qué representa el "Molino Sostenible"?', a: 'Elegir productos duraderos y cuidar los recursos para que no se agoten', w: 'Usar plástico desechable todos los días' },
    c18: { q: '¿Cuál es el secreto de la "Corona del Maestro"?', a: 'Controlar tus finanzas con sabiduría sin que ellas te controlen', w: 'Comprar cosas caras para impresionar a otros' },
    c19: { q: '¿Qué poder tiene el "Fénix del Ahorro"?', a: 'Reconstruir y reponer tu fondo de reserva tras superar una emergencia', w: 'Abandonar el presupuesto al primer imprevisto' },
    c20: { q: '¿Cuál es el verdadero "Tesoro del Buen Vivir"?', a: 'Paz mental, libertad financiera y bienestar para tu comunidad', w: 'Acumular deudas con intereses altos' },
    c21: { q: '¿Por qué ayuda ponerle nombre a tu "Frasco de Metas"?', a: 'Porque recordar qué sueño quieres alcanzar te motiva a ahorrar', w: 'Porque hace que desaparezcan los precios' },
    c22: { q: '¿Por qué es importante revisar el "Cambio Exacto" al pagar?', a: 'Para comprobar que tus cuentas estén bien y cuidar tus monedas', w: 'Para tardarse más tiempo en la fila' },
    c23: { q: 'En la "Regla de Oro 50/30/20", ¿qué porcentaje va directo a tu ahorro?', a: 'Al menos el 20% de tus ingresos', w: 'El 0%, mejor gastar todo' },
    c24: { q: '¿Cuándo se prepara el "Paraguas de Prevención"?', a: 'Ahorrando en días tranquilos antes de que llegue un imprevisto', w: 'Cuando ya no tienes ninguna moneda' },
    c25: { q: '¿Qué nos recuerda el "Globo de la Inflación"?', a: 'Que los precios suben con los años y el dinero quieto compra menos', w: 'Que las cosas siempre cuestan lo mismo por 50 años' },
    c26: { q: '¿Por qué crece tan rápido la "Bola de Nieve Compuesta"?', a: 'Porque las monedas ganadas también generan nuevas monedas', w: 'Porque te gastas el ahorro cada lunes' },
    c27: { q: '¿Qué logra el "Calendario Semanal" de ahorro?', a: 'Convertir pequeños pasos constantes en una gran meta cumplida', w: 'Olvidarte de tu presupuesto todo el mes' },
    c28: { q: '¿Cuál es la fuerza del "Semillero Cooperativo"?', a: 'Ahorrar y trabajar en equipo con transparencia beneficia a toda la comunidad', w: 'Guardar secretos y no compartir cuentas claras' },
    c29: { q: 'En el "Taller del Emprendedor", ¿qué debes calcular antes de vender?', a: 'El costo de tus materiales para fijar un precio justo con ganancia', w: 'Vender más barato de lo que te costó hacerlo' },
    c30: { q: '¿Cómo funciona el "Puente del Comercio Justo"?', a: 'Con precios honestos y productos de calidad donde ambos ganan', w: 'Engañando con descuentos falsos' },
    c31: { q: '¿Qué simboliza el "Mapa de los 5 Mundos"?', a: 'Que aprender finanzas paso a paso te prepara para cada etapa de la vida', w: 'Que solo importa el primer nivel' },
    c32: { q: '¿Dónde nacen las mejores ideas de la "Lámpara del Ingenio"?', a: 'Al observar y resolver una necesidad real de las personas', w: 'Copiando algo que nadie necesita' },
    c33: { q: '¿Qué impulsa al "Velero de Oportunidades"?', a: 'Prepararte estudiando y cuidando tus recursos para aprovechar buenos proyectos', w: 'Gastar sin planear esperando buena suerte' },
    c34: { q: '¿Qué hábito representa la carta legendaria "Pigcoin Dorado"?', a: 'Ahorrar primero con alegría, disciplina y visión a futuro', w: 'Romper la alcancía por cualquier antojo' },
    c35: { q: '¿Qué hace crecer al "Árbol Milenario de Oro"?', a: 'Paciencia, tiempo y reinvertir tus rendimientos año tras año', w: 'Cortar el ahorro en la primera semana' },
    c36: { q: '¿Qué reúne la "Estrella del Titán"?', a: 'Ahorro, presupuesto, comercio justo, emprendimiento y solidaridad', w: 'Comprar cosas impulsivas sin pensar' },
    c37: { q: '¿Cómo unió "Super Pigcoin" a los cinco mundos contra el Rey Deuda?', a: 'Con disciplina de ahorro, presupuesto y decisiones inteligentes', w: 'Gastando todo sin planear' },
    c38: { q: '¿Cuál es el arma trampa favorita del "Rey Deuda Supremo"?', a: 'Los gastos hormiga, las falsas ofertas y los préstamos al 90%', w: 'Ahorrar el 20% cada semana' },
    c39: { q: '¿Qué enseña la carta legendaria de "Doña Clara"?', a: 'Comparar precios unitarios y hacer tratos justos en el comercio', w: 'Comprar lo primero que tenga cartel brillante' },
    c40: { q: '¿Cuál es la regla favorita de "Don Mateo, Banquero de Metas"?', a: 'La regla 50/30/20 y construir un Fondo de Emergencia', w: 'Pedir préstamos para dulces todos los días' },
    c41: { q: '¿Qué impulsa la carta legendaria de "Jorge el Inventor"?', a: 'Calcular costos, utilidad neta y reinvertir en tu emprendimiento', w: 'Vender más barato que tu costo de producción' },
    c42: { q: '¿Qué domina la carta legendaria de "Licenciada María Paula"?', a: 'Diversificación, interés compuesto y escudo contra estafas digitales', w: 'Compartir tu NIP con desconocidos en internet' }
  };

  function openCardTriviaChallenge() {
    const state = window.AF.gameState;
    const ownedIds = state.cards?.owned || [];
    if (ownedIds.length === 0) {
      alert('¡Aún no tienes cartas en tu álbum! Abre tu primer sobre en la Tienda para desbloquear el Reto Relámpago del Álbum.');
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    if (state.cards.dailyQuizDate !== today) {
      state.cards.dailyQuizDate = today;
      state.cards.dailyQuizCount = 0;
    }

    if (state.cards.dailyQuizCount >= 3) {
      alert('¡Ya completaste tus 3 Retos Relámpago del Álbum de hoy! Vuelve mañana o sigue desbloqueando más cartas en las islas.');
      return;
    }

    const randomCardId = ownedIds[Math.floor(Math.random() * ownedIds.length)];
    const card = cardPool.find(c => c.id === randomCardId) || cardPool[0];
    const trivia = cardTriviaQuestions[card.id] || cardTriviaQuestions.c1;

    const opts = window.AF.shuffleArray
      ? window.AF.shuffleArray([
          { text: trivia.a, correct: true },
          { text: trivia.w, correct: false }
        ])
      : [{ text: trivia.a, correct: true }, { text: trivia.w, correct: false }];

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:520px;text-align:center;">
        <button class="modal-close-btn" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <span class="badge-pill" style="margin-bottom:8px;display:inline-block;">⚡ Reto Relámpago (${state.cards.dailyQuizCount + 1}/3 de hoy)</span>
        <div style="max-width:210px;margin:6px auto 10px;">
          <div class="tcg-art-window" style="border-radius:12px;">${buildCardArtSvg(card, 'triv')}</div>
        </div>
        <h3 style="font-family:var(--font-game);color:var(--orange-accent);margin-bottom:4px;">Carta #${String(card.num).padStart(2, '0')}: ${card.name}</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">"${card.lore}"</p>
        <p style="font-size:1.02rem;font-weight:700;color:var(--text-main);margin-bottom:14px;">${trivia.q}</p>
        <div style="display:flex;flex-direction:column;gap:10px;" id="card-trivia-opts">
          ${opts.map(o => `
            <button class="btn large" type="button" data-correct="${o.correct}" style="width:100%;">${o.text}</button>
          `).join('')}
        </div>
        <p id="card-trivia-feedback" style="margin-top:12px;font-weight:700;min-height:24px;"></p>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelectorAll('#card-trivia-opts button').forEach(btn => {
      btn.onclick = () => {
        const isCorrect = btn.dataset.correct === 'true';
        const fb = modal.querySelector('#card-trivia-feedback');
        modal.querySelectorAll('#card-trivia-opts button').forEach(b => b.disabled = true);

        if (isCorrect) {
          state.cards.dailyQuizCount = (state.cards.dailyQuizCount || 0) + 1;
          const reward = 25;
          state.coins += reward;
          state.totalCoinsEarned += reward;
          if (window.AF.economy && window.AF.economy.recordTransaction) {
            window.AF.economy.recordTransaction('earned', reward, `Reto Relámpago de Carta (${card.name})`);
          }
          if (window.AF.audio && window.AF.audio.playCorrect) window.AF.audio.playCorrect();
          if (window.AF.saveState) window.AF.saveState();
          if (window.updateUI) window.updateUI();
          fb.style.color = '#15803d';
          fb.innerText = `✅ ¡Correcto! Has ganado +${reward} monedas por dominar tu carta "${card.name}".`;
          setTimeout(() => modal.remove(), 2200);
        } else {
          if (window.AF.audio && window.AF.audio.playWrong) window.AF.audio.playWrong();
          fb.style.color = '#b91c1c';
          fb.innerText = '❌ Respuesta incorrecta. ¡Lee la sabiduría de tu carta e inténtalo de nuevo!';
          setTimeout(() => modal.remove(), 2400);
        }
      };
    });
  }

  function inspectCard(cardId) {
    const card = cardPool.find(c => c.id === cardId);
    const isOwned = Boolean(window.AF.gameState.cards?.owned?.includes(cardId));
    const modal = document.getElementById('card-inspect-modal');
    const view = document.getElementById('card-detail-view');
    if (!card || !modal || !view) return;

    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    view.innerHTML = `
      <button class="modal-close-btn" onclick="window.AF.collections.hideCardInspect()">✕</button>
      ${buildBigCardHtml(card, isOwned, 'insp')}
      <button class="btn small" type="button" onclick="window.AF.collections.hideCardInspect()" style="width:100%;">
        Cerrar vista
      </button>
    `;

    if (isOwned) bindInteractiveHoloTilt(view.querySelector('.tcg-big-card'));
    modal.classList.remove('hidden');
  }

  function hideCardInspect() {
    const modal = document.getElementById('card-inspect-modal');
    if (modal) modal.classList.add('hidden');
  }

  function getRandomCard(packType = 'basic') {
    const profile = packProfiles[packType] || packProfiles.basic;
    const available = cardPool.filter(c => !window.AF.gameState.cards.owned.includes(c.id));
    if (!available.length) return null;

    const weightsList = [];
    available.forEach(c => {
      const w = profile.weights[c.rarity] || 10;
      for (let i = 0; i < w; i++) weightsList.push(c);
    });

    return weightsList[Math.floor(Math.random() * weightsList.length)];
  }

  function openCardPack(packType = 'basic') {
    const card = getRandomCard(packType);
    if (!card) return null;

    if (!window.AF.gameState.cards) window.AF.gameState.cards = { owned: [] };
    if (!Array.isArray(window.AF.gameState.cards.owned)) window.AF.gameState.cards.owned = [];

    if (!window.AF.gameState.cards.owned.includes(card.id)) {
      window.AF.gameState.cards.owned.push(card.id);
    }

    if (window.AF.gameState.cards.owned.length >= cardPool.length) {
      if (window.AF.gameState.achievements) window.AF.gameState.achievements.masterCollector = true;
    }

    if (window.AF.audio && window.AF.audio.playPackOpenSound) {
      window.AF.audio.playPackOpenSound();
    }

    showCardRevealAnimation(card, packType);

    if (window.AF.saveState) window.AF.saveState();
    if (window.updateUI) window.updateUI();
    renderCardAlbum();
    if (window.AF.shop && window.AF.shop.renderStore) window.AF.shop.renderStore();

    return card;
  }

  function openStoredPack(packType = 'basic') {
    const packs = ensurePackInventory();
    const owned = window.AF.gameState?.cards?.owned || [];
    if (owned.length >= cardPool.length) {
      alert('¡Felicidades! Ya completaste las 42 cartas de tu Álbum Holográfico 3D.');
      return null;
    }
    if ((packs[packType] || 0) <= 0) return null;
    packs[packType]--;
    return openCardPack(packType);
  }

  function buyAndOpenPack(packType = 'basic') {
    const state = window.AF.gameState;
    if (!state) return null;
    const price = PACK_PRICES[packType] || 40;
    const owned = state.cards?.owned || [];
    if (owned.length >= cardPool.length) {
      alert('¡Felicidades! Ya completaste las 42 cartas de tu Álbum Holográfico 3D.');
      return null;
    }
    if ((state.coins || 0) < price) {
      alert(`Necesitas ${price} monedas para comprar este sobre. ¡Supera islas o jefes para ganar monedas y sobres gratis!`);
      return null;
    }
    state.coins -= price;
    window.AF.economy?.recordTransaction?.('spent', price, `Compra de ${packProfiles[packType]?.label || 'Sobre'}`);
    return openCardPack(packType);
  }

  function bindInteractiveHoloTilt(el) {
    if (!el) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      if (r.width < 20 || r.height < 20) return;
      const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      const ry = ((px - 0.5) * 24).toFixed(2);
      const rx = (-(py - 0.5) * 20).toFixed(2);
      el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
      el.style.setProperty('--hx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--hy', `${(py * 100).toFixed(1)}%`);
      el.classList.add('is-tilting');
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
      el.classList.remove('is-tilting');
    });
  }

  function showCardRevealAnimation(card, packType = 'basic') {
    document.querySelectorAll('.card-reveal-overlay').forEach(el => el.remove());

    const packCfg = packType === 'gold'
      ? { cls: 'pack-gold', title: 'SOBRE DORADO LEGENDARIO', sub: 'Alta probabilidad de Héroes y Leyendas', emblem: 'assets/characters/rey-deuda.svg' }
      : packType === 'premium'
        ? { cls: 'pack-premium', title: 'SOBRE PREMIUM HOLO', sub: 'Cartas Raras, Épicas y Legendarias', emblem: 'assets/characters/sofia-architect.svg' }
        : { cls: 'pack-basic', title: 'SOBRE BÁSICO FOIL', sub: '1 Carta Coleccionable Nueva Garantizada', emblem: 'assets/mascots/pig.svg' };

    const rarityGlow = {
      'Común':      { color: '#4ade80', label: 'DESTELLO COMÚN',           isLeg: false },
      'Poco común': { color: '#38bdf8', label: 'DESTELLO CELESTE',         isLeg: false },
      'Raro':       { color: '#a855f7', label: 'DESTELLO RARO',            isLeg: false },
      'Épico':      { color: '#f97316', label: 'EXPLOSIÓN ÉPICA',          isLeg: false },
      'Legendario': { color: '#fde047', label: '★ SUPERNOVA LEGENDARIA ★', isLeg: true }
    }[card.rarity] || { color: '#38bdf8', label: 'CARTA NUEVA', isLeg: false };

    const overlay = document.createElement('div');
    overlay.className = 'card-reveal-overlay tcg-pack-cinema';
    overlay.innerHTML = `
      <div class="tcg-burst-beam" id="tcg-burst-beam" style="--burst-color:${rarityGlow.color};"></div>
      <div class="sv-pack-stage tcg-holo-3d-stage" id="sv-pack-ceremony">
        <div class="tcg-ceremony-kicker">RASGA EL SOBRE HOLOGRÁFICO PARA REVELAR TU CARTA</div>
        <div class="sv-booster-pack ${packCfg.cls} tcg-foil-booster" id="sv-booster-pack-btn" role="button" tabindex="0" aria-label="Rasgar sobre de cartas">
          <div class="tcg-foil-sheen" aria-hidden="true"></div>
          <div class="sv-pack-flap tcg-tear-strip" id="tcg-tear-strip">
            <span>✂ DESLIZA O HAZ CLIC AQUÍ PARA RASGAR ✂</span>
          </div>
          <div class="sv-pack-body">
            <span style="font-size:0.72rem;font-weight:900;color:rgba(255,255,255,0.9);letter-spacing:0.12em;">AVENTURA FINANCIERA · TCG</span>
            <div class="sv-pack-emblem">
              <img src="${packCfg.emblem}" alt="Emblema del Sobre" width="84" height="84">
            </div>
            <div class="sv-pack-title">${packCfg.title}</div>
            <div class="sv-pack-sub">${packCfg.sub}</div>
          </div>
        </div>
        <button class="btn large pulse-anim" type="button" id="btn-rip-pack-now">
          Rasgar Sobre Holográfico Ahora
        </button>
      </div>
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));

    const packBtn = overlay.querySelector('#sv-booster-pack-btn');
    bindInteractiveHoloTilt(packBtn);

    let ripped = false;
    function ripOpenPack() {
      if (ripped) return;
      ripped = true;
      const ripBtn = overlay.querySelector('#btn-rip-pack-now');
      const burstEl = overlay.querySelector('#tcg-burst-beam');
      if (ripBtn) ripBtn.disabled = true;
      if (packBtn) {
        packBtn.style.transform = '';
        packBtn.classList.add('is-ripping', 'is-tearing-pro');
      }
      if (burstEl) {
        burstEl.classList.add('is-exploding');
        if (rarityGlow.isLeg) burstEl.classList.add('is-legendary');
      }

      if (window.AF.audio?.playTone) {
        const notes = rarityGlow.isLeg ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [587.33, 783.99, 1046.5];
        notes.forEach((f, i) => setTimeout(() => window.AF.audio.playTone(f, 160, 'triangle', 0.18), i * 85));
      }

      setTimeout(() => {
        const stage = overlay.querySelector('#sv-pack-ceremony');
        if (!stage) return;
        const remainingPacks = ensurePackInventory()[packType] || 0;
        const canOpenMore = remainingPacks > 0 && (window.AF.gameState?.cards?.owned?.length || 0) < cardPool.length;

        stage.innerHTML = `
          <div class="tcg-rarity-banner ${rarityGlow.isLeg ? 'is-legendary' : ''}" style="--burst-color:${rarityGlow.color};">
            ${rarityGlow.label}
          </div>
          <div class="sv-card-flip-in tcg-reveal-holo-wrap" id="tcg-revealed-holo-card">
            ${buildBigCardHtml(card, true, 'rev')}
          </div>
          <p class="tcg-tilt-hint">Mueve el mouse sobre la carta para ver su brillo holográfico 3D</p>
          <div class="tcg-reveal-btns">
            <button class="btn small" type="button" id="btn-card-speak" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
              🔊 Escuchar Sabiduría
            </button>
            ${canOpenMore ? `
              <button class="btn small" type="button" id="btn-open-another-pack" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;">
                Abrir Otro Sobre (×${remainingPacks})
              </button>
            ` : ''}
            <button class="btn large pulse-anim" type="button" id="btn-card-reveal-ok" style="width:100%;">
              Guardar en mi Álbum Holográfico
            </button>
          </div>
        `;

        const revealedCardEl = stage.querySelector('.tcg-big-card');
        bindInteractiveHoloTilt(revealedCardEl);

        if (window.AF.economy && window.AF.economy.launchConfetti) {
          window.AF.economy.launchConfetti(rarityGlow.isLeg ? 125 : 60);
        }
        if (rarityGlow.isLeg && window.AF.audio?.playFanfare) {
          window.AF.audio.playFanfare();
        }

        const speakBtn = stage.querySelector('#btn-card-speak');
        if (speakBtn) {
          speakBtn.onclick = () => {
            const voiceChar = card.charVoice || 'pig';
            window.AF.storyMode?.speakCharacter?.(voiceChar, `${card.name}. ${card.lore}`, null, true);
          };
        }

        const anotherBtn = stage.querySelector('#btn-open-another-pack');
        if (anotherBtn) {
          anotherBtn.onclick = () => {
            overlay.remove();
            openStoredPack(packType);
          };
        }

        const okBtn = stage.querySelector('#btn-card-reveal-ok');
        if (okBtn) {
          okBtn.onclick = () => {
            overlay.classList.remove('show');
            setTimeout(() => overlay.remove(), 350);
            if (window.AF.audio && window.AF.audio.playCorrect) {
              window.AF.audio.playCorrect();
            }
          };
          okBtn.focus();
        }
      }, 620);
    }

    let dragStartX = null;
    const tearStrip = overlay.querySelector('#tcg-tear-strip');
    if (tearStrip) {
      tearStrip.addEventListener('pointerdown', (e) => { dragStartX = e.clientX; });
      tearStrip.addEventListener('pointermove', (e) => {
        if (dragStartX !== null && Math.abs(e.clientX - dragStartX) > 36) {
          dragStartX = null;
          ripOpenPack();
        }
      });
      tearStrip.addEventListener('pointerup', () => { dragStartX = null; });
    }

    const ripBtn = overlay.querySelector('#btn-rip-pack-now');
    if (packBtn) {
      packBtn.onclick = ripOpenPack;
      packBtn.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ripOpenPack(); } };
    }
    if (ripBtn) ripBtn.onclick = ripOpenPack;
  }

  function showPackProbabilities(packKey) {
    const modal = document.getElementById('pack-info-modal');
    const title = document.getElementById('pack-info-title');
    const list = document.getElementById('pack-info-list');
    if (!modal || !title || !list) return;

    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    const profile = packProfiles[packKey] || packProfiles.basic;
    title.innerText = `${profile.label} — Probabilidades`;
    list.innerHTML = Object.entries(profile.weights).map(([rarity, w]) => `
      <li>
        <span>${rarity}</span>
        <strong>${w}%</strong>
      </li>
    `).join('');

    modal.classList.remove('hidden');
  }

  // ==========================================================================
  // DIPLOMAS Y CERTIFICACIONES OFICIALES DE LOS 5 MUNDOS
  // ==========================================================================
  const diplomasData = {
    1: {
      id: 1,
      worldId: 1,
      name: 'Certificado de Navegante y Maestro del Archipiélago',
      subtitle: 'Mundo 1: El Archipiélago Original (11 Islas)',
      badge: 'assets/badges/badge-master.svg',
      host: 'Pigcoin',
      hostRole: 'Anfitrión y Mentor del Archipiélago',
      hostAvatar: 'assets/mascots/pig.svg',
      regCode: 'AF-MUNDO1-2026',
      desc: 'Por conquistar las 11 islas fundacionales, dominar la regla 50/30/20, resistir las compras por impulso y demostrar disciplina ejemplar en el ahorro.',
      completedStamp: '11/11 Islas',
      skills: [
        'Diferenciación estricta entre Necesidades Vitales y Deseos',
        'Presupuesto Equilibrado con la Regla de Oro 50/30/20',
        'Metas de Ahorro Sistemático a Mediano Plazo (3 Semanas)',
        'Comparación de Precio Unitario y Detección de Descuentos Reales',
        'Hábitos Financieros Sólidos y Constancia Diaria'
      ],
      unlockReq: 'Completa las 11 islas del Mundo 1'
    },
    2: {
      id: 2,
      worldId: 2,
      name: 'Diploma de Honor en Comercio Inteligente',
      subtitle: 'Mundo 2: Isla del Comercio (Doña Clara)',
      badge: 'assets/badges/badge-merchant.svg',
      host: 'Doña Clara la Comerciante',
      hostRole: 'Mentora de Comercio Justo y Consumo Sabio',
      hostAvatar: 'assets/characters/clara-merchant.svg',
      regCode: 'AF-MUNDO2-2026',
      desc: 'Por completar con honores la Isla del Comercio, calcular cambios exactos, comparar precios por kilo, detectar ofertas reales y activar el escudo anti-impulso.',
      completedStamp: '6/6 Mercados',
      skills: [
        'Detección de Ofertas Genuinas vs Publicidad Engañosa',
        'Cálculo Ágil de Precios por Kilogramo y Litro',
        'Operaciones de Caja Registradora y Devolución de Cambio',
        'Escudo Anticompras Impulsivas de 24 Horas',
        'Comercio Justo, Trueque y Valor Real de los Productos'
      ],
      unlockReq: 'Completa los 6 niveles del Mundo 2 (Isla del Comercio)'
    },
    3: {
      id: 3,
      worldId: 3,
      name: 'Título de Guardián de Metas y Gran Planificador',
      subtitle: 'Mundo 3: Ciudad del Ahorro (Don Mateo)',
      badge: 'assets/badges/badge-banker.svg',
      host: 'Don Mateo el Banquero',
      hostRole: 'Director del Banco de las Metas',
      hostAvatar: 'assets/characters/mateo-banker.svg',
      regCode: 'AF-MUNDO3-2026',
      desc: 'Por dominar la Ciudad del Ahorro, estructurar metas financieras SMART, blindar el fondo para imprevistos y diseñar un presupuesto mensual familiar integral.',
      completedStamp: '6/6 Retos',
      skills: [
        'Estructuración de Metas SMART (Específicas y Alcanzables)',
        'El Hábito del Ahorro Previo: Págate Primero',
        'Blindaje con Fondo de Reserva para Gastos Imprevistos',
        'Dominio de la Gratificación Postergada y Visión Futura',
        'Gestión Integral de Presupuesto Familiar de $400 Monedas'
      ],
      unlockReq: 'Completa los 6 niveles del Mundo 3 (Ciudad del Ahorro)'
    },
    4: {
      id: 4,
      worldId: 4,
      name: 'Certificado de Emprendedor Visionario',
      subtitle: 'Mundo 4: Puerto de las Oportunidades (Jorge el Inventor)',
      badge: 'assets/badges/badge-inventor.svg',
      host: 'Jorge el Inventor',
      hostRole: 'Líder del Taller de Innovación y Negocios',
      hostAvatar: 'assets/characters/lucas-inventor.svg',
      regCode: 'AF-MUNDO4-2026',
      desc: 'Por conquistar el Puerto de las Oportunidades, calcular costos de producción, maximizar la ganancia neta, coordinar equipos y liderar proyectos de impacto.',
      completedStamp: '6/6 Talleres',
      skills: [
        'Identificación de Problemas Reales y Creación de Valor',
        'Cálculo de Costos de Producción vs Precio de Venta Justo',
        'Diferenciación entre Ingreso Bruto y Ganancia Neta',
        'Trabajo Colaborativo, Roles y Coordinación de Equipos',
        'Simulador de Puesto y Negocio Sustentable'
      ],
      unlockReq: 'Completa los 6 niveles del Mundo 4 (Puerto de las Oportunidades)'
    },
    5: {
      id: 5,
      worldId: 5,
      name: 'Gran Título Supremo de Titán Financiero',
      subtitle: 'Mundo 5: Metrópolis Financiera (Licenciada María Paula)',
      badge: 'assets/badges/badge-titan.svg',
      host: 'Licenciada María Paula',
      hostRole: 'Decana de la Metrópolis Financiera',
      hostAvatar: 'assets/characters/sofia-architect.svg',
      regCode: 'AF-MUNDO5-2026',
      desc: 'Por alcanzar la cúspide en la Metrópolis Financiera, dominar el análisis de riesgos, la inversión a largo plazo y graduarse con honores de Titán Supremo.',
      completedStamp: '6/6 Proyectos',
      skills: [
        'Diferencia entre Inversión Productiva y Ahorro Simple',
        'Análisis Profesional de Riesgo vs Rendimiento',
        'Consumo Responsable, Ética y Sostenibilidad Financiera',
        'Planificación y Financiamiento de Grandes Proyectos',
        'Maestría Suprema en Toma de Decisiones Económicas'
      ],
      unlockReq: 'Completa los 6 niveles del Mundo 5 (Metrópolis Financiera)'
    }
  };

  function isDiplomaUnlocked(worldId) {
    const state = window.AF.gameState;
    if (!state || !state.completedLevels) return false;
    if (worldId === 1) return state.completedLevels.includes(11);
    if (worldId === 2) return state.completedLevels.includes(206);
    if (worldId === 3) return state.completedLevels.includes(306);
    if (worldId === 4) return state.completedLevels.includes(406);
    if (worldId === 5) return state.completedLevels.includes(506);
    return false;
  }

  function populateDiploma(worldId) {
    const wId = Number(worldId) || 1;
    const d = diplomasData[wId] || diplomasData[1];
    const state = window.AF.gameState || {};

    const summaryScreen = document.getElementById('screen-summary');
    if (!summaryScreen) return;

    // Badge lateral izquierdo
    const badgeImg = document.getElementById('diploma-badge-img');
    if (badgeImg) badgeImg.src = d.badge;

    // Sellos de nivel y monedas
    const stampLevels = document.getElementById('diploma-stamp-levels');
    if (stampLevels) stampLevels.innerText = d.completedStamp;

    const stampCoins = document.getElementById('diploma-stamp-coins');
    if (stampCoins) stampCoins.innerText = `${state.totalCoinsEarned || state.coins || 0} Monedas`;

    // Anfitrión oficial, firma y rol
    const hostAvatar = document.getElementById('diploma-host-avatar');
    if (hostAvatar) hostAvatar.src = d.hostAvatar;

    const hostName = document.getElementById('diploma-host-name');
    if (hostName) hostName.innerText = d.host;

    const hostRole = document.getElementById('diploma-host-role');
    if (hostRole) hostRole.innerText = d.hostRole || 'Anfitrión y Mentor Oficial';

    // Título y Subtítulo
    const titleEl = document.getElementById('diploma-title');
    if (titleEl) titleEl.innerText = d.name.toUpperCase();

    const subtitleEl = document.getElementById('diploma-world-subtitle');
    if (subtitleEl) subtitleEl.innerText = d.subtitle;

    // Nombre del alumno / aventurero
    const playerNameEl = document.getElementById('cert-player-name');
    if (playerNameEl) {
      playerNameEl.innerText = window.AF.playerName || state.playerName || 'Aventurero Maestro';
    }

    // Descripción del mérito + Calificación del Mini Examen del Mundo
    const descEl = document.getElementById('diploma-desc-text');
    const worldExam = state.worldExams?.[d.worldId];
    const finalSummary = window.AF.getFinalStudentEvaluation ? window.AF.getFinalStudentEvaluation() : null;
    if (descEl) {
      let extraGradeHtml = '';
      if (worldExam) {
        extraGradeHtml += `<br><strong style="color:#0284c7;">📝 Calificación del Examen del Mundo ${d.worldId}: ${worldExam.grade.toFixed(1)} / 10 (${worldExam.pct}%) — Nivel: ${worldExam.levelLabel}</strong>`;
      }
      if (finalSummary && finalSummary.examsCount > 0 && (d.worldId === 5 || finalSummary.examsCount === 5)) {
        extraGradeHtml += `<br><strong style="color:#15803d;">🎓 Promedio General Final (${finalSummary.examsCount}/5 Mundos): ${finalSummary.avgGrade.toFixed(1)} / 10 (${finalSummary.avgPct}%) — Nivel del Estudiante: ${finalSummary.studentLevel}</strong>`;
      }
      descEl.innerHTML = d.desc + extraGradeHtml;
    }

    // Competencias acreditadas (en 2 columnas)
    const skillsGrid = document.getElementById('diploma-skills-grid');
    if (skillsGrid) {
      skillsGrid.innerHTML = d.skills.map(skill => `
        <div class="diploma-competency-item">
          <span style="color:#10B981;font-weight:900;">✓</span>
          <span>${skill}</span>
        </div>
      `).join('');
    }

    // Código de registro y fecha oficial
    const regCodeEl = document.getElementById('diploma-reg-code');
    if (regCodeEl) regCodeEl.innerText = d.regCode || `AF-MUNDO${d.worldId}-2026`;

    const dateTextEl = document.getElementById('diploma-date-text');
    if (dateTextEl) {
      const now = new Date();
      dateTextEl.innerText = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    }
  }

  function showDiploma(worldId, navigate) {
    const wId = Number(worldId) || 1;
    if (window.AF.collections) {
      window.AF.collections.selectedDiplomaWorld = wId;
    }

    populateDiploma(wId);

    // navigate defaults to true; pass false when called from showScreen to prevent loop
    if (navigate !== false && typeof window.showScreen === 'function') {
      window.showScreen('screen-summary');
    }

    if (window.AF.audio && window.AF.audio.playFanfare) {
      window.AF.audio.playFanfare();
    }
    if (window.AF.economy && window.AF.economy.launchConfetti) {
      window.AF.economy.launchConfetti(80);
    }
  }

  function renderProfileDiplomas() {
    const grid = document.getElementById('profile-diplomas-grid');
    const countEl = document.getElementById('profile-diplomas-count');
    if (!grid) return;

    let unlockedCount = 0;

    grid.innerHTML = [1, 2, 3, 4, 5].map(wId => {
      const d = diplomasData[wId];
      const unlocked = isDiplomaUnlocked(wId);
      if (unlocked) unlockedCount++;
      const examInfo = window.AF.gameState?.worldExams?.[wId];

      return `
        <div class="diploma-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="diploma-card-badge">
            <img src="${d.badge}" alt="${d.name}" width="56" height="56">
          </div>
          <div class="diploma-card-info">
            <span class="diploma-world-tag">Mundo ${d.worldId}</span>
            <h4 class="diploma-card-title">${d.name}</h4>
            <p class="diploma-card-sub">${d.subtitle}</p>
            <div class="diploma-status-badge ${unlocked ? 'status-unlocked' : 'status-locked'}">
              ${unlocked
                ? `🌟 ¡Diploma Certificado!${examInfo ? ` • Examen: ${examInfo.grade.toFixed(1)}/10 (${examInfo.levelLabel})` : ''}`
                : '🔒 ' + d.unlockReq}
            </div>
          </div>
          <div class="diploma-card-actions">
            ${unlocked ? `
              <button class="btn small pulse-anim" type="button" onclick="window.AF.collections.showDiploma(${d.id})">
                📜 Ver / Imprimir Diploma
              </button>
            ` : `
              <button class="btn small" type="button" disabled>
                🔒 Bloqueado
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');

    if (countEl) countEl.innerText = `${unlockedCount} / 5 Diplomas Obtenidos`;
  }

  window.AF.collections = {
    cardPool,
    cardsData: cardPool,
    packProfiles,
    diplomasData,
    selectedDiplomaWorld: 1,
    isDiplomaUnlocked,
    populateDiploma,
    showDiploma,
    renderProfileDiplomas,
    renderCardAlbum,
    renderAlbum: renderCardAlbum,
    inspectCard,
    hideCardInspect,
    openCardPack,
    grantPack,
    openStoredPack,
    buyAndOpenPack,
    ensurePackInventory,
    openCardTriviaChallenge,
    showPackProbabilities,
    goToPage,
    nextPage,
    prevPage,
    setFilter: function(r) {
      activeRarityFilter = r || 'all';
      currentAlbumPage = 1;
      lastTurnDir = '';
      renderCardAlbum();
    }
  };

  // Globales para compatibilidad
  window.renderCardAlbum = renderCardAlbum;
  window.inspectCard = inspectCard;
  window.hideCardInspect = hideCardInspect;
  window.openCardPack = openCardPack;
  window.openCardTriviaChallenge = openCardTriviaChallenge;
  window.populateDiploma = populateDiploma;
  window.showDiploma = showDiploma;
  window.renderProfileDiplomas = renderProfileDiplomas;
})();
