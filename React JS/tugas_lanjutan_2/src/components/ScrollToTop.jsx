import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Menggulir halaman ke posisi paling atas setiap kali rute berpindah.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}
