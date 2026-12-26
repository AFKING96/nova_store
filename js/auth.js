/* ==========================================================================
   NOVA STORE — Demo Authentication Module (LocalStorage Only)
   --------------------------------------------------------------------------
   - Validates Sign In & Sign Up forms and stores demo accounts/sessions
     in `localStorage` (`nova_store_users`, `nova_store_session`).
   - Updates the navbar `[data-auth-slot]` when a demo user is signed in.
   - SECURITY NOTE: Frontend demonstration only. NOT secure for production.
   ========================================================================== */

window.NovaAuth = (function () {
  const USERS_KEY = 'nova_store_users';
  const SESSION_KEY = 'nova_store_session';
  const BASE_PATH = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';

  function t(key) {
    return window.NovaLang ? window.NovaLang.t(key) : key;
  }

  function getUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSession(user, remember) {
    const payload = JSON.stringify({ fullName: user.fullName, email: user.email });
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
    }
  }

  function signOut() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    updateAuthHeader();
    if (window.NovaCart) {
      window.NovaCart.showToast(t('nav_signout'), 'info');
    }
  }

  function updateAuthHeader() {
    const session = getSession();
    const desktopContainers = document.querySelectorAll('[data-auth-slot]');
    desktopContainers.forEach((slot) => {
      if (session) {
        const firstName = (session.fullName || session.email).split(' ')[0];
        slot.innerHTML = `
          <div class="nav-user-pill">
            <span>${firstName}</span>
            <button type="button" data-signout-btn>${t('nav_signout')}</button>
          </div>
        `;
      } else {
        slot.innerHTML = `
          <a href="${BASE_PATH}pages/signin.html" class="btn btn-nav-glass btn-sm">${t('nav_signin')}</a>
          <a href="${BASE_PATH}pages/signup.html" class="btn btn-primary btn-sm">${t('nav_signup')}</a>
        `;
      }
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      if (errEl) errEl.textContent = message;
      return false;
    }
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    if (errEl) errEl.textContent = '';
    return true;
  }

  function showAlert(id, message, type) {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `form-alert show alert-${type}`;
    el.textContent = message;
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(isPassword));
      });
    });
  }

  function initSignInForm() {
    const form = document.getElementById('signin-form');
    if (!form) return;

    const emailInput = document.getElementById('signin-email');
    const passwordInput = document.getElementById('signin-password');
    const rememberInput = document.getElementById('signin-remember');
    const forgotBtn = document.getElementById('forgot-password-btn');

    if (forgotBtn) {
      forgotBtn.addEventListener('click', () => {
        showAlert('signin-alert', t('forgot_password_notice'), 'success');
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!emailInput.value.trim()) {
        valid = setFieldError(emailInput, 'signin-email-error', t('err_required')) && valid;
      } else if (!isValidEmail(emailInput.value)) {
        valid = setFieldError(emailInput, 'signin-email-error', t('err_email')) && valid;
      } else {
        setFieldError(emailInput, 'signin-email-error', '');
      }

      if (!passwordInput.value) {
        valid = setFieldError(passwordInput, 'signin-password-error', t('err_required')) && valid;
      } else {
        setFieldError(passwordInput, 'signin-password-error', '');
      }

      if (!valid) return;

      const email = emailInput.value.trim().toLowerCase();
      const users = getUsers();
      const match = users.find((u) => u.email.toLowerCase() === email && u.password === passwordInput.value);

      if (!match) {
        showAlert('signin-alert', t('signin_invalid'), 'error');
        return;
      }

      setSession(match, rememberInput && rememberInput.checked);
      updateAuthHeader();
      showAlert('signin-alert', t('signin_success'), 'success');
      setTimeout(() => {
        window.location.href = `${BASE_PATH}index.html`;
      }, 1200);
    });
  }

  function initSignUpForm() {
    const form = document.getElementById('signup-form');
    if (!form) return;

    const nameInput = document.getElementById('signup-name');
    const emailInput = document.getElementById('signup-email');
    const phoneInput = document.getElementById('signup-phone');
    const passwordInput = document.getElementById('signup-password');
    const confirmInput = document.getElementById('signup-confirm');
    const termsInput = document.getElementById('signup-terms');
    const strengthBar = document.getElementById('strength-bar');
    const strengthLabel = document.getElementById('strength-label');

    function updateStrength() {
      if (!strengthBar || !strengthLabel) return;
      const val = passwordInput.value;
      if (!val) {
        strengthBar.className = 'strength-bar';
        strengthLabel.textContent = '';
        return;
      }
      let score = 0;
      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      if (score <= 1) {
        strengthBar.className = 'strength-bar weak';
        strengthLabel.textContent = `${t('strength_prefix')} ${t('strength_weak')}`;
      } else if (score <= 3) {
        strengthBar.className = 'strength-bar medium';
        strengthLabel.textContent = `${t('strength_prefix')} ${t('strength_medium')}`;
      } else {
        strengthBar.className = 'strength-bar strong';
        strengthLabel.textContent = `${t('strength_prefix')} ${t('strength_strong')}`;
      }
    }

    passwordInput.addEventListener('input', updateStrength);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = nameInput.value.trim();
      if (!nameVal) {
        valid = setFieldError(nameInput, 'signup-name-error', t('err_required')) && valid;
      } else if (nameVal.length < 3) {
        valid = setFieldError(nameInput, 'signup-name-error', t('err_name_len')) && valid;
      } else {
        setFieldError(nameInput, 'signup-name-error', '');
      }

      const emailVal = emailInput.value.trim().toLowerCase();
      if (!emailVal) {
        valid = setFieldError(emailInput, 'signup-email-error', t('err_required')) && valid;
      } else if (!isValidEmail(emailVal)) {
        valid = setFieldError(emailInput, 'signup-email-error', t('err_email')) && valid;
      } else {
        setFieldError(emailInput, 'signup-email-error', '');
      }

      const phoneDigits = phoneInput.value.replace(/\D/g, '');
      if (!phoneInput.value.trim()) {
        valid = setFieldError(phoneInput, 'signup-phone-error', t('err_required')) && valid;
      } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        valid = setFieldError(phoneInput, 'signup-phone-error', t('err_phone')) && valid;
      } else {
        setFieldError(phoneInput, 'signup-phone-error', '');
      }

      const passVal = passwordInput.value;
      if (!passVal) {
        valid = setFieldError(passwordInput, 'signup-password-error', t('err_required')) && valid;
      } else if (passVal.length < 8) {
        valid = setFieldError(passwordInput, 'signup-password-error', t('err_password_len')) && valid;
      } else {
        setFieldError(passwordInput, 'signup-password-error', '');
      }

      const confirmVal = confirmInput.value;
      if (!confirmVal) {
        valid = setFieldError(confirmInput, 'signup-confirm-error', t('err_required')) && valid;
      } else if (confirmVal !== passVal) {
        valid = setFieldError(confirmInput, 'signup-confirm-error', t('err_password_match')) && valid;
      } else {
        setFieldError(confirmInput, 'signup-confirm-error', '');
      }

      const termsErr = document.getElementById('signup-terms-error');
      if (!termsInput.checked) {
        if (termsErr) termsErr.textContent = t('err_terms');
        valid = false;
      } else if (termsErr) {
        termsErr.textContent = '';
      }

      if (!valid) return;

      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === emailVal)) {
        showAlert('signup-alert', t('signup_duplicate'), 'error');
        return;
      }

      users.push({
        fullName: nameVal,
        email: emailVal,
        phone: phoneInput.value.trim(),
        password: passVal,
        createdAt: new Date().toISOString()
      });
      saveUsers(users);

      showAlert('signup-alert', t('signup_success'), 'success');
      form.reset();
      updateStrength();
      form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
    });
  }

  function init() {
    updateAuthHeader();
    initPasswordToggles();
    initSignInForm();
    initSignUpForm();

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-signout-btn]')) {
        signOut();
      }
    });

    document.addEventListener('nova:langchange', updateAuthHeader);
  }

  return { init, getSession, signOut, updateAuthHeader };
})();
