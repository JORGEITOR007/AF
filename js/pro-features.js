/**
 * ==============================================================================
 * AVENTURA FINANCIERA — PRO FEATURES
 * ==============================================================================
 * 1. "El Diario Moneda" — Periódico Dinámico del Archipiélago (titulares vivos)
 * 2. Modo "Torneo de Salón" — Estilo Kahoot Offline para 2 a 4 Equipos
 */

window.AF = window.AF || {};

(function() {
  // ============================================================================
  // 1. "EL DIARIO MONEDA" — PERIÓDICO DINÁMICO DEL ARCHIPIÉLAGO
  // ============================================================================
  const NEWSPAPER_TRIVIAS = [
    {
      q: 'Un anuncio dice "¡LLÉVATE 2 LITROS DE JUGO EN $36!" mientras el litro suelto cuesta $16. ¿Cuál opción conviene más?',
      opts: ['Comprar 2 litros sueltos ($32 en total, ahorras $4)', 'La promoción de $36 porque trae letrero grande', 'Cuestan exactamente lo mismo'],
      correct: 0,
      fact: '¡Buen ojo periodístico! 2 × $16 = $32, así que el letrero de $36 era una trampa más cara.'
    },
    {
      q: 'Si guardas $50 en el Banco de Pigcoin y ganas interés compuesto cada semana, ¿qué ocurre con tus ganancias?',
      opts: ['Los intereses que ganas también empiezan a producir nuevos intereses', 'El banco te quita monedas cada semana', 'Solo puedes ganar interés una vez en tu vida'],
      correct: 0,
      fact: '¡Exacto! El interés compuesto hace que tu ahorro crezca como una bola de nieve positiva.'
    },
    {
      q: 'En el mercado del puerto, un vendedor gasta $45 en ingredientes y vende $80 en aguas frescas. ¿Cuál fue su utilidad?',
      opts: ['$35 de ganancia neta ($80 − $45)', '$80 de ganancia total', '$125 de ganancia'],
      correct: 0,
      fact: '¡Correcto! Ingresos menos costos siempre revela la verdadera ganancia de un negocio.'
    },
    {
      q: '¿Por qué los reporteros financieros recomiendan separar un Fondo de Emergencia?',
      opts: ['Para resolver imprevistos urgentes sin caer en préstamos caros', 'Para gastarlo todo en golosinas el fin de semana', 'Para no tener que contar el cambio'],
      correct: 0,
      fact: '¡Gran respuesta! Un fondo de emergencia te da paz mental cuando ocurre cualquier imprevisto.'
    }
  ];

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function openNewspaperModal() {
    document.querySelectorAll('#af-newspaper-modal').forEach(el => el.remove());
    const state = window.AF.gameState || {};
    const wm = window.AF.worldManager;
    const player = window.AF.playerName || 'Aventurero';
    const curW = Number(state.activeWorld) || 1;
    const world = wm?.worldsData?.[curW] || { title: 'El Archipiélago Original' };
    const completed = state.completedLevels || [];
    const totalLevels = Object.keys(wm?.allLevelsData || {}).length || 35;
    const activePetKey = state.pet?.activePet || 'pig';
    const petInfo = window.AF.inventory?.petMetadata?.[activePetKey] || { name: 'Pigcoin', icon: 'assets/mascots/pig.svg' };
    const mentor = window.AF.characters?.getMentorForWorld ? window.AF.characters.getMentorForWorld(curW) : { name: 'Pigcoin', avatar: 'assets/mascots/pig.svg' };
    const rank = window.AF.economy?.getPlayerLevelInfo ? window.AF.economy.getPlayerLevelInfo(state.xp || 0) : { level: 1, title: 'Novato Financiero' };
    const towerFloors = state.bossTower?.defeatedFloors?.length || (state.defeatedBosses || []).length;
    const cardsCount = state.cards?.owned?.length || 0;
    const plazaCount = (state.inventory?.placedDecorations || []).filter(Boolean).length;
    const bestStreak = Number(state.bestStreak) || 0;
    const coins = Number(state.coins) || 0;

    // Titular dinámico en vivo basado en las hazañas reales del jugador
    let headline = `¡EXTRA! ${player.toUpperCase()} INICIA EXPEDICIÓN FINANCIERA JUNTO A ${petInfo.name.split(' ')[0].toUpperCase()}`;
    let leadStory = `Desde muy temprano en el puerto de ${world.title}, ${player} (rango ${rank.title}) fue visto planeando sus próximas misiones financieras con ${coins} monedas en su alcancía. Los habitantes del archipiélago aseguran que su constancia dará mucho de qué hablar.`;

    if (completed.length >= totalLevels) {
      headline = `¡EDICIÓN HISTÓRICA! ${player.toUpperCase()} CONQUISTA LOS 5 MUNDOS AL 100%`;
      leadStory = `¡Campanas al vuelo en la Metrópolis Financiera! ${player} y su fiel compañero ${petInfo.name} completaron los ${totalLevels} retos del archipiélago, alcanzando una mejor racha de ${bestStreak} aciertos seguidos y reuniendo ${cardsCount}/36 cartas coleccionables.`;
    } else if (towerFloors >= 1) {
      headline = `¡HAZAÑA 16-BIT! ${player.toUpperCase()} DERROTA A ${towerFloors} ${towerFloors === 1 ? 'JEFE FINANCIERO' : 'JEFES FINANCIEROS'}`;
      leadStory = `Las calles de ${world.title} celebran la victoria de ${player} como Super Pigcoin. Además de superar ${completed.length} islas educativas con una racha récord de ${bestStreak}, ya venció a ${towerFloors} de los 7 villanos financieros de la Torre 16-Bit.`;
    } else if (bestStreak >= 5) {
      headline = `¡RACHA IMPARABLE! ${player.toUpperCase()} LOGRA ${bestStreak} ACIERTOS SEGUIDOS EN ${world.title.toUpperCase()}`;
      leadStory = `Expertos de la Academia Financiera destacan la precisión de ${player}, quien junto a ${petInfo.name} acumula ${completed.length} islas conquistadas, ${cardsCount} cartas de colección y ${plazaCount} construcciones activas en Mi Plaza.`;
    } else if (completed.length >= 5) {
      headline = `¡PROGRESO EJEMPLAR! ${player.toUpperCase()} AVANZA CON PASO FIRME EN ${world.title.toUpperCase()}`;
      leadStory = `Con ${completed.length} retos superados y el rango de ${rank.title}, ${player} demuestra que comparar precios y ahorrar antes de gastar da grandes frutos. En su alcancía ya brillan ${coins} monedas listas para nuevos proyectos.`;
    }

    const mentorTips = {
      1: '“Recuerda siempre: cada moneda que salvas de un gasto hormiga es un ladrillo para tu gran meta.”',
      2: '“Antes de dejarte llevar por un letrero rojo de oferta, divide el precio entre los kilos o piezas.”',
      3: '“Quien guarda una parte en su Fondo de Emergencia duerme tranquilo incluso cuando llegan imprevistos.”',
      4: '“Separar los costos de tu negocio de tus ganancias netas es el primer secreto de todo gran inventor.”',
      5: '“El interés compuesto y la paciencia son los mejores aliados para vencer a la inflación a largo plazo.”'
    };

    const dateStr = new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const todayKey = getTodayKey();
    const dayIdx = (new Date().getDate() + curW) % NEWSPAPER_TRIVIAS.length;
    const trivia = NEWSPAPER_TRIVIAS[dayIdx];
    const triviaClaimed = state.newspaperQuizDate === todayKey;

    const modal = document.createElement('div');
    modal.id = 'af-newspaper-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="news-sheet" id="af-news-print-area">
        <button class="modal-close-btn no-print" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>

        <!-- Cabecera Editorial Clásica -->
        <header class="news-masthead">
          <div class="news-meta-strip">
            <span>EDICIÓN N.º ${100 + completed.length * 3}</span>
            <span>${dateStr.toUpperCase()}</span>
            <span>PRECIO: ¡GRATIS PARA EXPLORADORES!</span>
          </div>
          <h2 class="news-logo">📰 EL DIARIO MONEDA</h2>
          <p class="news-tagline">LA VOZ FINANCIERA OFICIAL DE LOS 5 MUNDOS DEL ARCHIPIÉLAGO</p>
        </header>

        <!-- Noticia de Primera Plana -->
        <div class="news-breaking-ribbon">⚡ ÚLTIMA HORA EN ${world.title.toUpperCase()}</div>
        <h3 class="news-headline">${headline}</h3>

        <div class="news-columns">
          <!-- Columna Izquierda: Artículo Principal + Viñeta de Pigcoin -->
          <div class="news-col-main">
            <div class="news-hero-photo">
              <img src="${petInfo.icon}" alt="${petInfo.name}" width="78" height="78">
              <div>
                <p class="news-lead">${leadStory}</p>
                <div class="news-stat-pills">
                  <span>🏝️ ${completed.length}/${totalLevels} Islas</span>
                  <span>🔥 Récord x${bestStreak}</span>
                  <span>🃏 ${cardsCount}/36 Cartas</span>
                  <span>🏰 ${towerFloors}/7 Jefes</span>
                </div>
              </div>
            </div>

            <!-- La Viñeta Ilustrada de Pigcoin -->
            <div class="news-comic-box">
              <div class="news-comic-title">🎨 LA VIÑETA DE PIGCOIN — “El Truco de las 24 Horas”</div>
              <div class="news-comic-panels">
                <div class="news-comic-panel">
                  <span class="news-comic-bubble">“¡Whoa! ¡Un juguete relámpago de $90!”</span>
                  <img src="assets/mascots/pig.svg" alt="Pigcoin" width="52" height="52">
                  <small>1. Impulso: ¡Respirar antes de pagar!</small>
                </div>
                <div class="news-comic-panel">
                  <span class="news-comic-bubble">“Al día siguiente preferí guardar los $90 para mi bici 🚲✨”</span>
                  <img src="${mentor.avatar || 'assets/mascots/pig.svg'}" alt="${mentor.name}" width="52" height="52">
                  <small>2. Calma: ¡Tu yo del futuro lo agradece!</small>
                </div>
              </div>
            </div>
          </div>

          <!-- Columna Derecha: Columna del Mentor + Reto del Reportero -->
          <aside class="news-col-side">
            <div class="news-mentor-box">
              <div class="news-mentor-head">
                <img src="${mentor.avatar || 'assets/mascots/pig.svg'}" alt="${mentor.name}" width="48" height="48">
                <div>
                  <small>COLUMNA EDITORIAL</small>
                  <strong>${mentor.name} opina:</strong>
                </div>
              </div>
              <p class="news-mentor-quote">${mentorTips[curW] || mentorTips[1]}</p>
            </div>

            <div class="news-ticker-box">
              <strong>📊 ECONOMÍA EN TU ARCHIPIÉLAGO</strong>
              <ul>
                <li>🪙 Monedas en bolsillo: <b>${coins}</b></li>
                <li>🏦 Saldo en Banco Pigcoin: <b>${state.pigcoinBank?.balance || 0} 🪙</b></li>
                <li>🏛️ Obras en Mi Plaza: <b>${plazaCount}/8</b></li>
                <li>⭐ Rango actual: <b>${rank.title}</b></li>
              </ul>
            </div>

            <div class="news-trivia-box" id="news-trivia-box">
              <strong>🎙️ RETO DEL REPORTERO (+20 🪙 hoy)</strong>
              <p style="font-size:0.84rem;margin:6px 0 8px;line-height:1.35;">${trivia.q}</p>
              ${triviaClaimed ? `
                <div class="news-trivia-done">✅ ¡Ya resolviste la trivia de la edición de hoy! Vuelve mañana por otra primicia.</div>
              ` : `
                <div class="news-trivia-opts">
                  ${trivia.opts.map((opt, idx) => `
                    <button type="button" class="news-trivia-btn" data-tidx="${idx}">${opt}</button>
                  `).join('')}
                </div>
                <div id="news-trivia-feedback" style="font-size:0.82rem;font-weight:800;margin-top:6px;"></div>
              `}
            </div>
          </aside>
        </div>

        <footer class="news-footer no-print">
          <button type="button" class="btn small btn-outline-soft" onclick="window.print()">🖨️ Imprimir Edición</button>
          <button type="button" class="btn small" onclick="this.closest('.modal-backdrop').remove()">Cerrar Periódico</button>
        </footer>
      </div>
    `;
    document.body.appendChild(modal);

    if (!triviaClaimed) {
      const fb = modal.querySelector('#news-trivia-feedback');
      modal.querySelectorAll('.news-trivia-btn').forEach(btn => {
        btn.onclick = () => {
          const ok = Number(btn.dataset.tidx) === trivia.correct;
          if (ok) {
            modal.querySelectorAll('.news-trivia-btn').forEach(b => b.disabled = true);
            btn.classList.add('is-right');
            state.newspaperQuizDate = todayKey;
            state.coins = (state.coins || 0) + 20;
            state.totalCoinsEarned = (state.totalCoinsEarned || 0) + 20;
            window.AF.economy?.recordTransaction?.('earned', 20, 'Reto del Reportero — El Diario Moneda');
            window.AF.audio?.playCorrect?.();
            window.AF.saveSystem?.saveState?.();
            if (typeof window.updateUI === 'function') window.updateUI();
            if (fb) {
              fb.style.color = '#15803d';
              fb.textContent = `🎉 +20 🪙 • ${trivia.fact}`;
            }
          } else {
            btn.disabled = true;
            btn.classList.add('is-wrong');
            window.AF.audio?.playWrong?.();
            if (fb) {
              fb.style.color = '#b91c1c';
              fb.textContent = '❌ ¡Casi! Intenta otra opción de esta primicia.';
            }
          }
        };
      });
    }
  }

  // ============================================================================
  // 2. MODO "TORNEO DE SALÓN" (ESTILO KAHOOT OFFLINE PARA 2–4 EQUIPOS)
  // ============================================================================
  const TOURNEY_QUESTIONS = [
    { q: '¿Cuál de estas opciones es una NECESIDAD básica y no un deseo?', opts: ['Comida saludable y agua potable', 'Un juguete de moda', 'Un refresco con dulces', 'Una calcomanía brillante'], correct: 0, hint: 'Piensa en qué es indispensable para vivir sano cada día.' },
    { q: 'Tienes $100 y compras un cuaderno de $35 y colores de $25. ¿Cuánto te sobra?', opts: ['$40', '$30', '$50', '$60'], correct: 0, hint: 'Suma primero 35 + 25 = 60, y réstalo a 100.' },
    { q: 'En el mercado: Bolsa A trae 2 kg por $30. Bolsa B trae 1 kg por $18. ¿Cuál conviene más?', opts: ['Bolsa A ($15 por kilo)', 'Bolsa B ($18 por kilo)', 'Cuestan lo mismo', 'Ninguna se puede comparar'], correct: 0, hint: 'Divide el precio de la Bolsa A entre 2 kilos.' },
    { q: '¿Qué significa la Regla de Oro 50 / 30 / 20?', opts: ['50% Necesidades, 30% Deseos, 20% Ahorro', '50% Dulces, 30% Juegos, 20% Deudas', '50% Ahorro, 30% Impuestos, 20% Rifas', 'Gastar el 100% siempre'], correct: 0, hint: 'La parte más grande siempre cubre las necesidades esenciales.' },
    { q: 'Compras algo de $64 y pagas con un billete de $100. ¿Cuál es tu cambio exacto?', opts: ['$36', '$46', '$26', '$44'], correct: 0, hint: 'De 64 para llegar a 70 faltan 6, y de 70 a 100 faltan 30.' },
    { q: '¿Qué es un "gasto hormiga"?', opts: ['Pequeños antojos diarios que sumados vacían tu alcancía', 'Comprar comida para mascotas', 'Ahorrar monedas pequeñas', 'Pagar la luz de la casa'], correct: 0, hint: 'Son gastos chiquitos pero tan repetitivos que al final del mes pesan mucho.' },
    { q: 'Vendes 8 aguas frescas a $10 cada una y gastaste $35 en fruta y vasos. ¿Cuál es tu ganancia neta?', opts: ['$45', '$80', '$115', '$35'], correct: 0, hint: 'Ingresos (8 × 10 = $80) menos tus costos ($35).' },
    { q: '¿Para qué sirve un Fondo de Emergencia?', opts: ['Cubrir imprevistos urgentes sin endeudarte', 'Comprar videojuegos en oferta', 'Apostar en rifas escolares', 'Presumir monedas'], correct: 0, hint: 'Te protege cuando ocurre un accidente o gasto inesperado.' },
    { q: 'Una mochila cuesta $200 y tiene 50% de descuento real. ¿Cuánto pagas?', opts: ['$100', '$150', '$50', '$180'], correct: 0, hint: 'El 50% siempre equivale exactamente a la mitad.' },
    { q: '¿Qué hace la INFLACIÓN con tu dinero guardado debajo del colchón?', opts: ['Con los años compra menos porque los precios suben', 'Multiplica tus billetes mágicamente', 'Congela todos los precios', 'Hace todo gratis'], correct: 0, hint: 'Recuerda el experimento de los globos en El Viaje del Dinero.' },
    { q: '¿Cuál es el superpoder del INTERÉS COMPUESTO?', opts: ['Tus ganancias también generan nuevas ganancias con el tiempo', 'Te cobra el doble cada mes', 'Solo funciona un día', 'Reduce tus ahorros'], correct: 0, hint: 'Crece como un árbol cuyas semillas plantan más árboles.' },
    { q: 'Te llega un mensaje: "¡Ganaste un celular! Solo deposita $50 ahora". ¿Qué es?', opts: ['Una estafa: jamás deposites a desconocidos', 'Un premio 100% seguro', 'Una oferta bancaria oficial', 'Un regalo de la escuela'], correct: 0, hint: 'Un premio verdadero nunca te exige depositar dinero primero.' },
    { q: 'Si quieres juntar $120 en 6 semanas iguales, ¿cuánto debes ahorrar cada semana?', opts: ['$20 por semana', '$10 por semana', '$30 por semana', '$60 por semana'], correct: 0, hint: 'Divide 120 ÷ 6.' },
    { q: '¿Qué significa DIVERSIFICAR tus inversiones?', opts: ['Repartir tu dinero en varias opciones seguras para reducir riesgo', 'Apostar todo en una sola idea', 'Gastar en muchas tiendas', 'Guardar monedas en un solo bolsillo'], correct: 0, hint: 'Es como el dicho: no pongas todos los huevos en la misma canasta.' },
    { q: 'Ayer unos tenis costaban $100. Hoy dicen "$200 con 50% OFF = $100". ¿Es una oferta real?', opts: ['No, es un descuento inflado falso', 'Sí, ahorraste $100 reales', 'Sí, ahora están a mitad de precio', 'Depende del color'], correct: 0, hint: 'Compara el precio final de hoy ($100) con el precio de ayer ($100).' },
    { q: 'Si hacer cada pastelito cuesta $8 y lo vendes a $13, ¿cuánto ganas por cada pastelito?', opts: ['$5 de margen', '$21 de margen', '$8 de margen', '$3 de margen'], correct: 0, hint: 'Precio de venta ($13) menos costo de producción ($8).' },
    { q: '¿Qué es REINVERTIR en tu emprendimiento?', opts: ['Usar parte de las ganancias para mejorar o hacer crecer el negocio', 'Cerrar el negocio cuando ganas dinero', 'Gastar las ganancias en dulces', 'Subir precios al triple'], correct: 0, hint: 'Es como comprar más fruta o una mejor mesa para vender más.' },
    { q: 'Pagas $125 con un billete de $200. ¿Cuánto cambio debes recibir?', opts: ['$75', '$85', '$65', '$95'], correct: 0, hint: 'De 125 a 130 son 5, y de 130 a 200 son 70.' },
    { q: 'Unos lápices baratos de $10 se rompen cada semana (4 semanas = $40). Unos buenos cuestan $25 y duran todo el mes. ¿Qué conviene?', opts: ['Los buenos de $25 (ahorras $15 y mejor calidad)', 'Los baratos de $10 cada semana', 'Da igual porque todos pintan', 'Comprar 10 cajas sin usar'], correct: 0, hint: 'Lo barato a veces sale más caro cuando se rompe rápido.' },
    { q: '¿Cuál es el mejor momento para separar tu ahorro cuando recibes dinero?', opts: ['En cuanto recibes el dinero, antes de gastar en gustos', 'Solo si sobra algo al final del mes', 'Nunca, mejor pedir prestado', 'Solo en cumpleaños'], correct: 0, hint: '¡Págate a tu yo del futuro primero!' }
  ];

  const TEAM_PRESETS = [
    { name: 'Equipo Pigcoin', color: '#e11d48', bg: 'linear-gradient(135deg,#e11d48,#fb7185)', icon: 'assets/mascots/pig.svg' },
    { name: 'Equipo Guaucoin', color: '#0284c7', bg: 'linear-gradient(135deg,#0284c7,#38bdf8)', icon: 'assets/mascots/dog.svg' },
    { name: 'Equipo Michimoney', color: '#d97706', bg: 'linear-gradient(135deg,#d97706,#fbbf24)', icon: 'assets/mascots/cat.svg' },
    { name: 'Equipo Zorrorro', color: '#16a34a', bg: 'linear-gradient(135deg,#16a34a,#4ade80)', icon: 'assets/mascots/fox.svg' }
  ];

  let tourneyTimer = null;
  let tourneyKeyHandler = null;

  function cleanupTournament() {
    if (tourneyTimer) { clearInterval(tourneyTimer); tourneyTimer = null; }
    if (tourneyKeyHandler) { window.removeEventListener('keydown', tourneyKeyHandler); tourneyKeyHandler = null; }
  }

  function openClassroomTournament() {
    cleanupTournament();
    document.querySelectorAll('#af-tournament-modal').forEach(el => el.remove());

    let teamCount = 2;
    let totalRounds = 8;

    const modal = document.createElement('div');
    modal.id = 'af-tournament-modal';
    modal.className = 'tourney-backdrop';
    document.body.appendChild(modal);

    function closeTournament() {
      cleanupTournament();
      modal.remove();
    }

    function renderLobby() {
      modal.innerHTML = `
        <div class="tourney-shell">
          <div class="tourney-top">
            <div class="tourney-brand">🏟️ TORNEO DE SALÓN • MODO KAHOOT OFFLINE</div>
            <button type="button" class="btn small btn-outline-soft" id="tourney-close-btn">✕ Salir</button>
          </div>

          <div class="tourney-lobby-body">
            <h2 style="font-family:var(--font-game);color:#ffffff;font-size:1.85rem;margin:0 0 6px;">
              ¡Competencia Financiera por Equipos!
            </h2>
            <p style="color:#cbd5e1;margin:0 0 18px;font-size:0.95rem;">
              Ideal para proyectar en el salón o jugar en familia en la misma computadora. Incluye reloj, comodines y podio.
            </p>

            <div class="tourney-config-row">
              <div class="tourney-config-card">
                <label>👥 Número de Equipos:</label>
                <div class="tourney-seg-row">
                  ${[2, 3, 4].map(n => `
                    <button type="button" class="tourney-seg-btn ${teamCount === n ? 'is-on' : ''}" data-tcount="${n}">${n} Equipos</button>
                  `).join('')}
                </div>
              </div>
              <div class="tourney-config-card">
                <label>🎯 Preguntas Totales:</label>
                <div class="tourney-seg-row">
                  ${[8, 12, 16].map(r => `
                    <button type="button" class="tourney-seg-btn ${totalRounds === r ? 'is-on' : ''}" data-rcount="${r}">${r} Preguntas</button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="tourney-teams-setup">
              ${Array.from({ length: teamCount }, (_, i) => {
                const pr = TEAM_PRESETS[i];
                return `
                  <div class="tourney-team-input-card" style="border-color:${pr.color};">
                    <img src="${pr.icon}" alt="${pr.name}" width="46" height="46">
                    <input type="text" class="tourney-name-input" data-tidx="${i}" value="${pr.name}" maxlength="22" aria-label="Nombre del equipo ${i + 1}">
                  </div>
                `;
              }).join('')}
            </div>

            <button type="button" class="btn large pulse-anim" id="tourney-start-btn"
                    style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;font-size:1.12rem;padding:14px 30px;margin-top:14px;">
              🚀 ¡Iniciar Torneo Ahora!
            </button>
          </div>
        </div>
      `;

      modal.querySelector('#tourney-close-btn').onclick = closeTournament;
      modal.querySelectorAll('[data-tcount]').forEach(b => {
        b.onclick = () => { teamCount = Number(b.dataset.tcount); renderLobby(); };
      });
      modal.querySelectorAll('[data-rcount]').forEach(b => {
        b.onclick = () => { totalRounds = Number(b.dataset.rcount); renderLobby(); };
      });
      modal.querySelector('#tourney-start-btn').onclick = () => {
        const teams = Array.from(modal.querySelectorAll('.tourney-name-input')).map((inp, i) => ({
          id: i,
          name: inp.value.trim() || TEAM_PRESETS[i].name,
          color: TEAM_PRESETS[i].color,
          bg: TEAM_PRESETS[i].bg,
          icon: TEAM_PRESETS[i].icon,
          score: 0,
          correct: 0,
          lifelines: { fifty: true, double: true, mentor: true }
        }));
        startMatch(teams, totalRounds);
      };
    }

    function startMatch(teams, roundsCount) {
      const deck = [...TOURNEY_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, Math.min(roundsCount, TOURNEY_QUESTIONS.length));
      let qIndex = 0;
      let doubleActive = false;
      let locked = false;

      function renderTurn() {
        cleanupTournament();
        if (qIndex >= deck.length) {
          renderPodium(teams);
          return;
        }

        const team = teams[qIndex % teams.length];
        const qObj = deck[qIndex];
        doubleActive = false;
        locked = false;

        const tiles = qObj.opts.map((txt, idx) => ({ txt, isCorrect: idx === qObj.correct }))
          .sort(() => Math.random() - 0.5);
        const shapes = [
          { sym: '▲', cls: 'tile-red' },
          { sym: '◆', cls: 'tile-blue' },
          { sym: '●', cls: 'tile-gold' },
          { sym: '■', cls: 'tile-green' }
        ];

        let timeLeft = 15;

        modal.innerHTML = `
          <div class="tourney-shell">
            <div class="tourney-top">
              <div class="tourney-brand">🏟️ PREGUNTA ${qIndex + 1} / ${deck.length}</div>
              <div class="tourney-scoreboard">
                ${teams.map(t => `
                  <div class="tourney-score-pill ${t.id === team.id ? 'is-turn' : ''}" style="--t-color:${t.color};">
                    <img src="${t.icon}" alt="" width="24" height="24">
                    <span>${t.name}</span>
                    <strong>${t.score}</strong>
                  </div>
                `).join('')}
              </div>
              <button type="button" class="btn small btn-outline-soft" id="tourney-quit-btn">✕ Salir</button>
            </div>

            <div class="tourney-turn-banner" style="background:${team.bg};">
              <img src="${team.icon}" alt="${team.name}" width="44" height="44">
              <div>
                <small>TURNO ACTIVO (Atajo teclado: teclas 1, 2, 3 o 4)</small>
                <strong>${team.name} — ¡A responder!</strong>
              </div>
              <div class="tourney-timer-badge" id="tourney-timer-num">⏱️ 15s</div>
            </div>

            <div class="tourney-timer-track">
              <div class="tourney-timer-fill" id="tourney-timer-fill" style="width:100%;"></div>
            </div>

            <!-- Comodines del Equipo -->
            <div class="tourney-lifelines">
              <button type="button" class="tourney-life-btn" id="life-50" ${team.lifelines.fifty ? '' : 'disabled'}>✂️ 50/50</button>
              <button type="button" class="tourney-life-btn" id="life-2x" ${team.lifelines.double ? '' : 'disabled'}>✖️2 Doble Punto</button>
              <button type="button" class="tourney-life-btn" id="life-hint" ${team.lifelines.mentor ? '' : 'disabled'}>💡 Consejo Mentor</button>
            </div>

            <div id="tourney-hint-bar" class="tourney-hint-bar hidden"></div>

            <div class="tourney-q-card">
              <h3>${qObj.q}</h3>
            </div>

            <div class="tourney-tiles-grid">
              ${tiles.map((t, i) => `
                <button type="button" class="tourney-tile ${shapes[i].cls}" data-idx="${i}" data-ok="${t.isCorrect}">
                  <span class="tourney-tile-shape">${shapes[i].sym}</span>
                  <span class="tourney-tile-txt">${t.txt}</span>
                  <span class="tourney-tile-key">${i + 1}</span>
                </button>
              `).join('')}
            </div>

            <div id="tourney-turn-result" class="tourney-turn-result hidden"></div>
          </div>
        `;

        modal.querySelector('#tourney-quit-btn').onclick = closeTournament;

        const finishTurn = (isCorrect, timedOut = false, clickedBtn = null) => {
          if (locked) return;
          locked = true;
          cleanupTournament();

          modal.querySelectorAll('.tourney-tile').forEach(b => {
            b.disabled = true;
            if (b.dataset.ok === 'true') b.classList.add('is-revealed-ok');
            else if (b === clickedBtn) b.classList.add('is-revealed-wrong');
            else b.style.opacity = '0.45';
          });

          let gained = 0;
          if (isCorrect) {
            const basePts = 500 + Math.round((timeLeft / 15) * 500);
            gained = doubleActive ? basePts * 2 : basePts;
            team.score += gained;
            team.correct++;
            window.AF.dynamicAudio?.playPixelHit?.();
          } else {
            window.AF.dynamicAudio?.playPixelHurt?.();
          }

          const resEl = modal.querySelector('#tourney-turn-result');
          if (resEl) {
            resEl.classList.remove('hidden');
            resEl.innerHTML = `
              <div class="tourney-res-inner ${isCorrect ? 'is-ok' : 'is-bad'}">
                <div>
                  <strong>${isCorrect ? `🎉 ¡CORRECTO, ${team.name}! +${gained} PTS${doubleActive ? ' (✖️2)' : ''}` : timedOut ? '⏰ ¡Se acabó el tiempo!' : `❌ ¡Casi, ${team.name}!`}</strong>
                  <small>💡 ${qObj.hint}</small>
                </div>
                <button type="button" class="btn small" id="tourney-next-btn" style="background:#f59e0b;color:#fff;">
                  ${qIndex + 1 < deck.length ? 'Siguiente Turno ➔' : '🏆 Ver Podio Final'}
                </button>
              </div>
            `;
            resEl.querySelector('#tourney-next-btn').onclick = () => {
              qIndex++;
              renderTurn();
            };
          }
        };

        const btn50 = modal.querySelector('#life-50');
        if (btn50) {
          btn50.onclick = () => {
            if (!team.lifelines.fifty || locked) return;
            team.lifelines.fifty = false;
            btn50.disabled = true;
            const wrongs = Array.from(modal.querySelectorAll('.tourney-tile[data-ok="false"]'));
            wrongs.slice(0, 2).forEach(w => { w.disabled = true; w.style.opacity = '0.2'; });
            window.AF.audio?.playTone?.(740, 80, 'triangle', 0.14);
          };
        }
        const btn2x = modal.querySelector('#life-2x');
        if (btn2x) {
          btn2x.onclick = () => {
            if (!team.lifelines.double || locked) return;
            team.lifelines.double = false;
            doubleActive = true;
            btn2x.disabled = true;
            btn2x.textContent = '✖️2 ¡ACTIVO!';
            window.AF.audio?.playTone?.(880, 90, 'sine', 0.16);
          };
        }
        const btnHint = modal.querySelector('#life-hint');
        if (btnHint) {
          btnHint.onclick = () => {
            if (!team.lifelines.mentor || locked) return;
            team.lifelines.mentor = false;
            btnHint.disabled = true;
            const hb = modal.querySelector('#tourney-hint-bar');
            if (hb) {
              hb.textContent = `🐷 Consejo del Mentor: ${qObj.hint}`;
              hb.classList.remove('hidden');
            }
            window.AF.audio?.playTone?.(660, 80, 'sine', 0.14);
          };
        }

        modal.querySelectorAll('.tourney-tile').forEach(btn => {
          btn.onclick = () => finishTurn(btn.dataset.ok === 'true', false, btn);
        });

        tourneyKeyHandler = (e) => {
          if (locked) {
            if (e.key === 'Enter' || e.key === ' ') {
              const nb = modal.querySelector('#tourney-next-btn');
              if (nb) { e.preventDefault(); nb.click(); }
            }
            return;
          }
          const idx = ['1', '2', '3', '4'].indexOf(e.key);
          if (idx >= 0) {
            const tile = modal.querySelector(`.tourney-tile[data-idx="${idx}"]`);
            if (tile && !tile.disabled) tile.click();
          }
        };
        window.addEventListener('keydown', tourneyKeyHandler);

        tourneyTimer = setInterval(() => {
          timeLeft--;
          const numEl = modal.querySelector('#tourney-timer-num');
          const fillEl = modal.querySelector('#tourney-timer-fill');
          if (numEl) numEl.textContent = `⏱️ ${Math.max(0, timeLeft)}s`;
          if (fillEl) fillEl.style.width = `${Math.max(0, (timeLeft / 15) * 100)}%`;
          if (timeLeft > 0 && timeLeft <= 5) {
            window.AF.audio?.playTone?.(520 + (5 - timeLeft) * 60, 55, 'triangle', 0.1);
          }
          if (timeLeft <= 0) finishTurn(false, true, null);
        }, 1000);
      }

      renderTurn();
    }

    function renderPodium(teams) {
      cleanupTournament();
      const sorted = [...teams].sort((a, b) => b.score - a.score);
      window.AF.audio?.playFanfare?.();
      window.AF.economy?.launchConfetti?.(100);

      const state = window.AF.gameState;
      if (state) {
        state.coins = (state.coins || 0) + 50;
        state.totalCoinsEarned = (state.totalCoinsEarned || 0) + 50;
        window.AF.economy?.recordTransaction?.('earned', 50, 'Torneo de Salón completado');
        window.AF.saveSystem?.saveState?.();
        if (typeof window.updateUI === 'function') window.updateUI();
      }

      const top3 = [sorted[1], sorted[0], sorted[2]].filter(Boolean);
      modal.innerHTML = `
        <div class="tourney-shell">
          <div class="tourney-top">
            <div class="tourney-brand">🏆 CEREMONIA DE PODIO — TORNEO DE SALÓN</div>
            <button type="button" class="btn small btn-outline-soft" id="tourney-podium-close">✕ Cerrar</button>
          </div>

          <div class="tourney-podium-stage">
            <h2 style="font-family:var(--font-game);color:#fef08a;font-size:2rem;margin:0 0 6px;">
              👑 ¡CAMPEÓN: ${sorted[0].name.toUpperCase()}!
            </h2>
            <p style="color:#cbd5e1;margin:0 0 22px;">
              Todos los participantes ganaron <strong>+50 🪙</strong> por aprender en equipo.
            </p>

            <div class="tourney-podium-bars">
              ${top3.map(t => {
                const rankPos = sorted.indexOf(t) + 1;
                const medal = rankPos === 1 ? '🥇' : rankPos === 2 ? '🥈' : '🥉';
                const h = rankPos === 1 ? 168 : rankPos === 2 ? 124 : 96;
                return `
                  <div class="tourney-podium-col pos-${rankPos}">
                    <img src="${t.icon}" alt="${t.name}" width="58" height="58" class="tourney-podium-avatar">
                    <strong class="tourney-podium-name">${t.name}</strong>
                    <span class="tourney-podium-pts">${t.score} pts • ${t.correct} aciertos</span>
                    <div class="tourney-podium-pedestal" style="height:${h}px;background:${t.bg};">
                      <span style="font-size:2rem;">${medal}</span>
                      <strong>#${rankPos}</strong>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            ${sorted[3] ? `<p style="color:#94a3b8;font-weight:800;margin-top:12px;">4.º lugar: ${sorted[3].name} (${sorted[3].score} pts)</p>` : ''}

            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
              <button type="button" class="btn large" id="tourney-again-btn" style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;">
                🔁 Nuevo Torneo
              </button>
              <button type="button" class="btn large btn-outline-soft" id="tourney-done-btn" style="color:#fff;border-color:#64748b;">
                🗺️ Volver al Mapa
              </button>
            </div>
          </div>
        </div>
      `;

      modal.querySelector('#tourney-podium-close').onclick = closeTournament;
      modal.querySelector('#tourney-done-btn').onclick = closeTournament;
      modal.querySelector('#tourney-again-btn').onclick = () => openClassroomTournament();
    }

    renderLobby();
  }

  window.AF.proFeatures = {
    openNewspaperModal,
    openClassroomTournament
  };
})();
