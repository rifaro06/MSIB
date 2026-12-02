import initialGenres from '../data/genres_data';
import initialAuthors from '../data/authors_data';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from './storage_helper';

const wait = (ms = 140) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Layanan data asinkron berbasis localStorage untuk CRUD Genre & Author.
 * Digunakan sebagai sumber data utama karena Public API referensi
 * mengalami kedaluwarsa sertifikat SSL pada waktu pengembangan.
 */

export async function fetchAllMasterData() {
  await wait(160);
  return {
    ok: true,
    genres: loadFromStorage(STORAGE_KEYS.GENRES, initialGenres),
    authors: loadFromStorage(STORAGE_KEYS.AUTHORS, initialAuthors),
  };
}

export async function createGenreRecord(currentGenres, newGenre) {
  await wait(120);
  const duplicate = currentGenres.some(
    (item) =>
      item.name.trim().toLowerCase() === newGenre.name.toLowerCase() ||
      item.slug.trim().toLowerCase() === newGenre.slug.toLowerCase()
  );
  if (duplicate) {
    return {
      ok: false,
      error: `Genre "${newGenre.name}" atau slug "${newGenre.slug}" sudah terdaftar.`,
    };
  }

  const nextGenres = [newGenre, ...currentGenres];
  const saved = saveToStorage(STORAGE_KEYS.GENRES, nextGenres);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: nextGenres };
}

export async function updateGenreRecord(currentGenres, genreId, updatedFields) {
  await wait(120);
  const targetIndex = currentGenres.findIndex((item) => item.id === genreId);
  if (targetIndex === -1) {
    return { ok: false, error: 'Data genre tidak ditemukan atau sudah dihapus.' };
  }

  const duplicate = currentGenres.some(
    (item) =>
      item.id !== genreId &&
      (item.name.trim().toLowerCase() === updatedFields.name.toLowerCase() ||
        item.slug.trim().toLowerCase() === updatedFields.slug.toLowerCase())
  );
  if (duplicate) {
    return {
      ok: false,
      error: `Nama genre "${updatedFields.name}" atau slug "${updatedFields.slug}" sudah dipakai genre lain.`,
    };
  }

  const nextGenres = currentGenres.map((item) =>
    item.id === genreId
      ? {
          ...item,
          ...updatedFields,
          updatedAt: new Date().toISOString().slice(0, 10),
        }
      : item
  );
  const saved = saveToStorage(STORAGE_KEYS.GENRES, nextGenres);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: nextGenres };
}

export async function deleteGenreRecord(currentGenres, genreId) {
  await wait(120);
  const exists = currentGenres.some((item) => item.id === genreId);
  if (!exists) {
    return { ok: false, error: 'Data genre yang ingin dihapus tidak ditemukan.' };
  }

  const nextGenres = currentGenres.filter((item) => item.id !== genreId);
  const saved = saveToStorage(STORAGE_KEYS.GENRES, nextGenres);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: nextGenres };
}

export async function resetGenresToSeed() {
  await wait(120);
  const saved = saveToStorage(STORAGE_KEYS.GENRES, initialGenres);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: initialGenres };
}

export async function createAuthorRecord(currentAuthors, newAuthor) {
  await wait(120);
  const duplicate = currentAuthors.some(
    (item) => item.email.trim().toLowerCase() === newAuthor.email.toLowerCase()
  );
  if (duplicate) {
    return {
      ok: false,
      error: `Author dengan email "${newAuthor.email}" sudah terdaftar.`,
    };
  }

  const nextAuthors = [newAuthor, ...currentAuthors];
  const saved = saveToStorage(STORAGE_KEYS.AUTHORS, nextAuthors);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: nextAuthors };
}

export async function updateAuthorRecord(currentAuthors, authorId, updatedFields) {
  await wait(120);
  const targetIndex = currentAuthors.findIndex((item) => item.id === authorId);
  if (targetIndex === -1) {
    return { ok: false, error: 'Data author tidak ditemukan atau sudah dihapus.' };
  }

  const duplicate = currentAuthors.some(
    (item) =>
      item.id !== authorId &&
      item.email.trim().toLowerCase() === updatedFields.email.toLowerCase()
  );
  if (duplicate) {
    return {
      ok: false,
      error: `Email "${updatedFields.email}" sudah digunakan oleh author lain.`,
    };
  }

  const nextAuthors = currentAuthors.map((item) =>
    item.id === authorId
      ? {
          ...item,
          ...updatedFields,
          updatedAt: new Date().toISOString().slice(0, 10),
        }
      : item
  );
  const saved = saveToStorage(STORAGE_KEYS.AUTHORS, nextAuthors);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: nextAuthors };
}

export async function deleteAuthorRecord(currentAuthors, authorId) {
  await wait(120);
  const exists = currentAuthors.some((item) => item.id === authorId);
  if (!exists) {
    return { ok: false, error: 'Data author yang ingin dihapus tidak ditemukan.' };
  }

  const nextAuthors = currentAuthors.filter((item) => item.id !== authorId);
  const saved = saveToStorage(STORAGE_KEYS.AUTHORS, nextAuthors);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: nextAuthors };
}

export async function resetAuthorsToSeed() {
  await wait(120);
  const saved = saveToStorage(STORAGE_KEYS.AUTHORS, initialAuthors);
  if (!saved.ok) return { ok: false, error: saved.error };
  return { ok: true, data: initialAuthors };
}
