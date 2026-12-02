import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import FeedbackAlert from '../components/FeedbackAlert';
import GenreFormModal from '../components/GenreFormModal';
import AuthorFormModal from '../components/AuthorFormModal';
import ScrollToTop from '../components/ScrollToTop';
import initialGenres from '../data/genres_data';
import initialAuthors from '../data/authors_data';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage_helper';

/**
 * Layout utama Admin Dashboard BookSales.
 * Mengelola state master data Genre dan Author beserta persistensi localStorage
 * dan menyediakan modal create serta feedback global untuk seluruh halaman anak.
 */
export default function AdminLayout() {
  const [genres, setGenres] = useState(() =>
    loadFromStorage(STORAGE_KEYS.GENRES, initialGenres)
  );
  const [authors, setAuthors] = useState(() =>
    loadFromStorage(STORAGE_KEYS.AUTHORS, initialAuthors)
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGenreModalOpen, setIsGenreModalOpen] = useState(false);
  const [isAuthorModalOpen, setIsAuthorModalOpen] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const { pathname } = useLocation();
  const activeFeedback = feedback && feedback.pathname === pathname ? feedback : null;

  const handleCreateGenre = (newGenre) => {
    const duplicate = genres.some(
      (item) =>
        item.name.trim().toLowerCase() === newGenre.name.toLowerCase() ||
        item.slug.trim().toLowerCase() === newGenre.slug.toLowerCase()
    );

    if (duplicate) {
      const errorMsg = `Genre "${newGenre.name}" atau slug "${newGenre.slug}" sudah terdaftar.`;
      setFeedback({
        pathname,
        type: 'error',
        title: 'Gagal Menambahkan Genre',
        message: errorMsg,
      });
      return { ok: false, message: errorMsg };
    }

    const updatedGenres = [newGenre, ...genres];
    const storageResult = saveToStorage(STORAGE_KEYS.GENRES, updatedGenres);
    if (!storageResult.ok) {
      setFeedback({
        pathname,
        type: 'error',
        title: 'Gagal Menyimpan Genre',
        message: storageResult.error,
      });
      return { ok: false, message: storageResult.error };
    }

    setGenres(updatedGenres);
    setFeedback({
      pathname,
      type: 'success',
      title: 'Genre Berhasil Ditambahkan',
      message: `Genre "${newGenre.name}" (${newGenre.slug}) berhasil ditambahkan ke daftar.`,
    });
    return { ok: true };
  };

  const handleCreateAuthor = (newAuthor) => {
    const duplicate = authors.some(
      (item) => item.email.trim().toLowerCase() === newAuthor.email.toLowerCase()
    );

    if (duplicate) {
      const errorMsg = `Author dengan email "${newAuthor.email}" sudah terdaftar.`;
      setFeedback({
        pathname,
        type: 'error',
        title: 'Gagal Menambahkan Author',
        message: errorMsg,
      });
      return { ok: false, message: errorMsg };
    }

    const updatedAuthors = [newAuthor, ...authors];
    const storageResult = saveToStorage(STORAGE_KEYS.AUTHORS, updatedAuthors);
    if (!storageResult.ok) {
      setFeedback({
        pathname,
        type: 'error',
        title: 'Gagal Menyimpan Author',
        message: storageResult.error,
      });
      return { ok: false, message: storageResult.error };
    }

    setAuthors(updatedAuthors);
    setFeedback({
      pathname,
      type: 'success',
      title: 'Author Berhasil Ditambahkan',
      message: `Author "${newAuthor.name}" (${newAuthor.email}) berhasil ditambahkan ke daftar.`,
    });
    return { ok: true };
  };

  return (
    <div className="admin-shell d-flex bg-obsidian text-white">
      <ScrollToTop />

      {/* Sidebar Navigasi */}
      <AdminSidebar
        genreCount={genres.length}
        authorCount={authors.length}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Area Konten Utama */}
      <div className="admin-content-area flex-grow-1 d-flex flex-column min-w-0">
        <AdminHeader
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenGenreModal={() => setIsGenreModalOpen(true)}
          onOpenAuthorModal={() => setIsAuthorModalOpen(true)}
        />

        <main className="flex-grow-1 p-3 p-md-4">
          <div className="container-fluid px-0" style={{ maxWidth: '1320px' }}>
            <FeedbackAlert feedback={activeFeedback} onDismiss={() => setFeedback(null)} />

            <Outlet
              context={{
                genres,
                authors,
                onOpenGenreModal: () => setIsGenreModalOpen(true),
                onOpenAuthorModal: () => setIsAuthorModalOpen(true),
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
              Tugas React JS Lanjutan #1 &bull; Read &amp; Create Genre &amp; Author
            </div>
          </div>
        </footer>
      </div>

      {/* Modal Tambah Genre */}
      <GenreFormModal
        isOpen={isGenreModalOpen}
        onClose={() => setIsGenreModalOpen(false)}
        existingGenres={genres}
        onCreateGenre={handleCreateGenre}
      />

      {/* Modal Tambah Author */}
      <AuthorFormModal
        isOpen={isAuthorModalOpen}
        onClose={() => setIsAuthorModalOpen(false)}
        existingAuthors={authors}
        onCreateAuthor={handleCreateAuthor}
      />
    </div>
  );
}
