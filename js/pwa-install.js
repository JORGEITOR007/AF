/**
 * ==============================================================================
 * AVENTURA FINANCIERA — GESTOR PWA MULTIPLATAFORMA 100% OFFLINE
 * ==============================================================================
 * Registra el Service Worker (sw.js) cuando el juego corre por HTTPS/HTTP
 * (Android, iPad, Chromebooks, GitHub Pages, Netlify) y muestra el botón
 * "📲 Instalar App" dentro del Menú únicamente cuando el navegador lo ofrece.
 */

window.AF = window.AF || {};

(function() {
  let deferredPrompt = null;

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    // Evitar errores en file:// o en el servidor embebido efímero del .exe de Windows
    const proto = window.location.protocol;
    const isDesktopExeHost = proto === 'http:' &&
      (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
      window.location.port !== '' && window.location.port !== '80' && window.location.port !== '443';
    if (proto !== 'https:' && !(!isDesktopExeHost && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))) {
      return;
    }
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    });
  }

  function showMenuInstallButton() {
    const container = document.querySelector('#header-menu-panel .menu-category-btns') || document.querySelector('.menu-category-btns');
    if (!container || document.getElementById('btn-pwa-install-menu')) return;
    const btn = document.createElement('button');
    btn.id = 'btn-pwa-install-menu';
    btn.type = 'button';
    btn.className = 'menu-svg-btn';
    btn.style.cssText = 'border-color:#fb923c;background:linear-gradient(135deg,#f97316,#ea580c);color:#ffffff;';
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>📲 Instalar App</span>';
    btn.onclick = async () => {
      if (!deferredPrompt) return;
      document.getElementById('header-menu-panel')?.classList.add('hidden');
      try {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
      } catch (_) {}
      deferredPrompt = null;
      btn.remove();
    };
    container.appendChild(btn);
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showMenuInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    document.getElementById('btn-pwa-install-menu')?.remove();
  });

  registerServiceWorker();

  window.AF.pwa = {
    canInstall: () => Boolean(deferredPrompt),
    showMenuInstallButton
  };
})();
