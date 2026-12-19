// import { courses } from '../data/courses.js';

//console.log(courses);

import { courses } from '../data/courses.js';
import { formatDate, formatDays, formatPrice, formatCourseFormats } from '../lib/utils.js';

const course = courses[0];

console.log(course.title);
console.log(formatDate(course.startDate));
console.log(formatDays(course.days));
console.log(formatPrice(course.cost));
console.log(formatCourseFormats(course));