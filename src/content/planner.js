function visibleTrainingBoard(panel) {
  return Array.from(panel?.querySelectorAll('#sg, #arena, #kg') || [])
    .find(board => board.checkVisibility());
}

function createTrainingPlanner(isEnabled) {
  const modes = new Map([
    ['VEL', 'Atrapa balones'], ['REG', 'Slalom'], ['PAR', 'Paradas'],
    ['DEF', 'Muro'], ['ATQ', 'Tiros libres'], ['PAS', 'Pases precisos']
  ]);
  const stats = {VEL: 'Velocidad', REG: 'Regate', PAR: 'Paradas', DEF: 'Defensa', ATQ: 'Ataque', PAS: 'Pase'};
  const priorities = {
    POR: ['PAR', 'PAS'], DFC: ['DEF', 'VEL'], LI: ['DEF', 'VEL', 'PAS'],
    LD: ['DEF', 'VEL', 'PAS'], MCD: ['DEF', 'PAS'], MC: ['PAS', 'REG'],
    MCO: ['PAS', 'REG', 'ATQ'], EI: ['VEL', 'REG', 'ATQ'],
    ED: ['VEL', 'REG', 'ATQ'], DC: ['ATQ', 'REG']
  };
  let plan = null;
  let dialog = null;
  let notice = '';
  let timer;

  function button(label, action) {
    const node = document.createElement('button');
    node.type = 'button';
    node.textContent = label;
    node.addEventListener('click', action);
    return node;
  }

  const controls = document.createElement('div');
  controls.className = 'ps-plan-controls';
  const open = button('Planificar entreno', edit);
  const cancelButton = button('Cancelar plan', () => finish('Plan cancelado.'));
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  controls.append(open, cancelButton, status);

  function progress() {
    if (!plan) return '';
    const {entries, index} = plan;
    return `${index + 1}/${entries.length} · ${entries[index].name} · ${modes.get(entries[index].mode)}`;
  }

  function finish(reason) {
    if (plan) notice = `${reason} Completados: ${plan.completed} de ${plan.entries.length}.`;
    plan = null;
    dialog?.close();
    render();
  }

  function render() {
    open.hidden = Boolean(plan);
    cancelButton.hidden = !plan;
    const msg = progress() || notice;
    if (status.textContent !== msg) status.textContent = msg;
  }

  function availableLineModes(screen, line, id) {
    const buttons = [...line.querySelectorAll('button[data-tst]:enabled')];
    const original = buttons.find(button => button.getAttribute('aria-pressed') === 'true');
    const start = `#trLines button[data-tl="${CSS.escape(id)}"]:enabled`;
    const available = [];

    function selectMode(button) {
      const selector = `#trLines button[data-tst="${CSS.escape(button.dataset.tst)}"]:enabled`;
      const current = screen.querySelector(selector);
      if (current?.getAttribute('aria-pressed') !== 'true') current?.click();
      return screen.querySelector(selector)?.getAttribute('aria-pressed') === 'true';
    }

    // The game updates the start button for the selected stat and rebuilds the line controls.
    for (const button of buttons) {
      const mode = button.dataset.tst.split(':')[1];
      if (modes.has(mode) && selectMode(button) && screen.querySelector(start)) {
        available.push({mode, preferred: Boolean(button.querySelector('[aria-label="Recomendado"]'))});
      }
    }
    if (original) selectMode(original);
    return available;
  }

  function edit() {
    if (dialog || plan) return;
    const screen = controls.parentElement;
    dialog = document.createElement('dialog');
    dialog.className = 'ps-plan-dialog';
    dialog.setAttribute('aria-labelledby', 'ps-plan-title');
    const heading = document.createElement('h2');
    heading.id = 'ps-plan-title';
    heading.textContent = 'Planificar entreno';
    const list = document.createElement('div');
    const choices = [];
    const recommend = [];
    for (const line of screen.querySelectorAll('#trLines .trL')) {
      const start = line.querySelector('button[data-tl]');
      const heading = line.querySelector('h3');
      if (!heading) continue;
      const name = heading.firstChild.textContent.trim();
      const label = document.createElement('label');
      const caption = document.createElement('span');
      caption.textContent = name;
      const details = document.createElement('small');
      details.textContent = [...line.querySelectorAll('.trLp span[title]')]
        .map(player => player.title).join(', ') || line.querySelector('.trLp')?.textContent.trim();
      caption.append(details);
      const select = document.createElement('select');
      const available = start ? availableLineModes(screen, line, start.dataset.tl) : [];
      select.disabled = !available.length;
      select.add(new Option(select.disabled ? 'No disponible' : 'Omitir', ''));
      if (!select.disabled) {
        for (const {mode} of available) {
          select.add(new Option(`${modes.get(mode)} — ${stats[mode]}`, mode));
        }
        recommend.push(() => {
          select.value = (available.find(option => option.preferred) || available[0]).mode;
        });
        choices.push({id: start.dataset.tl, name, select, byLine: true});
      }
      label.append(caption, select);
      list.append(label);
    }
    for (const row of screen.querySelectorAll('#trList button[data-tp]')) {
      const name = row.querySelector('b').textContent.trim();
      const label = document.createElement('label');
      const caption = document.createElement('span');
      caption.textContent = name;
      const details = document.createElement('small');
      details.textContent = row.querySelector('small')?.textContent || '';
      caption.append(details);
      const select = document.createElement('select');
      select.disabled = row.disabled;
      select.add(new Option(row.disabled ? 'No disponible' : 'Omitir', ''));
      if (!row.disabled) {
        for (const [value, title] of modes) {
          select.add(new Option(`${title} — ${stats[value]}: sin dato`, value));
        }
        const id = CSS.escape(row.dataset.tp);
        function refreshStats() {
          const selector = `#trList button[data-tp="${id}"]`;
          const player = screen.querySelector(selector);
          if (player && !player.disabled && !player.matches('.nat')) player.click();
          const selected = screen.querySelector(selector)?.matches('.nat:not(:disabled)');
          const values = new Map();
          for (const option of select.options) {
            if (!option.value) continue;
            const mode = selected && screen.querySelector(`#trPick button[data-ts="${option.value}"]`);
            const stat = mode && mode.querySelector('small')?.textContent.trim();
            option.label = `${modes.get(option.value)} — ${stat || stats[option.value] + ': sin dato'}`;
            const number = stat && stat.match(/:\s*(\d+)\s*$/);
            if (number && !mode.disabled && Number(number[1]) < 99) {
              values.set(option.value, Number(number[1]));
            }
          }
          return values;
        }
        recommend.push(() => {
          const values = refreshStats();
          const position = details.textContent.trim().split(/[\s·]+/)[0];
          const preferred = screen.querySelector('#trPick .rec[data-ts]')?.dataset.ts;
          const eligible = Array.from(values.keys());
          const positional = (priorities[position] || []).filter(mode => values.has(mode));
          const candidates = positional.length ? positional : eligible;
          const ranked = candidates.sort((a, b) =>
            values.get(a) - values.get(b) || Number(b === preferred) - Number(a === preferred));
          select.value = ranked[0] || '';
        });
        select.addEventListener('focus', refreshStats);
        select.addEventListener('pointerdown', refreshStats);
      }
      choices.push({id: row.dataset.tp, name, select});
      label.append(caption, select);
      list.append(label);
    }
    if (!list.childElementCount) list.textContent = 'La plantilla está vacía.';
    const begin = button('Comenzar entrenamiento', () => {
      const entries = choices.filter(c => c.select.value).map(c => ({
        id: c.id, name: c.name, mode: c.select.value, byLine: c.byLine
      }));
      if (!isEnabled() || !entries.length || plan) return;
      dialog.close();
      plan = {entries, index: 0, completed: 0, phase: 'choose'};
      render();
      tick();
    });
    begin.disabled = true;
    list.addEventListener('change', () => {
      begin.disabled = !choices.some(c => c.select.value);
    });
    const actions = document.createElement('footer');
    actions.append(button('Cerrar', () => dialog.close()), begin);
    const fill = button('Realizar entreno recomendado', () => {
      for (const assign of recommend) assign();
      begin.disabled = !choices.some(c => c.select.value);
    });
    fill.disabled = !recommend.length;
    dialog.append(heading, fill, list, actions);
    dialog.addEventListener('close', () => {
      dialog.remove();
      dialog = null;
    }, {once: true});
    screen.append(dialog);
    dialog.showModal();
  }

  function next(completed) {
    if (completed) plan.completed++;
    if (++plan.index === plan.entries.length) {
      finish('Plan terminado.');
    } else {
      plan.phase = 'choose';
      render();
    }
  }

  function tick() {
    const screen = document.querySelector('#s-train');
    if (!screen || !isEnabled() || (!plan && !screen.checkVisibility())) {
      if (plan || dialog?.open) finish('Plan detenido.');
      controls.remove();
      return;
    }
    if (controls.parentElement !== screen) {
      const title = screen.querySelector('.stitle');
      if (!title) return;
      title.after(controls);
      render();
    }
    if (!plan) return;
    const entry = plan.entries[plan.index];
    const overlay = document.querySelector('#ovin');
    const inOverlay = overlay?.checkVisibility();
    const result = overlay?.querySelector('#trOk');
    const board = visibleTrainingBoard(overlay);
    if ((plan.phase === 'opening' || plan.phase === 'round') &&
        inOverlay && result?.checkVisibility()) {
      plan.phase = 'return';
      plan.deadline = Date.now() + 5000;
      result.click();
      return;
    }
    if (plan.phase === 'round') {
      if (!inOverlay || !board?.checkVisibility()) finish('Se ha cerrado el minijuego.');
      return;
    }
    if (plan.phase === 'return' && screen.checkVisibility() &&
        (!inOverlay || !result?.checkVisibility())) return next(true);
    if (plan.phase === 'opening' && inOverlay && board?.checkVisibility()) {
      plan.phase = 'round';
      return;
    }
    if (plan.phase !== 'choose' && Date.now() > plan.deadline) {
      return finish('El juego no ha confirmado el paso.');
    }
    if (inOverlay) {
      if (plan.phase === 'choose' || plan.phase === 'mode') finish('Hay otra ventana abierta.');
      return;
    }
    if (!screen.checkVisibility()) return finish('Se ha cerrado Entreno.');
    if (entry.byLine && (plan.phase === 'choose' || plan.phase === 'mode')) {
      const line = CSS.escape(entry.id);
      const mode = screen.querySelector(`#trLines button[data-tst="${line}:${entry.mode}"]:enabled`);
      if (plan.phase === 'choose') {
        if (!mode?.checkVisibility()) return next(false);
        plan.phase = 'mode';
        plan.deadline = Date.now() + 5000;
        if (mode.getAttribute('aria-pressed') !== 'true') mode.click();
      } else if (plan.phase === 'mode' && mode?.getAttribute('aria-pressed') === 'true') {
        const start = screen.querySelector(`#trLines button[data-tl="${line}"]:enabled`);
        if (!start?.checkVisibility()) return next(false);
        plan.phase = 'opening';
        plan.deadline = Date.now() + 5000;
        start.click();
      }
      return;
    }
    const row = screen.querySelector(`#trList button[data-tp="${CSS.escape(entry.id)}"]`);
    if (plan.phase === 'choose') {
      if (!row || row.disabled) return next(false);
      plan.phase = 'mode';
      plan.deadline = Date.now() + 5000;
      row.click();
    } else if (plan.phase === 'mode' && row?.matches('.nat:not(:disabled)')) {
      const mode = screen.querySelector(`#trPick button[data-ts="${entry.mode}"]`);
      if (mode?.checkVisibility() && !mode.disabled) {
        plan.phase = 'opening';
        plan.deadline = Date.now() + 5000;
        mode.click();
      }
    }
  }

  function watch() {
    clearInterval(timer);
    timer = setInterval(tick, 200);
  }
  window.addEventListener('pagehide', () => clearInterval(timer));
  window.addEventListener('pageshow', watch);
  watch();
  return {progress, cancel: () => finish('Plan detenido.')};
}
