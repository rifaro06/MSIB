import { Routes, Route } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import DashboardOverview from './pages/DashboardOverview';
import GenresPage from './pages/GenresPage';
import AuthorsPage from './pages/AuthorsPage';
import NotFound from './pages/NotFound';

/**
 * Komponen Utama App untuk BookSales Admin Dashboard (Tugas Lanjutan #1).
 * Mendefinisikan rute Admin Dashboard, Manajemen Genre, dan Manajemen Author.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="genres" element={<GenresPage />} />
        <Route path="authors" element={<AuthorsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
