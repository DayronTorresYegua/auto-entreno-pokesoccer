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
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    if (!element.contains(document.elementFromPoint(x, y))) return false;
    element.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true, cancelable: true, clientX: x, clientY: y,
      pointerType: 'mouse', isPrimary: true, buttons: 1
    }));
    return true;
  }

  function start() {
    if (!enabled || running) return;
    const panel = document.querySelector('#ovin');
    const board = panel?.querySelector('#sg, #arena, #kg');
    const turn = panel?.querySelector('#gT');
    if (!board || !turn || !board.checkVisibility() || panel.querySelector('#trOk')) {
      message = waiting;
      return;
    }
    observer.disconnect();
    let previousTurn = null;
    let sightTurn = null;
    let balls = new Map();
    running = true;
    message = 'Entrenamiento en curso';

    function tick() {
      if (!board.isConnected || !turn.isConnected || !board.checkVisibility() || panel.querySelector('#trOk')) {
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
      } else if (turn.textContent !== previousTurn) {
        const currentTurn = turn.textContent;
        let target = board.querySelector('[data-sz].aim:not(.miss)');
        if (board.id === 'kg') {
          const sight = board.querySelector('#ks')?.getBoundingClientRect();
          const marker = board.querySelector('#kt');
          const zone = marker?.getBoundingClientRect();
          if (sightTurn === currentTurn && sight && zone && marker.style.width && zone.width > 0) {
            const center = sight.left + sight.width / 2;
            if (Math.abs(center - (zone.left + zone.width / 2)) <= zone.width / 4) {
              target = panel.querySelector('#kGo');
            }
          }
        }
        sightTurn = currentTurn;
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
