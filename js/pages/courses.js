import { renderLayout } from '../components/layout.js';
import { renderCourseCards } from '../components/courseCard.js';
import { courses } from '../data/courses.js';

renderLayout();
renderCourseCards(document.querySelector('#course-list'), courses);