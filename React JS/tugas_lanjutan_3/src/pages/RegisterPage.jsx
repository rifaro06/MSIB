import RegistrationForm from '../components/RegistrationForm';
import { useRegistration } from '../hooks/useRegistration';

function BookstoreIllustration() {
  return (
    <svg
      className="editorial-panel__illustration"
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="28" y="34" width="122" height="152" rx="4" stroke="#8C7865" strokeWidth="1.4" />
      <rect x="40" y="46" width="98" height="128" rx="2" stroke="#EDE7DC" strokeOpacity="0.35" strokeWidth="1" />
      <line x1="58" y1="74" x2="120" y2="74" stroke="#EDE7DC" strokeOpacity="0.65" strokeWidth="1.5" />
      <line x1="58" y1="90" x2="108" y2="90" stroke="#8C7865" strokeWidth="1.2" />
      <line x1="58" y1="104" x2="114" y2="104" stroke="#EDE7DC" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M168 48 C206 42, 232 52, 232 52 V176 C232 176, 204 166, 168 174 Z" fill="#24221F" stroke="#EDE7DC" strokeOpacity="0.6" strokeWidth="1.3" />
      <path d="M294 48 C256 42, 232 52, 232 52 V176 C232 176, 258 166, 294 174 Z" fill="#1F1D1B" stroke="#EDE7DC" strokeOpacity="0.6" strokeWidth="1.3" />
      <line x1="184" y1="76" x2="218" y2="73" stroke="#8C7865" strokeWidth="1.2" />
      <line x1="184" y1="92" x2="216" y2="89" stroke="#EDE7DC" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="184" y1="108" x2="218" y2="105" stroke="#EDE7DC" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="246" y1="73" x2="280" y2="76" stroke="#8C7865" strokeWidth="1.2" />
      <line x1="246" y1="89" x2="278" y2="92" stroke="#EDE7DC" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="246" y1="105" x2="280" y2="108" stroke="#EDE7DC" strokeOpacity="0.4" strokeWidth="1" />
      <path d="M266 50 V98 L273 91 L280 98 V51" fill="#8C7865" fillOpacity="0.85" />
    </svg>
  );
}

export default function RegisterPage() {
  const {
    values,
    errors,
    isSubmitting,
    registeredUsers,
    submitStatus,
    handleFieldChange,
    handleSubmit,
    handleClearSimulationData,
  } = useRegistration();

  return (
    <main className="register-shell">
      <div className="register-layout">
        <aside className="editorial-panel">
          <div className="editorial-panel__top">
            <div className="brand-mark">
              <span className="brand-mark__emblem" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </span>
              <span className="brand-mark__text">BookSales</span>
            </div>

            <p className="editorial-panel__kicker">EDISI KEANGGOTAAN PEMBACA</p>
            <h1 className="editorial-panel__title">
              Ruang kurasi literatur, catatan bacaan, dan koleksi buku pilihan.
            </h1>
            <p className="editorial-panel__subtitle">
              Daftarkan akun anggota Anda untuk mengakses katalog buku terkurasi, daftar penulis independen, dan riwayat koleksi digital BookSales.
            </p>
          </div>

          <BookstoreIllustration />

          <div className="editorial-panel__footer">
            <div className="editorial-stat">
              <span className="editorial-stat__label">Simulasi Akun Tersimpan</span>
              <span className="editorial-stat__value" data-testid="registered-count">
                {registeredUsers.length} Akun
              </span>
            </div>
            <p className="editorial-panel__note">
              Simulasi penyimpanan frontend menggunakan LocalStorage dengan hash SHA-256 pada kata sandi.
            </p>
          </div>
        </aside>

        <section className="form-panel" aria-labelledby="register-heading">
          <div className="form-panel__inner">
            <header className="form-panel__header">
              <span className="form-panel__eyebrow">BookSales Registration</span>
              <h2 id="register-heading" className="form-panel__title">
                Buat Akun Anggota Baru
              </h2>
              <p className="form-panel__description">
                Lengkapi informasi di bawah ini dengan email dan username unik yang belum terdaftar.
              </p>
            </header>

            <RegistrationForm
              values={values}
              errors={errors}
              isSubmitting={isSubmitting}
              submitStatus={submitStatus}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
            />

            {registeredUsers.length > 0 && (
              <div className="registered-summary" aria-label="Ringkasan akun tersimpan">
                <div className="registered-summary__header">
                  <span>Anggota Terdaftar ({registeredUsers.length})</span>
                  <button
                    type="button"
                    className="registered-summary__reset"
                    onClick={handleClearSimulationData}
                  >
                    Bersihkan Simulasi
                  </button>
                </div>
                <ul className="registered-summary__list">
                  {registeredUsers.slice(-3).reverse().map((user) => (
                    <li key={user.id} className="registered-summary__item">
                      <div>
                        <strong>{user.fullName}</strong>{' '}
                        <span className="registered-summary__username">@{user.username}</span>
                      </div>
                      <span className="registered-summary__email">{user.email}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
