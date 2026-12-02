/**
 * Komponen FeedbackAlert reusable untuk notifikasi sukses atau gagal
 * pada operasi Create, Update, dan Delete Genre maupun Author.
 */
export default function FeedbackAlert({ feedback, onDismiss }) {
  if (!feedback) return null;

  const isSuccess = feedback.type === 'success';

  return (
    <div
      role="alert"
      className={`alert border d-flex align-items-start justify-content-between gap-3 mb-4 rounded-3 ${
        isSuccess
          ? 'bg-success bg-opacity-15 border-success border-opacity-50 text-light'
          : 'bg-danger bg-opacity-15 border-danger border-opacity-50 text-light'
      }`}
    >
      <div className="d-flex align-items-start gap-3">
        <i
          className={`bi ${
            isSuccess ? 'bi-check-circle-fill text-success' : 'bi-exclamation-triangle-fill text-danger'
          } fs-5 mt-1`}
        ></i>
        <div>
          <div className="fw-bold small mb-1">
            {feedback.title || (isSuccess ? 'Operasi Berhasil' : 'Operasi Gagal')}
          </div>
          <div className="small text-light text-opacity-90">{feedback.message}</div>
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="btn-close btn-close-white btn-sm mt-1"
          aria-label="Tutup notifikasi"
          onClick={onDismiss}
        ></button>
      )}
    </div>
  );
}
