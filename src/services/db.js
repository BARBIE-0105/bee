// localStorage database layer — mirrors backend/utils/jsonDB.js

const PREFIX = 'mm_';

export const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key) || '[]');
  } catch {
    return [];
  }
};

export const write = (key, data) =>
  localStorage.setItem(PREFIX + key, JSON.stringify(data));

export const newId = () => crypto.randomUUID();

export const now = () => new Date().toISOString();
