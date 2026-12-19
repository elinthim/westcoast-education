import { createElement } from '../lib/dom.js';
import { COURSE_FORMATS, getCourseFormats, formatDate, formatDays } from '../lib/utils.js';

export const createCourseTags = (course) =>
  createElement(
    'ul',
    { className: 'tags', 'aria-label': 'Kursform' },
    ...getCourseFormats(course).map((format) => createElement('li', { className: 'tag' }, COURSE_FORMATS[format]))
  );

export const createCourseMeta = (course) =>
  `${course.courseNumber} · ${formatDays(course.days)} · ${formatDate(course.startDate)}`;

export const createCourseCard = (course) =>
  createElement(
    'article',
    { className: 'course-card' },
    createElement('img', { src: course.image, alt: '', className: 'course-card__image', loading: 'lazy' }),
    createElement(
      'div',
      { className: 'course-card__body' },
      createElement('h3', { className: 'course-card__title' }, course.title),
      createElement('p', { className: 'course-card__meta' }, createCourseMeta(course)),
      createCourseTags(course),
      createElement('a', { href: `course.html?id=${encodeURIComponent(course.id)}`, className: 'button' }, 'Läs mer')
    )
  );

export const renderCourseCards = (container, courses, emptyText = 'Inga kurser hittades.') => {
  const content = courses.length
    ? courses.map(createCourseCard)
    : [createElement('p', { className: 'empty' }, emptyText)];

  container.replaceChildren(...content);
};