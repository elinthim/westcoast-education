import { renderLayout } from '../components/layout.js';
import { createElement, showMessage } from '../lib/dom.js';
import { requireAdmin } from '../lib/guards.js';
import { COURSE_AREAS, getFormValues } from '../lib/utils.js';
import { addCourse, isCourseNumberTaken } from '../services/courseService.js';

const form = document.querySelector('#course-form');
const message = document.querySelector('#form-message');

/* ---------- Add course ---------- */

const toCourse = (values) => ({
  title: values.title,
  courseNumber: values.courseNumber.toUpperCase(),
  days: Number(values.days),
  cost: Number(values.cost),
  startDate: values.startDate || null,
  area: values.area,
  classroom: values.classroom === 'on',
  distance: values.distance === 'on',
});

const validateCourse = (course) => {
  if (isCourseNumberTaken(course.courseNumber)) return `Kursnummer ${course.courseNumber} används redan.`;
  if (!course.classroom && !course.distance) return 'Välj minst en kursform.';
  return null;
};

const handleAddCourse = (event) => {
  event.preventDefault();
  const course = toCourse(getFormValues(form));
  const error = validateCourse(course);

  if (error) {
    showMessage(message, error);
    return;
  }

  addCourse(course);
  form.reset();
  showMessage(message, `Kursen "${course.title}" har lagts till.`, 'success');
};

const renderAreaOptions = () => {
  form.elements.area.replaceChildren(
    ...Object.entries(COURSE_AREAS).map(([value, label]) => createElement('option', { value }, label))
  );
};

renderLayout();
if (requireAdmin()) {
  renderAreaOptions();
  form.addEventListener('submit', handleAddCourse);
}