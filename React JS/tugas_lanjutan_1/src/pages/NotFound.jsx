import { Link } from 'react-router-dom';

/**
 * Halaman 404 Not Found ketika admin mengakses rute yang tidak terdaftar.
 */
export default function NotFound() {
  return (
    <div className="glass-card p-5 text-center my-4">
      <div
        className="stat-icon-box mx-auto mb-3"
        style={{
          background: 'rgba(139, 92, 246, 0.16)',
          border: '1px solid rgba(139, 92, 246, 0.35)',
          color: '#c4b5fd',
          width: '60px',
          height: '60px',
          fontSize: '1.6rem',
        }}
      >
        <i className="bi bi-compass"></i>
      </div>
      <h2 className="h4 fw-bold text-white mb-2">Halaman Tidak Ditemukan (404)</h2>
      <p className="text-secondary small mb-4">
        Rute admin yang Anda tuju tidak tersedia. Silakan kembali ke Dashboard, Genre, atau Author.
      </p>
      <div className="d-flex justify-content-center gap-2 flex-wrap">
        <Link to="/" className="btn btn-primary-gradient px-4 py-2">
          Kembali ke Dashboard
        </Link>
        <Link to="/genres" className="btn btn-glass px-4 py-2">
          Buka Genre
        </Link>
        <Link to="/authors" className="btn btn-glass px-4 py-2">
          Buka Author
        </Link>
      </div>
    </div>
  );
}
