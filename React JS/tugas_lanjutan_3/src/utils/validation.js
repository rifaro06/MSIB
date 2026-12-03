const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Mengevaluasi kekuatan password secara sederhana untuk umpan balik langsung di form.
 */
export function evaluatePasswordStrength(password = '') {
  if (!password) {
    return {
      score: 0,
      label: 'Belum diisi',
      level: 'empty',
      hint: 'Minimal 8 karakter dengan kombinasi huruf besar, angka, atau simbol.',
    };
  }

  let points = 0;
  if (password.length >= 8) points += 1;
  if (password.length >= 12) points += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) points += 1;
  else if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) points += 0.5;

  if (password.length < 8) {
    return {
      score: 1,
      label: 'Lemah',
      level: 'weak',
      hint: `Tambahkan ${8 - password.length} karakter lagi agar memenuhi batas minimal 8 karakter.`,
    };
  }

  if (points < 2) {
    return {
      score: 2,
      label: 'Cukup',
      level: 'fair',
      hint: 'Tambahkan huruf kapital, angka, atau simbol untuk memperkuat password.',
    };
  }

  if (points < 3.5) {
    return {
      score: 3,
      label: 'Kuat',
      level: 'good',
      hint: 'Kombinasi password sudah baik dan memenuhi syarat keamanan.',
    };
  }

  return {
    score: 4,
    label: 'Sangat Kuat',
    level: 'strong',
    hint: 'Password memiliki kombinasi panjang dan variasi karakter yang optimal.',
  };
}

/**
 * Memvalidasi seluruh field formulir registrasi pengguna beserta pemeriksaan duplikasi.
 */
export function validateRegistrationForm(values, existingUsers = []) {
  const errors = {};

  const fullName = String(values.fullName || '').trim();
  const email = String(values.email || '').trim();
  const rawUsername = String(values.username || '');
  const username = rawUsername.trim();
  const password = String(values.password || '');
  const confirmPassword = String(values.confirmPassword || '');

  if (!fullName) {
    errors.fullName = 'Nama lengkap wajib diisi dan tidak boleh hanya berisi spasi.';
  }

  if (!email) {
    errors.email = 'Email wajib diisi.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Format email tidak valid (contoh: nama@domain.com).';
  } else if (
    existingUsers.some(
      (user) => String(user.email || '').trim().toLowerCase() === email.toLowerCase()
    )
  ) {
    errors.email = 'Email sudah terdaftar.';
  }

  if (!username) {
    errors.username = 'Username wajib diisi.';
  } else if (/\s/.test(username)) {
    errors.username = 'Username tidak boleh mengandung spasi.';
  } else if (username.length < 4) {
    errors.username = 'Username minimal 4 karakter.';
  } else if (
    existingUsers.some(
      (user) => String(user.username || '').trim().toLowerCase() === username.toLowerCase()
    )
  ) {
    errors.username = 'Username sudah digunakan.';
  }

  if (!password) {
    errors.password = 'Password wajib diisi.';
  } else if (password.length < 8) {
    errors.password = 'Password tidak memenuhi ketentuan (minimal 8 karakter).';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Konfirmasi password wajib diisi.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Konfirmasi password tidak cocok.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
