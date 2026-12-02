import { Link, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { getAuthorInitials } from '../utils/validation_helper';

/**
 * Halaman Dashboard Overview Admin.
 * Menyajikan ringkasan statistik Genre & Author serta akses cepat menuju halaman manajemen masing-masing.
 */
export default function DashboardOverview() {
  const { genres, authors, onOpenGenreModal, onOpenAuthorModal } = useOutletContext();

  const activeGenresCount = genres.filter((g) => g.status === 'Aktif').length;
  const totalGenreBooks = genres.reduce((sum, g) => sum + Number(g.bookCount || 0), 0);

  return (
    <div className="d-flex flex-column gap-4">
      {/* Hero Banner Admin */}
      <section className="glass-card p-4 p-md-5 position-relative overflow-hidden">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="lumina-brand-badge d-inline-block mb-2">
              BOOKSALES ADMIN DASHBOARD
            </span>
            <h2 className="h3 fw-extrabold text-white mb-2">
              Pusat Pengelolaan <span className="gradient-text">Genre &amp; Author</span>
            </h2>
            <p className="text-secondary small mb-0" style={{ maxWidth: '640px', lineHeight: 1.6 }}>
              Kelola daftar genre buku dan data penulis BookSales secara terstruktur. Anda dapat meninjau seluruh entri maupun menambahkan data baru dengan validasi form otomatis.
            </p>
          </div>
          <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2">
            <button
              type="button"
              className="btn btn-outline-cyan px-3 py-2 d-inline-flex align-items-center gap-2"
              onClick={onOpenGenreModal}
            >
              <i className="bi bi-plus-circle"></i>
              <span>Tambah Genre</span>
            </button>
            <button
              type="button"
              className="btn btn-primary-gradient px-3 py-2 d-inline-flex align-items-center gap-2"
              onClick={onOpenAuthorModal}
            >
              <i className="bi bi-person-plus-fill"></i>
              <span>Tambah Author</span>
            </button>
          </div>
        </div>
      </section>

      {/* Kartu Metrik Ringkas */}
      <section className="row g-3 g-md-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Total Genre"
            value={genres.length}
            subtitle={`${activeGenresCount} genre berstatus Aktif`}
            icon="bi-tags-fill"
            accent="violet"
          />
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Total Author"
            value={authors.length}
            subtitle="Penulis terdaftar di sistem"
            icon="bi-people-fill"
            accent="cyan"
          />
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Genre Aktif"
            value={activeGenresCount}
            subtitle="Tersedia untuk katalog buku"
            icon="bi-check2-circle"
            accent="emerald"
          />
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            label="Buku Terkait Genre"
            value={totalGenreBooks}
            subtitle="Akumulasi katalog per genre"
            icon="bi-journal-bookmark-fill"
            accent="amber"
          />
        </div>
      </section>

      {/* Pratinjau Daftar Terbaru */}
      <section className="row g-4">
        {/* Preview Genre */}
        <div className="col-12 col-xl-6">
          <div className="glass-card p-3 p-md-4 h-100 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h3 className="h5 fw-bold text-white mb-0">Daftar Genre Terbaru</h3>
                <span className="text-secondary small">Menampilkan 4 entri teratas</span>
              </div>
              <Link
                to="/genres"
                className="btn btn-sm btn-glass px-3 py-2 d-inline-flex align-items-center gap-1"
              >
                <span>Kelola Genre</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="table-responsive">
              <table className="table lumina-table table-hover">
                <thead>
                  <tr>
                    <th>Genre</th>
                    <th>Slug</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {genres.slice(0, 4).map((genre) => (
                    <tr key={genre.id}>
                      <td>
                        <div className="fw-semibold text-white">{genre.name}</div>
                        <div className="text-secondary small line-clamp-2">{genre.description}</div>
                      </td>
                      <td>
                        <span className="badge-slug">{genre.slug}</span>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Preview Author */}
        <div className="col-12 col-xl-6">
          <div className="glass-card p-3 p-md-4 h-100 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h3 className="h5 fw-bold text-white mb-0">Daftar Author Terbaru</h3>
                <span className="text-secondary small">Menampilkan 4 entri teratas</span>
              </div>
              <Link
                to="/authors"
                className="btn btn-sm btn-glass px-3 py-2 d-inline-flex align-items-center gap-1"
              >
                <span>Kelola Author</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="table-responsive">
              <table className="table lumina-table table-hover">
                <thead>
                  <tr>
                    <th>Author</th>
                    <th>Keahlian</th>
                    <th>Negara</th>
                  </tr>
                </thead>
                <tbody>
                  {authors.slice(0, 4).map((author) => (
                    <tr key={author.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <span className="author-avatar">{getAuthorInitials(author.name)}</span>
                          <div>
                            <div className="fw-semibold text-white">{author.name}</div>
                            <div className="text-secondary small text-break-anywhere">
                              {author.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="text-light small">{author.specialty}</td>
                      <td>
                        <span className="badge rounded-pill bg-dark border border-secondary border-opacity-25 text-secondary">
                          {author.country}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
