import { read, write, newId, now } from './db';

const FILE = 'workouts';

const VALID_CATEGORIES = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Cardio', 'Core', 'Full Body', 'Other'];

export const getWorkouts = (userId) =>
  read(FILE)
    .filter((w) => w.userId === userId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

export const createWorkout = (userId, data) => {
  if (!VALID_CATEGORIES.includes(data.category)) {
    throw new Error(`Invalid category`);
  }
  const workout = {
    _id: newId(),
    userId,
    name: data.name.trim(),
    category: data.category,
    duration: Number(data.duration),
    exercises: data.exercises || [],
    notes: data.notes || '',
    date: data.date || now(),
    createdAt: now(),
    updatedAt: now(),
  };
  const workouts = read(FILE);
  workouts.push(workout);
  write(FILE, workouts);
  return workout;
};

export const updateWorkout = (id, userId, fields) => {
  const workouts = read(FILE);
  const index = workouts.findIndex((w) => w._id === id && w.userId === userId);
  if (index === -1) return null;
  workouts[index] = {
    ...workouts[index],
    ...fields,
    _id: id,
    userId,
    updatedAt: now(),
  };
  write(FILE, workouts);
  return workouts[index];
};

export const deleteWorkout = (id, userId) => {
  const workouts = read(FILE);
  const filtered = workouts.filter((w) => !(w._id === id && w.userId === userId));
  write(FILE, filtered);
};
