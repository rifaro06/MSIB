import { useEffect } from 'react';

/**
 * Dialog konfirmasi penghapusan reusable untuk Genre maupun Author.
 * Memastikan admin mengonfirmasi terlebih dahulu sebelum data benar-benar dihapus.
 */
export default function ConfirmDeleteModal({
  isOpen,
  entityLabel,
  itemTitle,
  itemSubtitle,
  isDeleting = false,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!isOpen || isDeleting) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isDeleting, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop-custom d-flex justify-content-center align-items-center p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmDeleteTitle"
      onClick={() => !isDeleting && onCancel()}
    >
      <div
        className="modal-card-confirm glass-card p-4 p-md-4 position-relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
          aria-label="Tutup dialog konfirmasi"
          disabled={isDeleting}
          onClick={onCancel}
        ></button>

        <div className="d-flex align-items-start gap-3 mb-3">
          <div
            className="stat-icon-box"
            style={{
              background: 'rgba(239, 68, 68, 0.16)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              color: '#f87171',
            }}
          >
            <i className="bi bi-exclamation-octagon-fill"></i>
          </div>
          <div>
            <span
              className="badge rounded-pill mb-1"
              style={{
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
                fontSize: '0.68rem',
              }}
            >
              KONFIRMASI HAPUS {entityLabel?.toUpperCase()}
            </span>
            <h2 id="confirmDeleteTitle" className="h5 fw-bold text-white mb-0">
              Hapus {entityLabel} Ini?
            </h2>
          </div>
        </div>

        <div
          className="p-3 rounded-3 mb-3"
          style={{
            background: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div className="fw-bold text-white">{itemTitle}</div>
          {itemSubtitle && (
            <div className="text-secondary small mt-1 text-break-anywhere">{itemSubtitle}</div>
          )}
        </div>

        <p className="text-secondary small mb-4">
          Tindakan ini akan menghapus data {entityLabel?.toLowerCase()} secara permanen dari penyimpanan lokal. Pastikan Anda memang ingin menghapus data ini.
        </p>

        <div className="d-flex justify-content-end gap-2 pt-2 border-top border-secondary border-opacity-25">
          <button
            type="button"
            className="btn btn-glass px-3 py-2"
            disabled={isDeleting}
            onClick={onCancel}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn btn-danger-gradient px-3 py-2 d-inline-flex align-items-center gap-2"
            disabled={isDeleting}
            onClick={onConfirm}
          >
            {isDeleting ? (
              <>
                <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
                <span>Menghapus...</span>
              </>
            ) : (
              <>
                <i className="bi bi-trash3-fill"></i>
                <span>Ya, Hapus {entityLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
