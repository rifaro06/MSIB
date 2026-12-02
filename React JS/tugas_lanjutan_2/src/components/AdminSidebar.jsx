import { NavLink, Link } from 'react-router-dom';

/**
 * Komponen Sidebar Navigasi Admin (Tugas Lanjutan 2 — CRUD Genre & Author).
 */
export default function AdminSidebar({
  genreCount,
  authorCount,
  isMobileOpen,
  onCloseMobile,
}) {
  const navItems = [
    {
      to: '/',
      end: true,
      icon: 'bi-grid-1x2-fill',
      label: 'Dashboard',
    },
    {
      to: '/genres',
      end: false,
      icon: 'bi-tags-fill',
      label: 'Genre Buku',
      count: genreCount,
    },
    {
      to: '/authors',
      end: false,
      icon: 'bi-person-lines-fill',
      label: 'Author / Penulis',
      count: authorCount,
    },
  ];

  const renderSidebarBody = () => (
    <div className="d-flex flex-column h-100 p-3 p-lg-4">
      <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom border-secondary border-opacity-25">
        <Link
          to="/"
          className="d-flex align-items-center gap-2 text-decoration-none"
          onClick={onCloseMobile}
        >
          <span className="brand-icon-box">
            <i className="bi bi-book-half text-white fs-5"></i>
          </span>
          <div className="d-flex flex-column">
            <span className="fw-extrabold text-white fs-5 lh-1">
              BOOK<span className="text-cyan">SALES</span>
            </span>
            <span className="lumina-brand-badge mt-1 align-self-start">ADMIN CRUD</span>
          </div>
        </Link>

        {isMobileOpen && (
          <button
            type="button"
            className="btn btn-sm btn-glass d-lg-none"
            onClick={onCloseMobile}
            aria-label="Tutup menu navigasi"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>

      <div className="mb-2">
        <span
          className="text-secondary text-uppercase fw-bold"
          style={{ fontSize: '0.7rem', letterSpacing: '0.08em' }}
        >
          Navigasi Master Data
        </span>
      </div>

      <nav className="d-flex flex-column gap-2" aria-label="Menu Admin">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onCloseMobile}
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="d-flex align-items-center gap-2">
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </span>
            {item.count !== undefined && (
              <span className="badge rounded-pill bg-dark border border-secondary border-opacity-25 text-cyan">
                {item.count}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4">
        <div className="glass-card p-3" style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-hdd-stack text-cyan"></i>
            <span className="fw-semibold text-white small">Penyimpanan Lokal</span>
          </div>
          <p className="text-secondary mb-0" style={{ fontSize: '0.74rem', lineHeight: 1.5 }}>
            Menggunakan <code>localStorage</code> penuh untuk operasi Read, Create, Update, dan Delete (sertifikat SSL API publik referensi kedaluwarsa).
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="admin-sidebar d-none d-lg-block">{renderSidebarBody()}</aside>
      {isMobileOpen && (
        <>
          <div className="sidebar-backdrop d-lg-none" onClick={onCloseMobile} />
          <aside className="admin-sidebar-mobile d-lg-none">{renderSidebarBody()}</aside>
        </>
      )}
    </>
  );
}
