/**
 * ==============================================================================
 * AVENTURA FINANCIERA — CHARACTERS (PERSONAJES, DIÁLOGOS Y HABITANTES DEL MUNDO)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const characters = {
    pig: {
      id: 'pig',
      worldId: 1,
      name: 'Pigcoin',
      title: 'Guía del Archipiélago',
      avatar: 'assets/mascots/pig.svg',
      voicePitch: 1.2,
      lore: 'El fiel cerdito alcancía que enseña los fundamentos del ahorro y la diferencia entre lo vital y lo pasajero.',
      welcomeSpeech: '¡Hola! Soy Pigcoin, tu guía en el Archipiélago Original. Aquí aprenderemos a distinguir necesidades vitales de gustos pasajeros y a proteger cada moneda en tu alcancía.',
      tips: [
        '¡Tómate tu tiempo! Recuerda que la salud, la comida y la escuela siempre van antes que cualquier juguete o golosina.',
        'Antes de gastar, revisa cuántas monedas tienes en tu presupuesto para nunca quedar en cero.',
        'Respirar profundo y esperar antes de comprar es el mejor escudo contra los gastos por impulso.'
      ],
      streakQuote: '¡Increíble racha! Tu alcancía brilla gracias a tu disciplina en el Archipiélago.',
      faqs: [
        {
          q: '❓ ¿Cuál es la diferencia entre una necesidad y un deseo?',
          a: '¡Muy fácil! Una NECESIDAD es algo indispensable para vivir sano y estudiar (como comida, agua, medicinas o útiles escolares). Un DESEO es un gusto divertido (como un juguete o dulces) que puede esperar sin que te pase nada malo.'
        },
        {
          q: '❓ ¿Cómo hago para no gastar mis monedas por impulso?',
          a: 'Usa el Truco de la Calma: antes de comprar un antojo, respira profundo, espera 24 horas y pregúntate: "¿De verdad lo necesito hoy o prefiero guardar estas monedas para mi gran meta?".'
        },
        {
          q: '❓ ¿Para qué sirven las mascotas y sus decoraciones?',
          a: '¡Cada mascota y cada accesorio que le pongas (como gorra 🧢, lazo 🎀, lentes 👓, mochila 🎒 o aura ✨) te da un poder especial! Te regalan monedas extra, más XP y bonificaciones en cada mundo.'
        },
        {
          q: '❓ ¿Cómo consigo los 5 diplomas y la Boleta Final?',
          a: 'En la última isla de cada mundo harás un Mini Examen de 4 preguntas. Al aprobarlo ganas el Diploma de ese mundo, ¡y cuando completes los 5 mundos desbloquearás tu Boleta Oficial de Calificación Final en PDF!'
        }
      ]
    },
    clara: {
      id: 'clara',
      worldId: 2,
      name: 'Doña Clara',
      title: 'Comerciante Sabia de la Isla',
      avatar: 'assets/characters/clara-merchant.svg',
      voicePitch: 1.0,
      lore: 'Experta en comparar ofertas reales, calcular precios unitarios por kilo y resistir compras por impulso en el Gran Mercado.',
      welcomeSpeech: '¡Bienvenido a la Isla del Comercio! Soy Doña Clara. En mis mercados aprenderás a dividir el precio entre los kilos para hallar el verdadero ahorro y a calcular tu cambio exacto.',
      tips: [
        'Divide siempre el precio total entre los kilos o litros: así descubrirás cuál paquete conviene de verdad.',
        'No te dejes engañar por carteles rojos: el 50% de descuento siempre debe ser la mitad exacta del precio.',
        'Resta el precio del producto al billete entregado para comprobar tu cambio en la caja registradora.'
      ],
      streakQuote: '¡Qué ojo de comerciante! Nadie puede engañarte con ofertas falsas en el mercado.',
      faqs: [
        {
          q: '❓ ¿Cómo sé cuál paquete es más barato por kilo?',
          a: '¡Divide el precio total entre los kilos! Por ejemplo, si un costal de 2 kilos de frijoles cuesta $80, divides 80 ÷ 2 = $40 por kilo. Así puedes compararlo contra una bolsa de 1 kilo.'
        },
        {
          q: '❓ ¿Cómo calculo rápido el 50% de descuento?',
          a: 'El 50% siempre es la MITAD EXACTA del precio original. Solo divide el precio entre 2: si una mochila cuesta $100 con 50% de descuento, debes pagar $50.'
        },
        {
          q: '❓ ¿Cómo reviso que me den bien mi cambio en la caja?',
          a: 'Resta el precio del producto al billete que entregaste: Cambio = Billete entregado - Precio. Si pagas algo de $65 con un billete de $100, te deben devolver $35.'
        },
        {
          q: '❓ ¿Por qué es tan importante llevar lista de compras?',
          a: 'Porque en las tiendas ponen dulces y juguetes brillantes en los pasillos para distraerte. Si llevas tu lista escrita desde casa, compras solo lo planeado y cuidas tu bolsillo.'
        }
      ]
    },
    mateo: {
      id: 'mateo',
      worldId: 3,
      name: 'Don Mateo',
      title: 'Banquero de las Metas',
      avatar: 'assets/characters/mateo-banker.svg',
      voicePitch: 0.85,
      lore: 'Administrador honorable de la Ciudad del Ahorro. Enseña a presupuestar en sobres (50/30/20) y a prepararse para gastos inesperados.',
      welcomeSpeech: '¡Es un honor recibirte en la Ciudad del Ahorro! Soy Don Mateo. Juntos dominaremos la regla de los tres sobres (50/30/20) y construiremos un Fondo de Emergencia indestructible.',
      tips: [
        'Regla de oro del banquero: ¡Págate a ti mismo primero! Aparta tu 20% de ahorro apenas recibas un ingreso.',
        'En la regla 50/30/20: la mitad (50%) cubre necesidades, 30% gustos planeados y 20% va directo al ahorro.',
        'El Fondo de Emergencia es tu escudo familiar para no pedir préstamos caros cuando ocurre un imprevisto.'
      ],
      streakQuote: '¡Racha de gran planificador! Con esa constancia cualquier meta a largo plazo será tuya.',
      faqs: [
        {
          q: '❓ ¿Qué significa la regla de los sobres 50/30/20?',
          a: 'Es el método más famoso para organizar tu dinero en 3 sobres: 50% (la mitad) para Necesidades vitales, 30% para Gustos y diversión, y 20% directo a tu Ahorro intocable.'
        },
        {
          q: '❓ ¿Qué quiere decir "Págate a ti mismo primero"?',
          a: 'Significa que apenas recibas tu domingo o ingreso, el paso número 1 es guardar tu 20% en la alcancía ANTES de gastar. Si esperas a ver qué sobra al final, ¡casi nunca sobra nada!'
        },
        {
          q: '❓ ¿Qué son los gastos hormiga y por qué son peligrosos?',
          a: 'Son compras pequeñitas de todos los días (un dulce de $5, un refresco) que parecen no importar, pero al sumarse durante 30 días se comen $150 o más de tus ahorros.'
        },
        {
          q: '❓ ¿Para qué sirve el Fondo de Emergencia?',
          a: 'Es un ahorro especial guardado solo para imprevistos urgentes (como una medicina o reparar una tubería en casa). Evita que tu familia tenga que endeudarse con préstamos caros.'
        }
      ]
    },
    lucas: {
      id: 'lucas',
      worldId: 4,
      name: 'Jorge el Inventor',
      title: 'Joven Emprendedor del Puerto',
      avatar: 'assets/characters/lucas-inventor.svg',
      voicePitch: 1.1,
      lore: 'Creador entusiasta que enseña cómo calcular costos de producción, fijar precios justos y transformar ideas en pequeños negocios.',
      welcomeSpeech: '¡Qué alegría verte en el Puerto de las Oportunidades! Soy Jorge el Inventor. Aquí transformaremos ideas útiles en emprendimientos reales calculando costos y ganancias netas.',
      tips: [
        'Suma todos los materiales para conocer el Costo de Producción. ¡Nunca vendas por debajo de lo que te costó fabricar!',
        'Recuerda: Ganancia Neta = Ingresos por ventas menos Costos de materiales.',
        'Antes de gastar el dinero de la caja, aparta siempre lo necesario para reponer insumos y seguir produciendo.'
      ],
      streakQuote: '¡Mentalidad de inventor brillante! Tus cálculos de costos y ganancias son impecables.',
      faqs: [
        {
          q: '❓ ¿Qué es el Costo de Producción de un invento?',
          a: 'Es la suma de todo lo que gastas en materiales para fabricar tu producto. Por ejemplo: si hacer una libreta lleva $3 de cartón + $4 de hojas + $3 de espiral, tu costo de producción es $10.'
        },
        {
          q: '❓ ¿Cómo sé a qué precio debo vender mi producto?',
          a: 'Tu precio de venta siempre debe ser MAYOR que tu costo de producción para generar ganancia, pero justo para tus clientes. Si te costó $10 fabricarlo y lo vendes a $16, ganas $6 por unidad.'
        },
        {
          q: '❓ ¿Todo el dinero que entra en la caja es ganancia?',
          a: '¡No! Ese es el error más común. Al dinero cobrado por las ventas (Ingresos) primero debes restarle lo que gastaste en materiales (Costos). Lo que queda libre es tu Ganancia Neta.'
        },
        {
          q: '❓ ¿Qué pasa si me gasto todo el dinero de las ventas hoy?',
          a: 'Si te gastas todo sin apartar el dinero de los materiales, mañana no tendrás limones, vasos ni insumos para volver a producir y tu negocio cerrará.'
        }
      ]
    },
    sofia: {
      id: 'sofia',
      worldId: 5,
      name: 'Licenciada María Paula',
      title: 'Estratega Financiera de la Metrópolis',
      avatar: 'assets/characters/sofia-architect.svg',
      voicePitch: 1.05,
      lore: 'Estratega financiera de la gran ciudad. Guía en la gestión de proyectos complejos, inversiones responsables y fondos de reserva.',
      welcomeSpeech: '¡Has llegado a la cumbre, la Metrópolis Financiera! Soy la Licenciada María Paula. Aquí aprenderás a diversificar inversiones, pensar a largo plazo y graduarte como Titán Financiero.',
      tips: [
        'El ahorro protege tus emergencias; la inversión pone a trabajar un excedente diversificando en varias canastas.',
        'Piensa siempre a 1 y 5 años: invertir en tu educación y elegir productos reutilizables multiplica tu patrimonio.',
        'En los grandes presupuestos comunitarios, la transparencia y el fondo de contingencias son indispensables.'
      ],
      streakQuote: '¡Sabiduría digna de un Titán Financiero! Tu visión estratégica ilumina toda la Metrópolis.',
      faqs: [
        {
          q: '❓ ¿En qué se diferencia ahorrar de invertir?',
          a: 'Ahorrar es guardar dinero en un lugar seguro para metas y emergencias. Invertir es poner un dinero extra a trabajar en proyectos o habilidades para que crezca y dé frutos con el tiempo.'
        },
        {
          q: '❓ ¿Qué significa "Diversificar" ("no poner todo en una canasta")?',
          a: 'Significa repartir tu dinero de inversión en varios proyectos distintos (por ejemplo: robótica, huerto y reserva). Así, si a un proyecto le va mal, los demás protegen tu dinero.'
        },
        {
          q: '❓ ¿Cómo funcionan Mi Plaza y el Banco de Pigcoin en el juego?',
          a: 'En "Inventario y Mi Plaza", cada decoración que colocas actúa como un activo que te da monedas automáticas en cada nivel, ¡y el Banco de Pigcoin te paga +10% de interés compuesto por tus monedas depositadas!'
        },
        {
          q: '❓ ¿Cuál es la mejor inversión que puedo hacer a mi edad?',
          a: '¡Invertir en tu educación, aprender nuevas habilidades, cuidar tu salud y elegir cosas duraderas y reutilizables! El conocimiento es un tesoro que nadie te puede quitar.'
        }
      ]
    }
  };

  const worldMentorMap = {
    1: 'pig',
    2: 'clara',
    3: 'mateo',
    4: 'lucas',
    5: 'sofia'
  };

  function getMentorForWorld(worldId) {
    const key = worldMentorMap[worldId] || 'pig';
    return characters[key] || characters.pig;
  }

  function showWorldWelcome(worldId, force = false) {
    const state = window.AF.gameState;
    if (!state) return;
    state.visitedWorldDialogues = Array.isArray(state.visitedWorldDialogues) ? state.visitedWorldDialogues : [];

    if (!force && state.visitedWorldDialogues.includes(worldId)) {
      return;
    }

    if (!state.visitedWorldDialogues.includes(worldId)) {
      state.visitedWorldDialogues.push(worldId);
      if (window.AF.saveSystem) window.AF.saveSystem.saveState();
    }

    const mentor = getMentorForWorld(worldId);
    const randomTip = mentor.tips[Math.floor(Math.random() * mentor.tips.length)];
    const msg = force
      ? `${mentor.welcomeSpeech}\n\n💡 Consejo clave: "${randomTip}"`
      : mentor.welcomeSpeech;

    showCharacterDialogue(mentor.id, msg);
  }

  let rpgTypeTimer = null;

  function stopRpgTypewriter() {
    if (rpgTypeTimer) {
      clearInterval(rpgTypeTimer);
      rpgTypeTimer = null;
    }
  }

  function showCharacterDialogue(charKey, message, onDone) {
    stopRpgTypewriter();
    const char = characters[charKey] || characters.pig;
    let modal = document.getElementById('dialogue-modal-box');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'dialogue-modal-box';
      modal.className = 'dialogue-modal-wrap ef-rpg-dialogue';
      document.body.appendChild(modal);
    } else {
      modal.classList.add('ef-rpg-dialogue');
    }

    const isRural = Boolean(window.AF.isRuralMode && window.AF.isRuralMode());
    const faqs = (Array.isArray(char.faqs) ? char.faqs : []).map(f => {
      if (isRural && f.a && f.a.includes('robótica, huerto y reserva')) {
        return {
          ...f,
          a: f.a.replace('robótica, huerto y reserva', 'milpa y cacao, huerto y ahorro de reserva')
        };
      }
      return f;
    });

    modal.innerHTML = `
      <div class="dialogue-top-row" style="display:flex;align-items:flex-start;gap:16px;width:100%;">
        <div class="dialogue-avatar-stage ef-rpg-portrait is-talking sm-expr-wrap sm-expr-happy" id="ef-rpg-portrait-el">
          <span class="sm-expr-badge" id="ef-rpg-expr-badge"></span>
          <img src="${char.avatar}" alt="${char.name}">
        </div>
        <div class="dialogue-body" style="flex:1;">
          <div class="ef-rpg-nameplate" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>${char.name}</span>
            <span style="opacity:0.86;font-size:0.78rem;">• ${char.title}</span>
            <span class="ef-rpg-mood-pill" id="ef-rpg-mood-pill">Entusiasta</span>
            <span class="sm-voice-waves" id="ef-rpg-waves"><i></i><i></i><i></i><i></i></span>
          </div>
          <div class="ef-rpg-textbox" id="ef-rpg-textbox" title="Haz clic para ver el texto completo al instante">
            <p class="dialogue-text" id="dialogue-live-text" style="white-space:pre-line;margin:0;"></p>
          </div>
        </div>
      </div>

      ${faqs.length > 0 ? `
        <div class="dialogue-faq-section" style="width:100%;margin-top:12px;padding-top:12px;border-top:2px dashed var(--border-subtle);">
          <div style="font-size:0.88rem;font-weight:800;color:#bae6fd;margin-bottom:8px;">
            Preguntas frecuentes para ${char.name} (haz clic en cualquier duda):
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;" id="dialogue-faq-buttons">
            ${faqs.map((f, idx) => `
              <button type="button" class="btn small dialogue-faq-btn" data-faq-idx="${idx}"
                      style="text-align:left;justify-content:flex-start;padding:8px 12px;font-size:0.82rem;line-height:1.25;background:var(--surface-subtle);color:var(--text-main);border:1.5px solid var(--border-highlight);">
                ${f.q}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="dialogue-actions-row" style="width:100%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn small" type="button" id="btn-dialogue-tip" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;">
            Otro consejo
          </button>
          <button class="btn small btn-outline-soft" type="button" id="btn-dialogue-speak">
            Escuchar voz
          </button>
          <button class="btn small btn-outline-soft" type="button" id="btn-dialogue-story">
            Escena Historia
          </button>
        </div>
        <button class="btn small" type="button" id="btn-dialogue-ok">¡Entendido! Cerrar ✕</button>
      </div>
    `;

    modal.classList.remove('hidden');

    const liveText = modal.querySelector('#dialogue-live-text');
    const portraitEl = modal.querySelector('#ef-rpg-portrait-el');
    const exprBadgeEl = modal.querySelector('#ef-rpg-expr-badge');
    const moodPillEl = modal.querySelector('#ef-rpg-mood-pill');
    const wavesEl = modal.querySelector('#ef-rpg-waves');
    const textBoxEl = modal.querySelector('#ef-rpg-textbox');
    let currentFullText = message;
    let currentPrefixHtml = '';

    function setMentorMood(moodKey) {
      const md = window.AF.storyMode?.getMoodMeta
        ? window.AF.storyMode.getMoodMeta(moodKey)
        : { label: 'Entusiasta', border: '#facc15', svg: '' };
      if (portraitEl) {
        portraitEl.classList.remove('sm-expr-happy', 'sm-expr-excited', 'sm-expr-thinking', 'sm-expr-concerned', 'sm-expr-determined', 'sm-expr-proud');
        portraitEl.classList.add(`sm-expr-${moodKey || 'happy'}`);
      }
      if (exprBadgeEl) {
        exprBadgeEl.style.borderColor = md.border;
        exprBadgeEl.innerHTML = md.svg;
      }
      if (moodPillEl) moodPillEl.textContent = md.label;
    }

    function speakMentorLine(text, forceSpeak = false) {
      if (wavesEl) wavesEl.classList.remove('is-silent');
      const prof = window.AF.storyMode?.VOICE_PROFILES?.[char.id];
      const vOpts = {
        gender: prof?.gender || (char.id === 'clara' || char.id === 'sofia' || char.id === 'pig' ? 'female' : 'male'),
        pitch: prof?.pitch || char.voicePitch || 1.0,
        rate: prof?.rate || (char.id === 'mateo' ? 0.95 : char.id === 'lucas' ? 1.06 : 1.02),
        fx: prof?.fx || 'warm',
        force: forceSpeak,
        onEnd: () => { if (wavesEl) wavesEl.classList.add('is-silent'); }
      };
      if (window.AF.audio?.speakText) {
        window.AF.audio.speakText(text, vOpts);
      } else if (wavesEl) {
        wavesEl.classList.add('is-silent');
      }
    }

    function typeMessage(plainText, prefixHtml = '', moodKey = 'happy') {
      stopRpgTypewriter();
      setMentorMood(moodKey);
      currentFullText = plainText;
      currentPrefixHtml = prefixHtml;
      if (!liveText) return;
      if (portraitEl) portraitEl.classList.add('is-talking');

      let i = 0;
      const basePitch = Math.round(420 * (char.voicePitch || 1));
      liveText.innerHTML = `${prefixHtml}<span class="ef-rpg-cursor"></span>`;

      rpgTypeTimer = setInterval(() => {
        i += 2;
        if (i >= plainText.length) {
          stopRpgTypewriter();
          liveText.innerHTML = `${prefixHtml}${plainText}`;
          if (portraitEl) portraitEl.classList.remove('is-talking');
          return;
        }
        const slice = plainText.slice(0, i);
        liveText.innerHTML = `${prefixHtml}${slice}<span class="ef-rpg-cursor"></span>`;
        if (i % 6 === 0 && window.AF.audio?.playTone) {
          window.AF.audio.playTone(basePitch + (i % 18) * 6, 26, 'sine', 0.045);
        }
      }, 24);
    }

    if (textBoxEl) {
      textBoxEl.onclick = () => {
        if (rpgTypeTimer) {
          stopRpgTypewriter();
          if (liveText) liveText.innerHTML = `${currentPrefixHtml}${currentFullText}`;
          if (portraitEl) portraitEl.classList.remove('is-talking');
        }
      };
    }

    typeMessage(message, '', 'happy');
    speakMentorLine(message);

    const speakBtn = modal.querySelector('#btn-dialogue-speak');
    if (speakBtn) {
      speakBtn.onclick = () => speakMentorLine(currentFullText, true);
    }

    const storyBtn = modal.querySelector('#btn-dialogue-story');
    if (storyBtn) {
      storyBtn.onclick = () => {
        stopRpgTypewriter();
        window.AF.audio?.stopSpeaking?.();
        modal.classList.add('hidden');
        window.AF.storyMode?.playWorldStoryScene?.(char.worldId || 1, null, true);
      };
    }

    modal.querySelectorAll('.dialogue-faq-btn').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.faqIdx);
        const item = faqs[idx];
        if (!item || !liveText) return;
        modal.querySelectorAll('.dialogue-faq-btn').forEach(b => {
          b.style.background = 'var(--surface-subtle)';
          b.style.color = 'var(--text-main)';
        });
        btn.style.background = 'linear-gradient(135deg,#FF8E3B,#FF6500)';
        btn.style.color = '#FFFFFF';

        typeMessage(item.a, `<strong style="color:var(--orange-accent);display:block;margin-bottom:4px;">${item.q}</strong>`, 'thinking');
        if (window.AF.audio?.playTone) window.AF.audio.playTone(620, 70);
        speakMentorLine(item.a);
      };
    });

    const tipBtn = modal.querySelector('#btn-dialogue-tip');
    if (tipBtn && Array.isArray(char.tips) && char.tips.length > 0) {
      tipBtn.onclick = () => {
        const tip = char.tips[Math.floor(Math.random() * char.tips.length)];
        typeMessage(`"${tip}"`, `<strong style="color:#0284c7;display:block;margin-bottom:4px;">Consejo de ${char.name}:</strong>`, 'excited');
        if (window.AF.audio?.playTone) window.AF.audio.playTone(700, 70);
        speakMentorLine(tip);
      };
    }

    const okBtn = document.getElementById('btn-dialogue-ok');
    if (okBtn) {
      okBtn.focus();
      okBtn.onclick = () => {
        stopRpgTypewriter();
        window.AF.audio?.stopSpeaking?.();
        modal.classList.add('hidden');
        if (typeof onDone === 'function') onDone();
      };
    }
  }

  window.AF.characters = {
    list: characters,
    showDialogue: showCharacterDialogue,
    getMentorForWorld,
    showWorldWelcome
  };

  window.showCharacterDialogue = showCharacterDialogue;
})();
