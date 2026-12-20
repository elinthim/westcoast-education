import { renderLayout } from '../components/layout.js';
import { createCourseMeta, createCourseTags } from '../components/courseCard.js';
import { createNotFound } from '../components/notFound.js';
import { createElement } from '../lib/dom.js';
import { requireLogin } from '../lib/guards.js';
import { COURSE_FORMATS, getCourseFormats, formatPrice, getFormValues, getQueryParam } from '../lib/utils.js';
import { getCurrentUser } from '../services/authService.js';
import { addBooking } from '../services/bookingService.js';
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

const showConfirmation = (course, booking) => {
  form.replaceWith(
    createElement(
      'div',
      { className: 'panel', role: 'status' },
      createElement('h2', {}, 'Tack för din bokning!'),
      createElement(
        'p',
        {},
        `Du är nu bokad på ${course.title} (${COURSE_FORMATS[booking.format].toLowerCase()}). ` +
          `En bekräftelse med betalningsuppgifter skickas till ${booking.email}.`
      ),
      createElement('a', { href: 'courses.html', className: 'button' }, 'Se fler kurser')
    )
  );
};

const initBooking = () => {
  const course = getCourseById(getQueryParam('id'));
  if (!course) {
    page.replaceChildren(createNotFound());
    return;
  }

  const user = getCurrentUser();
  renderSummary(course);
  renderFormatOptions(course, getQueryParam('format'));
  prefillForm(user);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const booking = addBooking({ courseId: course.id, userId: user.id, ...getFormValues(form) });
    showConfirmation(course, booking);
  });
};

renderLayout();
if (requireLogin()) initBooking();