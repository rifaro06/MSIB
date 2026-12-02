# BookSales Admin — Tugas React JS Lanjutan #1

Aplikasi **Admin Dashboard** berbasis **React 19**, **Vite 8**, **React Router 7**, dan **Bootstrap 5** yang melanjutkan tema visual *Dark Glassmorphism* BookSales untuk fitur **Read dan Create Genre** serta **Read dan Create Author**.

---

## Fitur Utama

1. **Dashboard Overview (`/`)**
   - Ringkasan statistik total Genre, Genre Aktif, total Author, dan akumulasi buku terkait.
   - Pratinjau cepat data Genre dan Author terbaru serta tombol aksi tambah data.

2. **Manajemen Genre — Read & Create (`/genres`)**
   - **Read**: Menampilkan daftar genre lengkap (nama, kode slug, deskripsi, estimasi jumlah buku, status `Aktif`/`Arsip`, dan tanggal dibuat), dilengkapi pencarian *real-time* dan filter status.
   - **Create**: Modal form penambahan genre baru dengan generasi slug otomatis, validasi input (panjang nama, format slug, deskripsi, jumlah buku non-negatif, pengecekan duplikasi nama/slug), serta umpan balik sukses/gagal.

3. **Manajemen Author — Read & Create (`/authors`)**
   - **Read**: Menampilkan daftar author lengkap (avatar inisial, nama lengkap, email, bidang keahlian, negara asal, biografi singkat, jumlah buku terbit, dan tanggal terdaftar), dilengkapi pencarian *real-time* dan filter negara.
   - **Create**: Modal form penambahan author baru dengan validasi input (nama, format regex email, keahlian, negara, biografi, jumlah buku terbit non-negatif, pengecekan duplikasi email), serta umpan balik sukses/gagal.

---

## Struktur Folder

```text
tugas_lanjutan_1/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AdminHeader.jsx
│   │   ├── AdminSidebar.jsx
│   │   ├── AuthorFormModal.jsx
│   │   ├── DataTableCard.jsx
│   │   ├── FeedbackAlert.jsx
│   │   ├── GenreFormModal.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── StatCard.jsx
│   ├── data/
│   │   ├── authors_data.js
│   │   └── genres_data.js
│   ├── layouts/
│   │   └── AdminLayout.jsx
│   ├── pages/
│   │   ├── AuthorsPage.jsx
│   │   ├── DashboardOverview.jsx
│   │   ├── GenresPage.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   │   ├── storage_helper.js
│   │   └── validation_helper.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Pendekatan Penyimpanan & Keterbatasannya

Karena belum tersedia endpoint backend API yang terhubung pada proyek React ini, aplikasi menggunakan **React State + Browser `localStorage`** dengan dataset awal pada `src/data/genres_data.js` dan `src/data/authors_data.js`.

**Keterbatasan pendekatan ini:**
- Data tersimpan secara lokal di browser masing-masing pengguna (tidak tersinkronisasi antar perangkat atau pengguna lain).
- Menghapus *site data / cache* browser akan mengembalikan daftar Genre dan Author ke dataset awal.
- Integrasi API backend (misalnya Laravel `booksales-api`) di masa mendatang dapat dilakukan dengan mengganti fungsi baca/simpan pada `AdminLayout.jsx` dan `storage_helper.js`.

---

## Cara Menjalankan Project

```bash
cd "React JS/tugas_lanjutan_1"
npm install
npm run dev
```

Build produksi & linting:

```bash
npm run lint
npm run build
npm run preview
```
