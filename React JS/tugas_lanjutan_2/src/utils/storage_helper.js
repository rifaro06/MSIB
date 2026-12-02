/**
 * Utilitas pembacaan dan penyimpanan localStorage dengan error handling aman.
 */

export const STORAGE_KEYS = {
  GENRES: 'booksales_admin_v2_genres',
  AUTHORS: 'booksales_admin_v2_authors',
};

/**
 * Membaca data array dari localStorage.
 * @param {string} key
 * @param {Array} fallbackData
 * @returns {Array}
 */
export function loadFromStorage(key, fallbackData) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallbackData));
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
      error: 'Penyimpanan lokal browser tidak tersedia atau kapasitas penuh.',
    };
  }
}
