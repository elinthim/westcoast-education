export const COURSE_FORMATS = {
  classroom: 'Klassrum',
  distance: 'Distans',
};

export const COURSE_AREAS = {
  web: 'Webbutveckling',
  backend: 'Backend & API:er',
  mobile: 'Mobilutveckling',
};

/** Returns the format keys a course is offered in, e.g. ['classroom', 'distance']. */
export const getCourseFormats = (course) =>
  Object.keys(COURSE_FORMATS).filter((format) => course[format]);

export const formatCourseFormats = (course) =>
  getCourseFormats(course)
    .map((format) => COURSE_FORMATS[format])
    .join(' & ');

const dateFormatter = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'long' });
const priceFormatter = new Intl.NumberFormat('sv-SE', {
  style: 'currency',
  currency: 'SEK',
  maximumFractionDigits: 0,
});

const monthFormatter = new Intl.DateTimeFormat('sv-SE', { month: 'long' });

// "T00:00" makes the date parse in local time instead of UTC.
const toDate = (isoDate) => new Date(`${isoDate}T00:00`);

export const formatDate = (isoDate) => (isoDate ? dateFormatter.format(toDate(isoDate)) : 'Datum ej fastställt');

export const formatDayOfMonth = (isoDate) => String(toDate(isoDate).getDate()).padStart(2, '0');

export const formatMonth = (isoDate) => monthFormatter.format(toDate(isoDate));

export const formatPrice = (amount) => priceFormatter.format(amount);

export const formatDays = (days) => `${days} ${days === 1 ? 'dag' : 'dagar'}`;

/** Today's local date as YYYY-MM-DD. */
export const todayIso = () => new Date().toLocaleDateString('sv-SE');

export const createId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export const getQueryParam = (name) => new URLSearchParams(window.location.search).get(name);

/** Reads all fields of a form into an object with trimmed string values. */
export const getFormValues = (form) =>
  Object.fromEntries(
    [...new FormData(form)].map(([name, value]) => [name, typeof value === 'string' ? value.trim() : value])
  );