/**
 * Creates a DOM element. Text is always inserted as text (never as HTML),
 * so user input such as course titles can't inject markup.
 *
 * createElement('a', { href: '/', className: 'link' }, 'Hem')
 */
export const createElement = (tag, props = {}, ...children) => {
  const element = document.createElement(tag);

  Object.entries(props).forEach(([key, value]) => {
    if (value === null || value === undefined || value === false) return;

    if (key === 'className') {
      element.className = value;
    } else if (key.startsWith('on') && typeof value === 'function') {
      element.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      element.setAttribute(key, value === true ? '' : value);
    }
  });

  element.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false && child !== ''));
  return element;
};

export const showMessage = (element, text, type = 'error') => {
  element.textContent = text;
  element.className = `message message--${type}`;
};