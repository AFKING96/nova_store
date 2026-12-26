/* ==========================================================================
   NOVA STORE — Contact Form Validation (Frontend Demo)
   --------------------------------------------------------------------------
   - Validates Full Name, Email, Subject, and Message on `pages/contact.html`.
   - Displays localized inline validation errors and a demonstration success
     notice. No email or backend request is sent (see docs/FEATURES_AND_LIMITATIONS.md).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const t = (key) => (window.NovaLang ? window.NovaLang.t(key) : key);
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const alertBox = document.getElementById('contact-alert');

  function setError(input, errId, msg) {
    const errEl = document.getElementById(errId);
    if (msg) {
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
      if (errEl) errEl.textContent = msg;
      return false;
    }
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    if (errEl) errEl.textContent = '';
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const nameVal = nameInput.value.trim();
    if (!nameVal) {
      valid = setError(nameInput, 'contact-name-error', t('err_required')) && valid;
    } else if (nameVal.length < 3) {
      valid = setError(nameInput, 'contact-name-error', t('err_name_len')) && valid;
    } else {
      setError(nameInput, 'contact-name-error', '');
    }

    const emailVal = emailInput.value.trim();
    if (!emailVal) {
      valid = setError(emailInput, 'contact-email-error', t('err_required')) && valid;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
      valid = setError(emailInput, 'contact-email-error', t('err_email')) && valid;
    } else {
      setError(emailInput, 'contact-email-error', '');
    }

    const subjectVal = subjectInput.value.trim();
    if (!subjectVal) {
      valid = setError(subjectInput, 'contact-subject-error', t('err_required')) && valid;
    } else if (subjectVal.length < 3) {
      valid = setError(subjectInput, 'contact-subject-error', t('err_subject_len')) && valid;
    } else {
      setError(subjectInput, 'contact-subject-error', '');
    }

    const msgVal = messageInput.value.trim();
    if (!msgVal) {
      valid = setError(messageInput, 'contact-message-error', t('err_required')) && valid;
    } else if (msgVal.length < 10) {
      valid = setError(messageInput, 'contact-message-error', t('err_message_len')) && valid;
    } else {
      setError(messageInput, 'contact-message-error', '');
    }

    if (!valid) return;

    const submitBtn = document.getElementById('contact-submit-btn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t('btn_sending');
    }

    try {
      const saved = JSON.parse(localStorage.getItem('nova_store_messages') || '[]');
      saved.push({
        fullName: nameVal,
        email: emailVal,
        subject: subjectVal,
        message: msgVal,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('nova_store_messages', JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors
    }

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t('btn_send_message');
      }
      if (alertBox) {
        alertBox.className = 'form-alert show alert-success';
        alertBox.textContent = t('contact_success');
      }
      form.reset();
      form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
    }, 380);
  });
});
