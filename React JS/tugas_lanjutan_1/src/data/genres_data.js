/**
 * Dataset awal Genre untuk BookSales Admin Dashboard.
 * Diselaraskan dengan kategori katalog pada project BookSales sebelumnya.
 */
const genresData = [
  {
    id: 1,
    name: 'Web Development',
    slug: 'web-development',
    description:
      'Buku dan referensi pengembangan aplikasi web modern, HTML5, CSS3, JavaScript, serta arsitektur frontend-backend.',
    bookCount: 14,
    status: 'Aktif',
    createdAt: '2026-10-15',
  },
  {
    id: 2,
    name: 'Frontend Framework',
    slug: 'frontend-framework',
    description:
      'Eksplorasi framework antarmuka deklaratif seperti React, Vue, Next.js, pengelolaan state, dan pola komponen reusable.',
    bookCount: 11,
    status: 'Aktif',
    createdAt: '2026-10-16',
  },
  {
    id: 3,
    name: 'Backend Development',
    slug: 'backend-development',
    description:
      'Perancangan RESTful API, layanan mikro, autentikasi, keamanan server, dan integrasi database dengan Node.js atau Laravel.',
    bookCount: 9,
    status: 'Aktif',
    createdAt: '2026-10-18',
  },
  {
    id: 4,
    name: 'Design & UX',
    slug: 'design-ux',
    description:
      'Prinsip desain antarmuka modern, sistem desain, dark glassmorphism, tipografi digital, serta riset pengalaman pengguna.',
    bookCount: 7,
    status: 'Aktif',
    createdAt: '2026-10-20',
  },
  {
    id: 5,
    name: 'Database & Cloud',
    slug: 'database-cloud',
    description:
      'Pemodelan basis data relasional maupun NoSQL, optimasi query, kontainerisasi Docker, dan infrastruktur cloud native.',
    bookCount: 8,
    status: 'Aktif',
    createdAt: '2026-10-22',
  },
  {
    id: 6,
    name: 'Data Science & AI',
    slug: 'data-science-ai',
    description:
      'Analisis data eksploratif menggunakan Python, visualisasi statistik, machine learning praktis, dan rekayasa kecerdasan buatan.',
    bookCount: 6,
    status: 'Aktif',
    createdAt: '2026-10-25',
  },
];

export default genresData;
