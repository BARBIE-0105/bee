import { read, write, newId, now } from './db';

const FILE = 'users';

// --- password helpers using browser-native Web Crypto API (no external deps) ---

const toHex = (bytes) =>
  [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');

const fromHex = (hex) =>
  new Uint8Array(hex.match(/.{2}/g).map((b) => parseInt(b, 16)));

const deriveKey = (password, salt) =>
  crypto.subtle
    .importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
    .then((key) =>
      crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        key,
        256
      )
    );

export const hashPassword = async (password) => {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const bits = await deriveKey(password, salt);
  return `${toHex(salt)}:${toHex(bits)}`;
};

export const verifyPassword = async (password, stored) => {
  const [saltHex, hashHex] = stored.split(':');
  const bits = await deriveKey(password, fromHex(saltHex));
  return toHex(bits) === hashHex;
};

// --- user CRUD ---

export const findByEmail = (email) =>
  read(FILE).find((u) => u.email === email.toLowerCase().trim()) || null;

export const findById = (id) =>
  read(FILE).find((u) => u._id === id) || null;

export const createUser = async ({ name, email, password }) => {
  if (findByEmail(email)) {
    throw new Error('An account with this email already exists');
  }
  const user = {
    _id: newId(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: await hashPassword(password),
    createdAt: now(),
  };
  const users = read(FILE);
  users.push(user);
  write(FILE, users);
  return user;
};

export const matchPassword = verifyPassword;
