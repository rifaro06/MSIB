/**
 * Komponen pembungkus tabel/daftar data yang reusable, responsif, dan dilengkapi
 * slot pencarian, filter, serta empty state.
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {number} props.totalCount
 * @param {number} props.filteredCount
 * @param {string} props.searchValue
 * @param {Function} props.onSearchChange
 * @param {string} props.searchPlaceholder
 * @param {import('react').ReactNode} [props.filterSlot]
 * @param {import('react').ReactNode} [props.actionSlot]
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.emptyMessage]
 */
export default function DataTableCard({
  title,
  subtitle,
  totalCount,
  filteredCount,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filterSlot,
  actionSlot,
  children,
  emptyMessage = 'Tidak ada data yang cocok dengan kata kunci pencarian.',
}) {
  return (
    <div className="glass-card overflow-hidden">
      {/* Header Toolbar */}
      <div className="p-3 p-md-4 border-bottom border-secondary border-opacity-25">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-3">
          <div>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <h2 className="h5 fw-bold text-white mb-0">{title}</h2>
              <span className="badge rounded-pill bg-primary bg-opacity-20 text-cyan border border-info border-opacity-25">
                {filteredCount} / {totalCount} Data
              </span>
            </div>
            {subtitle && <p className="text-secondary small mb-0 mt-1">{subtitle}</p>}
          </div>
          {actionSlot && <div className="d-flex flex-wrap gap-2">{actionSlot}</div>}
        </div>

        {/* Search & Filter Controls */}
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6 col-xl-5">
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary border-opacity-25 text-secondary">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control lumina-input"
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label={searchPlaceholder}
              />
              {searchValue && (
                <button
                  type="button"
                  className="btn btn-dark border-secondary border-opacity-25 text-secondary"
                  onClick={() => onSearchChange('')}
                  aria-label="Hapus pencarian"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>

          {filterSlot && (
            <div className="col-12 col-md-6 col-xl-7 d-flex justify-content-md-end flex-wrap gap-2">
              {filterSlot}
            </div>
          )}
        </div>
      </div>

      {/* Data Content or Empty State */}
      {filteredCount > 0 ? (
        <div className="table-responsive">{children}</div>
      ) : (
        <div className="p-5 text-center">
          <div
            className="stat-icon-box mx-auto mb-3"
            style={{
              background: 'rgba(148, 163, 184, 0.1)',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              color: '#94a3b8',
            }}
          >
            <i className="bi bi-inbox"></i>
          </div>
          <h3 className="h6 fw-bold text-white mb-1">Data Tidak Ditemukan</h3>
          <p className="text-secondary small mb-0">{emptyMessage}</p>
        </div>
      )}
    </div>
  );
}
