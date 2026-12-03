// Runs in the game's world to use the same inventory, stat bonuses and save routine as the shop.
(() => {
  const screen = document.querySelector('#s-squad');
  if (!screen) return;

  const status = document.createElement('p');
  status.className = 'hint';
  status.setAttribute('role', 'status');
  const teamButton = button('Equipar objetos recomendados', equipTeam);

  function button(label, action) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'btn alt';
    element.textContent = label;
    element.addEventListener('click', action);
    return element;
  }

  function editable(player) {
    return !player.lock && !player.dit && (!player.item || Object.hasOwn(HELD, player.item));
  }

  function baseStats(player) {
    const stats = { ...player.s };
    const delta = player.itemD;
    // Older saves record a single bonus instead of a map.
    if (typeof delta === 'number') {
      const key = HELD[player.item]?.st[0];
      if (key) stats[key] -= delta;
    } else {
      for (const [key, value] of Object.entries(delta || {})) stats[key] -= value;
    }
    return stats;
  }

  function score(player, position, stats, key) {
    const item = HELD[key];
    if (item.only === player.sp) return 100;
    const weights = W[GROUP[position]] || {};
    const gain = item.st.reduce((sum, stat) => {
      const bonus = Math.min(125 - (stats[stat] ?? 0), heldAdd(key, { s: stats }, stat));
      return sum + (weights[stat] || 0) * bonus;
    }, 0);
    if (item.st.length) return gain;
    // Positional penalties are measured in rating points. Other effects are tie-breakers.
    switch (key) {
      case 'LIFEORB': return Math.max(0, posPen(player.pos, position) - 1);
      case 'MISTICA': return SP[player.sp]?.[2]?.includes('Agua') ? 1 : 0;
      case 'CUCHARA': return SP[player.sp]?.[2]?.includes('Psíquico') ? 1 : 0;
      case 'LEFT': return 0.4 + (100 - (stats.EST ?? 75)) / 250;
      case 'SPECS': return GROUP[position] === 'A' ? 0.8 : 0.2;
      case 'FOCUS': return 0.4;
      case 'REDCARD': return GROUP[position] === 'D' ? 0.35 : 0.15;
      default: return 0;
    }
  }

  function equipTeam() {
    const players = allPlayers();
    const candidates = players.filter(editable).map(player => {
      const slot = S.xi.indexOf(player);
      const position = FORMS[S.form]?.[slot]?.[0] || player.pos;
      const stats = baseStats(player);
      const scores = new Map(Object.keys(HELD).filter(key => canHold(player, key))
        .map(key => [key, score(player, position, stats, key)]));
      return { player, scores };
    });

    let changed = 0;
    for (;;) {
      let best;
      for (const { player, scores } of candidates) {
        const current = scores.get(player.item) || 0;
        for (const [key, value] of scores) {
          const gain = value - current;
          if (S.inv[key] > 0 && gain > (best?.gain || 0)) best = { player, key, gain };
        }
      }
      if (!best || !equipItem(best.player, best.key)) break;
      changed++;
    }
    if (changed) {
      save();
      render();
    }
    const equipped = players.filter(player => player.item).length;
    status.textContent = players.length
      ? 'Jugadores con objeto: ' + equipped + ' de ' + players.length + '. Cambios: ' + changed + '.'
      : 'La plantilla está vacía.';
  }

  const shortcuts = new Map();

  function mountCards() {
    for (const [card, control] of shortcuts) {
      if (!card.isConnected) {
        control.remove();
        shortcuts.delete(card);
      }
    }
    for (const card of screen.querySelectorAll('#pitch .card[data-slot]:not(.void), #bench .card[data-b]')) {
      const firstTeam = card.hasAttribute('data-slot');
      const index = firstTeam ? card.dataset.slot : card.dataset.b;
      const player = firstTeam ? S.xi[index] : S.bench[index];
      if (!player) continue;
      let control = shortcuts.get(card);
      if (!control) {
        const anchor = '--ps-' + (firstTeam ? 'slot-' : 'bench-') + index;
        card.style.setProperty('anchor-name', anchor);
        control = button('+', () => {
          const current = firstTeam ? S.xi[index] : S.bench[index];
          if (current && editable(current)) heldPick(current);
        });
        control.className = 'ps-card-item';
        control.style.setProperty('position-anchor', anchor);
        card.after(control);
        shortcuts.set(card, control);
      }
      control.disabled = !editable(player);
      control.title = 'Añadir objeto a ' + dname(player);
      control.setAttribute('aria-label', control.title);
    }
  }

  function mount() {
    if (screen.hidden || typeof HELD === 'undefined' || typeof S === 'undefined' || !S) return;
    const row = screen.querySelector('#auto')?.parentElement;
    if (row && !teamButton.isConnected) {
      row.after(teamButton, status);
    }
    mountCards();
    const actions = screen.querySelector('#detBox:not([hidden]) .det .ovrow');
    if (!actions || actions.querySelector('.ps-equip-player')) return;
    const player = sel && findP(sel)?.p;
    if (!player) return;
    const native = actions.querySelector('#iOn');
    if (native) {
      native.textContent = 'Añadir objeto';
      native.classList.add('ps-equip-player');
      if (!editable(player)) native.disabled = true;
      return;
    }
    const control = button('Añadir objeto', () => {
      if (findP(sel)?.p === player && editable(player)) heldPick(player);
    });
    control.classList.add('ps-equip-player');
    control.disabled = !editable(player);
    if (control.disabled) control.title = 'Este jugador tiene el equipamiento bloqueado.';
    actions.prepend(control);
  }

  new MutationObserver(mount).observe(screen, {
    attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true
  });
  mount();
})();
