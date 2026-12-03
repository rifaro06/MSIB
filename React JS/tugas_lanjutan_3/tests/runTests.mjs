import assert from 'node:assert/strict';
import {
  clearRegisteredUsers,
  getRegisteredUsers,
  isEmailRegistered,
  isUsernameRegistered,
  saveRegisteredUser,
} from '../src/services/userStorage.js';
import {
  evaluatePasswordStrength,
  validateRegistrationForm,
} from '../src/utils/validation.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val)),
    removeItem: (key) => store.delete(key),
  };
}

const storage = createMemoryStorage();
clearRegisteredUsers(storage);

// 1. Empty form validation
const emptyRes = validateRegistrationForm(
  { fullName: '   ', email: '', username: '', password: '', confirmPassword: '' },
  []
);
assert.equal(emptyRes.isValid, false);
assert.ok(emptyRes.errors.fullName);
assert.ok(emptyRes.errors.email);
assert.ok(emptyRes.errors.username);
assert.ok(emptyRes.errors.password);
assert.ok(emptyRes.errors.confirmPassword);

// 2. Invalid email, short username, weak password, mismatched confirmation
const invalidRes = validateRegistrationForm(
  {
    fullName: 'Riez Rafa Roro',
    email: 'bukan-email',
    username: 'abc',
    password: '123',
    confirmPassword: '456',
  },
  []
);
assert.equal(invalidRes.isValid, false);
assert.ok(invalidRes.errors.email.includes('Format email tidak valid'));
assert.ok(invalidRes.errors.username.includes('minimal 4'));
assert.ok(invalidRes.errors.password.includes('minimal 8'));
assert.ok(invalidRes.errors.confirmPassword.includes('tidak cocok'));

// 3. Password strength indicator checks
assert.equal(evaluatePasswordStrength('').level, 'empty');
assert.equal(evaluatePasswordStrength('abc123').level, 'weak');
assert.equal(evaluatePasswordStrength('abcdefgh').level, 'fair');
assert.equal(evaluatePasswordStrength('Abcd1234').level, 'good');
assert.equal(evaluatePasswordStrength('BookSales#2026!').level, 'strong');

// 4. Successful save & non-plaintext password hash check
const saved = await saveRegisteredUser(
  {
    fullName: 'Riez Rafa Roro',
    email: 'Riez@Example.com',
    username: 'riezrafa',
    password: 'Password!123',
  },
  storage
);
assert.equal(saved.ok, true);
assert.equal(saved.user.email, 'riez@example.com');
assert.equal('password' in saved.user, false);

const persisted = getRegisteredUsers(storage);
assert.equal(persisted.length, 1);
assert.ok(persisted[0].passwordHash.startsWith('sha256$'));
assert.equal(persisted[0].passwordHash.includes('Password!123'), false);
assert.equal('password' in persisted[0], false);

// 5. Duplicate email & username rejection (case-insensitive)
assert.equal(isEmailRegistered('RIEZ@example.com', storage), true);
assert.equal(isUsernameRegistered('RIEZRAFA', storage), true);

const dupValidation = validateRegistrationForm(
  {
    fullName: 'Pengguna Kedua',
    email: 'RIEZ@example.com',
    username: 'RiezRafa',
    password: 'Password!123',
    confirmPassword: 'Password!123',
  },
  persisted
);
assert.equal(dupValidation.isValid, false);
assert.equal(dupValidation.errors.email, 'Email sudah terdaftar.');
assert.equal(dupValidation.errors.username, 'Username sudah digunakan.');

console.log('ALL VALIDATION & STORAGE UNIT TESTS PASSED (100%)!');
