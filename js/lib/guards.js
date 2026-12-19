import { getCurrentUser, isAdmin } from '../services/authService.js';
import { getQueryParam } from './utils.js';

const LOGIN_PAGE = 'login.html';

const getCurrentPage = () =>
  (window.location.pathname.split('/').pop() || 'index.html') + window.location.search;

const redirectToLogin = () =>
  window.location.replace(`${LOGIN_PAGE}?redirect=${encodeURIComponent(getCurrentPage())}`);

const guard = (isAllowed) => {
  if (isAllowed) return true;
  redirectToLogin();
  return false;
};

export const requireLogin = () => guard(Boolean(getCurrentUser()));

export const requireAdmin = () => guard(isAdmin());

/** Only allows redirects to our own pages, e.g. "booking.html?id=1". */
export const getSafeRedirect = (fallback = 'index.html') => {
  const redirect = getQueryParam('redirect');
  return redirect && /^[\w-]+\.html(\?[\w=&%-]*)?$/.test(redirect) ? redirect : fallback;
};