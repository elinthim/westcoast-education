import { renderLayout } from '../components/layout.js';
import { showMessage } from '../lib/dom.js';
import { getSafeRedirect } from '../lib/guards.js';
import { getFormValues } from '../lib/utils.js';
import { register } from '../services/authService.js';

const form = document.querySelector('#register-form');
const message = document.querySelector('#form-message');
const redirectTarget = getSafeRedirect();

renderLayout();
document.querySelector('#login-link').href = `login.html?redirect=${encodeURIComponent(redirectTarget)}`;

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!register(getFormValues(form))) {
    showMessage(message, 'Det finns redan ett konto med den e-postadressen.');
    return;
  }

  window.location.href = redirectTarget;
});