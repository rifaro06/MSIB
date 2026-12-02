import { Link, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { getAuthorInitials } from '../utils/validation_helper';

/**
 * Halaman Dashboard Overview Admin (CRUD Summary).
 */
export default function DashboardOverview() {
  const {
    genres,
    authors,
    isLoading,
    onOpenCreateGenre,
    onOpenCreateAuthor,
    onOpenEditGenre,
    onOpenEditAuthor,
  } = useOutletContext();

  const activeGenresCount = genres.filter((g) => g.status === 'Aktif').length;
  const totalGenreBooks = genres.reduce((sum, g) => sum + Number(g.bookCount || 0), 0);

  return (
    <div className="d-flex flex-column gap-4">
      <section className="glass-card p-4 p-md-5 position-relative overflow-hidden">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="lumina-brand-badge d-inline-block mb-2">
              BOOKSALES ADMIN DASHBOARD &bull; CRUD
            </span>
            <h2 className="h3 fw-extrabold text-white mb-2">
              Manajemen Lengkap <span className="gradient-text">Genre &amp; Author</span>
            </h2>
            <p className="text-secondary small mb-0" style={{ maxWidth: '640px', lineHeight: 1.6 }}>
              Kelola seluruh siklus data master Genre dan Author BookSales mulai dari membaca daftar, menambah entri baru, memperbarui data (Update), hingga menghapus data dengan dialog konfirmasi (Delete).
            </p>
          </div>
          <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2">
            <button
              type="button"
              className="btn btn-outline-cyan px-3 py-2 d-inline-flex align-items-center gap-2"
              onClick={onOpenCreateGenre}
            >
              <i className="bi bi-plus-circle"></i>
              <span>Tambah Genre</span>
            </button>
            <button
              type="button"
              className="btn btn-primary-gradient px-3 py-2 d-inline-flex align-items-center gap-2"
              onClick={onOpenCreateAuthor}
            >
              <i className="bi bi-person-plus-fill"></i>
              <span>Tambah Author</span>
            </button>
          </div>
        </div>
      </section>

      <section className="row g-3 g-md-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Total Genre"
            value={isLoading ? '...' : genres.length}
            subtitle={`${activeGenresCount} genre berstatus Aktif`}
            icon="bi-tags-fill"
            accent="violet"
          />
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Total Author"
            value={isLoading ? '...' : authors.length}
            subtitle="Penulis terdaftar di sistem"
            icon="bi-people-fill"
            accent="cyan"
          />
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Genre Aktif"
            value={isLoading ? '...' : activeGenresCount}
            subtitle="Tersedia untuk katalog buku"
            icon="bi-check2-circle"
            accent="emerald"
          />
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Buku Terkait Genre"
            value={isLoading ? '...' : totalGenreBooks}
            subtitle="Akumulasi katalog per genre"
            icon="bi-journal-bookmark-fill"
            accent="amber"
          />
        </div>
      </section>

      <section className="row g-4">
        <div className="col-12 col-xl-6">
          <div className="glass-card p-3 p-md-4 h-100 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
              <div>
                <h3 className="h5 fw-bold text-white mb-0">Daftar Genre Terbaru</h3>
                <span className="text-secondary small">Akses cepat lihat &amp; edit genre</span>
              </div>
              <Link
                to="/genres"
                className="btn btn-sm btn-glass px-3 py-2 d-inline-flex align-items-center gap-1"
              >
                <span>Kelola Genre</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            {isLoading ? (
              <div className="py-4 text-center text-secondary small">Memuat data genre...</div>
            ) : genres.length === 0 ? (
              <div className="py-4 text-center text-secondary small">Belum ada data genre.</div>
            ) : (
              <div className="table-responsive">
                <table className="table lumina-table table-hover">
                  <thead>
                    <tr>
                      <th>Genre</th>
                      <th>Status</th>
                      <th className="text-end">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {genres.slice(0, 4).map((genre) => (
                      <tr key={genre.id}>
                        <td>
                          <div className="fw-semibold text-white">{genre.name}</div>
                          <span className="badge-slug mt-1 d-inline-block">{genre.slug}</span>
                        </td>
                        <td>
                          <span
                            className={`badge rounded-pill ${
                              genre.status === 'Aktif'
                                ? 'badge-status-active'
                                : 'badge-status-archive'
                            }`}
                          >
                            {genre.status}
                          </span>
                        </td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-action-edit"
                            onClick={() => onOpenEditGenre(genre)}
                          >
                            <i className="bi bi-pencil-square me-1"></i>Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="col-12 col-xl-6">
          <div className="glass-card p-3 p-md-4 h-100 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
              <div>
                <h3 className="h5 fw-bold text-white mb-0">Daftar Author Terbaru</h3>
                <span className="text-secondary small">Akses cepat lihat &amp; edit author</span>
              </div>
              <Link
                to="/authors"
                className="btn btn-sm btn-glass px-3 py-2 d-inline-flex align-items-center gap-1"
              >
                <span>Kelola Author</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            {isLoading ? (
              <div className="py-4 text-center text-secondary small">Memuat data author...</div>
            ) : authors.length === 0 ? (
              <div className="py-4 text-center text-secondary small">Belum ada data author.</div>
            ) : (
              <div className="table-responsive">
                <table className="table lumina-table table-hover">
                  <thead>
                    <tr>
                      <th>Author</th>
                      <th>Keahlian</th>
                      <th className="text-end">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {authors.slice(0, 4).map((author) => (
                      <tr key={author.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span className="author-avatar">{getAuthorInitials(author.name)}</span>
                            <div className="min-w-0">
                              <div className="fw-semibold text-white">{author.name}</div>
                              <div className="text-secondary small text-break-anywhere">
                                {author.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="text-light small">{author.specialty}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-action-edit"
                            onClick={() => onOpenEditAuthor(author)}
                          >
                            <i className="bi bi-pencil-square me-1"></i>Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
