import { renderLayout } from '../components/layout.js';
import { renderCourseCards } from '../components/courseCard.js';
import { createCalendarItem } from '../components/calendarItem.js';
import { courses } from '../data/courses.js';
import { createElement } from '../lib/dom.js';
import { todayIso } from '../lib/utils.js';

const byStartDate = (a, b) => a.startDate.localeCompare(b.startDate);

const getPopularCourses = () => courses.filter((course) => course.popular);

const getUpcomingCourses = (limit) =>
  courses
    .filter((course) => course.startDate && course.startDate >= todayIso())
    .sort(byStartDate)
    .slice(0, limit);

const renderUpcomingCourses = (container, upcomingCourses) => {
  const content = upcomingCourses.length
    ? upcomingCourses.map(createCalendarItem)
    : [createElement('p', { className: 'empty' }, 'Inga kommande kurser just nu.')];

  container.replaceChildren(...content);
};

renderLayout();
renderCourseCards(document.querySelector('#popular-courses'), getPopularCourses());
renderUpcomingCourses(document.querySelector('#upcoming-courses'), getUpcomingCourses(3));