import { useState, useEffect } from 'react';
import FeedbackAlert from './FeedbackAlert';
import { generateSlug, validateGenreForm } from '../utils/validation_helper';

const INITIAL_FORM = {
  name: '',
  slug: '',
  description: '',
  bookCount: '0',
  status: 'Aktif',
};

/**
 * Komponen Modal Form untuk menambahkan Genre baru (Create Genre).
 * Dilengkapi validasi input, deteksi duplikasi nama/slug, serta feedback sukses/gagal.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {Function} props.onClose
 * @param {Array} props.existingGenres
 * @param {Function} props.onCreateGenre
 */
export default function GenreFormModal({
  isOpen,
  onClose,
  existingGenres,
  onCreateGenre,
}) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [isSlugEdited, setIsSlugEdited] = useState(false);
  const [errors, setErrors] = useState({});
  const [modalFeedback, setModalFeedback] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetForm = () => {
    setFormValues(INITIAL_FORM);
    setIsSlugEdited(false);
    setErrors({});
    setModalFeedback(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleNameChange = (value) => {
    setFormValues((prev) => ({
      ...prev,
      name: value,
      slug: isSlugEdited ? prev.slug : generateSlug(value),
    }));
    if (errors.name || (!isSlugEdited && errors.slug)) {
      setErrors((prev) => ({
        ...prev,
        name: undefined,
        slug: !isSlugEdited ? undefined : prev.slug,
      }));
    }
    setModalFeedback(null);
  };

  const handleSlugChange = (value) => {
    setIsSlugEdited(true);
    setFormValues((prev) => ({
      ...prev,
      slug: value.toLowerCase().replace(/\s+/g, '-'),
    }));
    if (errors.slug) {
      setErrors((prev) => ({ ...prev, slug: undefined }));
    }
    setModalFeedback(null);
  };

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setModalFeedback(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateGenreForm(formValues, existingGenres);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setModalFeedback({
        type: 'error',
        title: 'Validasi Genre Gagal',
        message:
          validation.duplicateError ||
          'Gagal menambahkan genre. Silakan periksa kembali kolom yang ditandai merah.',
      });
      return;
    }

    const newGenre = {
      id: Date.now(),
      name: formValues.name.trim(),
      slug: validation.normalizedSlug,
      description: formValues.description.trim(),
      bookCount: Number(formValues.bookCount || 0),
      status: formValues.status,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const result = onCreateGenre(newGenre);
    if (!result?.ok) {
      setModalFeedback({
        type: 'error',
        title: 'Gagal Menyimpan Genre',
        message: result?.message || 'Terjadi kesalahan saat menyimpan data genre.',
      });
      return;
    }

    resetForm();
    onClose();
  };

  return (
    <div
      className="modal-backdrop-custom d-flex justify-content-center align-items-center p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="genreModalTitle"
      onClick={handleClose}
    >
      <div
        className="modal-card-custom glass-card p-4 p-md-5 position-relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="btn-close btn-close-white position-absolute top-0 end-0 m-4"
          onClick={handleClose}
          aria-label="Tutup modal genre"
        ></button>

        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="lumina-brand-badge">CREATE GENRE</span>
        </div>

        <h2 id="genreModalTitle" className="h4 fw-bold text-white mb-1">
          Tambah Genre Buku Baru
        </h2>
        <p className="text-secondary small mb-4">
          Lengkapi informasi genre di bawah ini. Nama dan kode slug harus unik.
        </p>

        <FeedbackAlert
          feedback={modalFeedback}
          onDismiss={() => setModalFeedback(null)}
        />

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Nama Genre */}
            <div className="col-md-7">
              <label htmlFor="genreNameInput" className="form-label text-white small fw-semibold">
                Nama Genre <span className="text-danger">*</span>
              </label>
              <input
                id="genreNameInput"
                type="text"
                className={`form-control lumina-input ${errors.name ? 'is-invalid' : ''}`}
                placeholder="Contoh: Cybersecurity & Network"
                value={formValues.name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            {/* Kode / Slug */}
            <div className="col-md-5">
              <label htmlFor="genreSlugInput" className="form-label text-white small fw-semibold">
                Kode Slug <span className="text-danger">*</span>
              </label>
              <input
                id="genreSlugInput"
                type="text"
                className={`form-control lumina-input ${errors.slug ? 'is-invalid' : ''}`}
                placeholder="cybersecurity-network"
                value={formValues.slug}
                onChange={(e) => handleSlugChange(e.target.value)}
              />
              {errors.slug && <div className="invalid-feedback">{errors.slug}</div>}
            </div>

            {/* Jumlah Buku Awal */}
            <div className="col-md-6">
              <label htmlFor="genreCountInput" className="form-label text-white small fw-semibold">
                Estimasi Jumlah Buku
              </label>
              <input
                id="genreCountInput"
                type="number"
                min="0"
                className={`form-control lumina-input ${errors.bookCount ? 'is-invalid' : ''}`}
                value={formValues.bookCount}
                onChange={(e) => handleFieldChange('bookCount', e.target.value)}
              />
              {errors.bookCount && <div className="invalid-feedback">{errors.bookCount}</div>}
            </div>

            {/* Status Genre */}
            <div className="col-md-6">
              <label htmlFor="genreStatusSelect" className="form-label text-white small fw-semibold">
                Status Publikasi
              </label>
              <select
                id="genreStatusSelect"
                className="form-select lumina-input"
                value={formValues.status}
                onChange={(e) => handleFieldChange('status', e.target.value)}
              >
                <option value="Aktif">Aktif</option>
                <option value="Arsip">Arsip</option>
              </select>
            </div>

            {/* Deskripsi */}
            <div className="col-12">
              <label htmlFor="genreDescInput" className="form-label text-white small fw-semibold">
                Deskripsi Genre <span className="text-danger">*</span>
              </label>
              <textarea
                id="genreDescInput"
                rows="3"
                className={`form-control lumina-input ${errors.description ? 'is-invalid' : ''}`}
                placeholder="Jelaskan cakupan topik buku yang masuk dalam genre ini (minimal 10 karakter)..."
                value={formValues.description}
                onChange={(e) => handleFieldChange('description', e.target.value)}
              ></textarea>
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top border-secondary border-opacity-25">
            <button type="button" className="btn btn-glass px-4 py-2" onClick={handleClose}>
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary-gradient px-4 py-2 d-inline-flex align-items-center gap-2"
            >
              <i className="bi bi-check2-circle"></i>
              <span>Simpan Genre</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
