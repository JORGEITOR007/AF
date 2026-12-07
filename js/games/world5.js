/**
 * ==============================================================================
 * AVENTURA FINANCIERA — JUEGOS DEL MUNDO 5: METRÓPOLIS FINANCIERA (501-506)
 * ==============================================================================
 * Acabado visual 3D Celeste & Naranja nivel estudio con la Licenciada María Paula.
 * Temática: Inversión vs ahorro, diversificación, máquina del tiempo de interés
 * compuesto, consumo ético, fondo comunitario, feria de $600 y graduación Titán.
 */

window.AF = window.AF || {};
window.AF.games = window.AF.games || {};

(function() {
  const W5_SVG = {
    bank: '<svg viewBox="0 0 80 80" fill="none"><polygon points="40,10 68,26 12,26" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/><rect x="16" y="26" width="48" height="6" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/><rect x="20" y="32" width="8" height="28" fill="#ffffff" stroke="#0c4a6e" stroke-width="2.4"/><rect x="36" y="32" width="8" height="28" fill="#ffffff" stroke="#0c4a6e" stroke-width="2.4"/><rect x="52" y="32" width="8" height="28" fill="#ffffff" stroke="#0c4a6e" stroke-width="2.4"/><rect x="12" y="60" width="56" height="8" rx="3" fill="#f97316" stroke="#9a3412" stroke-width="2.6"/></svg>',
    shield: '<svg viewBox="0 0 80 80" fill="none"><path d="M40 10l24 10v16c0 16-10 26-24 32-14-6-24-16-24-32V20l24-10z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/><path d="M29 40l8 8 15-16" stroke="#fef08a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    card: '<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="20" width="60" height="40" rx="9" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><rect x="10" y="30" width="60" height="9" fill="#0f172a"/><rect x="18" y="45" width="16" height="8" rx="2.5" fill="#fef08a"/></svg>',
    house: '<svg viewBox="0 0 80 80" fill="none"><polygon points="40,12 68,36 12,36" fill="#f97316" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="36" width="44" height="30" rx="4" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="3"/><rect x="34" y="46" width="12" height="20" rx="2" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4"/></svg>',
    coin: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="28" fill="#facc15" stroke="#b45309" stroke-width="3.5"/><circle cx="40" cy="40" r="20" fill="#fde047" stroke="#d97706" stroke-width="2.2"/><text x="40" y="50" text-anchor="middle" font-size="28" font-weight="900" fill="#92400e">$</text></svg>',
    earth: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="27" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><path d="M25 28c6-5 14-3 18 3 4 5 12 4 17 0-2 11-10 22-22 22-10 0-16-8-13-25z" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/></svg>',
    megaphone: '<svg viewBox="0 0 80 80" fill="none"><path d="M18 35h16l26-14v38L34 45H18a6 6 0 0 1 0-10z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><rect x="24" y="45" width="9" height="17" rx="3" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4"/><path d="M64 31c4 3 4 15 0 18" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/></svg>',
    community: '<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="24" r="9" fill="#facc15" stroke="#b45309" stroke-width="2.4"/><circle cx="22" cy="32" r="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4"/><circle cx="58" cy="32" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/><path d="M27 58c0-10 5-16 13-16s13 6 13 16H27z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4"/><path d="M10 60c0-8 5-13 12-13 3 0 6 1 8 3v10H10z" fill="#0ea5e9"/><path d="M70 60c0-8-5-13-12-13-3 0-6 1-8 3v10h20z" fill="#f97316"/></svg>',
    calc: '<svg viewBox="0 0 80 80" fill="none"><rect x="18" y="10" width="44" height="60" rx="9" fill="#0284c7" stroke="#0c4a6e" stroke-width="3"/><rect x="25" y="18" width="30" height="14" rx="4" fill="#0f172a"/><text x="40" y="29" text-anchor="middle" font-size="11" font-weight="900" fill="#4ade80">400-130</text><rect x="26" y="38" width="8" height="8" rx="2" fill="#e0f2fe"/><rect x="36" y="38" width="8" height="8" rx="2" fill="#e0f2fe"/><rect x="46" y="38" width="8" height="8" rx="2" fill="#f97316"/><rect x="26" y="50" width="8" height="8" rx="2" fill="#e0f2fe"/><rect x="36" y="50" width="8" height="8" rx="2" fill="#e0f2fe"/><rect x="46" y="50" width="8" height="8" rx="2" fill="#facc15"/></svg>'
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
          <img src="assets/characters/sofia-architect.svg" alt="Licenciada María Paula">
          <span>Licenciada María Paula · Metrópolis Financiera</span>
        </span>
        <span class="w1-tag-pill">${stageLabel}</span>
      </div>
    `;
  }

  // --- Centro Financiero (Inversión vs Ahorro) ---
  function game501(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Centro Financiero';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'La Licenciada María Paula te pregunta: "¿Cuál es la diferencia fundamental entre el Ahorro y la Inversión?"';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('AHORRO vs. INVERSIÓN · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.bank}</div>
            <div class="w1-showcase-caption">DOS HERRAMIENTAS COMPLEMENTARIAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-inv-dif1">
              <span class="w1-choice-title">El Ahorro guarda dinero seguro; la Inversión pone excedentes a crecer con riesgo medido</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-inv-dif2">
              <span class="w1-choice-title">Son exactamente la misma cosa con diferente nombre</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-inv-dif1').onclick = () => {
        window.showFeedback('success', '¡Claridad absoluta! El ahorro protege tu tranquilidad; la inversión busca multiplicar el capital asumiendo riesgos.');
        setTimeout(() => window.win(501, 50), 700);
      };
      document.getElementById('btn-inv-dif2').onclick = () => {
        window.handleIncorrect('No son lo mismo. El ahorro prioriza la seguridad; la inversión busca crecimiento con riesgo.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Regla de Oro: Antes de destinar dinero a cualquier inversión con riesgo, ¿qué debes tener cubierto siempre?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('SEGURIDAD PRIMERO · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.shield}</div>
            <div class="w1-showcase-caption">BASE ANTES DE INVERTIR</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-inv-prio1">
              <span class="w1-choice-title">Necesidades básicas cubiertas y un fondo de emergencia seguro</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-inv-prio2">
              <span class="w1-choice-title">${isRural ? 'Pedir un préstamo con intereses altísimos para invertir el triple' : 'Pedir un préstamo con intereses altos para invertir el triple'}</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-inv-prio1').onclick = () => {
        window.showFeedback('success', '¡Nunca arriesgues el dinero del sustento familiar! Solo se invierte el excedente protegido.');
        setTimeout(() => window.win(501, 60), 700);
      };
      document.getElementById('btn-inv-prio2').onclick = () => {
        window.handleIncorrect('Endeudarse para invertir es una de las prácticas más peligrosas en finanzas.');
      };
    } else {
      document.getElementById('game-instructions').innerText = 'Simulador de Diversificación ("No poner todos los huevos en una misma canasta"): Reparte $100 entre las 3 canastas recomendadas por la Licenciada María Paula.';
      let baskets = { robo: 0, huerto: 0, reserva: 0 };

      function renderBaskets() {
        const used = baskets.robo + baskets.huerto + baskets.reserva;
        const rem = 100 - used;

        area.innerHTML = `
          <div class="w1-studio-shell">
            ${mentorHeader('DIVERSIFICACIÓN · 3/3')}
            <div class="w25-hud-strip">
              <div class="w25-hud-cell"><small>Capital Total</small><strong>$100</strong></div>
              <div class="w25-hud-cell"><small>Asignado</small><strong style="color:#ea580c;">$${used}</strong></div>
              <div class="w25-hud-cell"><small>Por Repartir</small><strong style="color:${rem === 0 ? '#16a34a' : '#0284c7'};">$${rem}</strong></div>
            </div>
            <div class="w25-progress-track" style="margin-bottom:12px;"><div class="w25-progress-fill" style="width:${used}%;"></div></div>

            <div class="w25-counter-grid">
              <div class="w25-counter-card ${baskets.robo === 50 ? 'is-active' : ''}">
                <div style="font-size:1.9rem;">${isRural ? '🌽' : '🤖'}</div>
                <h4>${isRural ? 'Proyecto Milpa y Cacao' : 'Taller de Robótica'}</h4>
                <small style="color:var(--text-muted);">Meta: $50</small>
                <div class="w25-counter-val" style="color:#0284c7;">$${baskets.robo}</div>
                <div class="w25-counter-btns">
                  <button class="w25-mini-btn is-orange" type="button" id="b-rob-sub">- $10</button>
                  <button class="w25-mini-btn" type="button" id="b-rob-add">+ $10</button>
                </div>
              </div>
              <div class="w25-counter-card ${baskets.huerto === 30 ? 'is-active' : ''}">
                <div style="font-size:1.9rem;">🌱</div>
                <h4>${isRural ? 'Huerto de Verduras' : 'Huerto Escolar'}</h4>
                <small style="color:var(--text-muted);">Meta: $30</small>
                <div class="w25-counter-val" style="color:#16a34a;">$${baskets.huerto}</div>
                <div class="w25-counter-btns">
                  <button class="w25-mini-btn is-orange" type="button" id="b-hue-sub">- $10</button>
                  <button class="w25-mini-btn" type="button" id="b-hue-add">+ $10</button>
                </div>
              </div>
              <div class="w25-counter-card ${baskets.reserva === 20 ? 'is-active' : ''}">
                <div style="font-size:1.9rem;">🛡️</div>
                <h4>${isRural ? 'Ahorro de Reserva' : 'Reserva Líquida'}</h4>
                <small style="color:var(--text-muted);">Meta: $20</small>
                <div class="w25-counter-val">$${baskets.reserva}</div>
                <div class="w25-counter-btns">
                  <button class="w25-mini-btn is-orange" type="button" id="b-res-sub">- $10</button>
                  <button class="w25-mini-btn" type="button" id="b-res-add">+ $10</button>
                </div>
              </div>
            </div>

            <div class="w25-cta-row">
              <button class="w25-cta-btn" type="button" id="btn-confirm-diversify">
                ${isRural ? 'Confirmar Canastas Diversificadas 🧺' : 'Confirmar Portafolio Diversificado 🧺'}
              </button>
            </div>
          </div>
        `;

        const modBasket = (k, d) => {
          if (d > 0 && rem < d) return;
          if (baskets[k] + d < 0) return;
          baskets[k] += d;
          if (window.playTone) window.playTone(660, 50);
          renderBaskets();
        };

        document.getElementById('b-rob-add').onclick = () => modBasket('robo', 10);
        document.getElementById('b-rob-sub').onclick = () => modBasket('robo', -10);
        document.getElementById('b-hue-add').onclick = () => modBasket('huerto', 10);
        document.getElementById('b-hue-sub').onclick = () => modBasket('huerto', -10);
        document.getElementById('b-res-add').onclick = () => modBasket('reserva', 10);
        document.getElementById('b-res-sub').onclick = () => modBasket('reserva', -10);

        document.getElementById('btn-confirm-diversify').onclick = () => {
          if (baskets.robo === 50 && baskets.huerto === 30 && baskets.reserva === 20) {
            window.showFeedback('success', '¡Estrategia maestra de diversificación ($50 + $30 + $20 = $100)! Si un proyecto tiene tropiezos, los demás respaldan tu capital.');
            setTimeout(() => window.win(501, 70), 700);
          } else {
            window.handleIncorrect(isRural
              ? 'Distribuye exactamente según la recomendación de la Licenciada María Paula: $50 en Proyecto de Milpa y Cacao, $30 en Huerto de Verduras y $20 en Ahorro de Reserva.'
              : 'Distribuye exactamente según la recomendación de la Licenciada María Paula: $50 en Taller de Robótica, $30 en Huerto Escolar y $20 en Reserva Líquida.');
          }
        };
      }
      renderBaskets();
    }
  }

  // --- Torre de las Decisiones (Consecuencias a Largo Plazo) ---
  function game502(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Torre de las Decisiones';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Caso de Fiado con Intereses: Comprar una bocina o juguete caro en abonos pagando el doble en intereses durante 2 años vs esperar 3 meses ahorrando y comprarlo al contado sin deberle a nadie.'
        : 'Caso de Crédito: Comprar un juguete electrónico a crédito pagando el doble en intereses durante 2 años vs esperar 3 meses y comprarlo al contado dentro de tu presupuesto.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('CRÉDITO vs. CONTADO · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.card}</div>
            <div class="w1-showcase-caption">2 AÑOS DE DEUDA vs. 3 MESES DE AHORRO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-dec-wait">
              <span class="w1-choice-title">Esperar 3 meses ahorrando y comprarlo al contado</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-dec-debt">
              <span class="w1-choice-title">Endeudarse 2 años pagando el doble por tenerlo hoy</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-dec-wait').onclick = () => {
        window.showFeedback('success', '¡Gran visión! Los intereses de deudas innecesarias encadenan tus ingresos futuros.');
        setTimeout(() => window.win(502, 55), 700);
      };
      document.getElementById('btn-dec-debt').onclick = () => {
        window.handleIncorrect('Pagar el doble por impaciencia drena tus recursos por 24 meses.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Máquina del Tiempo (Interés Compuesto y Formación): Desliza el control del Año 1 al Año 5 para observar cómo crece una inversión de $15 mensuales en conocimiento y ahorro productivo.';
      let year = 1;
      const stages = isRural ? {
        1: { icon: '🌱', title: 'Año 1: Semilla de Conocimiento', saved: 180, value: 210, desc: 'Ahorraste $180 ($15/mes) y aprendiste un oficio útil junto con tus estudios.' },
        2: { icon: '🌿', title: 'Año 2: Brote Productivo', saved: 360, value: 460, desc: 'Tus habilidades te permiten elaborar productos, ayudar en tu comunidad y reinvertir ganancias.' },
        3: { icon: '🌳', title: 'Año 3: Árbol en Crecimiento', saved: 540, value: 790, desc: 'El ahorro productivo y tus proyectos multiplican tu esfuerzo muy por encima de guardar sin plan.' },
        4: { icon: '🌲', title: 'Año 4: Cooperativa Consolidada', saved: 720, value: 1210, desc: 'Lideras una cooperativa productiva en tu comunidad con fondo sólido y herramientas propias.' },
        5: { icon: '🌟🌳', title: 'Año 5: Cosecha de Oportunidades', saved: 900, value: 1750, desc: '¡Crecimiento extraordinario! Tus $900 ahorrados e invertidos generaron $1,750 en valor y talento.' }
      } : {
        1: { icon: '🌱', title: 'Año 1: Semilla de Conocimiento', saved: 180, value: 210, desc: 'Ahorraste $180 ($15/mes) y completaste tu primer curso de ciencias y programación.' },
        2: { icon: '🌿', title: 'Año 2: Brote Productivo', saved: 360, value: 460, desc: 'Tus habilidades te permiten reparar equipos escolares y reinvertir ganancias.' },
        3: { icon: '🌳', title: 'Año 3: Árbol en Crecimiento', saved: 540, value: 790, desc: 'El interés compuesto y tus proyectos multiplican el valor muy por encima del ahorro simple.' },
        4: { icon: '🌲', title: 'Año 4: Taller Consolidado', saved: 720, value: 1210, desc: 'Lideras proyectos tecnológicos en tu comunidad con un fondo sólido.' },
        5: { icon: '🌟🌳', title: 'Año 5: Bosque de Oportunidades', saved: 900, value: 1750, desc: '¡Crecimiento exponencial! Tus $900 ahorrados e invertidos generaron $1,750 en valor y talento.' }
      };

      function renderTimeMachine() {
        const st = stages[year];
        area.innerHTML = `
          <div class="w1-studio-shell">
            ${mentorHeader(`MÁQUINA DEL TIEMPO · AÑO ${year}/5`)}
            <div class="w1-showcase-pedestal">
              <div style="font-size:2.9rem;line-height:1;">${st.icon}</div>
              <div class="w1-showcase-caption">${st.title}</div>
              <div class="w1-showcase-sub">${st.desc}</div>
            </div>

            <div class="w25-hud-strip">
              <div class="w25-hud-cell"><small>Aportado ($15/mes)</small><strong>$${st.saved}</strong></div>
              <div class="w25-hud-cell"><small>Valor + Rendimiento</small><strong style="color:#16a34a;">$${st.value}</strong></div>
              <div class="w25-hud-cell"><small>Horizonte</small><strong style="color:#0284c7;">Año ${year} de 5</strong></div>
            </div>

            <div style="padding:0 8px 12px;">
              <input type="range" id="time-machine-slider" min="1" max="5" step="1" value="${year}" style="width:100%;cursor:pointer;accent-color:#f97316;">
            </div>

            <div class="w1-choice-grid options-row">
              <button class="w1-choice-card is-need" type="button" id="btn-dec-ed1">
                <span class="w1-choice-title">La educación y constancia multiplican tus oportunidades a 5 años</span>
              </button>
              <button class="w1-choice-card is-want" type="button" id="btn-dec-ed2">
                <span class="w1-choice-title">Invertir en aprender y ahorrar 5 años no produce beneficios</span>
              </button>
            </div>
          </div>
        `;

        const slider = document.getElementById('time-machine-slider');
        if (slider) {
          slider.oninput = (e) => {
            year = Number(e.target.value) || 1;
            if (window.playTone) window.playTone(450 + year * 80, 45);
            renderTimeMachine();
          };
        }

        document.getElementById('btn-dec-ed1').onclick = () => {
          window.showFeedback('success', '¡La educación y el interés compuesto son la inversión de mayor rendimiento en el mundo! Nadie te puede quitar lo aprendido.');
          setTimeout(() => window.win(502, 65), 700);
        };
        document.getElementById('btn-dec-ed2').onclick = () => {
          window.handleIncorrect('¡Usa la máquina del tiempo hasta el Año 5! Aprender conocimientos nuevos y ahorrar con constancia multiplica tus oportunidades.');
        };
      }
      renderTimeMachine();
    } else {
      document.getElementById('game-instructions').innerText = 'Mantenimiento Preventivo: Una gotera pequeña en el techo cuesta $25 arreglarla hoy. Si se ignora por pereza durante 1 año, ¿qué sucede?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('AHORRO PREVENTIVO · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.house}</div>
            <div class="w1-showcase-caption">GOTERA HOY ($25) vs. IGNORARLA</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-dec-leak1">
              <span class="w1-choice-title">La humedad daña el techo y la reparación mayor costará $450</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-dec-leak2">
              <span class="w1-choice-title">La gotera se arregla sola sin gastar nada</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-dec-leak1').onclick = () => {
        window.showFeedback('success', '¡Ahorro preventivo! Atender los problemas pequeños a tiempo ahorra fortunas a largo plazo.');
        setTimeout(() => window.win(502, 75), 700);
      };
      document.getElementById('btn-dec-leak2').onclick = () => {
        window.handleIncorrect('Los daños estructurales crecen con el tiempo. La prevención es economía pura.');
      };
    }
  }

  // --- Museo del Dinero (Consumo Responsable) ---
  function game503(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Museo del Dinero';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Historia del Comercio: ¿Por qué la humanidad evolucionó del trueque tradicional (cambiar sal por telas) al uso de monedas acuñadas?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('HISTORIA DEL DINERO · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.coin}</div>
            <div class="w1-showcase-caption">DEL TRUEQUE A LA MONEDA</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-mus-mon1">
              <span class="w1-choice-title">Medida común de valor, fácil de transportar y conservar en el tiempo</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-mus-mon2">
              <span class="w1-choice-title">Porque las monedas eran más pesadas y difíciles de usar</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-mus-mon1').onclick = () => {
        window.showFeedback('success', '¡Lección histórica! El dinero simplificó el intercambio permitiendo a las sociedades especializarse y prosperar.');
        setTimeout(() => window.win(503, 55), 700);
      };
      document.getElementById('btn-mus-mon2').onclick = () => window.handleIncorrect('Al contrario: el trueque era mucho más complicado.');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Sostenibilidad y Economía: Comprar una botella de acero reutilizable por $30 que dura 5 años vs comprar 400 botellas plásticas desechables de $2 ($800 y kilos de basura).';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('CONSUMO SOSTENIBLE · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.earth}</div>
            <div class="w1-showcase-caption">REUTILIZABLE ($30) vs. DESECHABLES ($800)</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-mus-sust">
              <span class="w1-choice-title">La botella reutilizable ahorra $770 y evita contaminación</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-mus-plas">
              <span class="w1-choice-title">Comprar plástico de un solo uso todos los días</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-mus-sust').onclick = () => {
        window.showFeedback('success', '¡Consumo inteligente y ecológico! Lo reutilizable cuida tanto tu dinero como el planeta.');
        setTimeout(() => window.win(503, 65), 700);
      };
      document.getElementById('btn-mus-plas').onclick = () => window.handleIncorrect('Gastar $800 en basura contamina y arruina tu presupuesto.');
    } else {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Anuncios y Análisis Crítico: Escuchas un anuncio que dice "¡Si no compras estos tenis de marca de $150 no serás importante!". ¿Qué pensamiento demuestra madurez?'
        : 'Publicidad y Análisis Crítico: Ves un comercial que dice "¡Si no tienes estos tenis de $150 no estarás a la moda!". ¿Qué pensamiento demuestra madurez?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PENSAMIENTO CRÍTICO · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.megaphone}</div>
            <div class="w1-showcase-caption">ANÁLISIS DE PUBLICIDAD</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-mus-crit">
              <span class="w1-choice-title">Es mercadeo para crear una falsa necesidad; mi valor no depende de una marca</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-mus-buy">
              <span class="w1-choice-title">Exigir que me los compren de inmediato endeudando a mi familia</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-mus-crit').onclick = () => {
        window.showFeedback('success', '¡Mente de titán! El pensamiento crítico te hace inmune a las trampas de consumo impulsivo.');
        setTimeout(() => window.win(503, 75), 700);
      };
      document.getElementById('btn-mus-buy').onclick = () => window.handleIncorrect('Ceder a la presión publicitaria compromete la economía del hogar.');
    }
  }

  // --- Centro de Innovación (Fondo Comunitario) ---
  function game504(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Centro de Innovación';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'La escuela quiere crear un Fondo Solidario de Emergencias ante desastres climáticos. ¿Cómo debe organizarse para asegurar su éxito?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('FONDO COMUNITARIO · 1/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.community}</div>
            <div class="w1-showcase-caption">ORGANIZACIÓN SOLIDARIA</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-fon-org1">
              <span class="w1-choice-title">Comité de familias, aportaciones transparentes y libro contable abierto</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-fon-org2">
              <span class="w1-choice-title">Entregar el dinero a una sola persona sin comprobantes ni registros</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-fon-org1').onclick = () => {
        window.showFeedback('success', '¡Transparencia colectiva! La confianza ciudadana es la base de los fondos comunitarios.');
        setTimeout(() => window.win(504, 55), 700);
      };
      document.getElementById('btn-fon-org2').onclick = () => window.handleIncorrect('Sin comprobantes ni comité surgen desconfianzas y desorden.');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Cálculo Comunitario: 80 familias aportan $5 voluntarios al fondo ($400 recaudados). Una tormenta rompe tejas del aula y la reparación cuesta $130. ¿Cuánto fondo queda protegido?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('BALANCE DEL FONDO · 2/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.calc}</div>
            <div class="w1-showcase-caption">$400 RECAUDADOS - $130 REPARACIÓN</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-fon-c270"><span class="w1-choice-title">$270 restantes</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-fon-c300"><span class="w1-choice-title">$300 restantes</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-fon-c200"><span class="w1-choice-title">$200 restantes</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-fon-c270').onclick = () => {
        window.showFeedback('success', '¡400 - 130 = $270! La escuela resolvió la contingencia y aún conserva $270 de colchón protector.');
        setTimeout(() => window.win(504, 65), 700);
      };
      document.getElementById('btn-fon-c300').onclick = () => window.handleIncorrect('Si quedaron $300 solo se habrían gastado $100. Resta $400 menos los $130 de la reparación ($270).');
      document.getElementById('btn-fon-c200').onclick = () => window.handleIncorrect('Para que quedaran $200 la reparación habría costado $200. Resta $400 menos $130 ($270).');
    } else {
      document.getElementById('game-instructions').innerText = '¿En qué casos se debe utilizar el Fondo Solidario Escolar?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('ÉTICA DEL FONDO · 3/3')}
          <div class="w1-showcase-pedestal">
            <div class="w1-svg-hero">${W5_SVG.bank}</div>
            <div class="w1-showcase-caption">USO RESPONSABLE DEL FONDO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-fon-urg">
              <span class="w1-choice-title">Solo en emergencias reales e imprevistos urgentes para los alumnos</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-fon-party">
              <span class="w1-choice-title">Para comprar golosinas y fiestas privadas del comité</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-fon-urg').onclick = () => {
        window.showFeedback('success', '¡Ética impecable! Los fondos de reserva tienen una misión sagrada de seguridad.');
        setTimeout(() => window.win(504, 75), 700);
      };
      document.getElementById('btn-fon-party').onclick = () => window.handleIncorrect('Desviar fondos comunitarios es corrupción. El fondo es para emergencias.');
    }
  }

  // --- Plaza de los Grandes Proyectos (Presupuesto de $600) ---
  function game505(area) {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = isRural ? 'Gran Presupuesto de la Feria Comunitaria Escolar' : 'Gran Presupuesto de la Feria de Ciencias';
    document.getElementById('game-instructions').innerText = isRural
      ? 'La Licenciada María Paula te encomienda coordinar el presupuesto de $600 de la Gran Feria Comunitaria Escolar. Ajusta los 4 rubros a sus montos óptimos hasta llegar exactamente a $600.'
      : 'La Licenciada María Paula te encomienda coordinar el presupuesto de $600 de la Gran Feria de Ciencias. Ajusta los 4 rubros a sus montos óptimos hasta llegar exactamente a $600.';
    applyCleanHost(area);

    let alloc = { mat: 0, prem: 0, ref: 0, cont: 0 };
    const target = { mat: 240, prem: 120, ref: 140, cont: 100 };

    function renderProjectUI() {
      const current = alloc.mat + alloc.prem + alloc.ref + alloc.cont;
      const left = 600 - current;
      const pct = Math.min(100, Math.round((current / 600) * 100));

      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('GRAN PROYECTO · PRESUPUESTO $600')}
          <div class="w25-hud-strip">
            <div class="w25-hud-cell"><small>Presupuesto Total</small><strong>$600</strong></div>
            <div class="w25-hud-cell"><small>Asignado</small><strong style="color:#ea580c;">$${current}</strong></div>
            <div class="w25-hud-cell"><small>Disponible</small><strong style="color:${left === 0 ? '#16a34a' : (left < 0 ? '#dc2626' : '#0284c7')};">$${left}</strong></div>
          </div>
          <div class="w25-progress-track" style="margin-bottom:12px;"><div class="w25-progress-fill" style="width:${pct}%;"></div></div>

          <div class="w25-counter-grid">
            <div class="w25-counter-card ${alloc.mat === target.mat ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">${isRural ? '🌱' : '🔬'}</div>
              <h4>${isRural ? 'Semillas y Talleres' : 'Materiales Científicos'}</h4>
              <small style="color:var(--text-muted);">$240 sugerido</small>
              <div class="w25-counter-val">$${alloc.mat}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-m">- $20</button>
                <button class="w25-mini-btn" type="button" id="b-add-m">+ $20</button>
              </div>
            </div>
            <div class="w25-counter-card ${alloc.prem === target.prem ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">🏅</div>
              <h4>${isRural ? 'Premios y Reconocimientos' : 'Premios y Diplomas'}</h4>
              <small style="color:var(--text-muted);">$120 sugerido</small>
              <div class="w25-counter-val">$${alloc.prem}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-p">- $20</button>
                <button class="w25-mini-btn" type="button" id="b-add-p">+ $20</button>
              </div>
            </div>
            <div class="w25-counter-card ${alloc.ref === target.ref ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">🍎</div>
              <h4>${isRural ? 'Alimentos y Aguas Frescas' : 'Refrigerios Saludables'}</h4>
              <small style="color:var(--text-muted);">$140 sugerido</small>
              <div class="w25-counter-val">$${alloc.ref}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-f">- $20</button>
                <button class="w25-mini-btn" type="button" id="b-add-f">+ $20</button>
              </div>
            </div>
            <div class="w25-counter-card ${alloc.cont === target.cont ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">🛡️</div>
              <h4>${isRural ? 'Fondo de Imprevistos' : 'Fondo de Contingencias'}</h4>
              <small style="color:var(--text-muted);">$100 sugerido</small>
              <div class="w25-counter-val">$${alloc.cont}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-c">- $20</button>
                <button class="w25-mini-btn" type="button" id="b-add-c">+ $20</button>
              </div>
            </div>
          </div>

          <div class="w25-cta-row">
            <button class="w25-cta-btn" type="button" id="btn-validate-project">Aprobar Presupuesto de la Feria 🏛️</button>
          </div>
        </div>
      `;

      function mod(cat, delta) {
        if (delta > 0 && left < delta) return;
        if (alloc[cat] + delta < 0) return;
        alloc[cat] += delta;
        if (window.playTone) window.playTone(700, 50);
        renderProjectUI();
      }

      document.getElementById('b-add-m').onclick = () => mod('mat', 20);
      document.getElementById('b-sub-m').onclick = () => mod('mat', -20);
      document.getElementById('b-add-p').onclick = () => mod('prem', 20);
      document.getElementById('b-sub-p').onclick = () => mod('prem', -20);
      document.getElementById('b-add-f').onclick = () => mod('ref', 20);
      document.getElementById('b-sub-f').onclick = () => mod('ref', -20);
      document.getElementById('b-add-c').onclick = () => mod('cont', 20);
      document.getElementById('b-sub-c').onclick = () => mod('cont', -20);

      document.getElementById('btn-validate-project').onclick = () => {
        const total = alloc.mat + alloc.prem + alloc.ref + alloc.cont;
        if (total < 600) {
          window.handleIncorrect(`Aún quedan $${600 - total} sin asignar. En un proyecto de gran escala cada centavo debe estar planeado.`);
          return;
        }
        if (alloc.mat !== target.mat || alloc.prem !== target.prem || alloc.ref !== target.ref || alloc.cont !== target.cont) {
          window.handleIncorrect(isRural
            ? 'Alinea las sumas con los montos sugeridos: Semillas y Talleres $240, Premios $120, Alimentos $140, Imprevistos $100.'
            : 'Alinea las sumas con los montos sugeridos: Materiales $240, Premios $120, Refrigerios $140, Contingencias $100.');
          return;
        }

        window.showFeedback('success', isRural
          ? '¡Coordinación perfecta! 240 + 120 + 140 + 100 = $600 exactos. ¡La Licenciada María Paula aprueba la Gran Feria Comunitaria Escolar!'
          : '¡Coordinación perfecta! 240 + 120 + 140 + 100 = $600 exactos. ¡La Licenciada María Paula aprueba la Gran Feria de Ciencias!');
        setTimeout(() => window.win(505, 100), 800);
      };
    }

    renderProjectUI();
  }

  // --- Academia Financiera (Mini Examen Final del Mundo 5 y Calificación Global de Titán) ---
  function game506(area) {
    if (window.AF && typeof window.AF.runWorldFinalExam === 'function') {
      window.AF.runWorldFinalExam(5, 506, 300, area);
      return;
    }
    document.getElementById('game-title').innerText = 'Academia Financiera — Graduación de Titán';
    document.getElementById('game-instructions').innerText = 'La Licenciada María Paula y todos los mentores del mundo te reciben en el estrado supremo. Responde los 4 pilares de sabiduría financiera para obtener el Gran Título de Titán Financiero.';
    applyCleanHost(area);

    let qIndex = 0;
    const questions = [
      {
        q: 'Pilar 1 (Prioridades): ¿Cuál es el hábito que te garantiza jamás caer en deudas dañinas?',
        options: [
          'Vivir siempre dentro de tus posibilidades y diferenciar necesidades de deseos',
          (window.AF.isRuralMode && window.AF.isRuralMode()) ? 'Pedir dinero prestado con intereses altos para comprar lujos' : 'Pedir tarjetas de crédito para comprar lujos',
          'Gastar todo el dinero apenas llega a tus manos'
        ],
        correct: 0,
        explanation: '¡Exacto! El autocontrol y vivir por debajo de tus ingresos es el cimiento de la tranquilidad.'
      },
      {
        q: 'Pilar 2 (Ahorro): ¿Cuál es el orden sagrado para acumular riqueza y seguridad?',
        options: [
          'Pagar primero tu ahorro a la alcancía antes de hacer cualquier gasto (50/30/20)',
          'Gastar en todo lo que se te antoje y ahorrar si milagrosamente sobra algo',
          'Nunca ahorrar porque el futuro no importa'
        ],
        correct: 0,
        explanation: '¡Brillante! Págate a ti mismo primero y tu alcancía jamás estará vacía.'
      },
      {
        q: 'Pilar 3 (Emprendimiento): ¿Cómo se calcula la verdadera Ganancia Neta de un negocio?',
        options: [
          'Restando los costos totales de producción al total de ingresos cobrados por las ventas',
          'Contando todo el dinero que entró a la caja sin pagar materiales',
          'Multiplicando los precios por 10'
        ],
        correct: 0,
        explanation: '¡Correcto! Ganancia = Ingresos - Costos. Sin este cálculo ningún negocio sobrevive.'
      },
      {
        q: 'Pilar 4 (Futuro): ¿Cuál es la mayor y más rentable inversión que puedes hacer en tu vida?',
        options: [
          'Invertir en tu educación, conocimientos, valores y salud personal',
          'Comprar billetes de lotería esperando suerte',
          'Gastar en cosas de moda para impresionar a desconocidos'
        ],
        correct: 0,
        explanation: '¡Sabiduría suprema! Tus conocimientos y tu carácter son el mayor patrimonio que jamás tendrás.'
      }
    ];

    function renderExam() {
      if (qIndex < questions.length) {
        const item = questions[qIndex];
        const rawOpts = item.options.map((text, idx) => ({ text, isCorrect: idx === item.correct }));
        const shuffledOpts = window.AF && window.AF.shuffleArray
          ? window.AF.shuffleArray(rawOpts)
          : rawOpts.sort(() => Math.random() - 0.5);

        area.innerHTML = `
          <div class="w1-studio-shell">
            ${mentorHeader(`GRADUACIÓN DE TITÁN · ${qIndex + 1}/4`)}
            <div class="w1-showcase-pedestal">
              <div class="w1-showcase-caption">${item.q}</div>
            </div>
            <div class="w1-choice-grid options-row" data-no-shuffle="true" style="grid-template-columns:1fr;">
              ${shuffledOpts.map((optObj, i) => `
                <button class="w1-choice-card ${i % 2 === 0 ? 'is-need' : 'is-want'}" type="button" id="btn-ans-${i}">
                  <span class="w1-choice-title">${optObj.text}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;

        shuffledOpts.forEach((optObj, i) => {
          document.getElementById(`btn-ans-${i}`).onclick = () => {
            if (optObj.isCorrect) {
              window.showFeedback('success', item.explanation);
              qIndex++;
              setTimeout(renderExam, 2600);
            } else {
              window.handleIncorrect('Reflexiona con calma sobre los pilares financieros: priorizar necesidades, ahorrar primero, restar costos a los ingresos e invertir en tu educación.');
            }
          };
        });
      } else {
        area.innerHTML = `
          <div class="w1-studio-shell">
            ${mentorHeader('GRADUACIÓN COMPLETADA')}
            <div class="w1-showcase-pedestal">
              <img src="assets/locations/m5-6-academia.svg" alt="Academia Financiera" class="w25-scene-img">
              <div class="w1-showcase-caption">¡TITÁN FINANCIERO SUPREMO!</div>
              <div class="w1-showcase-sub">Has conquistado los 5 mundos y demostrado maestría financiera integral.</div>
            </div>
            <div class="w25-cta-row">
              <button class="w25-cta-btn pulse-anim" type="button" id="btn-claim-titan">Reclamar Título y Diploma de Titán 📜</button>
            </div>
          </div>
        `;

        document.getElementById('btn-claim-titan').onclick = () => {
          if (window.playTone) {
            window.playTone(523.25, 150);
            setTimeout(() => window.playTone(659.25, 150), 160);
            setTimeout(() => window.playTone(783.99, 150), 320);
            setTimeout(() => window.playTone(1046.50, 400), 480);
          }
          window.win(506, 300);
        };
      }
    }

    renderExam();
  }

  const world5Games = {
    501: game501,
    502: game502,
    503: game503,
    504: game504,
    505: game505,
    506: game506
  };

  window.AF.games[5] = world5Games;
  Object.keys(world5Games).forEach(k => {
    window['game' + k] = world5Games[k];
  });
})();
