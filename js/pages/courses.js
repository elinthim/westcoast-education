import { renderLayout } from '../components/layout.js';
import { renderCourseCards } from '../components/courseCard.js';
import { getCourses } from '../services/courseService.js';
import { createElement } from '../lib/dom.js';
import { COURSE_AREAS, COURSE_FORMATS, getQueryParam } from '../lib/utils.js';

const courseList = document.querySelector('#course-list');
const searchInput = document.querySelector('#search');
const formatSelect = document.querySelector('#format');
const areaSelect = document.querySelector('#area');

const matchesSearch = (course, searchTerm) =>
  `${course.title} ${course.courseNumber}`.toLowerCase().includes(searchTerm);

const matchesFormat = (course, format) => format === 'all' || course[format];

const matchesArea = (course, area) => area === 'all' || course.area === area;

const updateCourseList = () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredCourses = getCourses().filter(
    (course) =>
      matchesSearch(course, searchTerm) &&
      matchesFormat(course, formatSelect.value) &&
      matchesArea(course, areaSelect.value)
  );

  renderCourseCards(courseList, filteredCourses);
};

const addOptions = (select, options) => {
  select.append(...Object.entries(options).map(([value, label]) => createElement('option', { value }, label)));
};

// Lets links like courses.html?format=distance open the page pre-filtered.
const applyFilterFromUrl = (select, param, options) => {
  const value = getQueryParam(param);
  if (Object.hasOwn(options, value ?? '')) select.value = value;
};

renderLayout();
addOptions(formatSelect, COURSE_FORMATS);
addOptions(areaSelect, COURSE_AREAS);
applyFilterFromUrl(formatSelect, 'format', COURSE_FORMATS);
applyFilterFromUrl(areaSelect, 'area', COURSE_AREAS);

searchInput.addEventListener('input', updateCourseList);
formatSelect.addEventListener('change', updateCourseList);
areaSelect.addEventListener('change', updateCourseList);
updateCourseList();