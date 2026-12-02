(() => {
  let frame = 0;
  let running = false;
  const waiting = 'Activo · Esperando entrenamiento';
  let message = waiting;
  let enabled = true;
  const observer = new MutationObserver(start);
  const planner = createTrainingPlanner(() => enabled);

  function watch() {
    if (!enabled) return;
    observer.observe(document, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ['class', 'style', 'hidden', 'id']
    });
    start();
  }

  function stop(reason) {
    cancelAnimationFrame(frame);
    running = false;
    message = reason;
  }

  function press(element) {
    if (element.matches(':disabled')) return false;
    let rect = element.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= innerHeight || rect.right <= 0 || rect.left >= innerWidth) {
      element.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: 'instant'});
      rect = element.getBoundingClientRect();
    }
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const target = document.elementFromPoint(x, y);
    if (!element.contains(target)) return false;
    target.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y,
      pointerType: 'mouse', isPrimary: true, buttons: 1
    }));
    return true;
  }

  function start() {
    if (!enabled || running) return;
    const panel = document.querySelector('#ovin');
    const board = visibleTrainingBoard(panel);
    if (!board?.checkVisibility() || panel.querySelector('#trOk')?.checkVisibility()) {
      message = waiting;
      return;
    }
    observer.disconnect();
    let previousTurn = null;
    let observedKickTurn;
    let lastSightPosition;
    let balls = new Map();
    running = true;
    message = 'Entrenamiento en curso';

    function tick() {
      if (!board.isConnected || !board.checkVisibility() || panel.querySelector('#trOk')?.checkVisibility()) {
        stop(waiting);
        watch();
        return;
      }
      if (board.id === 'arena') {
        const visible = new Map();
        for (const ball of board.querySelectorAll('.tball:not(.got)')) {
          if (!ball.checkVisibility()) continue;
          const position = ball.style.left + '/' + ball.style.top;
          if (balls.get(ball) === position || press(ball)) visible.set(ball, position);
        }
        balls = visible;
      } else if (board.id === 'kg') {
        const currentTurn = panel.querySelector('#gT')?.textContent;
        const sight = board.querySelector('#ks');
        const zone = board.querySelector('#kt');
        const position = parseFloat(sight?.style.left);
        const center = parseFloat(zone?.style.left);
        const width = parseFloat(zone?.style.width);
        // El juego actualiza el turno antes de dibujar la nueva posición de la mira.
        const moving = observedKickTurn === currentTurn && Number.isFinite(lastSightPosition) &&
          position !== lastSightPosition;
        const shoot = panel.querySelector('#kGo');
        if (moving && currentTurn && currentTurn !== previousTurn && shoot?.checkVisibility() &&
            !shoot.disabled && width > 0 && Math.abs(position - center) <= width / 2) {
          previousTurn = currentTurn;
          shoot.dispatchEvent(new PointerEvent('pointerdown', {
            bubbles: true, cancelable: true, pointerType: 'mouse', isPrimary: true, buttons: 1
          }));
        }
        observedKickTurn = currentTurn;
        lastSightPosition = position;
      } else {
        const currentTurn = panel.querySelector('#gT')?.textContent;
        if (currentTurn === undefined || currentTurn === previousTurn) {
          frame = requestAnimationFrame(tick);
          return;
        }
        const target = board.querySelector('[data-sz].aim:not(.miss)');
        if (target && press(target)) previousTurn = currentTurn;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  chrome.runtime.onMessage.addListener((command, sender, respond) => {
    if (command === 'start' && !enabled) {
      enabled = true;
      watch();
    }
    if (command === 'stop') {
      enabled = false;
      observer.disconnect();
      stop('En pausa');
      planner.cancel();
    }
    respond({enabled, running, message: planner.progress() || message});
  });
  window.addEventListener('pagehide', () => {
    observer.disconnect();
    planner.cancel();
    stop(enabled ? waiting : 'En pausa');
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) watch();
  });
  watch();
})();
