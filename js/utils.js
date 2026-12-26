/* ==========================================================================
   NOVA STORE — Shared Utility Helpers
   Purpose: Provides lightweight, reusable helper functions used across
   products.js, cart.js, auth.js, contact.js, and main.js so common logic
   (base path resolution, active language lookup, translation lookup,
   price formatting, and HTML escaping) is never duplicated.
   ========================================================================== */

window.NovaUtils = (function () {
  /**
   * Returns '../' when the current page is inside the /pages/ subfolder,
   * or '' when on the root index.html. Keeps all relative asset and page
   * links working both locally and when deployed.
   */
  function getBasePath() {
    return window.location.pathname.includes('/pages/') ? '../' : '';
  }

  /**
   * Returns the active UI language ('en' or 'ar') from NovaLang.
   */
  function getLang() {
    return window.NovaLang ? window.NovaLang.getLang() : 'en';
  }

  /**
   * Looks up a translated string by key from window.NOVA_TRANSLATIONS.
   * Falls back to the key itself if no translation exists.
   */
  function t(key) {
    return window.NovaLang ? window.NovaLang.t(key) : key;
  }

  /**
   * Formats a numeric USD price cleanly (e.g. 119 -> "$119", 19.5 -> "$19.50").
   * If price is null/undefined, returns a localized "Price pending" label.
   */
  function formatPrice(price) {
    if (price === null || price === undefined || price === '') {
      return t('price_pending');
    }
    const n = Number(price);
    return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
  }

  /**
   * Escapes user-supplied text before inserting into HTML strings to prevent XSS.
   */
  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  return {
    getBasePath,
    getLang,
    t,
    formatPrice,
    escapeHTML,
  };
})();
