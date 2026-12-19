// Thin wrapper around Web Storage so the rest of the app never has to
// deal with JSON parsing or storage errors.
const PREFIX = 'wce:';

const getStorage = (type) => (type === 'session' ? sessionStorage : localStorage);

const read = (type, key) => {
  try {
    const value = getStorage(type).getItem(PREFIX + key);
    return value === null ? null : JSON.parse(value);
  } catch {
    return null;
  }
};

const write = (type, key, value) => {
  try {
    getStorage(type).setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage is full or blocked – the app keeps working for this page view.
  }
};

const remove = (type, key) => {
  try {
    getStorage(type).removeItem(PREFIX + key);
  } catch {
    // Nothing to remove.
  }
};

/** Returns the stored collection, or seeds storage with the JavaScript array the first time. */
export const loadCollection = (key, seedData) => {
  const stored = read('local', key);
  if (stored) return stored;

  write('local', key, seedData);
  return [...seedData];
};

export const saveCollection = (key, items) => write('local', key, items);

export const readSession = (key) => read('session', key);
export const writeSession = (key, value) => write('session', key, value);
export const clearSession = (key) => remove('session', key);