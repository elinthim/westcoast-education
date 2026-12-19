import { createElement } from '../lib/dom.js';
import { formatCourseFormats, formatDayOfMonth, formatDays, formatMonth } from '../lib/utils.js';

/** A course start shown as a calendar entry with a large day number. */
export const createCalendarItem = (course) =>
  createElement(
    'article',
    { className: 'calendar-item' },
    createElement(
      'div',
      { className: 'calendar-item__date' },
      createElement('span', { className: 'calendar-item__day' }, formatDayOfMonth(course.startDate)),
      createElement('span', { className: 'calendar-item__month' }, formatMonth(course.startDate))
    ),
    createElement(
      'h3',
      { className: 'calendar-item__title' },
      createElement('a', { href: `course.html?id=${encodeURIComponent(course.id)}` }, course.title)
    ),
    createElement('p', {}, `${formatDays(course.days)} · ${formatCourseFormats(course)}`)
  );