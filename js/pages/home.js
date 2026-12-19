import { renderLayout } from '../components/layout.js';
import { renderCourseCards } from '../components/courseCard.js';
import { createCalendarItem } from '../components/calendarItem.js';
import { createElement } from '../lib/dom.js';
import { getPopularCourses, getUpcomingCourses } from '../services/courseService.js';

const renderUpcomingCourses = (container, courses) => {
  const content = courses.length
    ? courses.map(createCalendarItem)
    : [createElement('p', { className: 'empty' }, 'Inga kommande kurser just nu.')];

  container.replaceChildren(...content);
};

renderLayout();
renderCourseCards(document.querySelector('#popular-courses'), getPopularCourses());
renderUpcomingCourses(document.querySelector('#upcoming-courses'), getUpcomingCourses(3));