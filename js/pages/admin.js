import { renderLayout } from '../components/layout.js';
import { createElement, showMessage } from '../lib/dom.js';
import { requireAdmin } from '../lib/guards.js';
import { COURSE_AREAS, COURSE_FORMATS, formatDate, getFormValues } from '../lib/utils.js';
import { getBookingsByCourse } from '../services/bookingService.js';
import { addCourse, getCourses, isCourseNumberTaken } from '../services/courseService.js';

const form = document.querySelector('#course-form');
const message = document.querySelector('#form-message');
const bookingOverview = document.querySelector('#booking-overview');

const BOOKING_COLUMNS = [
  { heading: 'Namn', getValue: (booking) => booking.customerName },
  { heading: 'E-post', getValue: (booking) => booking.email },
  { heading: 'Mobil', getValue: (booking) => booking.phone },
  { heading: 'Faktureringsadress', getValue: (booking) => booking.billingAddress },
  { heading: 'Kursform', getValue: (booking) => COURSE_FORMATS[booking.format] },
  { heading: 'Bokad', getValue: (booking) => formatDate(booking.createdAt) },
];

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
  renderBookingOverview();
};

const renderAreaOptions = () => {
  form.elements.area.replaceChildren(
    ...Object.entries(COURSE_AREAS).map(([value, label]) => createElement('option', { value }, label))
  );
};

/* ---------- Bookings per course ---------- */

const formatBookingCount = (count) => `${count} ${count === 1 ? 'bokning' : 'bokningar'}`;

const createBookingTable = (bookings) =>
  createElement(
    'div',
    { className: 'table-wrapper' },
    createElement(
      'table',
      {},
      createElement(
        'thead',
        {},
        createElement('tr', {}, ...BOOKING_COLUMNS.map(({ heading }) => createElement('th', { scope: 'col' }, heading)))
      ),
      createElement(
        'tbody',
        {},
        ...bookings.map((booking) =>
          createElement('tr', {}, ...BOOKING_COLUMNS.map(({ getValue }) => createElement('td', {}, getValue(booking) || '–')))
        )
      )
    )
  );

const createBookingItem = (course) => {
  const bookings = getBookingsByCourse(course.id);

  return createElement(
    'details',
    { className: 'booking-item' },
    createElement(
      'summary',
      {},
      `${course.title} (${course.courseNumber})`,
      createElement('span', { className: 'booking-item__count' }, formatBookingCount(bookings.length))
    ),
    bookings.length
      ? createBookingTable(bookings)
      : createElement('p', { className: 'empty booking-item__empty' }, 'Inga bokningar ännu.')
  );
};

const renderBookingOverview = () => {
  bookingOverview.replaceChildren(...getCourses().map(createBookingItem));
};

renderLayout();
if (requireAdmin()) {
  renderAreaOptions();
  form.addEventListener('submit', handleAddCourse);
  renderBookingOverview();
}