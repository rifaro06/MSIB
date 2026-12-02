/**
 * Komponen pembungkus tabel data reusable dengan fitur pencarian, filter,
 * loading state, dan empty state.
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
  isLoading = false,
  emptyTitle = 'Data Tidak Ditemukan',
  emptyMessage = 'Tidak ada data yang cocok dengan kata kunci pencarian.',
  emptyActionSlot,
  children,
}) {
  return (
    <div className="glass-card overflow-hidden">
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

      {isLoading ? (
        <div className="p-5 text-center" role="status" aria-live="polite">
          <div className="spinner-border text-info mb-3" aria-hidden="true"></div>
          <div className="fw-semibold text-white small">Memuat data master...</div>
          <p className="text-secondary small mb-0 mt-1">Mohon tunggu sebentar.</p>
        </div>
      ) : filteredCount > 0 ? (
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
          <h3 className="h6 fw-bold text-white mb-1">{emptyTitle}</h3>
          <p className="text-secondary small mb-3">{emptyMessage}</p>
          {emptyActionSlot && <div className="d-flex justify-content-center gap-2 flex-wrap">{emptyActionSlot}</div>}
        </div>
      )}
    </div>
  );
}
