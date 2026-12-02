import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import DataTableCard from '../components/DataTableCard';
import StatCard from '../components/StatCard';

/**
 * Halaman Manajemen Genre (Read & Create Genre).
 * Menampilkan daftar genre lengkap beserta fitur pencarian, filter status, dan tombol tambah genre.
 */
export default function GenresPage() {
  const { genres, onOpenGenreModal } = useOutletContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');

  const activeCount = useMemo(
    () => genres.filter((g) => g.status === 'Aktif').length,
    [genres]
  );

  const totalBooksInGenres = useMemo(
    () => genres.reduce((acc, item) => acc + Number(item.bookCount || 0), 0),
    [genres]
  );

  const filteredGenres = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return genres.filter((genre) => {
      const matchesStatus = statusFilter === 'Semua' || genre.status === statusFilter;
      const matchesSearch =
        !q ||
        genre.name.toLowerCase().includes(q) ||
        genre.slug.toLowerCase().includes(q) ||
        genre.description.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [genres, searchQuery, statusFilter]);

  return (
    <div className="d-flex flex-column gap-4">
      {/* Statistik Ringkas Genre */}
      <section className="row g-3">
        <div className="col-12 col-md-4">
          <StatCard
            label="Total Genre"
            value={genres.length}
            subtitle="Seluruh kategori terdaftar"
            icon="bi-tags-fill"
            accent="violet"
          />
        </div>
        <div className="col-12 col-md-4">
          <StatCard
            label="Genre Aktif"
            value={activeCount}
            subtitle="Siap digunakan pada katalog"
            icon="bi-check-circle-fill"
            accent="emerald"
          />
        </div>
        <div className="col-12 col-md-4">
          <StatCard
            label="Total Buku Terkait"
            value={totalBooksInGenres}
            subtitle="Akumulasi buku lintas genre"
            icon="bi-book-fill"
            accent="cyan"
          />
        </div>
      </section>

      {/* Tabel Data Genre */}
      <DataTableCard
        title="Daftar Genre Buku"
        subtitle="Informasi kode slug, nama genre, deskripsi, estimasi jumlah buku, status, dan tanggal dibuat."
        totalCount={genres.length}
        filteredCount={filteredGenres.length}
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Cari nama genre, kode slug, atau deskripsi..."
        filterSlot={
          <>
            {['Semua', 'Aktif', 'Arsip'].map((status) => (
              <button
                key={status}
                type="button"
                className={`btn btn-sm ${
                  statusFilter === status ? 'btn-primary-gradient' : 'btn-glass'
                }`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </>
        }
        actionSlot={
          <button
            type="button"
            className="btn btn-primary-gradient px-3 py-2 d-inline-flex align-items-center gap-2"
            onClick={onOpenGenreModal}
          >
            <i className="bi bi-plus-circle-fill"></i>
            <span>Tambah Genre Baru</span>
          </button>
        }
      >
        <table className="table lumina-table table-hover align-middle">
          <thead>
            <tr>
              <th style={{ width: '56px' }}>No</th>
              <th>Nama Genre</th>
              <th>Kode Slug</th>
              <th style={{ minWidth: '260px' }}>Deskripsi</th>
              <th className="text-center">Jumlah Buku</th>
              <th>Status</th>
              <th>Dibuat</th>
            </tr>
          </thead>
          <tbody>
            {filteredGenres.map((genre, index) => (
              <tr key={genre.id}>
                <td className="text-secondary fw-semibold">{index + 1}</td>
                <td>
                  <div className="fw-bold text-white">{genre.name}</div>
                </td>
                <td>
                  <span className="badge-slug">{genre.slug}</span>
                </td>
                <td>
                  <p className="text-secondary small mb-0 line-clamp-2" title={genre.description}>
                    {genre.description}
                  </p>
                </td>
                <td className="text-center">
                  <span className="badge rounded-pill bg-dark border border-secondary border-opacity-25 text-white px-3 py-2">
                    {genre.bookCount} Buku
                  </span>
                </td>
                <td>
                  <span
                    className={`badge rounded-pill px-3 py-2 ${
                      genre.status === 'Aktif' ? 'badge-status-active' : 'badge-status-archive'
                    }`}
                  >
                    {genre.status}
                  </span>
                </td>
                <td className="text-secondary small text-nowrap">{genre.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableCard>
    </div>
  );
}
