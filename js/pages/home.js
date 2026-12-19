import { renderLayout } from '../components/layout.js';
import { renderCourseCards } from '../components/courseCard.js';
import { courses } from '../data/courses.js';

const getPopularCourses = () => courses.filter((course) => course.popular);

renderLayout();
renderCourseCards(document.querySelector('#popular-courses'), getPopularCourses());
