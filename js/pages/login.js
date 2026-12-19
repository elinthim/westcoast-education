import { renderLayout } from '../components/layout.js';
import { showMessage } from '../lib/dom.js';
import { getSafeRedirect } from '../lib/guards.js';
import { getFormValues } from '../lib/utils.js';
import { login } from '../services/authService.js';

const form = document.querySelector('#login-form');
const message = document.querySelector('#form-message');
const redirectTarget = getSafeRedirect();

renderLayout();
document.querySelector('#register-link').href = `register.html?redirect=${encodeURIComponent(redirectTarget)}`;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { email, password } = getFormValues(form);

  if (!login(email, password)) {
    showMessage(message, 'Fel e-postadress eller lösenord.');
    return;
  }

  window.location.href = redirectTarget;
});