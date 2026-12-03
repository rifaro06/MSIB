# BookSales Registration — Tugas React JS Lanjutan Pertemuan 3

Aplikasi halaman registrasi pengguna responsif menggunakan React JS dengan desain **Modern Editorial / Premium Bookstore** (`#FDFBF7`, `#1A1A1A`, `#EDE7DC`, `#8C7865`), validasi formulir lengkap, indikator kekuatan kata sandi, tombol tampil/sembunyikan kata sandi, serta simulasi penyimpanan LocalStorage dengan hash SHA-256.

## Fitur Utama

- **Formulir Registrasi**: Nama Lengkap, Alamat Email, Username, Password, dan Konfirmasi Password.
- **Validasi Real-time & Submit**:
  - Nama lengkap wajib diisi dan tidak boleh hanya berisi spasi.
  - Format email valid serta pengecekan duplikasi email.
  - Username minimal 4 karakter, tanpa spasi, serta pengecekan duplikasi username.
  - Password minimal 8 karakter, tombol lihat/sembunyikan password, dan indikator kekuatan 4 level.
  - Konfirmasi password wajib cocok dengan password.
  - Penghapusan pesan error otomatis saat input diperbaiki.
- **Simulasi Penyimpanan LocalStorage**:
  - Abstraksi penyimpanan pada `src/services/userStorage.js`.
  - Kata sandi di-hash menggunakan salted **SHA-256** (Web Crypto API), bukan plaintext.
  - Data tetap tersimpan setelah halaman di-refresh (`booksales_registered_users_v1`).

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Pengujian dan build produksi:

```bash
npm test
npm run lint
npm run build
```

## Struktur Proyek

```text
src/
├── components/
│   ├── FormInput.jsx
│   ├── PasswordStrength.jsx
│   └── RegistrationForm.jsx
├── hooks/
│   └── useRegistration.js
├── pages/
│   └── RegisterPage.jsx
├── services/
│   └── userStorage.js
├── styles/
│   ├── global.css
│   └── register.css
├── utils/
│   └── validation.js
├── App.jsx
└── main.jsx
```
