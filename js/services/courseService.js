import { courses as seedCourses } from '../data/courses.js';
import { loadCollection, saveCollection } from '../lib/storage.js';
import { createId, todayIso } from '../lib/utils.js';

const STORAGE_KEY = 'courses';
const DEFAULT_IMAGE = 'images/default.svg';

const byStartDate = (a, b) => a.startDate.localeCompare(b.startDate);

export const getCourses = () => loadCollection(STORAGE_KEY, seedCourses);

export const getCourseById = (id) => getCourses().find((course) => course.id === id);

export const getPopularCourses = () => getCourses().filter((course) => course.popular);

export const getUpcomingCourses = (limit = 4) =>
  getCourses()
    .filter((course) => course.startDate && course.startDate >= todayIso())
    .sort(byStartDate)
    .slice(0, limit);

export const isCourseNumberTaken = (courseNumber) =>
  getCourses().some((course) => course.courseNumber.toLowerCase() === courseNumber.toLowerCase());

export const addCourse = (courseData) => {
  const course = {
    id: createId(),
    image: DEFAULT_IMAGE,
    popular: false,
    description: '',
    ...courseData,
  };

  saveCollection(STORAGE_KEY, [...getCourses(), course]);
  return course;
};