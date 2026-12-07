/**
 * ==============================================================================
 * AVENTURA FINANCIERA — JUEGOS DEL MUNDO 4: PUERTO DE LAS OPORTUNIDADES (401-406)
 * ==============================================================================
 * Acabado visual 3D Celeste & Naranja nivel estudio con Jorge el Inventor.
 * Temática: Emprendimiento ético, costos de producción, precios justos, ganancia
 * neta, trabajo en equipo, simulador de limonada y huerto escolar (100% Rural).
 */

window.AF = window.AF || {};
window.AF.games = window.AF.games || {};

(function() {
  const W4_SVG = {
    bulb: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="34" r="20" fill="#fde047" stroke="#b45309" stroke-width="3"/><path d="M31 52h18l-2 10H33l-2-10z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/><rect x="33" y="62" width="14" height="5" rx="2.5" fill="#64748b"/><path d="M34 36l6-8 6 8M40 28v16" stroke="#ea580c" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 7v5M14 34h-5M71 34h-5M21 15l4 4M59 15l-4 4" stroke="#f97316" stroke-width="3" stroke-linecap="round"/></svg>',
    recycle: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="27" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M40 19l12 20H28l12-20z" fill="#22c55e" stroke="#14532d" stroke-width="2.4" stroke-linejoin="round"/><path d="M25 46h30l-7 13H32l-7-13z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    spark: '<svg viewBox="0 0 80 80" fill="none"><polygon points="40,10 49,30 70,32 54,46 58,67 40,56 22,67 26,46 10,32 31,30" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="41" r="10" fill="#fef08a" stroke="#ea580c" stroke-width="2.2"/></svg>',
    notebook: '<svg viewBox="0 0 80 80" fill="none"><rect x="18" y="14" width="46" height="54" rx="8" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3"/><rect x="25" y="23" width="32" height="12" rx="4" fill="#ffffff" stroke="#0369a1" stroke-width="2"/><line x1="28" y1="45" x2="54" y2="45" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/><line x1="28" y1="54" x2="48" y2="54" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="25" r="3.5" fill="#facc15"/><circle cx="18" cy="40" r="3.5" fill="#facc15"/><circle cx="18" cy="55" r="3.5" fill="#facc15"/></svg>',
    coinbag: '<svg viewBox="0 0 80 80" fill="none"><path d="M28 16h24l-5 9H33l-5-9z" fill="#f97316" stroke="#9a3412" stroke-width="2.6"/><path d="M18 54c0-18 9-29 22-29s22 11 22 29c0 8-7 13-22 13s-22-5-22-13z" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><text x="40" y="54" text-anchor="middle" font-size="24" font-weight="900" fill="#92400e">$</text></svg>',
    loss: '<svg viewBox="0 0 80 80" fill="none"><rect x="12" y="14" width="56" height="52" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/><path d="M22 28l14 14 10-8 14 18" stroke="#dc2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M51 52h9v-9" stroke="#dc2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bracelet: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="24" fill="none" stroke="#0284c7" stroke-width="7"/><circle cx="40" cy="16" r="6" fill="#f97316" stroke="#ffffff" stroke-width="2"/><circle cx="64" cy="40" r="6" fill="#facc15" stroke="#ffffff" stroke-width="2"/><circle cx="40" cy="64" r="6" fill="#22c55e" stroke="#ffffff" stroke-width="2"/><circle cx="16" cy="40" r="6" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/></svg>',
    scale: '<svg viewBox="0 0 80 80" fill="none"><line x1="40" y1="16" x2="40" y2="62" stroke="#0c4a6e" stroke-width="4" stroke-linecap="round"/><rect x="24" y="60" width="32" height="7" rx="3.5" fill="#0284c7"/><line x1="16" y1="26" x2="64" y2="26" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><path d="M12 44h18l-9 11-9-11z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 44h18l-9 11-9-11z" fill="#fb923c" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/><line x1="21" y1="26" x2="21" y2="44" stroke="#0c4a6e" stroke-width="2.2"/><line x1="59" y1="26" x2="59" y2="44" stroke="#0c4a6e" stroke-width="2.2"/></svg>',
    team: '<svg viewBox="0 0 80 80" fill="none"><circle cx="28" cy="28" r="10" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6"/><circle cx="52" cy="28" r="10" fill="#fb923c" stroke="#9a3412" stroke-width="2.6"/><path d="M14 58c0-10 6-16 14-16s14 6 14 16H14z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.6"/><path d="M38 58c0-10 6-16 14-16s14 6 14 16H38z" fill="#f97316" stroke="#9a3412" stroke-width="2.6"/></svg>',
    lemon: '<svg viewBox="0 0 80 80" fill="none"><ellipse cx="40" cy="44" rx="24" ry="18" fill="#fde047" stroke="#ca8a04" stroke-width="3"/><path d="M40 26c3-7 9-10 15-8-2 6-7 9-15 8z" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/><path d="M26 39a16 10 0 0 1 12-5" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/></svg>',
    garden: '<svg viewBox="0 0 80 80" fill="none"><ellipse cx="40" cy="62" rx="26" ry="8" fill="#92400e"/><path d="M40 60V30" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/><path d="M40 40c-14-2-20-11-18-20 11 0 18 7 18 20z" fill="#4ade80" stroke="#14532d" stroke-width="2.4"/><path d="M40 34c14-2 20-11 18-20-11 0-18 7-18 20z" fill="#22c55e" stroke="#14532d" stroke-width="2.4"/><circle cx="40" cy="18" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/></svg>'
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
          <img src="assets/characters/lucas-inventor.svg" alt="Jorge el Inventor">
          <span>Jorge el Inventor · Puerto de las Oportunidades</span>
        </span>
        <span class="w1-tag-pill is-gold">${stageLabel}</span>
      </div>
    `;
  }

  // --- Puerto de los Inventores (¿Qué es un Emprendimiento?) ---
  function game401(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Puerto de los Inventores';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Jorge el Inventor te plantea: "En la escuela muchos alumnos tienen sed en el recreo pero solo hay refrescos con exceso de azúcar". ¿Qué idea de emprendimiento resuelve el problema de forma ética?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('EMPRENDIMIENTO ÉTICO · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.bulb}</div>
            <div class="w1-showcase-caption">SOLUCIÓN CON PROPÓSITO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m401-sol">
              <span class="w1-choice-title">🍹 Puesto escolar de aguas frescas naturales de fruta</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-m401-junk">
              <span class="w1-choice-title">🍭 Revender golosinas con más azúcar</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m401-sol').onclick = () => {
        window.showFeedback('success', '¡Genial! Un emprendimiento exitoso nace de resolver una necesidad real creando bienestar para la comunidad.');
        setTimeout(() => window.win(401, 45), 700);
      };
      document.getElementById('btn-m401-junk').onclick = () => {
        window.handleIncorrect('Vender más chatarra empeora el problema de salud. El emprendimiento ético aporta soluciones.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Al final del curso se tiran a la basura cuadernos con la mitad de sus hojas limpias. ¿Qué proyecto creativo sustentable propones?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('ECONOMÍA CIRCULAR · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.recycle}</div>
            <div class="w1-showcase-caption">HOJAS REUTILIZABLES</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m401-rec">
              <span class="w1-choice-title">Taller de libretas ecológicas artesanales</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-m401-ign">
              <span class="w1-choice-title">Tirar las hojas limpias a la basura</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m401-rec').onclick = () => {
        window.showFeedback('success', '¡Economía circular! Reutilizar recursos reduce costos, cuida el medio ambiente y crea productos con valor.');
        setTimeout(() => window.win(401, 55), 700);
      };
      document.getElementById('btn-m401-ign').onclick = () => {
        window.handleIncorrect('Tirar recursos aprovechables es un desperdicio económico y ecológico.');
      };
    } else {
      document.getElementById('game-instructions').innerText = '¿Qué es el "Valor Agregado" que hace que un producto sea elegido por los clientes?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('VALOR AGREGADO · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.spark}</div>
            <div class="w1-showcase-caption">¿QUÉ DISTINGUE A TU IDEA?</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-va-1">
              <span class="w1-choice-title">Calidad, diseño útil, buen servicio o beneficio único</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-va-2">
              <span class="w1-choice-title">Subir el precio sin mejorar nada</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-va-1').onclick = () => {
        window.showFeedback('success', '¡Brillante! El valor agregado es el motivo por el cual los clientes confían y recomiendan tu creación.');
        setTimeout(() => window.win(401, 65), 700);
      };
      document.getElementById('btn-va-2').onclick = () => {
        window.handleIncorrect('Subir el precio sin dar valor ahuyenta a los clientes.');
      };
    }
  }

  // --- Taller de Ideas (Costo de Producción vs Precio) ---
  function game402(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Taller de Ideas';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Fabricar 1 libreta ecológica requiere: Cartón para pastas ($3) + Hojas limpias ($4) + Espiral y cinta ($3). ¿Cuál es el Costo Unitario de Producción?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('COSTO UNITARIO · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.notebook}</div>
            <div class="w1-showcase-caption">$3 + $4 + $3 = ?</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-cp-10"><span class="w1-choice-title">$10 por unidad</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-cp-12"><span class="w1-choice-title">$12 por unidad</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-cp-7"><span class="w1-choice-title">$7 por unidad</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-cp-10').onclick = () => {
        window.showFeedback('success', '¡3 + 4 + 3 = $10! El costo de producción incluye todos los insumos necesarios para fabricar una unidad.');
        setTimeout(() => window.win(402, 45), 700);
      };
      document.getElementById('btn-cp-12').onclick = () => window.handleIncorrect('Suma cada material con calma: Cartón ($3) + Hojas ($4) = $7, más Espiral ($3) = $10 en total.');
      document.getElementById('btn-cp-7').onclick = () => window.handleIncorrect('Con $7 solo cubres el cartón ($3) y las hojas ($4); falta sumar los $3 del espiral y la cinta ($10 en total).');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Si cada libreta tiene un costo de $10 y decides venderla a un precio justo de $16, ¿cuánta ganancia obtienes por cada una?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('MARGEN DE GANANCIA · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.coinbag}</div>
            <div class="w1-showcase-caption">PRECIO $16 · COSTO $10</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-gn-6"><span class="w1-choice-title">$6 de ganancia</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-gn-16"><span class="w1-choice-title">$16 de ganancia</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-gn-10"><span class="w1-choice-title">$10 de ganancia</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-gn-6').onclick = () => {
        window.showFeedback('success', '¡16 - 10 = $6! Por cada libreta vendida ganas $6 netos para el proyecto.');
        setTimeout(() => window.win(402, 55), 700);
      };
      document.getElementById('btn-gn-16').onclick = () => window.handleIncorrect('$16 es el precio total de venta, pero recuerda restar los $10 que te costaron los materiales ($16 - $10 = $6).');
      document.getElementById('btn-gn-10').onclick = () => window.handleIncorrect('$10 es lo que gastaste en fabricarla. La ganancia es la diferencia entre $16 y $10 ($6).');
    } else {
      document.getElementById('game-instructions').innerText = '¿Qué ocurriría si vendieras la libreta a $8, siendo que fabricarla te cuesta $10?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PUNTO DE EQUILIBRIO · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.loss}</div>
            <div class="w1-showcase-caption">VENTA $8 vs. COSTO $10</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-loss-1">
              <span class="w1-choice-title">Perderías $2 por cada libreta vendida y el taller quebraría</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-loss-2">
              <span class="w1-choice-title">Ganarías mucho dinero rápidamente</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-loss-1').onclick = () => {
        window.showFeedback('success', '¡Lección vital! Nunca vendas por debajo de tu costo de producción o tendrás pérdidas.');
        setTimeout(() => window.win(402, 65), 700);
      };
      document.getElementById('btn-loss-2').onclick = () => {
        window.handleIncorrect('Vender a $8 algo que te costó $10 fabricar significa que pierdes $2 de tu bolsillo en cada venta.');
      };
    }
  }

  // --- Feria de Emprendedores (Ingresos vs Ganancia Neta) ---
  function game403(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Feria de Emprendedores';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Fabricaste 10 pulseras ecológicas. Gastaste $40 en materiales en total. Vendiste las 10 pulseras a $9 cada una ($90 de ingreso total). ¿Cuál es tu Ganancia Neta?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('GANANCIA NETA · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.bracelet}</div>
            <div class="w1-showcase-caption">VENTAS $90 · COSTOS $40</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-puls-50"><span class="w1-choice-title">$50 de ganancia neta</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-puls-90"><span class="w1-choice-title">$90 de ganancia neta</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-puls-40"><span class="w1-choice-title">$40 de ganancia neta</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-puls-50').onclick = () => {
        window.showFeedback('success', '¡90 - 40 = $50! La ganancia neta es el beneficio real tras cubrir todos los gastos.');
        setTimeout(() => window.win(403, 50), 700);
      };
      document.getElementById('btn-puls-90').onclick = () => window.handleIncorrect('$90 es el ingreso total de la caja. Debes descontar los $40 que gastaste en materiales ($90 - $40 = $50).');
      document.getElementById('btn-puls-40').onclick = () => window.handleIncorrect('$40 fue el costo de los materiales. Al restar $90 de ventas menos $40 de costos obtienes $50 de ganancia.');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Un socio dice: "¡Hoy entraron $100 a la caja de las ventas, me los gasto hoy mismo en juguetes!". ¿Qué consejo le das?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('CAPITAL DE TRABAJO · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.coinbag}</div>
            <div class="w1-showcase-caption">$100 EN CAJA DE VENTAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-caj-rep">
              <span class="w1-choice-title">Reponer primero los insumos vendidos para seguir produciendo mañana</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-caj-all">
              <span class="w1-choice-title">Gastar todo el dinero de la caja hoy mismo</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-caj-rep').onclick = () => {
        window.showFeedback('success', '¡Muy sensato! Si te gastas el dinero de reposición, el negocio se queda sin insumos y muere.');
        setTimeout(() => window.win(403, 60), 700);
      };
      document.getElementById('btn-caj-all').onclick = () => {
        window.handleIncorrect('Si gastas todo el dinero de la caja, mañana no tendrás con qué comprar materiales para seguir vendiendo.');
      };
    } else {
      document.getElementById('game-instructions').innerText = '¿Cómo conviene distribuir la Ganancia Neta obtenida por tu emprendimiento?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('REINVERSIÓN · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.scale}</div>
            <div class="w1-showcase-caption">DISTRIBUIR GANANCIAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-div-good">
              <span class="w1-choice-title">Reinvertir una parte, guardar reserva y tomar una recompensa justa</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-div-bad">
              <span class="w1-choice-title">Gastar el 100% el mismo día sin dejar reserva</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-div-good').onclick = () => {
        window.showFeedback('success', '¡Estrategia de crecimiento sostenible! La reinversión hace que el proyecto prospere.');
        setTimeout(() => window.win(403, 70), 700);
      };
      document.getElementById('btn-div-bad').onclick = () => {
        window.handleIncorrect('Sin reinversión ni reserva, el emprendimiento no podrá renovar herramientas ni crecer.');
      };
    }
  }

  // --- Plaza de los Negocios (Trabajo en Equipo) ---
  function game404(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Plaza de los Negocios';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Para formar la cooperativa escolar de pan casero y tamales nutritivos, ¿cuál rol corresponde a la persona encargada de llevar las cuentas de compras, ventas y caja?'
        : 'Para formar la cooperativa escolar de panecillos nutritivos, ¿cuál rol corresponde a la persona encargada de llevar las cuentas de compras, ventas y caja?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('ROLES EN EQUIPO · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.team}</div>
            <div class="w1-showcase-caption">COOPERATIVA ESCOLAR</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-rol-fin">
              <span class="w1-choice-title">Responsable de Finanzas y Administración</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-rol-coc">
              <span class="w1-choice-title">Encargado de amasar la harina</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-rol-fin').onclick = () => {
        window.showFeedback('success', '¡Correcto! Las finanzas requieren orden, registro meticuloso y honradez.');
        setTimeout(() => window.win(404, 50), 700);
      };
      document.getElementById('btn-rol-coc').onclick = () => {
        window.handleIncorrect('Amasar corresponde al área de producción.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Si en el equipo surgen desacuerdos sobre el precio que se debe cobrar, ¿cómo se resuelve profesionalmente?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('ACUERDOS JUSTOS · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.team}</div>
            <div class="w1-showcase-caption">DIÁLOGO CON DATOS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-team-res">
              <span class="w1-choice-title">Revisar juntos la tabla de costos y acordar con respeto un precio justo</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-team-bad">
              <span class="w1-choice-title">Gritar y marcharse del equipo</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-team-res').onclick = () => {
        window.showFeedback('success', '¡Madurez de equipo! Las decisiones se respaldan con datos y diálogo constructivo.');
        setTimeout(() => window.win(404, 60), 700);
      };
      document.getElementById('btn-team-bad').onclick = () => {
        window.handleIncorrect('El conflicto sin diálogo destruye el trabajo en equipo.');
      };
    } else {
      document.getElementById('game-instructions').innerText = '¿Por qué la transparencia y tener un libro de cuentas abierto es vital para los socios?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('TRANSPARENCIA · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W4_SVG.notebook}</div>
            <div class="w1-showcase-caption">LIBRO DE CUENTAS ABIERTO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-trans-ok">
              <span class="w1-choice-title">Genera confianza y asegura que todos conozcan el destino de cada moneda</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-trans-no">
              <span class="w1-choice-title">Para esconder los errores</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-trans-ok').onclick = () => {
        window.showFeedback('success', '¡Cuentas claras conservan amistades y hacen prosperar las cooperativas!');
        setTimeout(() => window.win(404, 70), 700);
      };
      document.getElementById('btn-trans-no').onclick = () => {
        window.handleIncorrect('La transparencia evita sospechas y asegura la equidad.');
      };
    }
  }

  // --- Fábrica de Inventos (Simulador de Puesto de Limonadas) ---
  function game405(area) {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Fábrica de Inventos — Simulador de Puesto';
    document.getElementById('game-instructions').innerText = 'Administra tu puesto de limonada fresca: tienes $50 de capital inicial. Compra insumos, fija el precio y calcula tu ganancia.';
    applyCleanHost(area);

    let step = window.currentSublevel || 1;
    if (step < 1 || step > 3) step = 1;
    let costs = step >= 2 ? 36 : 0;
    let capital = 50 - costs;
    let pricePerCup = 3;
    let cupsProduced = 20;

    function updateStepIndicator(s) {
      window.currentSublevel = s;
      if (window.AF.gameState?.levelProgress) {
        window.AF.gameState.levelProgress[405] = s;
      }
      const tag = document.getElementById('level-indicator-tag');
      if (tag) {
        tag.innerText = `Mundo 4 • Etapa 5: Fábrica de Inventos (${s}/3)`;
      }
    }

    function renderSim() {
      updateStepIndicator(step);

      if (step === 1) {
        let boughtItems = { lemons: false, honey: false, cups: false };
        function renderStep1() {
          const spent = (boughtItems.lemons ? 16 : 0) + (boughtItems.honey ? 10 : 0) + (boughtItems.cups ? 10 : 0);
          const rem = 50 - spent;
          const allBought = boughtItems.lemons && boughtItems.honey && boughtItems.cups;

          area.innerHTML = `
            <div class="w1-studio-shell">
              ${mentorHeader('SIMULADOR · PASO 1 DE 3')}
              <div class="w25-hud-strip">
                <div class="w25-hud-cell"><small>Capital Inicial</small><strong>$50</strong></div>
                <div class="w25-hud-cell"><small>Gastado en Insumos</small><strong style="color:#ea580c;">$${spent}</strong></div>
                <div class="w25-hud-cell"><small>En Caja</small><strong style="color:#16a34a;">$${rem}</strong></div>
              </div>

              <div class="w25-counter-grid">
                <div class="w25-counter-card ${boughtItems.lemons ? 'is-active' : ''}">
                  <div style="font-size:2rem;">🍋</div>
                  <h4>2 kg de Limones</h4>
                  <div class="w25-counter-val">$16</div>
                  <button class="w25-mini-btn ${boughtItems.lemons ? 'is-orange' : ''}" type="button" id="chk-lemons" ${boughtItems.lemons ? 'disabled' : ''} style="width:100%;">
                    ${boughtItems.lemons ? '✅ En canasta' : '+ Comprar ($16)'}
                  </button>
                </div>
                <div class="w25-counter-card ${boughtItems.honey ? 'is-active' : ''}">
                  <div style="font-size:2rem;">🍯</div>
                  <h4>Miel Natural</h4>
                  <div class="w25-counter-val">$10</div>
                  <button class="w25-mini-btn ${boughtItems.honey ? 'is-orange' : ''}" type="button" id="chk-honey" ${boughtItems.honey ? 'disabled' : ''} style="width:100%;">
                    ${boughtItems.honey ? '✅ En canasta' : '+ Comprar ($10)'}
                  </button>
                </div>
                <div class="w25-counter-card ${boughtItems.cups ? 'is-active' : ''}">
                  <div style="font-size:2rem;">🥤</div>
                  <h4>${isRural ? '20 Vasos Lavables' : '20 Vasos Ecológicos'}</h4>
                  <div class="w25-counter-val">$10</div>
                  <button class="w25-mini-btn ${boughtItems.cups ? 'is-orange' : ''}" type="button" id="chk-cups" ${boughtItems.cups ? 'disabled' : ''} style="width:100%;">
                    ${boughtItems.cups ? '✅ En canasta' : '+ Comprar ($10)'}
                  </button>
                </div>
              </div>

              <div class="w25-cta-row">
                <button class="w25-cta-btn" type="button" id="btn-buy-supplies" ${allBought ? '' : 'disabled'}>
                  ${allBought ? '¡Insumos Listos ($36)! Preparar Jarra ➔' : 'Compra los 3 insumos para preparar 20 vasos'}
                </button>
              </div>
            </div>
          `;

          const bLem = document.getElementById('chk-lemons');
          if (bLem) bLem.onclick = () => { boughtItems.lemons = true; if (window.playTone) window.playTone(580, 60); renderStep1(); };
          const bHon = document.getElementById('chk-honey');
          if (bHon) bHon.onclick = () => { boughtItems.honey = true; if (window.playTone) window.playTone(640, 60); renderStep1(); };
          const bCup = document.getElementById('chk-cups');
          if (bCup) bCup.onclick = () => { boughtItems.cups = true; if (window.playTone) window.playTone(700, 60); renderStep1(); };

          const nextBtn = document.getElementById('btn-buy-supplies');
          if (nextBtn) {
            nextBtn.onclick = () => {
              if (!allBought) return;
              costs = 36;
              capital = 14;
              step = 2;
              if (window.playCoinSound) window.playCoinSound();
              renderSim();
            };
          }
        }
        renderStep1();
      } else if (step === 2) {
        area.innerHTML = `
          <div class="w1-studio-shell">
            ${mentorHeader('FIJAR PRECIO JUSTO · PASO 2 DE 3')}
            <div class="w1-showcase-pedestal">
              <div class="w1-svg-hero">${W4_SVG.lemon}</div>
              <div class="w1-showcase-caption">20 VASOS · COSTO $1.80 / VASO</div>
              <div class="w1-showcase-sub">Elige un precio justo que cubra tu costo y atraiga clientes</div>
            </div>
            <div class="w25-choice-grid-3 options-row">
              <button class="w1-choice-card is-need" type="button" id="b-pr-3"><span class="w1-choice-title">$3 por vaso</span></button>
              <button class="w1-choice-card is-want" type="button" id="b-pr-1"><span class="w1-choice-title">$1 por vaso</span></button>
              <button class="w1-choice-card is-need" type="button" id="b-pr-9"><span class="w1-choice-title">$9 por vaso</span></button>
            </div>
          </div>
        `;
        document.getElementById('b-pr-3').onclick = () => {
          pricePerCup = 3;
          step = 3;
          if (window.playTone) window.playTone(700, 70);
          renderSim();
        };
        document.getElementById('b-pr-1').onclick = () => {
          window.handleIncorrect('Si vendes 20 vasos a $1 solo recaudas $20. Como gastaste $36 en insumos, perderías $16. ¡Elige un precio que supere el costo de $1.80 por vaso!');
        };
        document.getElementById('b-pr-9').onclick = () => {
          window.handleIncorrect('$9 por un vaso de limonada escolar es excesivo y los clientes no comprarán. Un precio justo de $3 atrae clientes y genera ganancia.');
        };
        if (window.AF && window.AF.shuffleOptions) window.AF.shuffleOptions(area);
      } else {
        costs = 36;
        capital = 14;
        pricePerCup = 3;
        let cupsSold = 0;

        function renderCustomerStand() {
          const currentSales = cupsSold * pricePerCup;
          const currentCash = capital + currentSales;
          const netProfit = currentCash - 50;
          const allSold = cupsSold >= cupsProduced;

          area.innerHTML = `
            <div class="w1-studio-shell">
              ${mentorHeader(allSold ? 'BALANCE FINAL · PASO 3 DE 3' : 'VENTA EN VIVO · PASO 3 DE 3')}
              <div class="w25-hud-strip">
                <div class="w25-hud-cell"><small>Vasos Vendidos</small><strong>${cupsSold} / ${cupsProduced}</strong></div>
                <div class="w25-hud-cell"><small>Ventas ($3 c/u)</small><strong style="color:#0284c7;">+$${currentSales}</strong></div>
                <div class="w25-hud-cell"><small>En Caja Total</small><strong style="color:#16a34a;">$${currentCash}</strong></div>
              </div>
              <div class="w25-progress-track" style="margin-bottom:14px;">
                <div class="w25-progress-fill" style="width:${(cupsSold / cupsProduced) * 100}%;"></div>
              </div>

              ${!allSold ? `
                <div class="w1-showcase-pedestal">
                  <div class="w1-svg-hero">${W4_SVG.lemon}</div>
                  <div class="w1-showcase-caption">${isRural ? 'VECINOS EN LA PLAZA DEL PUEBLO' : 'CLIENTES EN EL PUERTO'}</div>
                </div>
                <div class="w25-cta-row">
                  <button class="w25-cta-btn pulse-anim" type="button" id="btn-serve-batch">
                    🍹 Servir a 5 Clientes (+5 vasos = +$15)
                  </button>
                </div>
              ` : `
                <div class="w1-showcase-pedestal">
                  <div class="w1-showcase-caption">¡JARRA AGOTADA! GANANCIA NETA: +$${netProfit}</div>
                  <div class="w1-showcase-sub">Ventas: +$${currentSales} · Insumos: -$${costs} · Caja final: $${currentCash} (iniciaste con $50)</div>
                </div>
                <div class="w25-cta-row">
                  <button class="w25-cta-btn pulse-anim" type="button" id="btn-finish-sim">Cerrar Caja y Reclamar Recompensas 🪙</button>
                </div>
              `}
            </div>
          `;

          const serveBtn = document.getElementById('btn-serve-batch');
          if (serveBtn) {
            serveBtn.onclick = () => {
              cupsSold = Math.min(cupsProduced, cupsSold + 5);
              if (window.playCoinSound) window.playCoinSound();
              renderCustomerStand();
            };
          }

          const finishBtn = document.getElementById('btn-finish-sim');
          if (finishBtn) {
            finishBtn.onclick = () => {
              finishBtn.disabled = true;
              window.currentSublevel = window.maxSublevels || 3;
              if (window.AF.gameState?.levelProgress) {
                window.AF.gameState.levelProgress[405] = window.currentSublevel;
              }
              window.showFeedback('success', `¡Simulación magistral! Iniciaste con $50 y terminaste con $${currentCash}, logrando $${netProfit} de ganancia neta.`);
              setTimeout(() => window.win(405, 130), 600);
            };
          }
        }

        renderCustomerStand();
      }
    }

    renderSim();
  }

  // --- Mercado de Creadores (Desafío Maestro con Jorge) ---
  function game406(area) {
    document.getElementById('game-title').innerText = 'Mercado de Creadores — Proyecto Huerto Escolar';
    document.getElementById('game-instructions').innerText = 'Jorge te propone lanzar el Proyecto de Hortalizas Orgánicas. Planifica la inversión, fija el precio justo y calcula el beneficio para la biblioteca escolar.';
    applyCleanHost(area);

    area.innerHTML = `
      <div class="w1-studio-shell">
        ${mentorHeader('GRAN DESAFÍO · HUERTO ESCOLAR')}
        <div class="w1-showcase-pedestal">
          <div class="w1-svg-hero">${W4_SVG.garden}</div>
          <div class="w1-showcase-caption">META DE INGRESO: $100 EN 25 CANASTAS</div>
          <div class="w1-showcase-sub">Inversión: $50 + Ganancia para Biblioteca: $50 = $100 total</div>
        </div>
        <div class="w25-choice-grid-3 options-row">
          <button class="w1-choice-card is-need" type="button" id="btn-hc-4"><span class="w1-choice-title">$4 por canasta</span></button>
          <button class="w1-choice-card is-want" type="button" id="btn-hc-2"><span class="w1-choice-title">$2 por canasta</span></button>
          <button class="w1-choice-card is-need" type="button" id="btn-hc-8"><span class="w1-choice-title">$8 por canasta</span></button>
        </div>
      </div>
    `;

    document.getElementById('btn-hc-4').onclick = () => {
      window.showFeedback('success', '¡Cálculo maestro! 25 × $4 = $100 de ingresos. ¡Ahora supera el Mini Examen de Jorge para obtener tu Diploma del Mundo 4!');
      setTimeout(() => {
        if (window.AF && typeof window.AF.runWorldFinalExam === 'function') {
          window.AF.runWorldFinalExam(4, 406, 250, area);
        } else {
          window.win(406, 250);
        }
      }, 3000);
    };
    document.getElementById('btn-hc-2').onclick = () => {
      window.handleIncorrect('A $2 por canasta solo recaudas $50. Cubres los costos pero no queda ganancia para la biblioteca.');
    };
    document.getElementById('btn-hc-8').onclick = () => {
      window.handleIncorrect('$8 sería un precio excesivo para las familias del vecindario. $4 es el precio óptimo y justo.');
    };
  }

  const world4Games = {
    401: game401,
    402: game402,
    403: game403,
    404: game404,
    405: game405,
    406: game406
  };

  window.AF.games[4] = world4Games;
  Object.keys(world4Games).forEach(k => {
    window['game' + k] = world4Games[k];
  });
})();
