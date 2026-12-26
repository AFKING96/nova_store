/* ==========================================================================
   NOVA STORE — Shopping Cart Module (LocalStorage + Slide-Out Drawer)
   --------------------------------------------------------------------------
   - Communicates with `window.NOVA_PRODUCTS` (js/products.js) by product `id`.
   - Delegated click listener on `[data-add-to-cart]` adds items from any page
     (homepage bestsellers, catalog cards, or product-details.html).
   - Persists cart line items in `localStorage` under `nova_store_cart`,
     calculates subtotal/total, updates navbar `.cart-badge`, and renders the
     slide-out cart drawer. No real payment gateway is connected.
   ========================================================================== */

window.NovaCart = (function () {
  const STORAGE_KEY = 'nova_store_cart';
  const BASE_PATH = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';
  let lastCount = null;

  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateBadges(items, true);
    renderDrawer(items);
  }

  function getTotalCount(items = readCart()) {
    return items.reduce((sum, item) => sum + Math.max(0, Number(item.qty) || 0), 0);
  }

  function getProductById(id) {
    const list = window.NOVA_PRODUCTS || [];
    return list.find((p) => Number(p.id) === Number(id)) || null;
  }

  function formatMoney(amount) {
    if (amount === null || amount === undefined || amount === '') {
      return window.NovaLang ? window.NovaLang.t('price_pending') : 'Price: Pending';
    }
    return '$' + Number(amount || 0).toFixed(2);
  }

  function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 220ms ease';
      setTimeout(() => toast.remove(), 240);
    }, 2800);
  }

  function addItem(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const cleanQty = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
    const items = readCart();
    const existing = items.find((i) => Number(i.id) === Number(productId));

    if (existing) {
      existing.qty = Math.min(99, existing.qty + cleanQty);
    } else {
      items.push({ id: Number(product.id), qty: cleanQty });
    }

    saveCart(items);

    const lang = window.NovaLang ? window.NovaLang.getLang() : 'en';
    const name = lang === 'ar' ? product.name_ar : product.name_en;
    const addedText = window.NovaLang ? window.NovaLang.t('cart_added_toast') : 'added to your cart.';
    showToast(`${name} — ${addedText}`, 'success');
  }

  function updateQty(productId, delta) {
    const items = readCart();
    const idx = items.findIndex((i) => Number(i.id) === Number(productId));
    if (idx === -1) return;

    const nextQty = items[idx].qty + delta;
    if (nextQty <= 0) {
      removeItemAnimated(productId);
      return;
    }

    items[idx].qty = Math.min(99, nextQty);
    saveCart(items);
  }

  function removeItemAnimated(productId) {
    const row = document.querySelector(`.cart-item[data-item-id="${productId}"]`);
    const finish = () => {
      const items = readCart().filter((i) => Number(i.id) !== Number(productId));
      saveCart(items);
      showToast(window.NovaLang ? window.NovaLang.t('cart_removed_toast') : 'Item removed.', 'info');
    };

    if (row) {
      row.classList.add('is-removing');
      setTimeout(finish, 210);
    } else {
      finish();
    }
  }

  function clearCart() {
    saveCart([]);
    showToast(window.NovaLang ? window.NovaLang.t('cart_cleared_toast') : 'Cart cleared.', 'info');
  }

  function updateBadges(items = readCart(), animate = false) {
    const count = getTotalCount(items);
    const shouldPop = animate && lastCount !== null && count !== lastCount;
    lastCount = count;

    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
      el.setAttribute('aria-label', `${count} items in cart`);
      if (shouldPop) {
        el.classList.remove('pop');
        // Trigger reflow to restart pop animation cleanly
        void el.offsetWidth;
        el.classList.add('pop');
      }
    });

    const pill = document.getElementById('cart-drawer-count-pill');
    if (pill) {
      const label = window.NovaLang ? window.NovaLang.t('cart_items_label') : 'items';
      pill.textContent = `${count} ${label}`;
      pill.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  function ensureDrawerMarkup() {
    if (document.getElementById('cart-drawer')) return;

    const overlay = document.createElement('div');
    overlay.id = 'cart-overlay';
    overlay.className = 'cart-overlay';

    const drawer = document.createElement('aside');
    drawer.id = 'cart-drawer';
    drawer.className = 'cart-drawer';
    drawer.setAttribute('aria-label', 'Shopping cart drawer');
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');

    drawer.innerHTML = `
      <div class="cart-drawer-header">
        <div class="cart-drawer-title-group">
          <h2 id="cart-drawer-title" data-i18n="cart_title">Your Cart</h2>
          <span class="cart-drawer-pill" id="cart-drawer-count-pill"></span>
        </div>
        <button type="button" class="icon-close-btn" id="cart-close-btn" aria-label="Close cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="cart-drawer-body" id="cart-drawer-body"></div>
      <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    overlay.addEventListener('click', closeDrawer);
    drawer.querySelector('#cart-close-btn').addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  function renderDrawer(items = readCart()) {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    const title = document.getElementById('cart-drawer-title');
    if (!body || !footer) return;

    const lang = window.NovaLang ? window.NovaLang.getLang() : 'en';
    const t = (key) => (window.NovaLang ? window.NovaLang.t(key) : key);
    if (title) title.textContent = t('cart_title');

    const pill = document.getElementById('cart-drawer-count-pill');
    const count = getTotalCount(items);
    if (pill) {
      pill.textContent = `${count} ${t('cart_items_label')}`;
      pill.style.display = count > 0 ? 'inline-flex' : 'none';
    }

    const validItems = items
      .map((entry) => ({ entry, product: getProductById(entry.id) }))
      .filter((pair) => pair.product !== null);

    if (validItems.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </div>
          <h3>${t('cart_empty_title')}</h3>
          <p>${t('cart_empty_desc')}</p>
          <a href="${BASE_PATH}pages/products.html" class="btn btn-primary btn-sm">${t('cart_browse_btn')}</a>
        </div>
      `;
      footer.innerHTML = '';
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';
    let subtotal = 0;
    let hasPendingPrice = false;

    body.innerHTML = validItems
      .map(({ entry, product }) => {
        const hasPrice = product.price !== null && product.price !== undefined && product.price !== '';
        const lineTotal = hasPrice ? product.price * entry.qty : null;
        if (hasPrice) {
          subtotal += lineTotal;
        } else {
          hasPendingPrice = true;
        }
        const name = lang === 'ar' ? product.name_ar : product.name_en;
        return `
          <div class="cart-item" data-item-id="${product.id}">
            <img src="${BASE_PATH}${product.image}" alt="${name}" loading="lazy">
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <a href="${BASE_PATH}pages/product-details.html?id=${product.id}" class="cart-item-name">${name}</a>
                  <div class="cart-item-unit">${hasPrice ? `${formatMoney(product.price)} ${t('cart_unit_each')}` : t('price_pending')}</div>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-remove="${product.id}" aria-label="${t('cart_remove')} ${name}" title="${t('cart_remove')}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="cart-qty-mini">
                  <button type="button" data-cart-dec="${product.id}" aria-label="Decrease quantity">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-inc="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-price">${hasPrice ? formatMoney(lineTotal) : t('price_pending')}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const shippingCost = subtotal >= 99 || hasPendingPrice ? 0 : 9.99;
    const total = subtotal + shippingCost;
    const summaryText = hasPendingPrice && subtotal === 0 ? t('price_pending') : formatMoney(subtotal);
    const totalText = hasPendingPrice && subtotal === 0 ? t('price_pending') : formatMoney(total);

    footer.innerHTML = `
      <div class="cart-summary-row">
        <span>${t('cart_subtotal')}</span>
        <strong>${summaryText}</strong>
      </div>
      <div class="cart-summary-row">
        <span>${t('cart_shipping')}</span>
        <strong>${shippingCost === 0 ? t('cart_shipping_free') : formatMoney(shippingCost)}</strong>
      </div>
      <div class="cart-summary-total">
        <span>${t('cart_total')}</span>
        <span>${totalText}</span>
      </div>
      <div class="cart-footer-actions">
        <button type="button" class="btn btn-primary btn-block" id="cart-checkout-btn">${t('cart_checkout_btn')}</button>
        <div class="cart-footer-secondary">
          <button type="button" class="btn btn-outline btn-sm" id="cart-continue-btn">${t('cart_continue_btn')}</button>
          <button type="button" class="btn btn-outline btn-sm" id="cart-clear-btn">${t('cart_clear_btn')}</button>
        </div>
      </div>
      <p class="cart-demo-note">${t('cart_demo_note')}</p>
    `;

    footer.querySelector('#cart-checkout-btn').addEventListener('click', () => {
      showToast(t('cart_checkout_toast'), 'info');
    });
    footer.querySelector('#cart-continue-btn').addEventListener('click', closeDrawer);
    footer.querySelector('#cart-clear-btn').addEventListener('click', clearCart);
  }

  function openDrawer() {
    ensureDrawerMarkup();
    renderDrawer();
    document.getElementById('cart-overlay').classList.add('open');
    document.getElementById('cart-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('cart-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    const overlay = document.getElementById('cart-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (overlay) overlay.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  function init() {
    ensureDrawerMarkup();
    updateBadges(readCart(), false);
    renderDrawer();

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-cart-open]')) {
        e.preventDefault();
        openDrawer();
        return;
      }

      const addBtn = e.target.closest('[data-add-to-cart]');
      if (addBtn) {
        e.preventDefault();
        const id = addBtn.getAttribute('data-add-to-cart');
        const qtyInput = addBtn.getAttribute('data-qty-source');
        const qty = qtyInput ? (document.querySelector(qtyInput)?.value || 1) : 1;
        addItem(id, qty);
        return;
      }

      const incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) {
        updateQty(incBtn.getAttribute('data-cart-inc'), 1);
        return;
      }

      const decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) {
        updateQty(decBtn.getAttribute('data-cart-dec'), -1);
        return;
      }

      const remBtn = e.target.closest('[data-cart-remove]');
      if (remBtn) {
        removeItemAnimated(remBtn.getAttribute('data-cart-remove'));
      }
    });

    document.addEventListener('nova:langchange', () => {
      renderDrawer();
    });
  }

  return {
    init,
    addItem,
    updateQty,
    removeItem: removeItemAnimated,
    clearCart,
    openDrawer,
    closeDrawer,
    showToast
  };
})();
