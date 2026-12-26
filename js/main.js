/* ==========================================================================
   NOVA STORE — Main Shared Initialization, Scroll Motion & Media Players
   --------------------------------------------------------------------------
   Coordinates page-wide UI behavior on DOMContentLoaded:
   1. Language & RTL initialization (NovaLang)
   2. Mobile navigation drawer & scroll-sticky glass navbar
   3. IntersectionObserver scroll-reveal & animated counters
   4. Synchronized Promotional Video (#nova-promo-video) + ElevenLabs Arabic
      Voice-Over (#nova-promo-vo) with non-overlapping audio controls
   5. Standalone audio player (#nova-audio-player) & Newsletter form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Enable progressive motion class only when JS runs
  document.documentElement.classList.add('js-motion');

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

  // 7. Global Scroll-Triggered Reveal Animations (IntersectionObserver)
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('[data-reveal]');

  if (revealEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target;
            const delay = parseInt(target.getAttribute('data-reveal-delay') || '0', 10);
            if (delay > 0) {
              target.style.transitionDelay = `${delay}ms`;
            }
            target.classList.add('is-visible');
            obs.unobserve(target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }

  // 8. Animated Hero Statistics Counter
  const statNums = document.querySelectorAll('[data-count-to]');
  if (statNums.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-count-to'));
      const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
      const prefix = el.getAttribute('data-count-prefix') || '';
      const suffix = el.getAttribute('data-count-suffix') || '';
      const duration = 1100;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = (target * eased).toFixed(decimals);
        el.textContent = `${prefix}${val}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        }
      };
      requestAnimationFrame(step);
    };

    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    statNums.forEach((el) => statObserver.observe(el));
  }

  // 9. Synchronized Promotional Video + Arabic Voice-Over Player (Homepage)
  const promoVideo = document.getElementById('nova-promo-video');
  const promoVO = document.getElementById('nova-promo-vo');
  const videoOverlay = document.getElementById('video-play-overlay');
  const videoTrigger = document.getElementById('video-play-trigger');
  const videoPlayBtn = document.getElementById('video-ctrl-play');
  const videoMuteBtn = document.getElementById('video-ctrl-mute');
  const videoSeekRange = document.getElementById('video-seek-range');
  const videoCurTime = document.getElementById('video-current-time');
  const videoDurTime = document.getElementById('video-duration-time');
  const standaloneAudio = document.getElementById('nova-audio-player');

  const formatMediaTime = (sec) => {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  if (promoVideo && videoOverlay && videoTrigger) {
    const playSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
    const pauseSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    const volSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    const muteSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

    // Keep native video audio muted so only the synchronized ElevenLabs Arabic voice-over plays
    promoVideo.muted = true;

    const toggleVideoPlayback = () => {
      if (promoVideo.paused) {
        if (standaloneAudio && !standaloneAudio.paused) {
          standaloneAudio.pause();
        }
        promoVideo.muted = true;
        if (promoVO) {
          const targetTime = promoVideo.currentTime || 0;
          if (!isFinite(promoVO.duration) || targetTime < promoVO.duration) {
            promoVO.currentTime = targetTime;
            promoVO.play().catch(() => {});
          }
        }
        promoVideo.play().catch(() => {});
      } else {
        promoVideo.pause();
      }
    };

    videoTrigger.addEventListener('click', toggleVideoPlayback);
    if (videoPlayBtn) videoPlayBtn.addEventListener('click', toggleVideoPlayback);
    promoVideo.addEventListener('click', toggleVideoPlayback);

    promoVideo.addEventListener('play', () => {
      videoOverlay.classList.add('is-hidden');
      if (videoPlayBtn) videoPlayBtn.innerHTML = pauseSvg;
    });

    promoVideo.addEventListener('pause', () => {
      if (promoVO && !promoVO.paused) promoVO.pause();
      if (videoPlayBtn) videoPlayBtn.innerHTML = playSvg;
      if (promoVideo.currentTime === 0 || promoVideo.ended) {
        videoOverlay.classList.remove('is-hidden');
      }
    });

    promoVideo.addEventListener('ended', () => {
      if (promoVO) {
        promoVO.pause();
        promoVO.currentTime = 0;
      }
      videoOverlay.classList.remove('is-hidden');
      if (videoPlayBtn) videoPlayBtn.innerHTML = playSvg;
    });

    promoVideo.addEventListener('loadedmetadata', () => {
      if (videoDurTime) videoDurTime.textContent = formatMediaTime(promoVideo.duration);
    });

    promoVideo.addEventListener('timeupdate', () => {
      if (videoCurTime) videoCurTime.textContent = formatMediaTime(promoVideo.currentTime);
      if (videoSeekRange && isFinite(promoVideo.duration) && promoVideo.duration > 0) {
        videoSeekRange.value = String((promoVideo.currentTime / promoVideo.duration) * 100);
      }
      if (promoVO && !promoVideo.paused && isFinite(promoVO.duration)) {
        if (promoVideo.currentTime >= promoVO.duration) {
          if (!promoVO.paused) promoVO.pause();
        } else if (Math.abs(promoVO.currentTime - promoVideo.currentTime) > 0.35) {
          promoVO.currentTime = promoVideo.currentTime;
        }
      }
    });

    if (videoSeekRange) {
      videoSeekRange.addEventListener('input', () => {
        if (!isFinite(promoVideo.duration) || promoVideo.duration <= 0) return;
        const nextTime = (Number(videoSeekRange.value) / 100) * promoVideo.duration;
        promoVideo.currentTime = nextTime;
        if (promoVO) {
          if (!isFinite(promoVO.duration) || nextTime < promoVO.duration) {
            promoVO.currentTime = nextTime;
            if (!promoVideo.paused && promoVO.paused) promoVO.play().catch(() => {});
          } else {
            promoVO.pause();
          }
        }
      });
    }

    if (videoMuteBtn && promoVO) {
      videoMuteBtn.addEventListener('click', () => {
        promoVO.muted = !promoVO.muted;
        promoVideo.muted = true;
        videoMuteBtn.innerHTML = promoVO.muted ? muteSvg : volSvg;
      });
    }
  }

  // 10. Custom Functional Audio Player (Homepage)
  const audioEl = document.getElementById('nova-audio-player');
  const audioCard = document.getElementById('nova-audio-card');
  const audioStatus = document.getElementById('nova-audio-status');
  const playBtn = document.getElementById('audio-play-btn');
  const muteBtn = document.getElementById('audio-mute-btn');
  const seekRange = document.getElementById('audio-seek-range');
  const volRange = document.getElementById('audio-volume-range');
  const curTimeEl = document.getElementById('audio-current-time');
  const durTimeEl = document.getElementById('audio-duration-time');

  if (audioEl && audioCard && playBtn) {
    const t = (key) => (window.NovaLang ? window.NovaLang.t(key) : key);
    const playIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
    const pauseIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    const volIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
    const muteIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

    const formatTime = (sec) => {
      if (!isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${String(s).padStart(2, '0')}`;
    };

    const syncUI = (state) => {
      const playing = state === 'playing';
      audioCard.classList.toggle('playing', playing);
      playBtn.innerHTML = playing ? pauseIcon : playIcon;
      if (audioStatus) {
        const key = playing ? 'audio_status_playing' : (state === 'paused' ? 'audio_status_paused' : 'audio_status_idle');
        audioStatus.textContent = t(key);
      }
    };

    playBtn.addEventListener('click', () => {
      if (audioEl.paused) {
        if (promoVideo && !promoVideo.paused) {
          promoVideo.pause();
        }
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    });

    audioEl.addEventListener('loadedmetadata', () => {
      if (durTimeEl) durTimeEl.textContent = formatTime(audioEl.duration);
    });

    audioEl.addEventListener('timeupdate', () => {
      if (curTimeEl) curTimeEl.textContent = formatTime(audioEl.currentTime);
      if (seekRange && isFinite(audioEl.duration) && audioEl.duration > 0) {
        seekRange.value = String((audioEl.currentTime / audioEl.duration) * 100);
      }
    });

    audioEl.addEventListener('play', () => syncUI('playing'));
    audioEl.addEventListener('pause', () => syncUI(audioEl.currentTime > 0 && !audioEl.ended ? 'paused' : 'idle'));
    audioEl.addEventListener('ended', () => {
      if (seekRange) seekRange.value = '0';
      if (curTimeEl) curTimeEl.textContent = '0:00';
      syncUI('idle');
    });

    if (seekRange) {
      seekRange.addEventListener('input', () => {
        if (isFinite(audioEl.duration) && audioEl.duration > 0) {
          audioEl.currentTime = (Number(seekRange.value) / 100) * audioEl.duration;
        }
      });
    }

    if (volRange) {
      volRange.addEventListener('input', () => {
        const v = Number(volRange.value);
        audioEl.volume = v;
        audioEl.muted = v === 0;
        if (muteBtn) muteBtn.innerHTML = audioEl.muted ? muteIcon : volIcon;
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        audioEl.muted = !audioEl.muted;
        muteBtn.innerHTML = audioEl.muted ? muteIcon : volIcon;
      });
    }

    document.addEventListener('nova:langchange', () => {
      syncUI(!audioEl.paused ? 'playing' : (audioEl.currentTime > 0 ? 'paused' : 'idle'));
    });

    syncUI('idle');
  }

  // 11. Newsletter Subscription — Animated Thank You State
  const newsletterForm = document.getElementById('newsletter-form');
  const successCard = document.getElementById('newsletter-success-card');
  const resetNewsletterBtn = document.getElementById('newsletter-reset-btn');
  if (newsletterForm) {
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    let submitting = false;

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (submitting) return;
      const val = (emailInput.value || '').trim();
      const t = (key) => (window.NovaLang ? window.NovaLang.t(key) : key);

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        if (feedback) feedback.textContent = t('newsletter_error');
        emailInput.focus();
        return;
      }

      submitting = true;
      if (feedback) feedback.textContent = '';

      try {
        const subs = JSON.parse(localStorage.getItem('nova_store_newsletter') || '[]');
        if (!subs.includes(val.toLowerCase())) subs.push(val.toLowerCase());
        localStorage.setItem('nova_store_newsletter', JSON.stringify(subs));
      } catch {
        // Ignore storage errors
      }

      newsletterForm.classList.add('is-hidden');
      if (successCard) {
        successCard.classList.remove('show');
        void successCard.offsetWidth;
        successCard.classList.add('show');
      }
      newsletterForm.reset();
    });

    if (resetNewsletterBtn) {
      resetNewsletterBtn.addEventListener('click', () => {
        submitting = false;
        if (successCard) successCard.classList.remove('show');
        newsletterForm.classList.remove('is-hidden');
        emailInput.focus();
      });
    }
  }
});
