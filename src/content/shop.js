(() => {
  function init() {
    const shop = document.querySelector('#s-shop');
    if (!shop) return;

    const bulk = document.createElement('button');
    bulk.type = 'button';
    bulk.className = 'btn';
    bulk.textContent = 'Comprar toda la tienda';
    bulk.title = 'Una unidad de cada objeto, excepto sobres y megapiedras.';

    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    shop.querySelector('.stitle').append(bulk, status);

    // Keep only identifiers. The game replaces the cards after a purchase.
    function purchaseSelector(button) {
      if (/^buy/i.test(button.id)) return '#' + CSS.escape(button.id);
      const data = [...button.attributes].filter(a => a.name.startsWith('data-'));
      const attr = data.find(a => a.name.includes('buy')) ||
        (/^(comprar|buy)\b/i.test(button.textContent.trim()) && data[0]);
      return attr && `button[${attr.name}="${CSS.escape(attr.value)}"]`;
    }

    function buy(selectors, quantity = 1) {
      let bought = 0;
      for (const selector of selectors) {
        for (let unit = 0; unit < quantity; unit++) {
          const button = shop.querySelector(selector);
          if (!button || button.disabled || !button.checkVisibility()) break;
          const money = document.querySelector('#money')?.textContent;
          const owned = button.closest('.item')?.querySelector('.own')?.textContent;
          button.click();
          const current = shop.querySelector(selector);
          if (money !== document.querySelector('#money')?.textContent ||
              owned !== current?.closest('.item')?.querySelector('.own')?.textContent) {
            bought++;
          } else {
            break;
          }
        }
      }
      status.textContent = `Unidades compradas: ${bought} de ${selectors.length * quantity}.`;
    }

    function buttons() {
      return [...shop.querySelectorAll('.shop .item button')].filter(b => purchaseSelector(b));
    }

    bulk.addEventListener('click', () => {
      const eligible = buttons().filter(b => !b.closest('#megaShop, #packsShop'));
      buy(eligible.map(purchaseSelector));
    });

    const pickerSelector = '#sheet #pan .pick';

    function equipSelectedItem(item, picker) {
      const options = document.querySelector(pickerSelector);
      if (!options || options === picker) return false;
      const choice = options.querySelector(`button[data-k="${CSS.escape(item)}"]:enabled`);
      if (!choice?.checkVisibility()) return false;
      choice.click();
      return true;
    }

    function equipAll(item, name) {
      const selector = `button[data-huse="${CSS.escape(item)}"]`;
      let assigned = 0;
      let players;
      while (true) {
        const equip = shop.querySelector(`${selector}:enabled`);
        if (!equip?.checkVisibility()) break;
        const before = equip.closest('.item').querySelector('.own')?.textContent;
        if (before === undefined) break;
        const previousPicker = document.querySelector(pickerSelector);
        equip.click();
        const picker = document.querySelector(pickerSelector);
        if (!picker || picker === previousPicker || !picker.checkVisibility()) break;

        if (!players) {
          // Las filas muestran posición y tres estadísticas. El juego añade el objeto al final.
          players = [...picker.querySelectorAll('button[data-pid]:enabled')].filter(player =>
            player.querySelector('small')?.textContent.split(' · ').length === 4
          ).map(player => player.dataset.pid);
        }
        const id = players.shift();
        if (!id) {
          picker.closest('#pan').querySelector('#shClose')?.click();
          break;
        }
        const player = picker.querySelector(`button[data-pid="${CSS.escape(id)}"]:enabled`);
        player?.click();
        if (!player || !equipSelectedItem(item, picker)) {
          document.querySelector('#sheet #pan #shClose')?.click();
          break;
        }
        const after = shop.querySelector(selector)?.closest('.item').querySelector('.own')?.textContent;
        if (after === undefined || after === before) break;
        assigned++;
        if (!players.length) break;
      }
      status.textContent = `${name} · Jugadores equipados: ${assigned}.`;
    }

    shop.addEventListener('click', event => {
      const equip = event.target.closest('button[data-huse]:enabled');
      if (!equip || !event.isTrusted) return;

      const item = equip.dataset.huse;
      const name = equip.closest('.item')?.querySelector('h4')?.textContent.trim();
      const previousPicker = document.querySelector(pickerSelector);

      // El juego abre primero la lista de jugadores y después la de objetos.
      setTimeout(() => {
        const picker = document.querySelector(pickerSelector);
        if (!picker || picker === previousPicker || !picker.querySelector('button[data-pid]')) return;

        const hint = picker.closest('#pan').querySelector('.sub');
        if (hint && name) {
          hint.textContent = `Elige quién llevará ${name}. Si ya lleva otro objeto, volverá al inventario.`;
        }

        picker.addEventListener('click', event => {
          const player = event.target.closest('button[data-pid]:enabled');
          if (!player) return;

          setTimeout(() => equipSelectedItem(item, picker));
        }, {capture: true});
      });
    }, {capture: true});

    function render() {
      for (const button of buttons()) {
        let ten = button.nextElementSibling;
        if (!ten?.classList.contains('ps-buy-ten')) {
          const selector = purchaseSelector(button);
          ten = document.createElement('button');
          ten.type = 'button';
          ten.className = 'btn ps-buy-ten';
          ten.textContent = 'Comprar x10';
          const name = button.closest('.item').querySelector('h4')?.textContent;
          if (name) ten.setAttribute('aria-label', `Comprar x10 · ${name}`);
          ten.addEventListener('click', () => buy([selector], 10));
          button.after(ten);
        }
        if (ten.disabled !== button.disabled) ten.disabled = button.disabled;
      }
      for (const equip of shop.querySelectorAll('button[data-huse]')) {
        if (equip.textContent !== 'Equipar a un jugador') equip.textContent = 'Equipar a un jugador';
        let all = equip.nextElementSibling;
        if (!all?.classList.contains('ps-equip-all')) {
          const item = equip.dataset.huse;
          const name = equip.closest('.item').querySelector('h4').textContent.trim();
          all = document.createElement('button');
          all.type = 'button';
          all.className = 'btn alt ps-equip-all';
          all.textContent = 'Equipar a todos';
          all.setAttribute('aria-label', `Equipar a todos · ${name}`);
          all.title = 'Equipa a los jugadores que no llevan ningún objeto, mientras queden unidades.';
          all.addEventListener('click', () => equipAll(item, name));
          equip.after(all);
        }
        if (all.disabled !== equip.disabled) all.disabled = equip.disabled;
      }
    }

    render();
    new MutationObserver(render).observe(shop, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['disabled']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
