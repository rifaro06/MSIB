/**
 * Utilitas validasi input dan pemformatan untuk form CRUD Genre & Author.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Membuat slug lowercase-kebab-case dari teks input.
 * @param {string} text
 * @returns {string}
 */
export function generateSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Memvalidasi input form Create / Update Genre.
 * @param {Object} formValues
 * @param {Array} existingGenres
 * @param {number|string|null} [editingId=null]
 * @returns {{ isValid: boolean, errors: Object, duplicateError: string | null, normalizedSlug: string }}
 */
export function validateGenreForm(formValues, existingGenres = [], editingId = null) {
  const errors = {};
  const name = (formValues.name || '').trim();
  const slug = generateSlug(formValues.slug || name);
  const description = (formValues.description || '').trim();
  const bookCountRaw = formValues.bookCount;

  if (!name) {
    errors.name = 'Nama genre wajib diisi.';
  } else if (name.length < 3) {
    errors.name = 'Nama genre minimal 3 karakter.';
  } else if (name.length > 50) {
    errors.name = 'Nama genre maksimal 50 karakter.';
  }

  if (!slug) {
    errors.slug = 'Kode / slug genre wajib diisi.';
  } else if (!SLUG_REGEX.test(slug)) {
    errors.slug = 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).';
  }

  if (!description) {
    errors.description = 'Deskripsi genre wajib diisi.';
  } else if (description.length < 10) {
    errors.description = 'Deskripsi genre minimal 10 karakter agar informatif.';
  } else if (description.length > 250) {
    errors.description = 'Deskripsi genre maksimal 250 karakter.';
  }

  const parsedCount = Number(bookCountRaw);
  if (
    bookCountRaw !== '' &&
    bookCountRaw !== undefined &&
    (Number.isNaN(parsedCount) || !Number.isInteger(parsedCount) || parsedCount < 0)
  ) {
    errors.bookCount = 'Jumlah buku harus berupa bilangan bulat 0 atau lebih.';
  }

  let duplicateError = null;
  if (!errors.name && !errors.slug) {
    const otherGenres = existingGenres.filter((item) => item.id !== editingId);
    const duplicateName = otherGenres.some(
      (item) => item.name.trim().toLowerCase() === name.toLowerCase()
    );
    const duplicateSlug = otherGenres.some(
      (item) => item.slug.trim().toLowerCase() === slug.toLowerCase()
    );

    if (duplicateName) {
      errors.name = `Genre "${name}" sudah terdaftar.`;
      duplicateError = `Gagal menyimpan genre: Nama genre "${name}" sudah digunakan entri lain.`;
    } else if (duplicateSlug) {
      errors.slug = `Slug "${slug}" sudah digunakan oleh genre lain.`;
      duplicateError = `Gagal menyimpan genre: Kode slug "${slug}" sudah terdaftar.`;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    duplicateError,
    normalizedSlug: slug,
  };
}

/**
 * Memvalidasi input form Create / Update Author.
 * @param {Object} formValues
 * @param {Array} existingAuthors
 * @param {number|string|null} [editingId=null]
 * @returns {{ isValid: boolean, errors: Object, duplicateError: string | null }}
 */
export function validateAuthorForm(formValues, existingAuthors = [], editingId = null) {
  const errors = {};
  const name = (formValues.name || '').trim();
  const email = (formValues.email || '').trim();
  const specialty = (formValues.specialty || '').trim();
  const country = (formValues.country || '').trim();
  const bio = (formValues.bio || '').trim();
  const publishedBooksRaw = formValues.publishedBooks;

  if (!name) {
    errors.name = 'Nama lengkap author wajib diisi.';
  } else if (name.length < 3) {
    errors.name = 'Nama author minimal 3 karakter.';
  } else if (name.length > 80) {
    errors.name = 'Nama author maksimal 80 karakter.';
  }

  if (!email) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Format email tidak valid (contoh: nama@domain.com).';
  }

  if (!specialty) {
    errors.specialty = 'Bidang keahlian wajib diisi.';
  } else if (specialty.length < 3) {
    errors.specialty = 'Bidang keahlian minimal 3 karakter.';
  }

  if (!country) {
    errors.country = 'Asal negara wajib diisi.';
  } else if (country.length < 2) {
    errors.country = 'Nama negara minimal 2 karakter.';
  }

  if (!bio) {
    errors.bio = 'Biografi singkat author wajib diisi.';
  } else if (bio.length < 15) {
    errors.bio = 'Biografi singkat minimal 15 karakter.';
  } else if (bio.length > 300) {
    errors.bio = 'Biografi singkat maksimal 300 karakter.';
  }

  const parsedBooks = Number(publishedBooksRaw);
  if (
    publishedBooksRaw !== '' &&
    publishedBooksRaw !== undefined &&
    (Number.isNaN(parsedBooks) || !Number.isInteger(parsedBooks) || parsedBooks < 0)
  ) {
    errors.publishedBooks = 'Jumlah buku terbit harus berupa bilangan bulat 0 atau lebih.';
  }

  let duplicateError = null;
  if (!errors.email) {
    const otherAuthors = existingAuthors.filter((item) => item.id !== editingId);
    const duplicateEmail = otherAuthors.some(
      (item) => item.email.trim().toLowerCase() === email.toLowerCase()
    );
    if (duplicateEmail) {
      errors.email = `Email "${email}" sudah terdaftar untuk author lain.`;
      duplicateError = `Gagal menyimpan author: Email "${email}" sudah terdaftar.`;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    duplicateError,
  };
}

/**
 * Mengambil inisial maksimal 2 huruf dari nama author untuk avatar badge.
 * @param {string} fullName
 * @returns {string}
 */
export function getAuthorInitials(fullName) {
  const parts = String(fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'AU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
