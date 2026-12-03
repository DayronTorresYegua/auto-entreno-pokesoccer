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
