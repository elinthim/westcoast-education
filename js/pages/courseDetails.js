import { renderLayout } from '../components/layout.js';
import { createNotFound } from '../components/notFound.js';
import { courses } from '../data/courses.js';
import { createElement } from '../lib/dom.js';
import {
  COURSE_AREAS,
  COURSE_FORMATS,
  getCourseFormats,
  formatCourseFormats,
  formatDate,
  formatDays,
  formatPrice,
  getQueryParam,
} from '../lib/utils.js';

const container = document.querySelector('#course-details');

const getCourseById = (id) => courses.find((course) => course.id === id);

const createFact = (label, value) => [createElement('dt', {}, label), createElement('dd', {}, value)];

const createBookingLinks = (course) =>
  createElement(
    'div',
    { className: 'actions' },
    ...getCourseFormats(course).map((format) =>
      createElement(
        'a',
        { href: `booking.html?id=${encodeURIComponent(course.id)}&format=${format}`, className: 'button' },
        `Boka ${COURSE_FORMATS[format].toLowerCase()}`
      )
    )
  );

const renderCourse = (course) => {
  document.title = `${course.title} – Westcoast Education`;

  container.replaceChildren(
    createElement('img', { src: course.image, alt: course.title, className: 'rounded-image' }),
    createElement(
      'div',
      {},
      createElement('h1', {}, course.title),
      createElement('p', {}, course.description),
      createElement(
        'dl',
        { className: 'facts' },
        ...createFact('Kursnummer', course.courseNumber),
        ...createFact('Område', COURSE_AREAS[course.area]),
        ...createFact('Längd', formatDays(course.days)),
        ...createFact('Kursform', formatCourseFormats(course)),
        ...createFact('Startdatum', formatDate(course.startDate)),
        ...createFact('Pris', formatPrice(course.cost))
      ),
      createBookingLinks(course)
    )
  );
};

renderLayout();

const course = getCourseById(getQueryParam('id'));
if (course) {
  renderCourse(course);
} else {
  container.replaceChildren(createNotFound());
}