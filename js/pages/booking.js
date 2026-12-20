import { renderLayout } from '../components/layout.js';
import { createCourseMeta, createCourseTags } from '../components/courseCard.js';
import { createNotFound } from '../components/notFound.js';
import { createElement } from '../lib/dom.js';
import { requireLogin } from '../lib/guards.js';
import { COURSE_FORMATS, getCourseFormats, formatPrice, getQueryParam } from '../lib/utils.js';
import { getCurrentUser } from '../services/authService.js';
import { getCourseById } from '../services/courseService.js';

const page = document.querySelector('#booking-page');
const summary = document.querySelector('#booking-summary');
const form = document.querySelector('#booking-form');

const renderSummary = (course) => {
  summary.replaceChildren(
    createElement('img', { src: course.image, alt: '', className: 'rounded-image' }),
    createElement('h2', {}, course.title),
    createElement('p', {}, createCourseMeta(course)),
    createCourseTags(course),
    createElement('p', { className: 'price' }, formatPrice(course.cost))
  );
};

const renderFormatOptions = (course, preselected) => {
  const formats = getCourseFormats(course);
  const checkedFormat = formats.includes(preselected) ? preselected : formats[0];

  form.querySelector('#format-options').replaceChildren(
    ...formats.map((format) =>
      createElement(
        'label',
        { className: 'choice' },
        createElement('input', { type: 'radio', name: 'format', value: format, required: true, checked: format === checkedFormat }),
        COURSE_FORMATS[format]
      )
    )
  );
};

const prefillForm = (user) => {
  const values = {
    customerName: user.name,
    billingAddress: user.billingAddress,
    email: user.email,
    phone: user.phone,
  };

  Object.entries(values).forEach(([field, value]) => {
    form.elements[field].value = value ?? '';
  });
};

const initBooking = () => {
  const course = getCourseById(getQueryParam('id'));
  if (!course) {
    page.replaceChildren(createNotFound());
    return;
  }

  renderSummary(course);
  renderFormatOptions(course, getQueryParam('format'));
  prefillForm(getCurrentUser());
};

renderLayout();
if (requireLogin()) initBooking();