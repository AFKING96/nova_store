/* ==========================================================================
   NOVA STORE — Language Switching & RTL/LTR Persistence Module
   ========================================================================== */

window.NovaLang = (function () {
  const STORAGE_KEY = 'nova_store_lang';

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'ar' ? 'ar' : 'en';
  }

  function t(key) {
    const lang = getLang();
    const dict = window.NOVA_TRANSLATIONS || {};
    return (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || key;
  }

  function applyDirection(lang) {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }

  function applyTranslations() {
    const lang = getLang();
    applyDirection(lang);

    // Text content
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (value) el.textContent = value;
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = t(key);
      if (value) el.setAttribute('placeholder', value);
    });

    // ARIA labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = t(key);
      if (value) el.setAttribute('aria-label', value);
    });

    // Upgrade & sync segmented EN / AR language pill buttons
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      const enOpt = btn.querySelector('[data-lang-opt="en"]');
      const arOpt = btn.querySelector('[data-lang-opt="ar"]');
      if (enOpt && arOpt) {
        enOpt.classList.toggle('is-active', lang === 'en');
        arOpt.classList.toggle('is-active', lang === 'ar');
      } else {
        const labelEl = btn.querySelector('span');
        if (labelEl) {
          labelEl.textContent = t('lang_switch_label');
        } else {
          btn.textContent = t('lang_switch_label');
        }
      }
      btn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Switch language to Arabic' : 'التبديل إلى اللغة الإنجليزية'
      );
      btn.setAttribute('title', lang === 'en' ? 'Switch to العربية' : 'Switch to English');
    });

    // Notify other modules (products, cart, auth header, audio status)
    document.dispatchEvent(new CustomEvent('nova:langchange', { detail: { lang } }));
  }

  function setLang(lang) {
    const next = lang === 'ar' ? 'ar' : 'en';
    localStorage.setItem(STORAGE_KEY, next);
    applyTranslations();
  }

  function toggleLang() {
    setLang(getLang() === 'en' ? 'ar' : 'en');
  }

  function init() {
    applyTranslations();
    document.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-lang-opt]');
      if (opt && opt.closest('[data-lang-toggle]')) {
        e.preventDefault();
        const chosen = opt.getAttribute('data-lang-opt');
        if (chosen && chosen !== getLang()) {
          setLang(chosen);
        } else {
          toggleLang();
        }
        return;
      }

      const trigger = e.target.closest('[data-lang-toggle]');
      if (trigger) {
        e.preventDefault();
        toggleLang();
      }
    });
  }

  return {
    getLang,
    setLang,
    toggleLang,
    t,
    applyTranslations,
    init
  };
})();
