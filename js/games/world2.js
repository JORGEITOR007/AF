/**
 * ==============================================================================
 * AVENTURA FINANCIERA — JUEGOS DEL MUNDO 2: ISLA DEL COMERCIO (NIVELES 201-206)
 * ==============================================================================
 * Acabado visual 3D Celeste & Naranja nivel estudio con Doña Clara.
 * Temática: Comercio, precio unitario, compras planificadas, cálculo de vuelto,
 * control de inventario, descuentos reales y canasta familiar (100% Modo Rural).
 */

window.AF = window.AF || {};
window.AF.games = window.AF.games || {};

(function() {
  const W2_SVG = {
    sack: '<svg viewBox="0 0 80 80" fill="none"><path d="M28 16h24l-5 10H33l-5-10z" fill="#f59e0b" stroke="#92400e" stroke-width="2.6" stroke-linejoin="round"/><path d="M18 54c0-18 9-29 22-29s22 11 22 29c0 8-7 13-22 13s-22-5-22-13z" fill="#fbbf24" stroke="#92400e" stroke-width="2.8"/><rect x="28" y="24" width="24" height="5" rx="2.5" fill="#ea580c"/><path d="M31 44h18M34 52h12" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/></svg>',
    bottle: '<svg viewBox="0 0 80 80" fill="none"><rect x="33" y="10" width="14" height="8" rx="3" fill="#ea580c" stroke="#9a3412" stroke-width="2.4"/><path d="M35 18h10l3 9c7 3 11 10 11 20v14c0 5-4 8-9 8H30c-5 0-9-3-9-8V47c0-10 4-17 11-20l3-9z" fill="#fde047" stroke="#b45309" stroke-width="2.8" stroke-linejoin="round"/><rect x="25" y="42" width="30" height="14" rx="4" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/><path d="M31 49h18" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    orange: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="45" r="23" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><path d="M40 22c2-7 8-11 15-10-1 7-6 11-15 10z" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/><path d="M29 36a14 14 0 0 1 10-7" stroke="#fed7aa" stroke-width="3.2" stroke-linecap="round"/><circle cx="48" cy="48" r="2" fill="#ea580c"/><circle cx="35" cy="54" r="2" fill="#ea580c"/></svg>',
    teddy: '<svg viewBox="0 0 80 80" fill="none"><circle cx="25" cy="23" r="8" fill="#d97706" stroke="#78350f" stroke-width="2.5"/><circle cx="55" cy="23" r="8" fill="#d97706" stroke="#78350f" stroke-width="2.5"/><circle cx="40" cy="34" r="18" fill="#f59e0b" stroke="#78350f" stroke-width="2.8"/><ellipse cx="40" cy="58" rx="18" ry="13" fill="#f59e0b" stroke="#78350f" stroke-width="2.8"/><ellipse cx="40" cy="39" rx="8" ry="6" fill="#fef3c7"/><circle cx="34" cy="31" r="2.6" fill="#0f172a"/><circle cx="46" cy="31" r="2.6" fill="#0f172a"/><circle cx="40" cy="37" r="2.6" fill="#78350f"/></svg>',
    shoes: '<svg viewBox="0 0 80 80" fill="none"><path d="M14 50c0-13 5-22 15-22h10l12 14h15c4 0 6 4 6 8v8H14v-8z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="57" width="62" height="8" rx="4" fill="#f8fafc" stroke="#0c4a6e" stroke-width="2.5"/><path d="M35 35l5 5M42 40l5 5" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/></svg>',
    wallet: '<svg viewBox="0 0 80 80" fill="none"><rect x="12" y="22" width="56" height="40" rx="10" fill="#0284c7" stroke="#0c4a6e" stroke-width="3"/><path d="M16 22l40-8 6 8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/><rect x="46" y="36" width="24" height="14" rx="6" fill="#f97316" stroke="#9a3412" stroke-width="2.4"/><circle cx="55" cy="43" r="3.5" fill="#fef08a"/></svg>',
    register: '<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="42" width="52" height="24" rx="7" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3"/><path d="M20 42l6-22h28l6 22H20z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.8" stroke-linejoin="round"/><rect x="28" y="25" width="24" height="10" rx="3" fill="#0f172a"/><text x="40" y="33" text-anchor="middle" font-size="9" font-weight="900" fill="#4ade80">CAJA</text><rect x="26" y="51" width="28" height="8" rx="3" fill="#facc15" stroke="#b45309" stroke-width="2"/></svg>',
    mango: '<svg viewBox="0 0 80 80" fill="none"><path d="M44 18c14 2 20 15 16 30-4 14-16 20-26 16-9-4-15-14-12-26 3-13 11-22 22-20z" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><path d="M44 18c2-6 8-10 14-8-2 6-7 9-14 8z" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/><path d="M31 32c3-6 9-9 14-8" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/></svg>',
    crate: '<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="20" width="52" height="44" rx="7" fill="#f59e0b" stroke="#92400e" stroke-width="3"/><line x1="14" y1="35" x2="66" y2="35" stroke="#92400e" stroke-width="2.6"/><line x1="14" y1="50" x2="66" y2="50" stroke="#92400e" stroke-width="2.6"/><rect x="28" y="25" width="24" height="8" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2"/></svg>',
    pineapple: '<svg viewBox="0 0 80 80" fill="none"><path d="M40 12l-6 14h12l-6-14zM30 16l4 12 6-4-10-8zM50 16l-4 12-6-4 10-8z" fill="#22c55e" stroke="#15803d" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="40" cy="48" rx="18" ry="21" fill="#facc15" stroke="#b45309" stroke-width="3"/><path d="M28 38l24 20M52 38L28 58M25 48h30" stroke="#d97706" stroke-width="2" opacity="0.65"/></svg>',
    tag: '<svg viewBox="0 0 80 80" fill="none"><path d="M16 24l22-10h26v26L34 70 16 52V24z" fill="#f97316" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><circle cx="52" cy="26" r="5" fill="#fef08a" stroke="#9a3412" stroke-width="2"/><text x="38" y="49" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">%</text></svg>',
    backpack: '<svg viewBox="0 0 80 80" fill="none"><path d="M28 22c0-9 24-9 24 0" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/><rect x="18" y="22" width="44" height="46" rx="13" fill="#0284c7" stroke="#0c4a6e" stroke-width="3"/><rect x="26" y="42" width="28" height="18" rx="6" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4"/><line x1="26" y1="49" x2="54" y2="49" stroke="#fef08a" stroke-width="2.8"/></svg>',
    basket: '<svg viewBox="0 0 80 80" fill="none"><path d="M24 34l10-16M56 34L46 18" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/><path d="M14 34h52l-6 30H20l-6-30z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><rect x="11" y="30" width="58" height="8" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/><line x1="30" y1="38" x2="32" y2="64" stroke="#9a3412" stroke-width="2.2"/><line x1="50" y1="38" x2="48" y2="64" stroke="#9a3412" stroke-width="2.2"/></svg>'
  };

  function applyCleanHost(area) {
    if (area) area.classList.add('w1-clean-host');
    const scr = document.getElementById('screen-game');
    if (scr) scr.classList.add('w1-clean-screen');
  }

  function mentorHeader(stageLabel) {
    return `
      <div class="w25-mentor-bar">
        <span class="w25-mentor-chip">
          <img src="assets/characters/clara-merchant.svg" alt="Doña Clara">
          <span>Doña Clara · Isla del Comercio</span>
        </span>
        <span class="w1-tag-pill is-gold">${stageLabel}</span>
      </div>
    `;
  }

  // --- Gran Mercado (Comparación Inteligente por Precio Unitario) ---
  function game201(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Gran Mercado';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Doña Clara necesita arroz para la semana. ¿Qué opción ofrece el menor precio por kilo?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PRECIO UNITARIO · 1/3')}
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-want" type="button" id="btn-m201-a">
              <div class="w1-choice-ico">${W2_SVG.sack}</div>
              <span class="w1-choice-title">Paquete A (1 kg)</span>
              <span class="w1-price-badge">$24 total</span>
            </button>
            <button class="w1-choice-card is-need" type="button" id="btn-m201-b">
              <div class="w1-choice-ico">${W2_SVG.sack}</div>
              <span class="w1-choice-title">Paquete B (2 kg)</span>
              <span class="w1-price-badge">$38 total</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m201-a').onclick = () => {
        window.handleIncorrect('En el Paquete A pagas $24 por kilo, mientras que en el B pagas $19 por kilo ($38 ÷ 2). ¡El paquete B ahorra $5 por kilo!');
      };
      document.getElementById('btn-m201-b').onclick = () => {
        window.showFeedback('success', '¡Excelente! 38 ÷ 2 = $19 por kilo. Ahorras $5 por cada kilo comprando el paquete familiar.');
        setTimeout(() => window.win(201, 35), 700);
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Compara dos frascos de miel natural de abeja idéntica. ¿Cuál resulta más económico por litro?'
        : 'Compara dos botellas de aceite vegetal idéntico. ¿Cuál resulta más económica por litro?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PRECIO UNITARIO · 2/3')}
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-want" type="button" id="btn-m201-c">
              <div class="w1-choice-ico">${W2_SVG.bottle}</div>
              <span class="w1-choice-title">${isRural ? 'Frasco Chico (500 ml)' : 'Botella Chica (500 ml)'}</span>
              <span class="w1-price-badge">$18</span>
            </button>
            <button class="w1-choice-card is-need" type="button" id="btn-m201-d">
              <div class="w1-choice-ico">${W2_SVG.bottle}</div>
              <span class="w1-choice-title">${isRural ? 'Frasco Grande (1 Litro)' : 'Botella Grande (1 Litro)'}</span>
              <span class="w1-price-badge">$30</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m201-c').onclick = () => {
        window.handleIncorrect(isRural
          ? 'Dos frascos de 500 ml costarían 18 + 18 = $36. El frasco grande de 1 litro por $30 te ahorra $6.'
          : 'Dos botellas de 500 ml costarían 18 + 18 = $36. La botella grande de 1 litro por $30 te ahorra $6.');
      };
      document.getElementById('btn-m201-d').onclick = () => {
        window.showFeedback('success', isRural
          ? '¡Cálculo brillante! Pagas $30 en vez de $36 por la misma cantidad de miel.'
          : '¡Cálculo brillante! Pagas $30 en vez de $36 por la misma cantidad de aceite.');
        setTimeout(() => window.win(201, 40), 700);
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Puestos de naranjas frescas: ¿En cuál puesto pagas menos dinero por cada kilo?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PRECIO UNITARIO · 3/3')}
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m201-e">
              <div class="w1-choice-ico">${W2_SVG.orange}</div>
              <span class="w1-choice-title">Puesto Don Pancho</span>
              <span class="w1-price-badge">3 kg por $36</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-m201-f">
              <div class="w1-choice-ico">${W2_SVG.orange}</div>
              <span class="w1-choice-title">Puesto Doña Rosa</span>
              <span class="w1-price-badge">2 kg por $28</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m201-e').onclick = () => {
        window.showFeedback('success', '¡Perfecto! 36 ÷ 3 = $12/kg frente a 28 ÷ 2 = $14/kg en el otro puesto.');
        setTimeout(() => window.win(201, 50), 700);
      };
      document.getElementById('btn-m201-f').onclick = () => {
        window.handleIncorrect('28 ÷ 2 = $14 por kilo. En Don Pancho cada kilo sale en $12 (36 ÷ 3).');
      };
    }
  }

  // --- Plaza de los Comerciantes (Compras Planificadas vs Impulsivas) ---
  function game202(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Plaza de los Comerciantes';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Vas a la plaza con tu lista de útiles esenciales. En la entrada ves un osito de peluche a $35. ¿Cómo clasificas esta compra?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('DECISIÓN DE COMPRA · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.teddy}</div>
            <div class="w1-showcase-caption">OSITO DE PELUCHE · $35</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-want" type="button" id="btn-m202-imp">
              <span class="w1-choice-title">Compra impulsiva</span>
            </button>
            <button class="w1-choice-card is-need" type="button" id="btn-m202-plan">
              <span class="w1-choice-title">Compra básica indispensable</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m202-imp').onclick = () => {
        window.showFeedback('success', '¡Muy bien! Comprar por impulso cosas fuera de la lista rompe tu presupuesto.');
        setTimeout(() => window.win(202, 35), 700);
      };
      document.getElementById('btn-m202-plan').onclick = () => {
        window.handleIncorrect('Un peluche no programado es un deseo impulsivo, no un útil indispensable.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'A tu hermano se le rompieron los zapatos para ir a la escuela y necesita reemplazo inmediato. ¿Qué categoría de gasto es?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('DECISIÓN DE COMPRA · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.shoes}</div>
            <div class="w1-showcase-caption">ZAPATOS ESCOLARES</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m202-nec">
              <span class="w1-choice-title">Necesidad urgente</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-m202-des">
              <span class="w1-choice-title">Deseo secundario</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m202-nec').onclick = () => {
        window.showFeedback('success', '¡Correcto! El calzado adecuado para caminar y estudiar es una necesidad primordial.');
        setTimeout(() => window.win(202, 45), 700);
      };
      document.getElementById('btn-m202-des').onclick = () => {
        window.handleIncorrect('Caminar con calzado roto lastima los pies. Es una necesidad básica que debe atenderse.');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Tras completar tus compras esenciales te sobran $15. ¿Cuál es la mejor decisión económica?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('DECISIÓN DE COMPRA · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.wallet}</div>
            <div class="w1-showcase-caption">SOBRANTE EN CARTERA · $15</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m202-a1">
              <span class="w1-choice-title">Guardar $10 en tu alcancía y usar $5 en una fruta fresca</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-m202-a2">
              <span class="w1-choice-title">Gastar los $15 enteros en refrescos y frituras al salir</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m202-a1').onclick = () => {
        window.showFeedback('success', '¡Equilibrio maestro! Ahorras para futuras metas y disfrutas un refrigerio saludable.');
        setTimeout(() => window.win(202, 55), 700);
      };
      document.getElementById('btn-m202-a2').onclick = () => {
        window.handleIncorrect('Gastar el sobrante sin pensar impide crear tu fondo de reserva.');
      };
    }
  }

  // --- Tienda de los Inventos (Cálculo del Cambio Exacto) ---
  function game203(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = isRural ? 'Tiendita del Pueblo' : 'Tienda de los Inventos';
    applyCleanHost(area);

    let item = '', cost = 0, paid = 0, correctChange = 0, opt = [];
    if (sublevel === 1) {
      item = isRural ? 'Morral Escolar de Lona' : 'Brújula Magnética';
      cost = 26; paid = 50; correctChange = 24;
      opt = [24, 34, 14, 26];
    } else if (sublevel === 2) {
      item = isRural ? 'Botas de Hule para la Lluvia' : 'Catalejo de Bolsillo';
      cost = 65; paid = 100; correctChange = 35;
      opt = [35, 45, 25, 40];
    } else {
      item = isRural ? 'Lámpara de Mano con Pilas' : 'Linterna Recargable';
      cost = 38; paid = 50; correctChange = 12;
      opt = [12, 22, 8, 18];
    }

    document.getElementById('game-instructions').innerText = `Un cliente compra "${item}" por $${cost} y paga con un billete de $${paid}. ¿Cuánto cambio debes entregarle?`;

    area.innerHTML = `
      <div class="w1-studio-shell">
        ${mentorHeader(`CAJA REGISTRADORA · ${sublevel}/3`)}
        <div class="w1-showcase-pedestal">
          <div class="w1-svg-hero">${W2_SVG.register}</div>
          <div class="w1-showcase-caption">${item}</div>
        </div>
        <div class="w25-hud-strip">
          <div class="w25-hud-cell"><small>Precio</small><strong>$${cost}</strong></div>
          <div class="w25-hud-cell"><small>Pago del cliente</small><strong style="color:#0284c7;">$${paid}</strong></div>
          <div class="w25-hud-cell"><small>Cambio exacto</small><strong style="color:#ea580c;">$${paid} - $${cost} = ?</strong></div>
        </div>
        <div class="w25-choice-grid-3 options-row" id="change-options-box"></div>
      </div>
    `;

    const box = document.getElementById('change-options-box');
    opt.sort(() => Math.random() - 0.5).forEach((ans, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `w1-choice-card ${idx % 2 === 0 ? 'is-need' : 'is-want'}`;
      b.innerHTML = `<span class="w1-choice-title">$${ans}</span>`;
      b.onclick = () => {
        if (ans === correctChange) {
          window.showFeedback('success', `¡Exacto! ${paid} - ${cost} = $${correctChange} de cambio.`);
          setTimeout(() => window.win(203, sublevel === 1 ? 35 : (sublevel === 2 ? 45 : 55)), 700);
        } else {
          window.handleIncorrect(`Cálculo incorrecto: ${paid} - ${cost} no es ${ans}. Resta las decenas y luego las unidades.`);
        }
      };
      box.appendChild(b);
    });
  }

  // --- Puerto Mercantil (Administrar un Puesto de Frutas) ---
  function game204(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = isRural ? 'Puesto de Frutas del Mercado' : 'Puerto Mercantil';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Llegó la camioneta de la cosecha al mercado del pueblo con 20 cajas de mangos. Vendes 12 cajas por la mañana a $5 cada una. ¿Cuánto dinero ingresó a tu caja?'
        : 'Llegó el barco al puerto con 20 cajas de mangos. Vendes 12 cajas por la mañana a $5 cada una. ¿Cuánto dinero ingresó a tu caja?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('CONTROL DE VENTAS · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.mango}</div>
            <div class="w1-showcase-caption">12 CAJAS × $5 CADA UNA</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-pm-1"><span class="w1-choice-title">$60 de ingreso</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-pm-2"><span class="w1-choice-title">$50 de ingreso</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-pm-3"><span class="w1-choice-title">$70 de ingreso</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-pm-1').onclick = () => {
        window.showFeedback('success', '¡12 × 5 = $60! El total de dinero cobrado por las ventas se llama "Ingreso".');
        setTimeout(() => window.win(204, 40), 700);
      };
      document.getElementById('btn-pm-2').onclick = () => window.handleIncorrect('Si vendiste 12 cajas a $5 cada una, multiplica 10 × 5 = 50 y 2 × 5 = 10; en total 50 + 10 = $60.');
      document.getElementById('btn-pm-3').onclick = () => window.handleIncorrect('$70 equivaldría a 14 cajas. Multiplica 12 cajas por $5 cada una para obtener el ingreso exacto ($60).');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Control de inventario: Tenías 20 cajas de mangos al iniciar el día y vendiste 12. ¿Cuántas cajas te quedan en existencia para la tarde?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('INVENTARIO · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.crate}</div>
            <div class="w1-showcase-caption">20 INICIALES - 12 VENDIDAS</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-pm-st1"><span class="w1-choice-title">8 cajas en bodega</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-pm-st2"><span class="w1-choice-title">10 cajas en bodega</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-pm-st3"><span class="w1-choice-title">6 cajas en bodega</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-pm-st1').onclick = () => {
        window.showFeedback('success', '¡20 - 12 = 8 cajas! Llevar el inventario evita quedarte sin producto.');
        setTimeout(() => window.win(204, 50), 700);
      };
      document.getElementById('btn-pm-st2').onclick = () => window.handleIncorrect('Para que quedaran 10 cajas tendrías que haber vendido solo 10. Resta 20 iniciales menos 12 vendidas.');
      document.getElementById('btn-pm-st3').onclick = () => window.handleIncorrect('Revisa la resta: de 12 para llegar a 20 faltan 8 cajas.');
    } else {
      document.getElementById('game-instructions').innerText = 'Cálculo de Ganancia: Compraste 10 piñas a $7 c/u ($70 de costo). Las vendiste todas a $12 c/u ($120 de ingreso). ¿Cuál es tu ganancia neta?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('GANANCIA NETA · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.pineapple}</div>
            <div class="w1-showcase-caption">INGRESO $120 · COSTO $70</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-pm-g1"><span class="w1-choice-title">$50 de ganancia neta</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-pm-g2"><span class="w1-choice-title">$120 de ganancia neta</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-pm-g3"><span class="w1-choice-title">$30 de ganancia neta</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-pm-g1').onclick = () => {
        window.showFeedback('success', '¡Brillante! La ganancia real es la diferencia entre lo que cobras y lo que te costó producir o comprar la mercadería.');
        setTimeout(() => window.win(204, 60), 700);
      };
      document.getElementById('btn-pm-g2').onclick = () => {
        window.handleIncorrect('¡Cuidado! No todo el dinero que entra es ganancia. Primero debes restar los $70 que costaron las piñas.');
      };
      document.getElementById('btn-pm-g3').onclick = () => window.handleIncorrect('Resta con cuidado: $120 de ingresos menos $70 de costos te deja una ganancia de $50.');
    }
  }

  // --- Calle de las Ofertas (Descuentos Reales vs Trampas) ---
  function game205(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Calle de las Ofertas';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Revisa dos letreros en los puestos del mercado. ¿Cuál representa un descuento auténtico del 50%?'
        : 'Revisa dos carteles en la vitrina. ¿Cuál representa un descuento auténtico del 50%?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('OFERTAS REALES · 1/3')}
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-of-1">
              <div class="w1-choice-ico">${W2_SVG.tag}</div>
              <span class="w1-choice-title">Cartel A</span>
              <span class="w1-choice-sub">Habitual: $80 · Hoy pagas $40</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-of-2">
              <div class="w1-choice-ico">${W2_SVG.tag}</div>
              <span class="w1-choice-title">Cartel B</span>
              <span class="w1-choice-sub">Ayer valía $40 · Hoy "rebajado" a $50</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-of-1').onclick = () => {
        window.showFeedback('success', '¡Bien visto! En el Cartel A pagas la mitad real ($40). El Cartel B es una trampa de precio inflado.');
        setTimeout(() => window.win(205, 40), 700);
      };
      document.getElementById('btn-of-2').onclick = () => {
        window.handleIncorrect('En el Cartel B inflaron el precio para engañar al comprador. No caigas en falsas ofertas.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Una caja de colores y cuadernos cuesta originalmente $60. Con 50% de descuento real en el mercado, ¿cuánto pagas?'
        : 'Un juego de acuarelas cuesta originalmente $60. Con 50% de descuento real por liquidación, ¿cuánto pagas en caja?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('CÁLCULO DE DESCUENTO · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.tag}</div>
            <div class="w1-showcase-caption">$60 CON 50% DE DESCUENTO</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-of-sc1"><span class="w1-choice-title">Pagar $30</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-of-sc2"><span class="w1-choice-title">Pagar $45</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-of-sc3"><span class="w1-choice-title">Pagar $50</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-of-sc1').onclick = () => {
        window.showFeedback('success', '¡60 ÷ 2 = $30! El 50% siempre representa la mitad exacta de una cantidad.');
        setTimeout(() => window.win(205, 50), 700);
      };
      document.getElementById('btn-of-sc2').onclick = () => window.handleIncorrect('El 50% de descuento significa pagar exactamente la mitad del precio original: divide $60 entre 2 ($30).');
      document.getElementById('btn-of-sc3').onclick = () => window.handleIncorrect('Si pagaras $50 solo te habrían descontado $10. Con el 50% de descuento pagas la mitad de $60 ($30).');
    } else {
      document.getElementById('game-instructions').innerText = 'Mochila escolar de $100 con 50% de descuento vs Mochila de $70 con $15 de descuento. ¿Cuál cuesta menos al final?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('COMPARAR OFERTAS · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W2_SVG.backpack}</div>
            <div class="w1-showcase-caption">¿CUÁL MOCHILA CUESTA MENOS?</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-of-m1">
              <span class="w1-choice-title">Mochila de $100 con 50% de descuento</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-of-m2">
              <span class="w1-choice-title">Mochila de $70 con $15 de descuento</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-of-m1').onclick = () => {
        window.showFeedback('success', '¡Excelente comparación! $50 es menor que $55. Siempre calcula el precio final a pagar.');
        setTimeout(() => window.win(205, 60), 700);
      };
      document.getElementById('btn-of-m2').onclick = () => {
        window.handleIncorrect('70 - 15 = $55, mientras que el 50% de 100 son $50. Pagas $5 menos con la primera opción.');
      };
    }
  }

  // --- Centro de Intercambio (Desafío Maestro con Doña Clara) ---
  function game206(area) {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = isRural ? 'Canasta Comunitaria — Gran Desafío' : 'Centro de Intercambio — Gran Desafío';
    document.getElementById('game-instructions').innerText = isRural
      ? 'Doña Clara te pide armar la canasta familiar de la semana con $100 exactos de presupuesto. Selecciona los 3 artículos indispensables sin pasarte.'
      : 'Doña Clara te encomienda armar la canasta de expedición con $100 exactos de presupuesto. Selecciona los 3 artículos indispensables sin pasarte.';
    applyCleanHost(area);

    let cart = [];
    const items = [
      { id: 'alimentos', name: 'Alimentos Frescos', price: 45, icon: '🥖', essential: true },
      { id: 'botiquin', name: 'Botiquín de Primeros Auxilios', price: 35, icon: '🩹', essential: true },
      { id: 'filtro', name: isRural ? 'Garrafón y Filtro de Agua Limpia' : 'Filtro de Agua Portátil', price: 20, icon: '💧', essential: true },
      { id: 'juguete', name: isRural ? 'Papalote Caro de la Feria' : 'Juguete Coleccionable', price: 40, icon: isRural ? '🪁' : '🎮', essential: false },
      { id: 'golosinas', name: isRural ? 'Bolsa de Paletas y Dulces' : 'Caja de Dulces', price: 25, icon: '🍭', essential: false }
    ];

    function renderCart() {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      const remaining = 100 - total;
      const pct = Math.min(100, Math.round((total / 100) * 100));

      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('GRAN DESAFÍO · CANASTA $100')}
          <div class="w25-hud-strip">
            <div class="w25-hud-cell"><small>Presupuesto</small><strong>$100</strong></div>
            <div class="w25-hud-cell"><small>En Canasta</small><strong style="color:#ea580c;">$${total}</strong></div>
            <div class="w25-hud-cell"><small>Disponible</small><strong style="color:${remaining < 0 ? '#dc2626' : '#16a34a'};">$${remaining}</strong></div>
          </div>
          <div class="w25-progress-track" style="margin-bottom:12px;"><div class="w25-progress-fill" style="width:${pct}%;"></div></div>

          <div class="w25-counter-grid">
            ${items.map(it => {
              const inCart = cart.some(c => c.id === it.id);
              return `
                <div class="w25-counter-card ${inCart ? 'is-active' : ''}">
                  <div style="font-size:2.1rem;line-height:1;">${it.icon}</div>
                  <h4>${it.name}</h4>
                  <div class="w25-counter-val">$${it.price}</div>
                  <button class="w25-mini-btn ${inCart ? 'is-danger' : ''}" type="button" id="btn-toggle-${it.id}" style="width:100%;">
                    ${inCart ? 'Quitar' : '+ Agregar'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>

          <div class="w25-cta-row">
            <button class="w25-cta-btn is-sky" type="button" id="btn-clear-cart">Vaciar Canasta</button>
            <button class="w25-cta-btn" type="button" id="btn-confirm-trade">
              ${isRural ? 'Confirmar Canasta Familiar 🧺' : 'Confirmar Expedición 🚢'}
            </button>
          </div>
        </div>
      `;

      document.getElementById('btn-clear-cart').onclick = () => {
        cart = [];
        renderCart();
      };

      items.forEach(it => {
        document.getElementById(`btn-toggle-${it.id}`).onclick = () => {
          const idx = cart.findIndex(c => c.id === it.id);
          if (idx >= 0) cart.splice(idx, 1);
          else cart.push(it);
          if (window.playTone) window.playTone(700, 60);
          renderCart();
        };
      });

      document.getElementById('btn-confirm-trade').onclick = () => {
        const totalSpent = cart.reduce((sum, item) => sum + item.price, 0);
        if (totalSpent > 100) {
          window.handleIncorrect(`¡Te has pasado del presupuesto! Has gastado $${totalSpent} de los $100 permitidos. Quita artículos prescindibles.`);
          return;
        }
        if (totalSpent < 100) {
          window.handleIncorrect(`Aún te quedan $${100 - totalSpent}. Asegúrate de llevar todos los insumos vitales para la expedición.`);
          return;
        }
        const hasAllEssentials = items.filter(i => i.essential).every(i => cart.some(c => c.id === i.id));
        if (!hasAllEssentials) {
          window.handleIncorrect('Faltan artículos indispensables para la expedición. La salud y los alimentos son primero.');
          return;
        }

        window.showFeedback('success', '¡Magnífico! Has cubierto los insumos esenciales sumando exactamente $100. ¡Ahora supera el Mini Examen de Doña Clara para obtener tu Diploma!');
        setTimeout(() => {
          if (window.AF && typeof window.AF.runWorldFinalExam === 'function') {
            window.AF.runWorldFinalExam(2, 206, 200, area);
          } else {
            window.win(206, 200);
          }
        }, 3000);
      };
    }

    renderCart();
  }

  const world2Games = {
    201: game201,
    202: game202,
    203: game203,
    204: game204,
    205: game205,
    206: game206
  };

  window.AF.games[2] = world2Games;
  Object.keys(world2Games).forEach(k => {
    window['game' + k] = world2Games[k];
  });
})();
