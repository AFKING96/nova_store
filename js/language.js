/* ==========================================================================
   NOVA STORE — Language Dropdown & RTL/LTR Persistence Module
   --------------------------------------------------------------------------
   - Persists active language ('en' or 'ar') in `localStorage` (`nova_store_lang`).
   - Updates `<html lang="..." dir="ltr|rtl">`, translates `[data-i18n]`
     elements from `window.NOVA_TRANSLATIONS`, and dispatches `nova:langchange`
     so dynamic modules (products, cart, media player) re-render immediately.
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

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (value) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = t(key);
      if (value) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = t(key);
      if (value) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      const label = btn.querySelector('[data-lang-current]');
      if (label) {
        label.textContent = lang === 'ar' ? 'AR' : 'EN';
      }
      btn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Select language (English)' : 'اختر اللغة (العربية)'
      );
    });

    document.querySelectorAll('[data-lang-choice]').forEach((item) => {
      item.classList.toggle('is-active', item.getAttribute('data-lang-choice') === lang);
    });

    document.dispatchEvent(new CustomEvent('nova:langchange', { detail: { lang } }));
  }

  function setLang(lang) {
    const next = lang === 'ar' ? 'ar' : 'en';
    localStorage.setItem(STORAGE_KEY, next);
    applyTranslations();
  }

  function closeAllMenus() {
    document.querySelectorAll('.lang-menu.open').forEach((menu) => {
      menu.classList.remove('open');
      const btn = menu.closest('.lang-dropdown')?.querySelector('[data-lang-toggle]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function init() {
    applyTranslations();

    document.addEventListener('click', (e) => {
      const choice = e.target.closest('[data-lang-choice]');
      if (choice) {
        e.preventDefault();
        setLang(choice.getAttribute('data-lang-choice'));
        closeAllMenus();
        return;
      }

      const toggle = e.target.closest('[data-lang-toggle]');
      if (toggle) {
        e.preventDefault();
        const dropdown = toggle.closest('.lang-dropdown');
        const menu = dropdown ? dropdown.querySelector('.lang-menu') : null;
        if (menu) {
          const willOpen = !menu.classList.contains('open');
          closeAllMenus();
          if (willOpen) {
            menu.classList.add('open');
            toggle.setAttribute('aria-expanded', 'true');
          }
        } else {
          setLang(getLang() === 'en' ? 'ar' : 'en');
        }
        return;
      }

      if (!e.target.closest('.lang-dropdown')) {
        closeAllMenus();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllMenus();
    });
  }

  return {
    getLang,
    setLang,
    t,
    applyTranslations,
    init
  };
})();
