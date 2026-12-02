import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import DataTableCard from '../components/DataTableCard';
import StatCard from '../components/StatCard';
import { getAuthorInitials } from '../utils/validation_helper';

/**
 * Halaman Manajemen Author (Read, Create, Update, Delete).
 */
export default function AuthorsPage() {
  const {
    authors,
    isLoading,
    onOpenCreateAuthor,
    onOpenEditAuthor,
    onRequestDeleteAuthor,
    onResetAuthors,
  } = useOutletContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('Semua');

  const countries = useMemo(() => {
    const list = ['Semua'];
    authors.forEach((a) => {
      if (a.country && !list.includes(a.country)) {
        list.push(a.country);
      }
    });
    return list;
  }, [authors]);

  const totalPublished = useMemo(
    () => authors.reduce((acc, item) => acc + Number(item.publishedBooks || 0), 0),
    [authors]
  );

  const filteredAuthors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return authors.filter((author) => {
      const matchesCountry = countryFilter === 'Semua' || author.country === countryFilter;
      const matchesSearch =
        !q ||
        author.name.toLowerCase().includes(q) ||
        author.email.toLowerCase().includes(q) ||
        author.specialty.toLowerCase().includes(q) ||
        author.bio.toLowerCase().includes(q);
      return matchesCountry && matchesSearch;
    });
  }, [authors, searchQuery, countryFilter]);

  return (
    <div className="d-flex flex-column gap-4">
      <section className="row g-3">
        <div className="col-12 col-md-4">
          <StatCard
            label="Total Author"
            value={isLoading ? '...' : authors.length}
            subtitle="Penulis terdaftar pada platform"
            icon="bi-people-fill"
            accent="cyan"
          />
        </div>
        <div className="col-12 col-md-4">
          <StatCard
            label="Total Karya Terbit"
            value={isLoading ? '...' : totalPublished}
            subtitle="Akumulasi buku yang diterbitkan"
            icon="bi-journal-check"
            accent="violet"
          />
        </div>
        <div className="col-12 col-md-4">
          <StatCard
            label="Cakupan Negara"
            value={isLoading ? '...' : Math.max(countries.length - 1, 0)}
            subtitle="Asal penulis aktif"
            icon="bi-globe2"
            accent="emerald"
          />
        </div>
      </section>

      <DataTableCard
        title="Daftar Author / Penulis"
        subtitle="Kelola profil penulis lengkap dengan tombol Edit dan Hapus pada setiap baris."
        totalCount={authors.length}
        filteredCount={filteredAuthors.length}
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Cari nama author, email, keahlian, atau bio..."
        isLoading={isLoading}
        emptyTitle={authors.length === 0 ? 'Daftar Author Kosong' : 'Data Tidak Ditemukan'}
        emptyMessage={
          authors.length === 0
            ? 'Belum ada data author tersimpan. Tambahkan author baru atau pulihkan dataset awal.'
            : 'Tidak ada author yang cocok dengan filter atau kata kunci pencarian.'
        }
        emptyActionSlot={
          <>
            <button
              type="button"
              className="btn btn-sm btn-primary-gradient px-3 py-2"
              onClick={onOpenCreateAuthor}
            >
              <i className="bi bi-person-plus-fill me-1"></i> Tambah Author Baru
            </button>
            {authors.length === 0 && (
              <button
                type="button"
                className="btn btn-sm btn-glass px-3 py-2"
                onClick={onResetAuthors}
              >
                <i className="bi bi-arrow-counterclockwise me-1"></i> Pulihkan Data Awal
              </button>
            )}
          </>
        }
        filterSlot={
          <>
            {countries.map((country) => (
              <button
                key={country}
                type="button"
                className={`btn btn-sm ${
                  countryFilter === country ? 'btn-primary-gradient' : 'btn-glass'
                }`}
                onClick={() => setCountryFilter(country)}
              >
                {country}
              </button>
            ))}
          </>
        }
        actionSlot={
          <button
            type="button"
            className="btn btn-primary-gradient px-3 py-2 d-inline-flex align-items-center gap-2"
            onClick={onOpenCreateAuthor}
          >
            <i className="bi bi-person-plus-fill"></i>
            <span>Tambah Author Baru</span>
          </button>
        }
      >
        <table className="table lumina-table table-hover align-middle">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>No</th>
              <th style={{ minWidth: '170px' }}>Author</th>
              <th style={{ minWidth: '130px' }}>Keahlian</th>
              <th>Negara</th>
              <th style={{ minWidth: '150px' }}>Biografi</th>
              <th className="text-center">Buku</th>
              <th className="text-end" style={{ minWidth: '142px' }}>
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAuthors.map((author, index) => (
              <tr key={author.id}>
                <td className="text-secondary fw-semibold">{index + 1}</td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <span className="author-avatar">{getAuthorInitials(author.name)}</span>
                    <div className="min-w-0">
                      <div className="fw-bold text-white">{author.name}</div>
                      <div className="text-cyan small text-break-anywhere">{author.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="text-light small fw-medium">{author.specialty}</span>
                </td>
                <td>
                  <span className="badge rounded-pill bg-dark border border-secondary border-opacity-25 text-light px-3 py-2">
                    {author.country}
                  </span>
                </td>
                <td>
                  <p className="text-secondary small mb-0 line-clamp-2" title={author.bio}>
                    {author.bio}
                  </p>
                </td>
                <td className="text-center">
                  <span className="badge rounded-pill bg-primary bg-opacity-20 text-cyan border border-info border-opacity-25 px-3 py-2">
                    {author.publishedBooks} Buku
                  </span>
                </td>
                <td className="text-end">
                  <div className="d-inline-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-action-edit d-inline-flex align-items-center gap-1"
                      onClick={() => onOpenEditAuthor(author)}
                      aria-label={`Edit author ${author.name}`}
                    >
                      <i className="bi bi-pencil-square"></i>
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-action-delete d-inline-flex align-items-center gap-1"
                      onClick={() => onRequestDeleteAuthor(author)}
                      aria-label={`Hapus author ${author.name}`}
                    >
                      <i className="bi bi-trash3"></i>
                      <span>Hapus</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableCard>
    </div>
  );
}
