import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import DataTableCard from '../components/DataTableCard';
import StatCard from '../components/StatCard';

/**
 * Halaman Manajemen Genre (Read, Create, Update, Delete).
 */
export default function GenresPage() {
  const {
    genres,
    isLoading,
    onOpenCreateGenre,
    onOpenEditGenre,
    onRequestDeleteGenre,
    onResetGenres,
  } = useOutletContext();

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
      <section className="row g-3">
        <div className="col-12 col-md-4">
          <StatCard
            label="Total Genre"
            value={isLoading ? '...' : genres.length}
            subtitle="Seluruh kategori terdaftar"
            icon="bi-tags-fill"
            accent="violet"
          />
        </div>
        <div className="col-12 col-md-4">
          <StatCard
            label="Genre Aktif"
            value={isLoading ? '...' : activeCount}
            subtitle="Siap digunakan pada katalog"
            icon="bi-check-circle-fill"
            accent="emerald"
          />
        </div>
        <div className="col-12 col-md-4">
          <StatCard
            label="Total Buku Terkait"
            value={isLoading ? '...' : totalBooksInGenres}
            subtitle="Akumulasi buku lintas genre"
            icon="bi-book-fill"
            accent="cyan"
          />
        </div>
      </section>

      <DataTableCard
        title="Daftar Genre Buku"
        subtitle="Kelola data genre lengkap dengan tombol Edit dan Hapus pada setiap baris."
        totalCount={genres.length}
        filteredCount={filteredGenres.length}
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Cari nama genre, kode slug, atau deskripsi..."
        isLoading={isLoading}
        emptyTitle={genres.length === 0 ? 'Daftar Genre Kosong' : 'Data Tidak Ditemukan'}
        emptyMessage={
          genres.length === 0
            ? 'Belum ada data genre tersimpan. Tambahkan genre baru atau pulihkan dataset awal.'
            : 'Tidak ada genre yang cocok dengan filter atau kata kunci pencarian.'
        }
        emptyActionSlot={
          <>
            <button
              type="button"
              className="btn btn-sm btn-primary-gradient px-3 py-2"
              onClick={onOpenCreateGenre}
            >
              <i className="bi bi-plus-circle me-1"></i> Tambah Genre Baru
            </button>
            {genres.length === 0 && (
              <button
                type="button"
                className="btn btn-sm btn-glass px-3 py-2"
                onClick={onResetGenres}
              >
                <i className="bi bi-arrow-counterclockwise me-1"></i> Pulihkan Data Awal
              </button>
            )}
          </>
        }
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
            onClick={onOpenCreateGenre}
          >
            <i className="bi bi-plus-circle-fill"></i>
            <span>Tambah Genre Baru</span>
          </button>
        }
      >
        <table className="table lumina-table table-hover align-middle">
          <thead>
            <tr>
              <th style={{ width: '48px' }}>No</th>
              <th>Nama Genre</th>
              <th>Kode Slug</th>
              <th style={{ minWidth: '210px' }}>Deskripsi</th>
              <th className="text-center">Buku</th>
              <th>Status</th>
              <th className="text-end" style={{ minWidth: '160px' }}>
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredGenres.map((genre, index) => (
              <tr key={genre.id}>
                <td className="text-secondary fw-semibold">{index + 1}</td>
                <td>
                  <div className="fw-bold text-white">{genre.name}</div>
                  <div className="text-secondary" style={{ fontSize: '0.72rem' }}>
                    {genre.updatedAt ? `Diperbarui ${genre.updatedAt}` : `Dibuat ${genre.createdAt}`}
                  </div>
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
                <td className="text-end">
                  <div className="d-inline-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-action-edit d-inline-flex align-items-center gap-1"
                      onClick={() => onOpenEditGenre(genre)}
                      aria-label={`Edit genre ${genre.name}`}
                    >
                      <i className="bi bi-pencil-square"></i>
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-action-delete d-inline-flex align-items-center gap-1"
                      onClick={() => onRequestDeleteGenre(genre)}
                      aria-label={`Hapus genre ${genre.name}`}
                    >
                      <i className="bi bi-trash3"></i>
                      <span>Hapus</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableCard>
    </div>
  );
}
