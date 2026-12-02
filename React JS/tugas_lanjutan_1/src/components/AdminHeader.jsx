import { useLocation } from 'react-router-dom';

/**
 * Komponen Header Topbar Admin.
 * Menampilkan judul halaman aktif, tombol toggle sidebar mobile,
 * dan tombol aksi cepat tambah Genre / Author sesuai konteks halaman.
 *
 * @param {Object} props
 * @param {Function} props.onOpenMobileMenu
 * @param {Function} props.onOpenGenreModal
 * @param {Function} props.onOpenAuthorModal
 */
export default function AdminHeader({
  onOpenMobileMenu,
  onOpenGenreModal,
  onOpenAuthorModal,
}) {
  const { pathname } = useLocation();

  const pageMeta = (() => {
    if (pathname.startsWith('/genres')) {
      return {
        title: 'Manajemen Genre',
        subtitle: 'Kelola dan tambahkan daftar genre buku BookSales',
        badge: 'Read & Create Genre',
      };
    }
    if (pathname.startsWith('/authors')) {
      return {
        title: 'Manajemen Author',
        subtitle: 'Kelola dan tambahkan daftar penulis buku BookSales',
        badge: 'Read & Create Author',
      };
    }
    return {
      title: 'Admin Dashboard',
      subtitle: 'Ringkasan data master Genre dan Author BookSales',
      badge: 'Overview',
    };
  })();

  return (
    <header className="admin-header px-3 px-md-4 py-3">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="btn btn-glass d-lg-none px-2 py-2"
            onClick={onOpenMobileMenu}
            aria-label="Buka menu navigasi"
          >
            <i className="bi bi-list fs-5"></i>
          </button>

          <div>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <h1 className="h5 fw-bold text-white mb-0">{pageMeta.title}</h1>
              <span className="lumina-brand-badge">{pageMeta.badge}</span>
            </div>
            <p className="text-secondary small mb-0 d-none d-sm-block">
              {pageMeta.subtitle}
            </p>
          </div>
        </div>

        {/* Quick Create Actions */}
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <button
            type="button"
            className="btn btn-sm btn-outline-cyan px-3 py-2 d-inline-flex align-items-center gap-2"
            onClick={onOpenGenreModal}
          >
            <i className="bi bi-plus-circle"></i>
            <span>Tambah Genre</span>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary-gradient px-3 py-2 d-inline-flex align-items-center gap-2"
            onClick={onOpenAuthorModal}
          >
            <i className="bi bi-person-plus-fill"></i>
            <span>Tambah Author</span>
          </button>
        </div>
      </div>
    </header>
  );
}
