/**
 * Utilitas penyimpanan lokal (localStorage) dengan fallback aman
 * untuk simulasi persistensi data sisi klien tanpa backend API.
 */

export const STORAGE_KEYS = {
  GENRES: 'booksales_admin_genres_v1',
  AUTHORS: 'booksales_admin_authors_v1',
};

/**
 * Membaca data array dari localStorage. Mengembalikan fallbackData jika kosong atau rusak.
 * @param {string} key
 * @param {Array} fallbackData
 * @returns {Array}
 */
export function loadFromStorage(key, fallbackData) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallbackData;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallbackData;
  } catch {
    return fallbackData;
  }
}

/**
 * Menyimpan data array ke localStorage dengan status hasil operasi.
 * @param {string} key
 * @param {Array} value
 * @returns {{ ok: boolean, error?: string }}
 */
export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Penyimpanan lokal browser tidak tersedia atau penuh.',
    };
  }
}
