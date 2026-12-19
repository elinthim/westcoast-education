import { createElement } from '../lib/dom.js';
import { getCurrentUser, logout } from '../services/authService.js';

const NAV_LINKS = [
  { href: 'index.html', label: 'Hem' },
  { href: 'courses.html', label: 'Kurser' },
];

const getCurrentPage = () => window.location.pathname.split('/').pop() || 'index.html';

const createNavLink = ({ href, label }) => {
  const isActive = getCurrentPage() === href;

  return createElement(
    'li',
    {},
    createElement(
      'a',
      { href, className: isActive ? 'nav__link nav__link--active' : 'nav__link', 'aria-current': isActive && 'page' },
      label
    )
  );
};

const handleLogout = () => {
  logout();
  window.location.href = 'index.html';
};

const createUserItems = () => {
  const user = getCurrentUser();
  if (!user) return [createNavLink({ href: 'login.html', label: 'Logga in' })];

  return [
    user.role === 'admin' && createNavLink({ href: 'admin.html', label: 'Admin' }),
    createElement('li', { className: 'nav__user' }, `Inloggad som ${user.name}`),
    createElement(
      'li',
      {},
      createElement('button', { type: 'button', className: 'nav__link', onClick: handleLogout }, 'Logga ut')
    ),
  ];
};

const renderHeader = () => {
  document.querySelector('#site-header').replaceChildren(
    createElement(
      'div',
      { className: 'container site-header__inner' },
      createElement(
        'a',
        { href: 'index.html', className: 'logo', 'aria-label': 'Westcoast Education – startsida' },
        createElement('img', { src: 'images/seal-white.svg', alt: '', className: 'logo__seal' }),
        createElement('span', { className: 'logo__text' }, 'Westcoast', createElement('br'), 'Education')
      ),
      createElement(
        'nav',
        { 'aria-label': 'Huvudmeny' },
        createElement('ul', { className: 'nav__list' }, ...NAV_LINKS.map(createNavLink), ...createUserItems())
      )
    )
  );
};

const renderFooter = () => {
  document.querySelector('#site-footer').replaceChildren(
    createElement(
      'div',
      { className: 'container' },
      `© ${new Date().getFullYear()} Westcoast Education · IT-utbildningar inom webb och mobil`
    )
  );
};

export const renderLayout = () => {
  renderHeader();
  renderFooter();
};