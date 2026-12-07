/**
 * ==============================================================================
 * AVENTURA FINANCIERA — GESTOR UNIVERSAL DE CONTROL / GAMEPAD (1P Y 2P)
 * ==============================================================================
 * Soporta controles Xbox, PlayStation (DualShock / DualSense), Switch y USB
 * genéricos mediante la Gamepad API nativa del navegador (sin instalar drivers).
 *  - Jugador 1 = Control 0 | Jugador 2 = Control 1 (para Cooperativo en Isla Tinta).
 *  - Navegación directa en la Torre de los 7 Jefes 16-Bit y sus combates.
 */

window.AF = window.AF || {};

(function() {
  const DEADZONE = 0.28;
  const prevButtons = [
    { jump: false, dash: false, superBtn: false, back: false, start: false, left: false, right: false, up: false, down: false },
    { jump: false, dash: false, superBtn: false, back: false, start: false, left: false, right: false, up: false, down: false }
  ];
  const currentStates = [makeEmpty(), makeEmpty()];
  let lastConnectedCount = -1;
  let towerFocusIdx = 0;

  function makeEmpty() {
    return {
      connected: false,
      name: '',
      dx: 0,
      dy: 0,
      jump: false,
      dash: false,
      superBtn: false,
      back: false,
      start: false,
      left: false,
      right: false,
      up: false,
      down: false,
      jumpPressed: false,
      dashPressed: false,
      superPressed: false,
      backPressed: false,
      startPressed: false,
      leftPressed: false,
      rightPressed: false,
      upPressed: false,
      downPressed: false
    };
  }

  function btnDown(gp, idx) {
    const b = gp && gp.buttons && gp.buttons[idx];
    return Boolean(b && (b.pressed || b.value > 0.45));
  }

  function pollSlot(gp, slot) {
    const prev = prevButtons[slot];
    if (!gp) {
      const empty = makeEmpty();
      currentStates[slot] = empty;
      Object.keys(prev).forEach(k => { prev[k] = false; });
      return empty;
    }

    const axX = gp.axes && gp.axes.length > 0 ? gp.axes[0] : 0;
    const axY = gp.axes && gp.axes.length > 1 ? gp.axes[1] : 0;
    const dUp = btnDown(gp, 12);
    const dDown = btnDown(gp, 13);
    const dLeft = btnDown(gp, 14);
    const dRight = btnDown(gp, 15);

    let dx = Math.abs(axX) > DEADZONE ? axX : 0;
    let dy = Math.abs(axY) > DEADZONE ? axY : 0;
    if (dLeft) dx = -1;
    if (dRight) dx = 1;
    if (dUp) dy = -1;
    if (dDown) dy = 1;

    const left = dx < -0.45;
    const right = dx > 0.45;
    const up = dy < -0.45;
    const down = dy > 0.45;

    // Estándar W3C: 0=A/Cruz (Saltar/Parry), 1=B/Círculo (Dash/Volver), 5=RB/R1 (Dash), 2=X/Cuadrado o 3=Y/Triángulo o 4=LB (Súper), 9=Start
    const jump = btnDown(gp, 0);
    const dash = btnDown(gp, 1) || btnDown(gp, 5) || btnDown(gp, 7);
    const superBtn = btnDown(gp, 2) || btnDown(gp, 3) || btnDown(gp, 4) || btnDown(gp, 6);
    const back = btnDown(gp, 1) || btnDown(gp, 8);
    const start = btnDown(gp, 9);

    const st = {
      connected: true,
      name: (gp.id || 'Control USB').slice(0, 28),
      dx,
      dy,
      jump,
      dash,
      superBtn,
      back,
      start,
      left,
      right,
      up,
      down,
      jumpPressed: jump && !prev.jump,
      dashPressed: dash && !prev.dash,
      superPressed: superBtn && !prev.superBtn,
      backPressed: back && !prev.back,
      startPressed: start && !prev.start,
      leftPressed: left && !prev.left,
      rightPressed: right && !prev.right,
      upPressed: up && !prev.up,
      downPressed: down && !prev.down
    };

    prev.jump = jump;
    prev.dash = dash;
    prev.superBtn = superBtn;
    prev.back = back;
    prev.start = start;
    prev.left = left;
    prev.right = right;
    prev.up = up;
    prev.down = down;

    currentStates[slot] = st;
    return st;
  }

  function updateStatusBadges(count) {
    document.querySelectorAll('[data-gp-status]').forEach(el => {
      if (count >= 2) {
        el.textContent = 'CONTROLES P1 + P2 ACTIVOS';
        el.classList.add('is-connected');
      } else if (count === 1) {
        el.textContent = 'CONTROL P1 CONECTADO';
        el.classList.add('is-connected');
      } else {
        el.textContent = 'CONECTA CONTROL USB / BT';
        el.classList.remove('is-connected');
      }
    });
  }

  // Navegación automática con Control dentro de la Torre de los 7 Jefes 16-Bit y sus combates
  function handleBossTowerGamepad(p1) {
    if (!p1 || !p1.connected) return;
    const modal = document.getElementById('af-pixel-boss-modal');
    if (modal) {
      const btns = Array.from(modal.querySelectorAll('.pxboss-opt-btn, .pxboss-btn-primary, .pxboss-btn-ghost'))
        .filter(b => !b.disabled && b.offsetParent !== null);
      if (btns.length > 0) {
        if (towerFocusIdx >= btns.length) towerFocusIdx = 0;
        if (p1.downPressed || p1.rightPressed) {
          towerFocusIdx = (towerFocusIdx + 1) % btns.length;
          window.AF.audio?.playTone?.(620, 40, 'triangle', 0.1);
        } else if (p1.upPressed || p1.leftPressed) {
          towerFocusIdx = (towerFocusIdx - 1 + btns.length) % btns.length;
          window.AF.audio?.playTone?.(540, 40, 'triangle', 0.1);
        }
        btns.forEach((b, idx) => b.classList.toggle('is-gp-focus', idx === towerFocusIdx));
        if (p1.jumpPressed) {
          btns[towerFocusIdx]?.click();
          towerFocusIdx = 0;
        }
      }
      if (p1.backPressed) {
        const closeBtn = modal.querySelector('#pxboss-lose-exit, #pxboss-win-continue, .modal-close-btn');
        if (closeBtn) closeBtn.click();
      }
      return;
    }

    const towerScreen = document.getElementById('screen-boss-tower');
    if (!towerScreen || !towerScreen.classList.contains('active')) return;
    const pb = window.AF.pixelBoss;
    if (!pb) return;

    if (p1.leftPressed && typeof pb.stepTowerSelection === 'function') {
      pb.stepTowerSelection(-1);
    } else if (p1.rightPressed && typeof pb.stepTowerSelection === 'function') {
      pb.stepTowerSelection(1);
    } else if (p1.jumpPressed && typeof pb.fightSelectedFloor === 'function') {
      pb.fightSelectedFloor();
    } else if (p1.superPressed && typeof pb.startBossRush === 'function') {
      pb.startBossRush();
    } else if (p1.backPressed && typeof window.showScreen === 'function') {
      window.showScreen('screen-map');
    }
  }

  function tickLoop() {
    let rawPads = [];
    try {
      if (navigator.getGamepads) {
        rawPads = Array.from(navigator.getGamepads()).filter(Boolean);
      }
    } catch (_) {}

    const p1 = pollSlot(rawPads[0] || null, 0);
    pollSlot(rawPads[1] || null, 1);

    const count = rawPads.length;
    if (count !== lastConnectedCount) {
      lastConnectedCount = count;
      updateStatusBadges(count);
      window.dispatchEvent(new CustomEvent('af-gamepad-change', {
        detail: { count, p1: currentStates[0], p2: currentStates[1] }
      }));
    }

    handleBossTowerGamepad(p1);
    requestAnimationFrame(tickLoop);
  }

  window.addEventListener('gamepadconnected', () => {
    lastConnectedCount = -1;
  });
  window.addEventListener('gamepaddisconnected', () => {
    lastConnectedCount = -1;
  });

  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(tickLoop);
  }

  window.AF.gamepad = {
    getPlayerState(slot = 0) {
      return currentStates[slot] || makeEmpty();
    },
    getConnectedCount() {
      return (currentStates[0].connected ? 1 : 0) + (currentStates[1].connected ? 1 : 0);
    },
    refreshBadges() {
      updateStatusBadges(this.getConnectedCount());
    }
  };
})();
