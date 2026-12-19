import { users as seedUsers } from '../data/users.js';
import { loadCollection, saveCollection, readSession, writeSession, clearSession } from '../lib/storage.js';
import { createId } from '../lib/utils.js';

const USERS_KEY = 'users';
const SESSION_KEY = 'currentUserId';

const getUsers = () => loadCollection(USERS_KEY, seedUsers);

const findUserByEmail = (email) =>
  getUsers().find((user) => user.email.toLowerCase() === email.toLowerCase());

const startSession = (user) => writeSession(SESSION_KEY, user.id);

export const getCurrentUser = () => {
  const userId = readSession(SESSION_KEY);
  return getUsers().find((user) => user.id === userId) ?? null;
};

export const isAdmin = () => getCurrentUser()?.role === 'admin';

/** Returns the logged in user, or null if the email or password is wrong. */
export const login = (email, password) => {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) return null;

  startSession(user);
  return user;
};

export const logout = () => clearSession(SESSION_KEY);

/** Creates an account and logs in. Returns null if the email is already registered. */
export const register = ({ name, email, phone, password }) => {
  if (findUserByEmail(email)) return null;

  const user = { id: createId(), name, email, phone, password, billingAddress: '', role: 'customer' };
  saveCollection(USERS_KEY, [...getUsers(), user]);
  startSession(user);
  return user;
};