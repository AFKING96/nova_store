/* ==========================================================================
   NOVA STORE — Main Shared Initialization Module
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Language & RTL/LTR
  if (window.NovaLang) window.NovaLang.init();

  // 2. Initialize Products (Featured / Catalog / Details)
  if (window.NovaProducts) window.NovaProducts.init();

  // 3. Initialize Shopping Cart & Drawer
  if (window.NovaCart) window.NovaCart.init();

  // 4. Initialize Auth Header & Forms
  if (window.NovaAuth) window.NovaAuth.init();

  // 5. Sticky Header Shadow on Scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 6. Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !menuBtn.contains(e.target)) {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 7. Audio Player Visual Feedback (Homepage)
  const audioEl = document.getElementById('nova-audio-player');
  const audioCard = document.getElementById('nova-audio-card');
  const audioStatus = document.getElementById('nova-audio-status');
  if (audioEl && audioCard) {
    const updateAudioStatus = (playing) => {
      audioCard.classList.toggle('playing', playing);
      if (audioStatus && window.NovaLang) {
        audioStatus.textContent = window.NovaLang.t(playing ? 'audio_status_playing' : 'audio_status_idle');
      }
    };
    audioEl.addEventListener('play', () => updateAudioStatus(true));
    audioEl.addEventListener('pause', () => updateAudioStatus(false));
    audioEl.addEventListener('ended', () => updateAudioStatus(false));
    document.addEventListener('nova:langchange', () => updateAudioStatus(!audioEl.paused));
  }

  // 8. Newsletter Subscription Form (Homepage)
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (emailInput.value || '').trim();
      const t = (key) => (window.NovaLang ? window.NovaLang.t(key) : key);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        if (feedback) feedback.textContent = t('newsletter_error');
        return;
      }
      try {
        const subs = JSON.parse(localStorage.getItem('nova_store_newsletter') || '[]');
        if (!subs.includes(val.toLowerCase())) subs.push(val.toLowerCase());
        localStorage.setItem('nova_store_newsletter', JSON.stringify(subs));
      } catch {
        // Ignore storage errors
      }
      if (feedback) feedback.textContent = t('newsletter_success');
      newsletterForm.reset();
    });
  }
});
