/**
 * ==============================================================================
 * AVENTURA FINANCIERA — SERVICE WORKER (PWA MULTIPLATAFORMA 100% OFFLINE)
 * ==============================================================================
 * Precache completo de todos los módulos JS, hojas CSS, ilustraciones SVG/JPG,
 * íconos PNG e idiomas para funcionar al 100% sin internet en Android, iPad,
 * Chromebooks y navegadores de escritorio.
 */

const CACHE_NAME = 'aventura-financiera-global-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './assets/badges/badge-banker.svg',
  './assets/badges/badge-inventor.svg',
  './assets/badges/badge-investor.svg',
  './assets/badges/badge-master.svg',
  './assets/badges/badge-merchant.svg',
  './assets/badges/badge-novice.svg',
  './assets/badges/badge-saver.svg',
  './assets/badges/badge-strategist.svg',
  './assets/badges/badge-titan.svg',
  './assets/characters/clara-merchant.svg',
  './assets/characters/lucas-inventor.svg',
  './assets/characters/mateo-banker.svg',
  './assets/characters/panchito-avatar.svg',
  './assets/characters/rey-deuda.svg',
  './assets/characters/sofia-architect.svg',
  './assets/decorations/bench.svg',
  './assets/decorations/chest-royal.svg',
  './assets/decorations/flowerbed.svg',
  './assets/decorations/fountain.svg',
  './assets/decorations/gazebo.svg',
  './assets/decorations/lantern.svg',
  './assets/decorations/lighthouse.svg',
  './assets/decorations/statue-pig.svg',
  './assets/decorations/tree-gold.svg',
  './assets/decorations/windmill.svg',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/backpack.svg',
  './assets/icons/budget.svg',
  './assets/icons/cards.svg',
  './assets/icons/check.svg',
  './assets/icons/chest.svg',
  './assets/icons/coin.svg',
  './assets/icons/decor.svg',
  './assets/icons/events.svg',
  './assets/icons/gem.svg',
  './assets/icons/info.svg',
  './assets/icons/lock.svg',
  './assets/icons/map.svg',
  './assets/icons/music.svg',
  './assets/icons/pet.svg',
  './assets/icons/profile.svg',
  './assets/icons/pwa-192.png',
  './assets/icons/pwa-512.png',
  './assets/icons/seal-check.svg',
  './assets/icons/shield.svg',
  './assets/icons/star.svg',
  './assets/icons/store.svg',
  './assets/icons/streak.svg',
  './assets/icons/trophy.svg',
  './assets/icons/world.svg',
  './assets/islands/island-1.svg',
  './assets/islands/island-10.svg',
  './assets/islands/island-11.svg',
  './assets/islands/island-2.svg',
  './assets/islands/island-3.svg',
  './assets/islands/island-4.svg',
  './assets/islands/island-5.svg',
  './assets/islands/island-6.svg',
  './assets/islands/island-7.svg',
  './assets/islands/island-8.svg',
  './assets/islands/island-9.svg',
  './assets/locations/m2-1-mercado.svg',
  './assets/locations/m2-2-plaza.svg',
  './assets/locations/m2-3-tienda.svg',
  './assets/locations/m2-4-puerto.svg',
  './assets/locations/m2-5-calle.svg',
  './assets/locations/m2-6-intercambio.svg',
  './assets/locations/m3-1-banco.svg',
  './assets/locations/m3-2-plaza.svg',
  './assets/locations/m3-301-corto.svg',
  './assets/locations/m3-301-largo.svg',
  './assets/locations/m3-301-mediano.svg',
  './assets/locations/m3-302-alcancia.svg',
  './assets/locations/m3-302-hormiga.svg',
  './assets/locations/m3-303-sobres.svg',
  './assets/locations/m3-304-emergencia.svg',
  './assets/locations/m3-305-suenos.svg',
  './assets/locations/m3-306-familia.svg',
  './assets/locations/m3-3-torre.svg',
  './assets/locations/m3-4-alcancias.svg',
  './assets/locations/m3-5-parque.svg',
  './assets/locations/m3-6-planificacion.svg',
  './assets/locations/m4-1-inventores.svg',
  './assets/locations/m4-2-taller.svg',
  './assets/locations/m4-3-feria.svg',
  './assets/locations/m4-4-plaza.svg',
  './assets/locations/m4-5-fabrica.svg',
  './assets/locations/m4-6-creadores.svg',
  './assets/locations/m5-1-centro.svg',
  './assets/locations/m5-2-torre.svg',
  './assets/locations/m5-3-museo.svg',
  './assets/locations/m5-4-innovacion.svg',
  './assets/locations/m5-5-plaza.svg',
  './assets/locations/m5-6-academia.svg',
  './assets/mascots/axolotl.svg',
  './assets/mascots/capybara.svg',
  './assets/mascots/cat.svg',
  './assets/mascots/dog.svg',
  './assets/mascots/fox.svg',
  './assets/mascots/panda.svg',
  './assets/mascots/penguin.svg',
  './assets/mascots/pig.svg',
  './assets/mascots/rabbit.svg',
  './assets/mascots/raccoon.svg',
  './assets/mascots/turtle.svg',
  './assets/worlds/world-1.svg',
  './assets/worlds/world-2.svg',
  './assets/worlds/world-3.svg',
  './assets/worlds/world-4.svg',
  './assets/worlds/world-5.svg',
  './assets/worlds/world-bg-1.jpg',
  './assets/worlds/world-bg-2.jpg',
  './assets/worlds/world-bg-3.jpg',
  './assets/worlds/world-bg-4.jpg',
  './assets/worlds/world-bg-5.jpg',
  './css/album-plaza.css',
  './css/characters.css',
  './css/extra-features.css',
  './css/games.css',
  './css/home-screens.css',
  './css/inventory.css',
  './css/main.css',
  './css/map.css',
  './css/missions.css',
  './css/pro-arcade-suite.css',
  './css/pro-upgrade.css',
  './css/responsive.css',
  './css/screen-visuals.css',
  './css/shop.css',
  './css/story-mode.css',
  './css/studio-ui.css',
  './css/visual-polish.css',
  './css/worlds.css',
  './css/worlds-alias.css',
  './js/accessibility.js',
  './js/adaptive-engine.js',
  './js/arcade-games.js',
  './js/arcade-games-extra.js',
  './js/characters.js',
  './js/collections.js',
  './js/cuphead-world.js',
  './js/dynamic-audio.js',
  './js/economy.js',
  './js/extra-features.js',
  './js/fun-hub.js',
  './js/gamepad-manager.js',
  './js/games/world1.js',
  './js/games/world2.js',
  './js/games/world3.js',
  './js/games/world4.js',
  './js/games/world5.js',
  './js/game-state.js',
  './js/i18n.js',
  './js/i18n-intl.js',
  './js/inventory.js',
  './js/kart-3d.js',
  './js/main.js',
  './js/map-manager.js',
  './js/missions.js',
  './js/pixel-boss.js',
  './js/pro-arcade-suite.js',
  './js/pro-features.js',
  './js/pwa-install.js',
  './js/rey-deuda-boss.js',
  './js/rural-mode.js',
  './js/save-system.js',
  './js/screen-visuals.js',
  './js/shop.js',
  './js/story-mode.js',
  './js/studio-motion.js',
  './js/teacher-bridge.js',
  './js/time-lab.js',
  './js/visual-polish.js',
  './js/world-manager.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Precarga resiliente por lotes para asegurar instalación incluso en redes escolares lentas
      const chunkSize = 20;
      for (let i = 0; i < CORE_ASSETS.length; i += chunkSize) {
        const chunk = CORE_ASSETS.slice(i, i + chunkSize);
        await Promise.all(
          chunk.map((url) =>
            cache.add(url).catch(() => {})
          )
        );
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  // Nunca cachear endpoints dinámicos locales (/api/tts, /api/sync-save, /api/teacher-config)
  if (reqUrl.pathname.startsWith('/api/')) return;
  if (reqUrl.origin !== self.location.origin) return;

  // Cache-First con actualización en segundo plano (Stale-While-Revalidate) para carga instantánea 100% offline
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached || caches.match('./index.html'));

      return cached || networkFetch;
    })
  );
});