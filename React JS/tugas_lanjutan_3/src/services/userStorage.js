const STORAGE_KEY = 'booksales_registered_users_v1';

function resolveStorage(customStorage) {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Menghasilkan hash salted SHA-256 untuk simulasi penyimpanan password aman
 * di LocalStorage agar password tidak pernah tersimpan dalam bentuk plaintext.
 */
export async function hashPassword(plainPassword) {
  const cryptoApi = globalThis.crypto;
  const saltBytes = new Uint8Array(16);
  cryptoApi.getRandomValues(saltBytes);
  const saltHex = bytesToHex(saltBytes);

  const encoded = new TextEncoder().encode(`${saltHex}:${plainPassword}`);
  const digest = await cryptoApi.subtle.digest('SHA-256', encoded);
  const hashHex = bytesToHex(new Uint8Array(digest));

  return `sha256$${saltHex}$${hashHex}`;
}

export function getRegisteredUsers(customStorage) {
  const storage = resolveStorage(customStorage);
  if (!storage) return [];

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isEmailRegistered(email, customStorage) {
  const target = String(email || '').trim().toLowerCase();
  if (!target) return false;
  return getRegisteredUsers(customStorage).some(
    (user) => String(user.email || '').trim().toLowerCase() === target
  );
}

export function isUsernameRegistered(username, customStorage) {
  const target = String(username || '').trim().toLowerCase();
  if (!target) return false;
  return getRegisteredUsers(customStorage).some(
    (user) => String(user.username || '').trim().toLowerCase() === target
  );
}

/**
 * Menyimpan akun pendaftar baru ke abstraksi penyimpanan (LocalStorage).
 * Interface asinkron memudahkan migrasi ke endpoint REST API di masa mendatang.
 */
export async function saveRegisteredUser(
  { fullName, email, username, password },
  customStorage
) {
  const storage = resolveStorage(customStorage);
  if (!storage) {
    return {
      ok: false,
      errors: { form: 'Penyimpanan lokal browser tidak tersedia.' },
    };
  }

  const normalizedName = fullName.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedUsername = username.trim();

  const existing = getRegisteredUsers(storage);
  const duplicateErrors = {};

  if (existing.some((u) => String(u.email || '').toLowerCase() === normalizedEmail)) {
    duplicateErrors.email = 'Email sudah terdaftar.';
  }
  if (
    existing.some(
      (u) => String(u.username || '').toLowerCase() === normalizedUsername.toLowerCase()
    )
  ) {
    duplicateErrors.username = 'Username sudah digunakan.';
  }

  if (Object.keys(duplicateErrors).length > 0) {
    return { ok: false, errors: duplicateErrors };
  }

  const passwordHash = await hashPassword(password);
  const record = {
    id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    fullName: normalizedName,
    email: normalizedEmail,
    username: normalizedUsername,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  const nextUsers = [...existing, record];
  storage.setItem(STORAGE_KEY, JSON.stringify(nextUsers));

  const publicUser = {
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    username: record.username,
    createdAt: record.createdAt,
  };

  return { ok: true, user: publicUser, users: nextUsers };
}

export function clearRegisteredUsers(customStorage) {
  const storage = resolveStorage(customStorage);
  if (storage) {
    storage.removeItem(STORAGE_KEY);
  }
}
