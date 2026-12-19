import { renderLayout } from '../components/layout.js';
import { courses } from '../data/courses.js';
import { createElement } from '../lib/dom.js';
import { formatDate, formatPrice } from '../lib/utils.js';

renderLayout();

const list = createElement(
  'ul',
  {},
  ...courses.map((course) =>
    createElement('li', {}, `${course.title} – ${formatDate(course.startDate)} – ${formatPrice(course.cost)}`)
  )
);

document.querySelector('main').append(list);