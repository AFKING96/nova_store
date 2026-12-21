/* ==========================================================================
   NOVA STORE — Shopping Cart Module (LocalStorage + Slide-Out Drawer)
   ========================================================================== */

window.NovaCart = (function () {
  const STORAGE_KEY = 'nova_store_cart';
  const BASE_PATH = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';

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
    updateBadges(items);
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
      items.splice(idx, 1);
      saveCart(items);
      showToast(window.NovaLang ? window.NovaLang.t('cart_removed_toast') : 'Item removed.', 'info');
      return;
    }

    items[idx].qty = Math.min(99, nextQty);
    saveCart(items);
  }

  function removeItem(productId) {
    const items = readCart().filter((i) => Number(i.id) !== Number(productId));
    saveCart(items);
    showToast(window.NovaLang ? window.NovaLang.t('cart_removed_toast') : 'Item removed.', 'info');
  }

  function clearCart() {
    saveCart([]);
    showToast(window.NovaLang ? window.NovaLang.t('cart_cleared_toast') : 'Cart cleared.', 'info');
  }

  function updateBadges(items = readCart()) {
    const count = getTotalCount(items);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
      el.setAttribute('aria-label', `${count} items in cart`);
    });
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
        <h2 id="cart-drawer-title" data-i18n="cart_title">Your Cart</h2>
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

    // Filter out any unknown ids safely
    const validItems = items
      .map((entry) => ({ entry, product: getProductById(entry.id) }))
      .filter((pair) => pair.product !== null);

    if (validItems.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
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

    body.innerHTML = validItems
      .map(({ entry, product }) => {
        const lineTotal = product.price * entry.qty;
        subtotal += lineTotal;
        const name = lang === 'ar' ? product.name_ar : product.name_en;
        return `
          <div class="cart-item">
            <img src="${BASE_PATH}${product.image}" alt="${name}" loading="lazy">
            <div class="cart-item-info">
              <div class="cart-item-top">
                <a href="${BASE_PATH}pages/product-details.html?id=${product.id}" class="cart-item-name">${name}</a>
                <button type="button" class="cart-remove-btn" data-cart-remove="${product.id}">${t('cart_remove')}</button>
              </div>
              <div class="cart-item-bottom">
                <div class="cart-qty-mini">
                  <button type="button" data-cart-dec="${product.id}" aria-label="Decrease quantity">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-inc="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-price">${formatMoney(lineTotal)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const shippingCost = subtotal >= 99 ? 0 : 9.99;
    const total = subtotal + shippingCost;

    footer.innerHTML = `
      <div class="cart-summary-row">
        <span>${t('cart_subtotal')}</span>
        <strong>${formatMoney(subtotal)}</strong>
      </div>
      <div class="cart-summary-row">
        <span>${t('cart_shipping')}</span>
        <strong>${shippingCost === 0 ? t('cart_shipping_free') : formatMoney(shippingCost)}</strong>
      </div>
      <div class="cart-summary-total">
        <span>${t('cart_total')}</span>
        <span>${formatMoney(total)}</span>
      </div>
      <div style="display:flex; gap:8px; flex-direction:column;">
        <button type="button" class="btn btn-primary btn-block" id="cart-checkout-btn">${t('cart_checkout_btn')}</button>
        <button type="button" class="btn btn-outline btn-sm btn-block" id="cart-clear-btn">${t('cart_clear_btn')}</button>
      </div>
      <p class="cart-demo-note">${t('cart_demo_note')}</p>
    `;

    footer.querySelector('#cart-checkout-btn').addEventListener('click', () => {
      showToast(t('cart_checkout_toast'), 'info');
    });
    footer.querySelector('#cart-clear-btn').addEventListener('click', clearCart);
  }

  function openDrawer() {
    ensureDrawerMarkup();
    renderDrawer();
    document.getElementById('cart-overlay').classList.add('open');
    document.getElementById('cart-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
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
    updateBadges();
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
        removeItem(remBtn.getAttribute('data-cart-remove'));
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
    removeItem,
    clearCart,
    openDrawer,
    closeDrawer,
    showToast
  };
})();
