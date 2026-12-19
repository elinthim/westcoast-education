import { createElement } from '../lib/dom.js';

export const createNotFound = () =>
  createElement(
    'div',
    {},
    createElement('h1', {}, 'Kursen hittades inte'),
    createElement('p', {}, 'Kursen du letar efter finns inte eller har tagits bort.'),
    createElement('a', { href: 'courses.html', className: 'button' }, 'Till alla kurser')
  );