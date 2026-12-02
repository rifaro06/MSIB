import { useState, useEffect } from 'react';
import FeedbackAlert from './FeedbackAlert';
import { validateAuthorForm } from '../utils/validation_helper';

const EMPTY_FORM = {
  name: '',
  email: '',
  specialty: '',
  country: 'Indonesia',
  publishedBooks: '0',
  bio: '',
};

/**
 * Komponen Modal Form reusable untuk mode Create maupun Edit Author.
 * Pada mode Edit, form otomatis terisi data awal author yang dipilih.
 */
export default function AuthorFormModal({
  isOpen,
  editingAuthor = null,
  existingAuthors,
  isSubmitting = false,
  onClose,
  onSaveAuthor,
}) {
  const isEditMode = Boolean(editingAuthor);

  const [formValues, setFormValues] = useState(() =>
    editingAuthor
      ? {
          name: editingAuthor.name || '',
          email: editingAuthor.email || '',
          specialty: editingAuthor.specialty || '',
          country: editingAuthor.country || 'Indonesia',
          publishedBooks: String(editingAuthor.publishedBooks ?? 0),
          bio: editingAuthor.bio || '',
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});
  const [modalFeedback, setModalFeedback] = useState(null);

  useEffect(() => {
    if (!isOpen || isSubmitting) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
  };

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setModalFeedback(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateAuthorForm(
      formValues,
      existingAuthors,
      editingAuthor ? editingAuthor.id : null
    );
    if (!validation.isValid) {
      setErrors(validation.errors);
      setModalFeedback({
        type: 'error',
        title: isEditMode ? 'Validasi Edit Author Gagal' : 'Validasi Author Gagal',
        message:
          validation.duplicateError ||
          'Gagal menyimpan author. Silakan lengkapi atau perbaiki kolom yang ditandai merah.',
      });
      return;
    }

    const payload = {
      name: formValues.name.trim(),
      email: formValues.email.trim().toLowerCase(),
      specialty: formValues.specialty.trim(),
      country: formValues.country.trim(),
      publishedBooks: Number(formValues.publishedBooks || 0),
      bio: formValues.bio.trim(),
    };

    const result = await onSaveAuthor(payload, editingAuthor);
    if (!result?.ok) {
      setModalFeedback({
        type: 'error',
        title: isEditMode ? 'Gagal Memperbarui Author' : 'Gagal Menyimpan Author',
        message: result?.message || 'Terjadi kesalahan saat menyimpan data author.',
      });
      return;
    }

    onClose();
  };

  return (
    <div
      className="modal-backdrop-custom d-flex justify-content-center align-items-center p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="authorModalTitle"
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
          disabled={isSubmitting}
          aria-label="Tutup modal author"
        ></button>

        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="lumina-brand-badge">
            {isEditMode ? 'UPDATE AUTHOR' : 'CREATE AUTHOR'}
          </span>
        </div>

        <h2 id="authorModalTitle" className="h4 fw-bold text-white mb-1">
          {isEditMode ? `Edit Author: ${editingAuthor.name}` : 'Tambah Author / Penulis Baru'}
        </h2>
        <p className="text-secondary small mb-4">
          {isEditMode
            ? 'Perbarui data profil penulis di bawah ini lalu simpan perubahan.'
            : 'Daftarkan informasi penulis baru ke dalam sistem admin BookSales. Email author harus unik.'}
        </p>

        <FeedbackAlert
          feedback={modalFeedback}
          onDismiss={() => setModalFeedback(null)}
        />

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="authorNameInput" className="form-label text-white small fw-semibold">
                Nama Lengkap Author <span className="text-danger">*</span>
              </label>
              <input
                id="authorNameInput"
                type="text"
                className={`form-control lumina-input ${errors.name ? 'is-invalid' : ''}`}
                placeholder="Contoh: Farhan Ramadhan"
                value={formValues.name}
                disabled={isSubmitting}
                onChange={(e) => handleFieldChange('name', e.target.value)}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="authorEmailInput" className="form-label text-white small fw-semibold">
                Alamat Email <span className="text-danger">*</span>
              </label>
              <input
                id="authorEmailInput"
                type="email"
                className={`form-control lumina-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder="farhan@booksales.id"
                value={formValues.email}
                disabled={isSubmitting}
                onChange={(e) => handleFieldChange('email', e.target.value)}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="authorSpecialtyInput" className="form-label text-white small fw-semibold">
                Bidang Keahlian <span className="text-danger">*</span>
              </label>
              <input
                id="authorSpecialtyInput"
                type="text"
                className={`form-control lumina-input ${errors.specialty ? 'is-invalid' : ''}`}
                placeholder="Contoh: Python & Data Science"
                value={formValues.specialty}
                disabled={isSubmitting}
                onChange={(e) => handleFieldChange('specialty', e.target.value)}
              />
              {errors.specialty && <div className="invalid-feedback">{errors.specialty}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="authorCountryInput" className="form-label text-white small fw-semibold">
                Negara <span className="text-danger">*</span>
              </label>
              <input
                id="authorCountryInput"
                type="text"
                className={`form-control lumina-input ${errors.country ? 'is-invalid' : ''}`}
                placeholder="Indonesia"
                value={formValues.country}
                disabled={isSubmitting}
                onChange={(e) => handleFieldChange('country', e.target.value)}
              />
              {errors.country && <div className="invalid-feedback">{errors.country}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="authorBooksInput" className="form-label text-white small fw-semibold">
                Buku Terbit
              </label>
              <input
                id="authorBooksInput"
                type="number"
                min="0"
                className={`form-control lumina-input ${errors.publishedBooks ? 'is-invalid' : ''}`}
                value={formValues.publishedBooks}
                disabled={isSubmitting}
                onChange={(e) => handleFieldChange('publishedBooks', e.target.value)}
              />
              {errors.publishedBooks && (
                <div className="invalid-feedback">{errors.publishedBooks}</div>
              )}
            </div>

            <div className="col-12">
              <label htmlFor="authorBioInput" className="form-label text-white small fw-semibold">
                Biografi Singkat <span className="text-danger">*</span>
              </label>
              <textarea
                id="authorBioInput"
                rows="3"
                className={`form-control lumina-input ${errors.bio ? 'is-invalid' : ''}`}
                placeholder="Tuliskan latar belakang dan fokus penulisan author (minimal 15 karakter)..."
                value={formValues.bio}
                disabled={isSubmitting}
                onChange={(e) => handleFieldChange('bio', e.target.value)}
              ></textarea>
              {errors.bio && <div className="invalid-feedback">{errors.bio}</div>}
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top border-secondary border-opacity-25">
            <button
              type="button"
              className="btn btn-glass px-4 py-2"
              disabled={isSubmitting}
              onClick={handleClose}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary-gradient px-4 py-2 d-inline-flex align-items-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <i className="bi bi-person-check-fill"></i>
                  <span>{isEditMode ? 'Simpan Perubahan' : 'Simpan Author'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
