/**
 * ==============================================================================
 * AVENTURA FINANCIERA — JUEGOS DEL MUNDO 3: CIUDAD DEL AHORRO (NIVELES 301-306)
 * ==============================================================================
 * Acabado visual 3D Celeste & Naranja nivel estudio con Don Mateo.
 * Temática: Metas a corto/mediano/largo plazo, ahorro previo, sobres 50/30/20,
 * fondo de emergencia y presupuesto familiar de $400 (100% Modo Rural).
 */

window.AF = window.AF || {};
window.AF.games = window.AF.games || {};

(function() {
  function applyCleanHost(area) {
    if (area) area.classList.add('w1-clean-host');
    const scr = document.getElementById('screen-game');
    if (scr) scr.classList.add('w1-clean-screen');
  }

  function mentorHeader(stageLabel) {
    return `
      <div class="w25-mentor-bar">
        <span class="w25-mentor-chip">
          <img src="assets/characters/mateo-banker.svg" alt="Don Mateo">
          <span>Don Mateo · Ciudad del Ahorro</span>
        </span>
        <span class="w1-tag-pill">${stageLabel}</span>
      </div>
    `;
  }

  // --- Banco de las Metas (Plazos de las Metas) ---
  function game301(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Banco de las Metas';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Don Mateo te pregunta: "Comprar un juego de reglas y lápices para la escuela de la próxima semana". ¿Qué tipo de meta financiera es?'
        : 'Don Mateo te pregunta: "Comprar un juego de compás para la clase de geometría de la próxima semana". ¿Qué tipo de meta financiera es?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PLAZO DE METAS · 1/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-301-corto.svg" alt="Meta próxima semana" class="w25-scene-img">
            <div class="w1-showcase-caption">EN 7 DÍAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m301-c"><span class="w1-choice-title">⚡ Meta a Corto Plazo</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-m301-l"><span class="w1-choice-title">⏳ Meta a Largo Plazo</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-m301-c').onclick = () => {
        window.showFeedback('success', '¡Correcto! Una meta a corto plazo se resuelve en pocos días o semanas.');
        setTimeout(() => window.win(301, 40), 700);
      };
      document.getElementById('btn-m301-l').onclick = () => {
        window.handleIncorrect('La clase es la próxima semana, no en varios años. Cuando el objetivo está a pocos días es una meta a corto plazo.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = '"Reunir $180 para una bicicleta resistente durante las próximas 18 semanas ($10 semanales)". ¿Qué tipo de meta representa?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PLAZO DE METAS · 2/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-301-mediano.svg" alt="Meta bicicleta 18 semanas" class="w25-scene-img">
            <div class="w1-showcase-caption">BICICLETA · 18 SEMANAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m301-m"><span class="w1-choice-title">🚲 Meta a Mediano Plazo</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-m301-im"><span class="w1-choice-title">⚡ Meta Inmediata (1 día)</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-m301-m').onclick = () => {
        window.showFeedback('success', '¡Exacto! Las metas a mediano plazo requieren meses de ahorro disciplinado.');
        setTimeout(() => window.win(301, 50), 700);
      };
      document.getElementById('btn-m301-im').onclick = () => {
        window.handleIncorrect('18 semanas son más de 4 meses de constancia. Como toma varios meses reunir el dinero, es una meta a mediano plazo.');
      };
    } else {
      document.getElementById('game-instructions').innerText = isRural
        ? '"Crear un fondo de ahorro para tus estudios de preparatoria, universidad o un negocio familiar en tu comunidad". ¿Qué tipo de meta es?'
        : '"Crear un fondo de estudio para la carrera universitaria o un proyecto de vida futuro". ¿Qué tipo de meta es?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PLAZO DE METAS · 3/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-301-largo.svg" alt="Estudios futuros" class="w25-scene-img">
            <div class="w1-showcase-caption">PROYECTO DE VIDA</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m301-lp"><span class="w1-choice-title">🏛️ Meta a Largo Plazo</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-m301-cp"><span class="w1-choice-title">⚡ Meta a Corto Plazo</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-m301-lp').onclick = () => {
        window.showFeedback('success', '¡Extraordinario! Las metas a largo plazo forjan el futuro con paciencia y visión.');
        setTimeout(() => window.win(301, 60), 700);
      };
      document.getElementById('btn-m301-cp').onclick = () => {
        window.handleIncorrect('Una carrera profesional o proyecto de vida toma varios años de preparación, por lo que es una meta a largo plazo.');
      };
    }
  }

  // --- Plaza del Ahorro (Págate a Ti Mismo Primero) ---
  function game302(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Plaza del Ahorro';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'Regla de Oro de Don Mateo: Al recibir tus ingresos o asignación semanal, ¿cuál es el paso número 1?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PÁGATE PRIMERO · 1/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-302-alcancia.svg" alt="Alcancía prioritaria" class="w25-scene-img">
            <div class="w1-showcase-caption">REGLA DE ORO DEL AHORRO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-m302-p1">
              <span class="w1-choice-title">🪙 Apartar primero tu ahorro antes de gastar</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-m302-p2">
              <span class="w1-choice-title">🛍️ Gastar primero y ahorrar solo si sobra algo</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-m302-p1').onclick = () => {
        window.showFeedback('success', '¡Principio fundamental! Págate a ti mismo primero. Si esperas al final, casi nunca sobra nada.');
        setTimeout(() => window.win(302, 40), 700);
      };
      document.getElementById('btn-m302-p2').onclick = () => {
        window.handleIncorrect('Si gastas primero, el dinero se evapora en gustos menores y al final de la semana ya no queda nada para ahorrar.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Simulación de Ingreso: Has recibido $80. Pulsa el botón para apartar tus $20 de ahorro prioritario antes de habilitar gastos.';
      let saved = false;
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('BLINDA TU AHORRO · 2/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-2-plaza.svg" alt="Plaza del Ahorro" class="w25-scene-img">
            <div class="w1-showcase-caption" id="save-status-msg">INGRESO DISPONIBLE: $80</div>
          </div>
          <div class="w25-cta-row">
            <button class="w25-cta-btn" type="button" id="btn-pig-lock">🔒 Depositar $20 de Ahorro Prioritario</button>
            <button class="w25-cta-btn is-sky" type="button" id="btn-spend-exp" disabled>Proceder con Gastos Planeados ($60) ✅</button>
          </div>
        </div>
      `;

      document.getElementById('btn-pig-lock').onclick = () => {
        saved = true;
        if (window.playCoinSound) window.playCoinSound();
        document.getElementById('save-status-msg').innerText = '¡$20 A SALVO EN TU ALCANCÍA! ($60 LISTOS)';
        document.getElementById('btn-pig-lock').disabled = true;
        document.getElementById('btn-spend-exp').disabled = false;
      };

      document.getElementById('btn-spend-exp').onclick = () => {
        if (!saved) return;
        window.showFeedback('success', '¡Excelente disciplina! Has protegido el 25% de tu ingreso antes de cualquier gasto.');
        setTimeout(() => window.win(302, 50), 700);
      };
    } else {
      document.getElementById('game-instructions').innerText = '¿Qué son los "gastos hormiga" y por qué son el mayor enemigo del ahorro?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('GASTOS HORMIGA · 3/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-302-hormiga.svg" alt="Gastos Hormiga" class="w25-scene-img">
            <div class="w1-showcase-caption">DETECTOR DE FUGAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-ant-1">
              <span class="w1-choice-title">Pequeños gastos diarios innecesarios que al sumarse vacían el bolsillo</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-ant-2">
              <span class="w1-choice-title">Gastos obligatorios grandes como pagar la vivienda familiar</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-ant-1').onclick = () => {
        window.showFeedback('success', '¡Exacto! $5 diarios en golosinas son $150 al mes que podrían ser tu meta de estudio.');
        setTimeout(() => window.win(302, 60), 700);
      };
      document.getElementById('btn-ant-2').onclick = () => {
        window.handleIncorrect('La vivienda o alimentos son gastos mayores esenciales. Los gastos hormiga son compras pequeñas pero repetidas todos los días.');
      };
    }
  }

  // --- Torre del Presupuesto (Regla 50/30/20) ---
  function game303(area) {
    const sublevel = window.currentSublevel || 1;
    document.getElementById('game-title').innerText = 'Torre del Presupuesto';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'La regla de sobres 50/30/20: Si el ingreso total es de $200, ¿cuánto dinero corresponde al 50% destinado a Necesidades Vitales?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('SOBRES 50/30/20 · 1/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-303-sobres.svg" alt="Sobres 50/30/20" class="w25-scene-img">
            <div class="w1-showcase-caption">50% DE $200 = ?</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-env-1"><span class="w1-choice-title">$100</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-env-2"><span class="w1-choice-title">$50</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-env-3"><span class="w1-choice-title">$150</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-env-1').onclick = () => {
        window.showFeedback('success', '¡Exacto! El 50% ($100) garantiza que tu familia coma bien y tenga salud.');
        setTimeout(() => window.win(303, 40), 700);
      };
      document.getElementById('btn-env-2').onclick = () => window.handleIncorrect('$50 sería solo la cuarta parte (25%). El 50% es la mitad exacta de $200, es decir, $100.');
      document.getElementById('btn-env-3').onclick = () => window.handleIncorrect('$150 sería el 75% del dinero. Divide $200 entre 2 para hallar el 50% ($100).');
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'En el mismo ingreso de $200: ¿Cuánto corresponde al sobre del 20% para Ahorro del Futuro?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('SOBRES 50/30/20 · 2/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-3-torre.svg" alt="Torre del Presupuesto" class="w25-scene-img">
            <div class="w1-showcase-caption">20% DE $200 = ?</div>
          </div>
          <div class="w25-choice-grid-3 options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-env-20a"><span class="w1-choice-title">$40</span></button>
            <button class="w1-choice-card is-want" type="button" id="btn-env-20b"><span class="w1-choice-title">$20</span></button>
            <button class="w1-choice-card is-need" type="button" id="btn-env-20c"><span class="w1-choice-title">$60</span></button>
          </div>
        </div>
      `;
      document.getElementById('btn-env-20a').onclick = () => {
        window.showFeedback('success', '¡Cálculo impecable! $40 cada semana acumulan $160 de ahorro al mes.');
        setTimeout(() => window.win(303, 50), 700);
      };
      document.getElementById('btn-env-20b').onclick = () => window.handleIncorrect('$20 de $200 es solo el 10%. Como tu ingreso es el doble de 100, el 20% es $40.');
      document.getElementById('btn-env-20c').onclick = () => window.handleIncorrect('$60 corresponde al sobre del 30% para gustos. El 20% de $200 es $40.');
    } else {
      const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
      document.getElementById('game-instructions').innerText = 'Clasificador Interactivo de Sobres 50/30/20: Tienes $200. Deposita cada partida en su sobre correspondiente hasta llenar los 3 sobres con exactitud.';

      const itemsToSort = [
        { id: 'nec1', label: '🍎 Alimentos, Agua y Transporte Escolar', amount: 100, target: 'nec', hint: 'Los alimentos, el agua y el transporte son indispensables para vivir (Sobre 50% Necesidades).' },
        {
          id: 'gus1',
          label: isRural ? '🎡 Paseo a la Feria del Pueblo y Juegos en Familia' : '🎬 Cine y Juego de Mesa Familiar',
          amount: 60,
          target: 'gus',
          hint: isRural
            ? 'El paseo a la feria y los juegos en familia son entretenimiento recreativo planeado (Sobre 30% Gustos).'
            : 'El cine y los juegos son entretenimiento recreativo planeado (Sobre 30% Gustos).'
        },
        { id: 'aho1', label: '🐷 Fondo para Metas y Emergencias', amount: 40, target: 'aho', hint: 'El dinero reservado para el futuro y urgencias va directo al Sobre 20% Ahorro.' }
      ];
      let currentIdx = 0;
      const envTotals = { nec: 0, gus: 0, aho: 0 };

      function renderEnvelopeSorter() {
        const curItem = itemsToSort[currentIdx];
        area.innerHTML = `
          <div class="w1-studio-shell">
            ${mentorHeader('CLASIFICADOR DE SOBRES · 3/3')}
            <div class="w25-counter-grid">
              <div class="w25-counter-card ${envTotals.nec >= 100 ? 'is-active' : ''}">
                <h4>✉️ 50% Necesidades</h4>
                <div class="w25-counter-val" style="color:#0284c7;">$${envTotals.nec} / $100</div>
                <div class="w25-progress-track"><div class="w25-progress-fill" style="width:${Math.min(100, (envTotals.nec / 100) * 100)}%;"></div></div>
              </div>
              <div class="w25-counter-card ${envTotals.gus >= 60 ? 'is-active' : ''}">
                <h4>✉️ 30% Gustos</h4>
                <div class="w25-counter-val">$${envTotals.gus} / $60</div>
                <div class="w25-progress-track"><div class="w25-progress-fill" style="width:${Math.min(100, (envTotals.gus / 60) * 100)}%;"></div></div>
              </div>
              <div class="w25-counter-card ${envTotals.aho >= 40 ? 'is-active' : ''}">
                <h4>✉️ 20% Ahorro</h4>
                <div class="w25-counter-val" style="color:#16a34a;">$${envTotals.aho} / $40</div>
                <div class="w25-progress-track"><div class="w25-progress-fill" style="width:${Math.min(100, (envTotals.aho / 40) * 100)}%;"></div></div>
              </div>
            </div>

            ${curItem ? `
              <div class="w1-showcase-pedestal">
                <span class="w1-tag-pill is-gold">Partida ${currentIdx + 1} de ${itemsToSort.length} · $${curItem.amount}</span>
                <div class="w1-showcase-caption" style="margin-top:10px;">${curItem.label}</div>
              </div>
              <div class="w25-choice-grid-3 options-row">
                <button class="w1-choice-card is-need" type="button" data-env="nec"><span class="w1-choice-title">Sobre 50% Necesidades</span></button>
                <button class="w1-choice-card is-want" type="button" data-env="gus"><span class="w1-choice-title">Sobre 30% Gustos</span></button>
                <button class="w1-choice-card is-need" type="button" data-env="aho"><span class="w1-choice-title">Sobre 20% Ahorro</span></button>
              </div>
            ` : ''}
          </div>
        `;

        if (curItem) {
          area.querySelectorAll('button[data-env]').forEach(btn => {
            btn.onclick = () => {
              const chosen = btn.dataset.env;
              if (chosen === curItem.target) {
                envTotals[chosen] += curItem.amount;
                currentIdx++;
                if (window.playCoinSound) window.playCoinSound();
                if (currentIdx >= itemsToSort.length) {
                  renderEnvelopeSorter();
                  window.showFeedback('success', '¡Sobres 50/30/20 completados ($100 + $60 + $40 = $200)! Has clasificado cada moneda como un verdadero planificador.');
                  setTimeout(() => window.win(303, 60), 700);
                } else {
                  renderEnvelopeSorter();
                }
              } else {
                window.handleIncorrect(curItem.hint);
              }
            };
          });
          if (window.AF && window.AF.shuffleOptions) window.AF.shuffleOptions(area);
        }
      }

      renderEnvelopeSorter();
    }
  }

  // --- Casa de las Alcancías (Fondo de Emergencia) ---
  function game304(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Casa de las Alcancías';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = isRural
        ? '¡Imprevisto! Se rompe la llave del agua o una lámina del techo en casa y repararlo cuesta $40 hoy. ¿De dónde debes obtener el dinero?'
        : '¡Imprevisto! Se rompe un tubo de agua potable en casa y el fontanero cobra $40 por arreglarlo hoy. ¿De dónde debes obtener el dinero?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('FONDO DE EMERGENCIA · 1/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-304-emergencia.svg" alt="Fondo de Emergencia" class="w25-scene-img">
            <div class="w1-showcase-caption">REPARACIÓN URGENTE · $40</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-em-f">
              <span class="w1-choice-title">🛡️ De tu Fondo de Reserva para Emergencias</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-em-d">
              <span class="w1-choice-title">${isRural ? '💸 Pedir dinero prestado con intereses altísimos' : '💳 De un préstamo caro con 50% de interés'}</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-em-f').onclick = () => {
        window.showFeedback('success', '¡Para esto sirve el fondo de reserva! Resuelves el problema sin endeudarte ni pagar intereses.');
        setTimeout(() => window.win(304, 40), 700);
      };
      document.getElementById('btn-em-d').onclick = () => {
        window.handleIncorrect('Pedir préstamos con intereses altos hace que termines pagando mucho más. Tu Fondo de Emergencia existe justamente para cubrir urgencias sin endeudarte.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Tu perrito o un animalito de la casa se enferma y su medicina cuesta $35. Si no tuvieras alcancía de reserva, ¿qué sucedería?'
        : 'Tu mascota se enferma y la medicina veterinaria cuesta $35. Si no tuvieras alcancía de reserva, ¿qué sucedería?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('FONDO DE EMERGENCIA · 2/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-4-alcancias.svg" alt="Casa de Alcancías" class="w25-scene-img">
            <div class="w1-showcase-caption">MEDICINA URGENTE · $35</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-em-ang">
              <span class="w1-choice-title">Habría angustia y tendrías que sacrificar comida esencial o endeudarte</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-em-easy">
              <span class="w1-choice-title">Nada importante, el dinero aparece solo</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-em-ang').onclick = () => {
        window.showFeedback('success', '¡Exacto! El fondo de reserva no es un lujo, es tranquilidad y salud para tu familia.');
        setTimeout(() => window.win(304, 50), 700);
      };
      document.getElementById('btn-em-easy').onclick = () => {
        window.handleIncorrect('El dinero no aparece por arte de magia cuando ocurre una urgencia. Por eso prevenimos guardando un fondo de reserva.');
      };
    } else {
      document.getElementById('game-instructions').innerText = isRural
        ? 'Después de usar $40 de tu fondo de emergencia para la reparación de casa, ¿cuál es tu siguiente responsabilidad?'
        : 'Después de usar $40 de tu fondo de emergencia para reparar el tubo, ¿cuál es tu siguiente responsabilidad?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('FONDO DE EMERGENCIA · 3/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-304-emergencia.svg" alt="Reponer Fondo" class="w25-scene-img">
            <div class="w1-showcase-caption">DESPUÉS DE UNA URGENCIA</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-em-re">
              <span class="w1-choice-title">Reabastecer el fondo con los siguientes ahorros hasta completarlo de nuevo</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-em-ig">
              <span class="w1-choice-title">Olvidarse del fondo y dejar la alcancía vacía</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-em-re').onclick = () => {
        window.showFeedback('success', '¡Excelente madurez! El fondo debe rellenarse para estar listo ante el próximo imprevisto.');
        setTimeout(() => window.win(304, 60), 700);
      };
      document.getElementById('btn-em-ig').onclick = () => {
        window.handleIncorrect('Si dejas la alcancía vacía después de una urgencia, quedarás desprotegido si ocurre otro imprevisto más adelante.');
      };
    }
  }

  // --- Parque de los Sueños (Gratificación Postergada) ---
  function game305(area) {
    const sublevel = window.currentSublevel || 1;
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Parque de los Sueños';
    applyCleanHost(area);

    if (sublevel === 1) {
      document.getElementById('game-instructions').innerText = 'El reto de los dulces: Puedes tomar 1 caramelo hoy mismo, o esperar 7 días y recibir una canasta completa de frutas dulces y un libro de cuentos.';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PACIENCIA Y METAS · 1/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-305-suenos.svg" alt="Paciencia" class="w25-scene-img">
            <div class="w1-showcase-caption">HOY vs. EN 7 DÍAS</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-grat-w">
              <span class="w1-choice-title">Esperar 7 días por la canasta de frutas y el libro</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-grat-n">
              <span class="w1-choice-title">Tomar 1 caramelo hoy mismo</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-grat-w').onclick = () => {
        window.showFeedback('success', '¡Has vencido la impulsividad! La paciencia multiplica el valor de las recompensas.');
        setTimeout(() => window.win(305, 45), 700);
      };
      document.getElementById('btn-grat-n').onclick = () => {
        window.handleIncorrect('Comerte 1 caramelo ahora por impaciencia te hace perder una canasta completa y un libro que disfrutarías por mucho tiempo.');
      };
    } else if (sublevel === 2) {
      document.getElementById('game-instructions').innerText = 'Ahorras $15 semanales. ¿Qué meta produce una satisfacción duradera?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PACIENCIA Y METAS · 2/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-5-parque.svg" alt="Parque de los Sueños" class="w25-scene-img">
            <div class="w1-showcase-caption">$15 SEMANALES DE AHORRO</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-tel-1">
              <span class="w1-choice-title">${isRural ? 'Ahorrar 8 semanas ($120) para botas de lluvia y mochila resistente' : 'Ahorrar 8 semanas ($120) para un telescopio duradero'}</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-tel-2">
              <span class="w1-choice-title">Gastar los $15 cada semana en globos que se desinflan en horas</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-tel-1').onclick = () => {
        window.showFeedback('success', '¡Visión de futuro! Los objetos duraderos te acompañan y ayudan por mucho tiempo.');
        setTimeout(() => window.win(305, 55), 700);
      };
      document.getElementById('btn-tel-2').onclick = () => {
        window.handleIncorrect(isRural
          ? 'Los gastos pasajeros que duran pocas horas te dejan sin ahorros y sin tus botas ni tu mochila resistente.'
          : 'Los gastos pasajeros que duran pocas horas te dejan sin ahorros y sin el telescopio que querías.');
      };
    } else {
      document.getElementById('game-instructions').innerText = '¿Qué sensación experimentas cuando alcanzas una gran meta gracias a tu propio esfuerzo y ahorro constante?';
      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('PACIENCIA Y METAS · 3/3')}
          <div class="w1-showcase-pedestal">
            <img src="assets/locations/m3-305-suenos.svg" alt="Logro de Metas" class="w25-scene-img">
            <div class="w1-showcase-caption">META ALCANZADA</div>
          </div>
          <div class="w1-choice-grid options-row">
            <button class="w1-choice-card is-need" type="button" id="btn-pride-1">
              <span class="w1-choice-title">Orgullo propio, confianza e independencia</span>
            </button>
            <button class="w1-choice-card is-want" type="button" id="btn-pride-2">
              <span class="w1-choice-title">Ningún beneficio ni aprendizaje</span>
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-pride-1').onclick = () => {
        window.showFeedback('success', '¡Invaluable! El mayor premio del ahorro es saber que eres capaz de forjar tus propios logros.');
        setTimeout(() => window.win(305, 65), 700);
      };
      document.getElementById('btn-pride-2').onclick = () => window.handleIncorrect('¡Al contrario! Cumplir un sueño con tu propio esfuerzo y paciencia te da gran satisfacción y seguridad en ti mismo.');
    }
  }

  // --- Centro de Planificación (Gran Presupuesto Familiar Mensual) ---
  function game306(area) {
    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    document.getElementById('game-title').innerText = 'Centro de Planificación — Presupuesto Familiar';
    document.getElementById('game-instructions').innerText = 'Don Mateo te invita a equilibrar el presupuesto familiar mensual de $400. Distribuye las cantidades correctas en las 4 áreas clave.';
    applyCleanHost(area);

    let alloc = { hogar: 0, alimentacion: 0, educacion: 0, reserva: 0 };
    const target = { hogar: 150, alimentacion: 130, educacion: 60, reserva: 60 };

    function renderBudgetUI() {
      const currentSum = alloc.hogar + alloc.alimentacion + alloc.educacion + alloc.reserva;
      const left = 400 - currentSum;
      const pct = Math.min(100, Math.round((currentSum / 400) * 100));

      area.innerHTML = `
        <div class="w1-studio-shell">
          ${mentorHeader('GRAN DESAFÍO · PRESUPUESTO $400')}
          <div class="w25-hud-strip">
            <div class="w25-hud-cell"><small>Total Mensual</small><strong>$400</strong></div>
            <div class="w25-hud-cell"><small>Asignado</small><strong style="color:#ea580c;">$${currentSum}</strong></div>
            <div class="w25-hud-cell"><small>Disponible</small><strong style="color:${left === 0 ? '#16a34a' : (left < 0 ? '#dc2626' : '#0284c7')};">$${left}</strong></div>
          </div>
          <div class="w25-progress-track" style="margin-bottom:12px;"><div class="w25-progress-fill" style="width:${pct}%;"></div></div>

          <div class="w25-counter-grid">
            <div class="w25-counter-card ${alloc.hogar === target.hogar ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">🏠</div>
              <h4>Vivienda y Servicios</h4>
              <small style="color:var(--text-muted);">${isRural ? 'Casa, agua, luz y gas ($150)' : 'Renta, agua y luz ($150)'}</small>
              <div class="w25-counter-val">$${alloc.hogar}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-h">- $10</button>
                <button class="w25-mini-btn" type="button" id="b-add-h">+ $10</button>
              </div>
            </div>
            <div class="w25-counter-card ${alloc.alimentacion === target.alimentacion ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">🥗</div>
              <h4>Alimentación Sana</h4>
              <small style="color:var(--text-muted);">Canasta familiar ($130)</small>
              <div class="w25-counter-val">$${alloc.alimentacion}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-a">- $10</button>
                <button class="w25-mini-btn" type="button" id="b-add-a">+ $10</button>
              </div>
            </div>
            <div class="w25-counter-card ${alloc.educacion === target.educacion ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">📚</div>
              <h4>Educación y Salud</h4>
              <small style="color:var(--text-muted);">Útiles y medicinas ($60)</small>
              <div class="w25-counter-val">$${alloc.educacion}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-e">- $10</button>
                <button class="w25-mini-btn" type="button" id="b-add-e">+ $10</button>
              </div>
            </div>
            <div class="w25-counter-card ${alloc.reserva === target.reserva ? 'is-active' : ''}">
              <div style="font-size:1.8rem;">🐷</div>
              <h4>Reserva e Imprevistos</h4>
              <small style="color:var(--text-muted);">Alcancía intocable ($60)</small>
              <div class="w25-counter-val">$${alloc.reserva}</div>
              <div class="w25-counter-btns">
                <button class="w25-mini-btn is-orange" type="button" id="b-sub-r">- $10</button>
                <button class="w25-mini-btn" type="button" id="b-add-r">+ $10</button>
              </div>
            </div>
          </div>

          <div class="w25-cta-row">
            <button class="w25-cta-btn" type="button" id="btn-validate-family-budget">Aprobar Presupuesto Familiar 📋</button>
          </div>
        </div>
      `;

      function modify(cat, delta) {
        if (delta > 0 && left < delta) return;
        if (alloc[cat] + delta < 0) return;
        alloc[cat] += delta;
        if (window.playTone) window.playTone(700, 50);
        renderBudgetUI();
      }

      document.getElementById('b-add-h').onclick = () => modify('hogar', 10);
      document.getElementById('b-sub-h').onclick = () => modify('hogar', -10);
      document.getElementById('b-add-a').onclick = () => modify('alimentacion', 10);
      document.getElementById('b-sub-a').onclick = () => modify('alimentacion', -10);
      document.getElementById('b-add-e').onclick = () => modify('educacion', 10);
      document.getElementById('b-sub-e').onclick = () => modify('educacion', -10);
      document.getElementById('b-add-r').onclick = () => modify('reserva', 10);
      document.getElementById('b-sub-r').onclick = () => modify('reserva', -10);

      document.getElementById('btn-validate-family-budget').onclick = () => {
        const total = alloc.hogar + alloc.alimentacion + alloc.educacion + alloc.reserva;
        if (total < 400) {
          window.handleIncorrect(`Aún quedan $${400 - total} sin asignar. En un presupuesto integral todo ingreso debe tener destino planeado.`);
          return;
        }
        if (alloc.hogar !== target.hogar || alloc.alimentacion !== target.alimentacion || alloc.educacion !== target.educacion || alloc.reserva !== target.reserva) {
          window.handleIncorrect('Revisa los montos sugeridos por Don Mateo: Hogar $150, Alimentos $130, Educación $60, Reserva $60.');
          return;
        }

        window.showFeedback('success', '¡Presupuesto Familiar impecable! 150 + 130 + 60 + 60 = $400 exactos. ¡Ahora supera el Mini Examen de Don Mateo para obtener tu Diploma!');
        setTimeout(() => {
          if (window.AF && typeof window.AF.runWorldFinalExam === 'function') {
            window.AF.runWorldFinalExam(3, 306, 220, area);
          } else {
            window.win(306, 220);
          }
        }, 3000);
      };
    }

    renderBudgetUI();
  }

  const world3Games = {
    301: game301,
    302: game302,
    303: game303,
    304: game304,
    305: game305,
    306: game306
  };

  window.AF.games[3] = world3Games;
  Object.keys(world3Games).forEach(k => {
    window['game' + k] = world3Games[k];
  });
})();
