import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import FeedbackAlert from '../components/FeedbackAlert';
import GenreFormModal from '../components/GenreFormModal';
import AuthorFormModal from '../components/AuthorFormModal';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import ScrollToTop from '../components/ScrollToTop';
import {
  fetchAllMasterData,
  createGenreRecord,
  updateGenreRecord,
  deleteGenreRecord,
  resetGenresToSeed,
  createAuthorRecord,
  updateAuthorRecord,
  deleteAuthorRecord,
  resetAuthorsToSeed,
} from '../utils/data_service';

/**
 * Layout utama Admin Dashboard BookSales (Tugas Lanjutan 2 — CRUD Genre & Author).
 */
export default function AdminLayout() {
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [genreModal, setGenreModal] = useState({ isOpen: false, editingGenre: null });
  const [authorModal, setAuthorModal] = useState({ isOpen: false, editingAuthor: null });
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, type: null, item: null });
  const [feedback, setFeedback] = useState(null);

  const { pathname } = useLocation();
  const activeFeedback = feedback && feedback.pathname === pathname ? feedback : null;

  useEffect(() => {
    let isActive = true;

    async function loadInitialData() {
      try {
        const res = await fetchAllMasterData();
        if (!isActive) return;
        if (res.ok) {
          setGenres(res.genres);
          setAuthors(res.authors);
        }
      } catch {
        if (isActive) {
          setFeedback({
            pathname,
            type: 'error',
            title: 'Gagal Memuat Data',
            message: 'Terjadi kesalahan saat membaca data master dari penyimpanan lokal.',
          });
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadInitialData();
    return () => {
      isActive = false;
    };
  }, [pathname]);

  const handleSaveGenre = async (payload, editingGenre) => {
    setIsSubmitting(true);
    try {
      if (editingGenre) {
        const res = await updateGenreRecord(genres, editingGenre.id, payload);
        if (!res.ok) {
          return { ok: false, message: res.error };
        }
        setGenres(res.data);
        setFeedback({
          pathname,
          type: 'success',
          title: 'Genre Berhasil Diperbarui',
          message: `Perubahan pada genre "${payload.name}" (${payload.slug}) telah disimpan.`,
        });
        return { ok: true };
      }

      const newGenre = {
        id: Date.now(),
        ...payload,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const res = await createGenreRecord(genres, newGenre);
      if (!res.ok) {
        return { ok: false, message: res.error };
      }
      setGenres(res.data);
      setFeedback({
        pathname,
        type: 'success',
        title: 'Genre Berhasil Ditambahkan',
        message: `Genre "${newGenre.name}" (${newGenre.slug}) berhasil ditambahkan ke daftar.`,
      });
      return { ok: true };
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAuthor = async (payload, editingAuthor) => {
    setIsSubmitting(true);
    try {
      if (editingAuthor) {
        const res = await updateAuthorRecord(authors, editingAuthor.id, payload);
        if (!res.ok) {
          return { ok: false, message: res.error };
        }
        setAuthors(res.data);
        setFeedback({
          pathname,
          type: 'success',
          title: 'Author Berhasil Diperbarui',
          message: `Perubahan profil author "${payload.name}" (${payload.email}) telah disimpan.`,
        });
        return { ok: true };
      }

      const newAuthor = {
        id: Date.now(),
        ...payload,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const res = await createAuthorRecord(authors, newAuthor);
      if (!res.ok) {
        return { ok: false, message: res.error };
      }
      setAuthors(res.data);
      setFeedback({
        pathname,
        type: 'success',
        title: 'Author Berhasil Ditambahkan',
        message: `Author "${newAuthor.name}" (${newAuthor.email}) berhasil ditambahkan ke daftar.`,
      });
      return { ok: true };
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteDialog.item || !deleteDialog.type) return;
    setIsDeleting(true);
    try {
      if (deleteDialog.type === 'genre') {
        const targetName = deleteDialog.item.name;
        const res = await deleteGenreRecord(genres, deleteDialog.item.id);
        if (!res.ok) {
          setFeedback({
            pathname,
            type: 'error',
            title: 'Gagal Menghapus Genre',
            message: res.error,
          });
        } else {
          setGenres(res.data);
          setFeedback({
            pathname,
            type: 'success',
            title: 'Genre Berhasil Dihapus',
            message: `Genre "${targetName}" telah dihapus secara permanen dari daftar.`,
          });
        }
      } else if (deleteDialog.type === 'author') {
        const targetName = deleteDialog.item.name;
        const res = await deleteAuthorRecord(authors, deleteDialog.item.id);
        if (!res.ok) {
          setFeedback({
            pathname,
            type: 'error',
            title: 'Gagal Menghapus Author',
            message: res.error,
          });
        } else {
          setAuthors(res.data);
          setFeedback({
            pathname,
            type: 'success',
            title: 'Author Berhasil Dihapus',
            message: `Author "${targetName}" telah dihapus secara permanen dari daftar.`,
          });
        }
      }
    } finally {
      setIsDeleting(false);
      setDeleteDialog({ isOpen: false, type: null, item: null });
    }
  };

  const handleResetGenres = async () => {
    setIsLoading(true);
    const res = await resetGenresToSeed();
    setIsLoading(false);
    if (res.ok) {
      setGenres(res.data);
      setFeedback({
        pathname,
        type: 'success',
        title: 'Data Genre Dipulihkan',
        message: 'Daftar genre telah dikembalikan ke dataset awal BookSales.',
      });
    } else {
      setFeedback({
        pathname,
        type: 'error',
        title: 'Gagal Memulihkan Data',
        message: res.error,
      });
    }
  };

  const handleResetAuthors = async () => {
    setIsLoading(true);
    const res = await resetAuthorsToSeed();
    setIsLoading(false);
    if (res.ok) {
      setAuthors(res.data);
      setFeedback({
        pathname,
        type: 'success',
        title: 'Data Author Dipulihkan',
        message: 'Daftar author telah dikembalikan ke dataset awal BookSales.',
      });
    } else {
      setFeedback({
        pathname,
        type: 'error',
        title: 'Gagal Memulihkan Data',
        message: res.error,
      });
    }
  };

  return (
    <div className="admin-shell d-flex bg-obsidian text-white">
      <ScrollToTop />

      <AdminSidebar
        genreCount={genres.length}
        authorCount={authors.length}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="admin-content-area flex-grow-1 d-flex flex-column min-w-0">
        <AdminHeader
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenCreateGenre={() => setGenreModal({ isOpen: true, editingGenre: null })}
          onOpenCreateAuthor={() => setAuthorModal({ isOpen: true, editingAuthor: null })}
        />

        <main className="flex-grow-1 p-3 p-md-4">
          <div className="container-fluid px-0" style={{ maxWidth: '1320px' }}>
            <FeedbackAlert feedback={activeFeedback} onDismiss={() => setFeedback(null)} />

            <Outlet
              context={{
                genres,
                authors,
                isLoading,
                onOpenCreateGenre: () => setGenreModal({ isOpen: true, editingGenre: null }),
                onOpenEditGenre: (genre) => setGenreModal({ isOpen: true, editingGenre: genre }),
                onRequestDeleteGenre: (genre) =>
                  setDeleteDialog({ isOpen: true, type: 'genre', item: genre }),
                onResetGenres: handleResetGenres,
                onOpenCreateAuthor: () => setAuthorModal({ isOpen: true, editingAuthor: null }),
                onOpenEditAuthor: (author) =>
                  setAuthorModal({ isOpen: true, editingAuthor: author }),
                onRequestDeleteAuthor: (author) =>
                  setDeleteDialog({ isOpen: true, type: 'author', item: author }),
                onResetAuthors: handleResetAuthors,
              }}
            />
          </div>
        </main>

        <footer className="lumina-footer px-3 px-md-4 py-3 mt-auto">
          <div
            className="container-fluid px-0 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 text-secondary small"
            style={{ maxWidth: '1320px' }}
          >
            <div>
              &copy; {new Date().getFullYear()} <strong>BookSales Admin</strong> &bull; Riez Rafa Roro (0110224034)
            </div>
            <div className="text-cyan">
              Tugas React JS Lanjutan #2 &bull; CRUD Genre &amp; Author
            </div>
          </div>
        </footer>
      </div>

      {genreModal.isOpen && (
        <GenreFormModal
          key={genreModal.editingGenre ? `edit-genre-${genreModal.editingGenre.id}` : 'create-genre'}
          isOpen={genreModal.isOpen}
          editingGenre={genreModal.editingGenre}
          existingGenres={genres}
          isSubmitting={isSubmitting}
          onClose={() => setGenreModal({ isOpen: false, editingGenre: null })}
          onSaveGenre={handleSaveGenre}
        />
      )}

      {authorModal.isOpen && (
        <AuthorFormModal
          key={
            authorModal.editingAuthor
              ? `edit-author-${authorModal.editingAuthor.id}`
              : 'create-author'
          }
          isOpen={authorModal.isOpen}
          editingAuthor={authorModal.editingAuthor}
          existingAuthors={authors}
          isSubmitting={isSubmitting}
          onClose={() => setAuthorModal({ isOpen: false, editingAuthor: null })}
          onSaveAuthor={handleSaveAuthor}
        />
      )}

      <ConfirmDeleteModal
        isOpen={deleteDialog.isOpen}
        entityLabel={deleteDialog.type === 'genre' ? 'Genre' : 'Author'}
        itemTitle={deleteDialog.item?.name || ''}
        itemSubtitle={
          deleteDialog.type === 'genre'
            ? `Slug: ${deleteDialog.item?.slug || ''} • ${deleteDialog.item?.bookCount ?? 0} Buku`
            : `${deleteDialog.item?.email || ''} • ${deleteDialog.item?.specialty || ''}`
        }
        isDeleting={isDeleting}
        onCancel={() => setDeleteDialog({ isOpen: false, type: null, item: null })}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
