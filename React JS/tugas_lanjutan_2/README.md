# BookSales Admin — Tugas React JS Lanjutan #2 (CRUD Genre & Author)

Aplikasi **Admin Dashboard** berbasis **React 19**, **Vite 8**, **React Router 7**, dan **Bootstrap 5** yang melanjutkan pengembangan `tugas_lanjutan_1` dengan fitur penuh **Read, Create, Update, dan Delete (CRUD)** pada data master **Genre** dan **Author**.

---

## Fitur Utama

1. **Manajemen Genre (`/genres`)**
   - **Read**: Menampilkan daftar genre lengkap beserta pencarian, filter status (`Semua`, `Aktif`, `Arsip`), *loading state*, dan *empty state*.
   - **Create**: Modal form tambah genre dengan validasi lengkap dan deteksi duplikasi nama/slug.
   - **Update**: Tombol **Edit** di setiap baris membuka modal form yang otomatis terisi data awal genre, mendukung pengubahan nama, kode slug, jumlah buku, status, dan deskripsi.
   - **Delete**: Tombol **Hapus** membuka dialog konfirmasi (`ConfirmDeleteModal`) sebelum menghapus data secara permanen.

2. **Manajemen Author (`/authors`)**
   - **Read**: Menampilkan daftar penulis beserta pencarian, filter negara, *loading state*, dan *empty state*.
   - **Create**: Modal form tambah penulis dengan validasi format email, panjang teks, dan deteksi duplikasi email.
   - **Update**: Tombol **Edit** di setiap baris membuka modal form yang otomatis terisi data awal author.
   - **Delete**: Tombol **Hapus** membuka dialog konfirmasi sebelum menghapus data penulis secara permanen.

---

## Catatan Audit Public API & Sumber Data

Sebelum implementasi, dilakukan audit terhadap dokumentasi referensi `https://akmal-bc.karyakreasi.id/`. Server tersebut mengalami kendala sertifikat SSL kedaluwarsa (`valid_from: May 19 2026 GMT`, `valid_to: Aug 17 2026 GMT`, error `SEC_E_CERT_EXPIRED`) dan endpoint HTTP mengarahkan ke HTTPS (`301`), sehingga dokumentasi endpoint tidak dapat diakses secara valid dan request browser akan diblokir (`ERR_CERT_DATE_INVALID`).

Sesuai keputusan pengembangan, project menggunakan layanan asinkron berbasis **`localStorage`** penuh (`src/utils/data_service.js` dan `src/utils/storage_helper.js`) agar seluruh operasi Read, Create, Update, dan Delete tersimpan secara persisten di browser pengguna tanpa mencampur sumber data yang tidak konsisten.

---

## Cara Menjalankan Project

```bash
cd "React JS/tugas_lanjutan_2"
npm install
npm run dev
```

Linting & build produksi:

```bash
npm run lint
npm run build
npm run preview
```
