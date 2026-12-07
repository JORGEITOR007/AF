/**
 * ==============================================================================
 * AVENTURA FINANCIERA — SHOP (TIENDA EXPANDIDA CON 8 CATEGORÍAS Y BÚSQUEDA)
 * ==============================================================================
 */

window.AF = window.AF || {};

(function() {
  const shopCatalog = [
    // === SOBRES DE CARTAS ===
    {
      id: 'pack-cards',
      name: 'Sobre básico de Cartas',
      category: 'sobres',
      cost: 80,
      icon: 'assets/icons/cards.svg',
      desc: 'Contiene 1 carta coleccionable garantizada sin duplicados.',
      rarity: 'comun',
      type: 'pack',
      packType: 'basic'
    },
    {
      id: 'pack-cards-premium',
      name: 'Sobre premium de Cartas',
      category: 'sobres',
      cost: 120,
      icon: 'assets/icons/cards.svg',
      desc: 'Mayor probabilidad de cartas raras, épicas y legendarias.',
      rarity: 'rara',
      type: 'pack',
      packType: 'premium'
    },
    {
      id: 'pack-cards-gold',
      name: 'Sobre dorado de Cartas',
      category: 'sobres',
      cost: 180,
      icon: 'assets/icons/gem.svg',
      desc: 'Máxima probabilidad de rarezas Legendarias y Épicas.',
      rarity: 'legendaria',
      type: 'pack',
      packType: 'gold'
    },

    // === MASCOTAS COMPAÑERAS (10 MASCOTAS) ===
    {
      id: 'pet-dog',
      name: 'Guaucoin (Perro Guardián)',
      category: 'mascotas',
      cost: 120,
      icon: 'assets/mascots/dog.svg',
      desc: 'Mascota fiel que cuida tus monedas y te regala +10 monedas extra en cada reto.',
      rarity: 'comun',
      type: 'pet',
      petKey: 'dog'
    },
    {
      id: 'pet-cat',
      name: 'Michimoney (Gato Curioso)',
      category: 'mascotas',
      cost: 130,
      icon: 'assets/mascots/cat.svg',
      desc: 'Compañero ágil que detecta ofertas y oportunidades de ahorro.',
      rarity: 'comun',
      type: 'pet',
      petKey: 'cat'
    },
    {
      id: 'pet-rabbit',
      name: 'Billetín (Conejo Saltarín)',
      category: 'mascotas',
      cost: 150,
      icon: 'assets/mascots/rabbit.svg',
      desc: 'Mascota entusiasta que salta con +20% XP para tus metas semanales.',
      rarity: 'rara',
      type: 'pet',
      petKey: 'rabbit'
    },
    {
      id: 'pet-turtle',
      name: 'Tortucéntimo (Tortuga Firme)',
      category: 'mascotas',
      cost: 160,
      icon: 'assets/mascots/turtle.svg',
      desc: 'Simboliza la paciencia: centavo a centavo se construyen grandes patrimonios.',
      rarity: 'rara',
      type: 'pet',
      petKey: 'turtle'
    },
    {
      id: 'pet-fox',
      name: 'Zorrorro (Zorro Estratega)',
      category: 'mascotas',
      cost: 180,
      icon: 'assets/mascots/fox.svg',
      desc: 'Compañero analítico que te guía en las mejores decisiones de presupuesto.',
      rarity: 'rara',
      type: 'pet',
      petKey: 'fox'
    },
    {
      id: 'pet-raccoon',
      name: 'Mapacheque (Mapache Ingenioso)',
      category: 'mascotas',
      cost: 190,
      icon: 'assets/mascots/raccoon.svg',
      desc: 'Experto emprendedor en reunir monedas y cuidar cada centavo.',
      rarity: 'epica',
      type: 'pet',
      petKey: 'raccoon'
    },
    {
      id: 'pet-axolotl',
      name: 'Ajolopeso (Ajolote Mágico)',
      category: 'mascotas',
      cost: 210,
      icon: 'assets/mascots/axolotl.svg',
      desc: 'Criatura mística acuática con perla brillante de constancia financiera.',
      rarity: 'epica',
      type: 'pet',
      petKey: 'axolotl'
    },
    {
      id: 'pet-panda',
      name: 'Pandahorro (Panda Paciente)',
      category: 'mascotas',
      cost: 220,
      icon: 'assets/mascots/panda.svg',
      desc: 'Tranquilo y perseverante. Sabe que el árbol del ahorro crece poco a poco.',
      rarity: 'epica',
      type: 'pet',
      petKey: 'panda'
    },
    {
      id: 'pet-penguin',
      name: 'Pingüipeso (Pingüino Explorador)',
      category: 'mascotas',
      cost: 240,
      icon: 'assets/mascots/penguin.svg',
      desc: 'Valiente aventurero ártico equipado con bufanda para nuevas expediciones.',
      rarity: 'legendaria',
      type: 'pet',
      petKey: 'penguin'
    },
    {
      id: 'pet-capybara',
      name: 'Capibanco (Capibara Sabio)',
      category: 'mascotas',
      cost: 260,
      icon: 'assets/mascots/capybara.svg',
      desc: 'El maestro zen de las finanzas: cero estrés, decisiones sabias y paz mental.',
      rarity: 'legendaria',
      type: 'pet',
      petKey: 'capybara'
    },

    // === PERSONAJES Y SKINS ===
    {
      id: 'skin-explorer',
      name: 'Pigcoin Explorador',
      category: 'personajes',
      cost: 110,
      icon: 'assets/characters/panchito-avatar.svg',
      desc: 'Traje de safari y mochila de cuero para recorrer los 5 mundos.',
      rarity: 'rara',
      type: 'skin',
      skinKey: 'explorer'
    },
    {
      id: 'skin-merchant',
      name: 'Atuendo de Comerciante',
      category: 'personajes',
      cost: 120,
      icon: 'assets/characters/clara-merchant.svg',
      desc: 'Mandil de mercado con bolsillos para registrar compras y vueltos.',
      rarity: 'rara',
      type: 'skin',
      skinKey: 'merchant'
    },
    {
      id: 'skin-inventor',
      name: 'Atuendo de Jorge el Inventor',
      category: 'personajes',
      cost: 130,
      icon: 'assets/characters/lucas-inventor.svg',
      desc: 'Chaleco naranja y camisa celeste de Jorge para emprender grandes ideas.',
      rarity: 'epica',
      type: 'skin',
      skinKey: 'inventor'
    },
    {
      id: 'skin-banker',
      name: 'Traje Formal de Don Mateo',
      category: 'personajes',
      cost: 140,
      icon: 'assets/characters/mateo-banker.svg',
      desc: 'Chaleco azul marino y reloj de bolsillo para planificar con elegancia.',
      rarity: 'epica',
      type: 'skin',
      skinKey: 'banker'
    },
    {
      id: 'skin-architect',
      name: 'Traje Ejecutivo de Lic. María Paula',
      category: 'personajes',
      cost: 160,
      icon: 'assets/characters/sofia-architect.svg',
      desc: 'Blazer celeste con broche dorado de la Licenciada María Paula para líderes financieros.',
      rarity: 'legendaria',
      type: 'skin',
      skinKey: 'architect'
    },

    // === ROPA, DECORACIONES DE MASCOTA Y MEJORAS ===
    {
      id: 'acc-hat-adventurer',
      name: 'Gorra de Aventurero',
      category: 'accesorios',
      cost: 70,
      icon: 'assets/icons/star.svg',
      desc: 'Se equipa en tu mascota y otorga +3 monedas extra al superar cada nivel.',
      rarity: 'comun',
      type: 'clothing',
      slot: 'hat',
      petDecoKey: 'sombrero',
      emoji: '🧢'
    },
    {
      id: 'acc-glasses-smart',
      name: 'Lentes del Buen Ojo',
      category: 'accesorios',
      cost: 80,
      icon: 'assets/icons/info.svg',
      desc: 'Se equipan en tu mascota y otorgan +5% de XP extra en cada nivel.',
      rarity: 'rara',
      type: 'clothing',
      slot: 'glasses',
      petDecoKey: 'lentes',
      emoji: '👓'
    },
    {
      id: 'acc-backpack-leather',
      name: 'Mochila de Expedición',
      category: 'accesorios',
      cost: 90,
      icon: 'assets/icons/backpack.svg',
      desc: 'Se equipa en tu mascota y otorga +4 monedas extra al superar cada nivel.',
      rarity: 'rara',
      type: 'clothing',
      slot: 'backpack',
      petDecoKey: 'mochila',
      emoji: '🎒'
    },
    {
      id: 'acc-bow-pink',
      name: 'Lazo Festivo de Mascota',
      category: 'accesorios',
      cost: 60,
      icon: 'assets/icons/star.svg',
      desc: 'Tierno lazo visible en tu mascota que otorga +3 monedas extra por nivel.',
      rarity: 'comun',
      type: 'clothing',
      slot: 'bow',
      petDecoKey: 'lazo',
      emoji: '🎀'
    },
    {
      id: 'acc-aura-gold',
      name: 'Aura Brillante Dorada',
      category: 'accesorios',
      cost: 130,
      icon: 'assets/icons/streak.svg',
      desc: 'Resplandor dorado en tu mascota que otorga +10% de monedas extra por nivel.',
      rarity: 'legendaria',
      type: 'clothing',
      slot: 'aura',
      petDecoKey: 'brillante',
      emoji: '✨'
    },
    {
      id: 'glow',
      name: 'Luz de Ahorro (+20% Monedas)',
      category: 'accesorios',
      cost: 80,
      icon: 'assets/icons/star.svg',
      desc: 'Mejora permanente que aumenta un +20% las monedas ganadas en cada isla.',
      rarity: 'epica',
      type: 'powerup',
      powerKey: 'glow'
    },
    {
      id: 'coinboost',
      name: 'Bono 1.5× de Monedas',
      category: 'accesorios',
      cost: 150,
      icon: 'assets/icons/coin.svg',
      desc: 'Multiplica tus ganancias de monedas por 1.5× en el próximo nivel que completes.',
      rarity: 'rara',
      type: 'powerup',
      powerKey: 'coinboost'
    },

    // === DECORACIONES PARA "MI PLAZA" ===
    {
      id: 'dec-fountain',
      name: 'Fuente Marina de los Deseos',
      category: 'decoracion',
      cost: 80,
      icon: 'assets/decorations/fountain.svg',
      desc: 'Elegante fuente de agua cristalina para tu plaza personal.',
      rarity: 'comun',
      type: 'decoration',
      decorKey: 'fountain'
    },
    {
      id: 'dec-tree-gold',
      name: 'Árbol Dorado del Ahorro',
      category: 'decoracion',
      cost: 90,
      icon: 'assets/decorations/tree-gold.svg',
      desc: 'Frondoso árbol con hojas de oro que embellece tu espacio.',
      rarity: 'rara',
      type: 'decoration',
      decorKey: 'tree-gold'
    },
    {
      id: 'dec-bench',
      name: 'Banca de la Paciencia',
      category: 'decoracion',
      cost: 50,
      icon: 'assets/decorations/bench.svg',
      desc: 'Cómoda banca de hierro y madera para reflexionar tus metas.',
      rarity: 'comun',
      type: 'decoration',
      decorKey: 'bench'
    },
    {
      id: 'dec-lantern',
      name: 'Farol Victoriano',
      category: 'decoracion',
      cost: 60,
      icon: 'assets/decorations/lantern.svg',
      desc: 'Ilumina las calles de tu plaza con luz cálida y acogedora.',
      rarity: 'comun',
      type: 'decoration',
      decorKey: 'lantern'
    },
    {
      id: 'dec-flowerbed',
      name: 'Jardín de Flores Multicolor',
      category: 'decoracion',
      cost: 45,
      icon: 'assets/decorations/flowerbed.svg',
      desc: 'Flores aromáticas que alegran la plaza de cualquier ahorrador.',
      rarity: 'comun',
      type: 'decoration',
      decorKey: 'flowerbed'
    },
    {
      id: 'dec-statue-pig',
      name: 'Estatua Dorada de Pigcoin',
      category: 'decoracion',
      cost: 150,
      icon: 'assets/decorations/statue-pig.svg',
      desc: 'Monumento en mármol y oro que honra tu constancia financiera.',
      rarity: 'legendaria',
      type: 'decoration',
      decorKey: 'statue-pig'
    },
    {
      id: 'dec-windmill',
      name: 'Molino de Energía Sostenible',
      category: 'decoracion',
      cost: 110,
      icon: 'assets/decorations/windmill.svg',
      desc: 'Molino giratorio que representa el aprovechamiento inteligente de recursos.',
      rarity: 'rara',
      type: 'decoration',
      decorKey: 'windmill'
    },
    {
      id: 'dec-lighthouse',
      name: 'Faro Costero Protector',
      category: 'decoracion',
      cost: 120,
      icon: 'assets/decorations/lighthouse.svg',
      desc: 'Guía marítima que cuida tus embarcaciones comerciales.',
      rarity: 'epica',
      type: 'decoration',
      decorKey: 'lighthouse'
    },
    {
      id: 'dec-gazebo',
      name: 'Kiosko Musical de la Plaza',
      category: 'decoracion',
      cost: 130,
      icon: 'assets/decorations/gazebo.svg',
      desc: 'Pabellón techado para celebrar festivales y ferias.',
      rarity: 'epica',
      type: 'decoration',
      decorKey: 'gazebo'
    },
    {
      id: 'dec-chest-royal',
      name: 'Cofre Real de Tesoros',
      category: 'decoracion',
      cost: 140,
      icon: 'assets/decorations/chest-royal.svg',
      desc: 'Cofre decorativo con remaches dorados que guarda tus recuerdos.',
      rarity: 'epica',
      type: 'decoration',
      decorKey: 'chest-royal'
    },

    // === MÚSICA Y AMBIENTES ===
    {
      id: 'music-calm',
      name: 'Pista Acústica: Calma',
      category: 'musica',
      cost: 70,
      icon: 'assets/icons/music.svg',
      desc: 'Melodía suave y relajante para concentrarte al pensar.',
      rarity: 'comun',
      type: 'music',
      trackKey: 'calm'
    },
    {
      id: 'music-jungle',
      name: 'Pista Tropical: Jungla',
      category: 'musica',
      cost: 90,
      icon: 'assets/icons/music.svg',
      desc: 'Ritmos alegres de aventura para explorar las islas.',
      rarity: 'rara',
      type: 'music',
      trackKey: 'jungle'
    },
    {
      id: 'music-space',
      name: 'Pista Sintetizador: Espacial',
      category: 'musica',
      cost: 110,
      icon: 'assets/icons/music.svg',
      desc: 'Ondas electrónicas futuristas inspiradas en la metrópolis.',
      rarity: 'epica',
      type: 'music',
      trackKey: 'space'
    },
    {
      id: 'music-market',
      name: 'Pista Festiva: El Gran Mercado',
      category: 'musica',
      cost: 100,
      icon: 'assets/icons/music.svg',
      desc: 'Música animada de feria comercial para incentivar buenas compras.',
      rarity: 'rara',
      type: 'music',
      trackKey: 'market'
    },
    {
      id: 'music-metropolis',
      name: 'Pista Urbana: Metrópolis',
      category: 'musica',
      cost: 120,
      icon: 'assets/icons/music.svg',
      desc: 'Melodía moderna inspirada en grandes decisiones y rascacielos.',
      rarity: 'epica',
      type: 'music',
      trackKey: 'metropolis'
    }
  ];

  let activeCategory = 'all';
  let searchQuery = '';
  let pendingPurchase = null;

  function renderStore() {
    const grid = document.querySelector('.store-grid');
    const coinsDisp = document.getElementById('store-coins-display');
    if (coinsDisp) coinsDisp.innerText = window.AF.gameState.coins;
    if (!grid) return;

    const state = window.AF.gameState;

    const filtered = shopCatalog.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch = !searchQuery || item.name.toLowerCase().includes(searchQuery) || item.desc.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 30px; color: var(--text-muted);">
          <p style="font-size: 1.2rem; font-family: var(--font-game);">🔍 No se encontraron artículos con ese nombre.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isOwned = checkOwnership(item);
      const isPack = item.type === 'pack';
      const totalPoolLen = window.AF.collections?.cardPool?.length || 36;
      const allCardsOwned = isPack && (state.cards?.owned?.length || 0) >= totalPoolLen;

      let btnLabel = `${item.cost} monedas`;
      let btnDisabled = false;

      if (isOwned && !isPack) {
        btnLabel = 'En colección ✅';
        btnDisabled = true;
      } else if (allCardsOwned) {
        btnLabel = '¡Colección Completa! 🏆';
        btnDisabled = true;
      }

      return `
        <div class="store-item-card" data-category="${item.category}">
          <span class="item-rarity-tag rarity-${item.rarity}">${item.rarity}</span>
          <div class="store-card-icon">
            <img src="${item.icon}" alt="${item.name}">
          </div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <div class="store-item-footer">
            <button class="btn store-item-buy-btn" 
                    ${btnDisabled ? 'disabled' : ''}
                    onclick="window.AF.shop.requestPurchase('${item.id}')">
              ${btnLabel}
            </button>
            ${isPack ? `
              <button class="pack-info-btn" type="button" 
                      title="Ver probabilidades del sobre"
                      onclick="window.AF.collections.showPackProbabilities('${item.packType}')">i</button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function checkOwnership(item) {
    const state = window.AF.gameState;
    if (item.type === 'pet') {
      return state.pet?.unlockedPets?.includes(item.petKey);
    }
    if (item.type === 'skin') {
      return state.inventory?.unlockedSkins?.includes(item.skinKey);
    }
    if (item.type === 'clothing') {
      const unlockedList = state.inventory?.unlockedClothing || [];
      return unlockedList.includes(item.slot) || Boolean(state.inventory?.clothing?.[item.slot]);
    }
    if (item.type === 'powerup') {
      if (item.powerKey === 'glow') return Boolean(state.inventory?.glow);
      return false;
    }
    if (item.type === 'decoration') {
      return state.inventory?.ownedDecorations?.includes(item.decorKey);
    }
    if (item.type === 'music') {
      return state.music?.unlockedTracks?.includes(item.trackKey);
    }
    return false;
  }

  let shopToastTimer = null;
  function showShopFloatingToast(text, isError = false) {
    document.querySelectorAll('#shop-floating-toast').forEach(el => el.remove());
    if (shopToastTimer) clearTimeout(shopToastTimer);

    const toast = document.createElement('div');
    toast.id = 'shop-floating-toast';
    toast.className = isError ? 'feedback-error' : 'feedback-success';
    toast.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:5000;padding:22px 26px;border-radius:24px;text-align:center;max-width:460px;width:90%;font-weight:700;';
    toast.innerHTML = `
      <div class="feedback-badge-header">${isError ? '⚠️ MONEDAS INSUFICIENTES' : '🛍️ ¡COMPRA EXITOSA!'}</div>
      <div class="feedback-main-text" style="margin-top:6px;">${text}</div>
    `;
    document.body.appendChild(toast);
    shopToastTimer = setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function requestPurchase(itemId) {
    const item = shopCatalog.find(i => i.id === itemId);
    if (!item) return;

    const state = window.AF.gameState;
    const msg = document.getElementById('store-message');

    if (state.coins < item.cost) {
      const diff = item.cost - state.coins;
      const warning = `Te faltan ${diff} monedas para adquirir "${item.name}". ¡Supera una isla o misión para ganarlas!`;
      if (msg) msg.innerText = warning;
      showShopFloatingToast(warning, true);
      window.AF.audio.speakText(warning);
      window.AF.audio.playWrong();
      return;
    }

    pendingPurchase = item;
    openBuyConfirmModal(item);
  }

  function openBuyConfirmModal(item) {
    const modal = document.getElementById('buy-confirm-modal');
    if (!modal) return executePurchase(item);

    // Mover el modal directamente a document.body para que siempre flote centrado en la pantalla actual
    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    const title = document.getElementById('buy-confirm-title');
    const desc = document.getElementById('buy-confirm-desc');

    const state = window.AF.gameState;

    if (title) title.innerText = `¿Comprar ${item.name}?`;
    if (desc) {
      desc.innerHTML = `
        <div style="margin:10px auto;">
          <img src="${item.icon}" alt="${item.name}" width="64" height="64" style="object-fit:contain;">
        </div>
        <div style="margin-bottom:10px;">${item.desc}</div>
        <div style="background:var(--surface-subtle);border-radius:12px;padding:10px;font-weight:700;color:var(--text-main);">
          Costo: <span style="color:var(--orange-accent);">${item.cost} 🪙</span> • Te quedarán: <span style="color:var(--green-success);">${state.coins - item.cost} 🪙</span>
        </div>
      `;
    }

    modal.classList.remove('hidden');
    const confirmButton = document.getElementById('btn-buy-confirm-yes');
    const cancelButton = document.getElementById('btn-buy-confirm-cancel');
    if (confirmButton) {
      confirmButton.onclick = () => {
        const purchase = pendingPurchase;
        pendingPurchase = null;
        modal.classList.add('hidden');
        if (purchase) executePurchase(purchase);
      };
      confirmButton.focus();
    }
    if (cancelButton) {
      cancelButton.onclick = () => {
        pendingPurchase = null;
        modal.classList.add('hidden');
      };
    }
  }

  function executePurchase(item) {
    const state = window.AF.gameState;
    state.coins -= item.cost;
    window.AF.economy.recordTransaction('spent', item.cost, `Comprado en tienda: ${item.name}`);
    window.AF.audio.playCashRegister();
    window.AF.economy.launchConfetti(40);

    const msg = document.getElementById('store-message');
    let resultText = '';

    if (item.type === 'pack') {
      const card = window.AF.collections ? window.AF.collections.openCardPack(item.packType) : null;
      if (card) {
        resultText = `¡Has abierto un ${item.name} y descubierto "${card.name}"! Revisa tu Álbum de Cartas.`;
      } else {
        state.coins += item.cost;
        resultText = '¡Ya posees todas las cartas disponibles en este sobre!';
      }
    } else if (item.type === 'pet') {
      if (!state.pet.unlockedPets.includes(item.petKey)) {
        state.pet.unlockedPets.push(item.petKey);
      }
      state.pet.activePet = item.petKey;
      if (state.pet.unlockedPets.length >= 10) state.achievements.allPetsAdopted = true;
      resultText = `¡Has adoptado a ${item.name}! Ahora es tu compañera activa.`;
    } else if (item.type === 'skin') {
      if (!state.inventory.unlockedSkins.includes(item.skinKey)) {
        state.inventory.unlockedSkins.push(item.skinKey);
      }
      state.inventory.activeSkin = item.skinKey;
      state.achievements.buySkin = true;
      resultText = `¡${item.name} equipada con éxito en tu personaje!`;
    } else if (item.type === 'clothing') {
      state.inventory.unlockedClothing = Array.isArray(state.inventory.unlockedClothing) ? state.inventory.unlockedClothing : [];
      if (!state.inventory.unlockedClothing.includes(item.slot)) {
        state.inventory.unlockedClothing.push(item.slot);
      }
      state.inventory.clothing[item.slot] = item.emoji;
      state.pet.activeDecorations = Array.isArray(state.pet.activeDecorations) ? state.pet.activeDecorations : [];
      if (item.petDecoKey && !state.pet.activeDecorations.includes(item.petDecoKey)) {
        state.pet.activeDecorations.push(item.petDecoKey);
      }
      resultText = `¡${item.name} (${item.emoji}) equipada en tu mascota con su bono activo!`;
    } else if (item.type === 'powerup') {
      if (item.powerKey === 'glow') {
        state.inventory.glow = true;
        resultText = '¡Luz de Ahorro activada! Ahora ganas +20% de monedas en cada nivel.';
      } else if (item.powerKey === 'coinboost') {
        state.inventory.coinboost = (state.inventory.coinboost || 0) + 1;
        resultText = `¡Bono 1.5× listo! Usos disponibles: ${state.inventory.coinboost}.`;
      }
    } else if (item.type === 'decoration') {
      if (!state.inventory.ownedDecorations.includes(item.decorKey)) {
        state.inventory.ownedDecorations.push(item.decorKey);
      }
      resultText = `¡${item.name} guardada en tu inventario! Puedes colocarla en Mi Plaza.`;
    } else if (item.type === 'music') {
      if (!state.music.unlockedTracks.includes(item.trackKey)) {
        state.music.unlockedTracks.push(item.trackKey);
      }
      state.music.activeTrack = item.trackKey;
      state.settings = state.settings || {};
      state.settings.music = true;
      if (window.AF.audio && window.AF.audio.startBackgroundMusic) {
        window.AF.audio.startBackgroundMusic();
      }
      const btnMus = document.getElementById('btn-music');
      if (btnMus) {
        btnMus.innerText = '🎵 Música ON';
        btnMus.setAttribute('aria-pressed', 'true');
      }
      resultText = `¡${item.name} desbloqueada y sonando ahora!`;
    }

    if (msg && resultText) msg.innerText = resultText;
    if (resultText && window.AF.screenVisuals?.setShopKeeperLine) {
      window.AF.screenVisuals.setShopKeeperLine(`🎉 ${resultText}`);
    }
    if (item.type !== 'pack' && resultText) {
      showShopFloatingToast(resultText, false);
    }

    if (window.AF.missions && window.AF.missions.checkWeeklyMissions) {
      window.AF.missions.checkWeeklyMissions();
    }
    window.AF.saveState();
    window.AF.mapManager.renderCurrentWorldMap();
    renderStore();
    window.updateUI();
    pendingPurchase = null;
  }

  function setCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll('.store-tab').forEach(t => {
      const match = (t.dataset.tab || 'all') === cat;
      t.classList.toggle('active', match);
      t.setAttribute('aria-pressed', String(match));
    });
    const catTips = {
      all: '¡Bienvenido al mostrador! Mira con calma y compra solo lo que te ilusione y te ayude.',
      sobres: '🃏 ¡Los sobres tienen 36 cartas vectoriales sin repetidos! Toca el sobre para rasgarlo.',
      accesorios: '🎩 Cada gorra, lentes o moño equipa a tu mascota en vivo y suma monedas extra.',
      mascotas: '🐾 Adopta nuevos compañeros: cada mascota tiene un poder financiero especial.',
      personajes: '🧑‍💼 Desbloquea trajes de mentores para lucirlos en tu perfil e inventario.',
      decoracion: '⛲ ¡Las decoraciones que pongas en Mi Plaza te regalan monedas pasivas en cada nivel!',
      musica: '🎵 Consigue nuevas pistas musicales para escucharlas en tu tocadiscos.'
    };
    if (window.AF.screenVisuals?.setShopKeeperLine) {
      window.AF.screenVisuals.setShopKeeperLine(catTips[cat] || catTips.all);
    }
    renderStore();
  }

  function setSearch(query) {
    searchQuery = query.toLowerCase().trim();
    renderStore();
  }

  window.AF.shop = {
    catalog: shopCatalog,
    renderStore,
    requestPurchase,
    executePurchase,
    setCategory,
    setSearch
  };

  // Globales para compatibilidad
  window.renderStore = renderStore;
  window.buyItem = function(reward, cost) {
    const item = shopCatalog.find(i => i.id === reward);
    if (item) requestPurchase(item.id);
  };
})();
