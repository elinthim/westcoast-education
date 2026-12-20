import { bookings as seedBookings } from '../data/bookings.js';
import { loadCollection, saveCollection } from '../lib/storage.js';
import { createId, todayIso } from '../lib/utils.js';

const STORAGE_KEY = 'bookings';

export const getBookings = () => loadCollection(STORAGE_KEY, seedBookings);

export const getBookingsByCourse = (courseId) =>
  getBookings().filter((booking) => booking.courseId === courseId);

export const addBooking = (bookingData) => {
  const booking = { id: createId(), createdAt: todayIso(), ...bookingData };

  saveCollection(STORAGE_KEY, [...getBookings(), booking]);
  return booking;
};