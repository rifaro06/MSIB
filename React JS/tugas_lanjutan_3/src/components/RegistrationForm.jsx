import { useState } from 'react';
import FormInput from './FormInput';
import PasswordStrength from './PasswordStrength';

function PasswordToggleButton({ visible, onToggle, label }) {
  return (
    <button
      type="button"
      className="password-toggle"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={visible}
    >
      {visible ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  );
}

export default function RegistrationForm({
  values,
  errors,
  isSubmitting,
  submitStatus,
  onFieldChange,
  onSubmit,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <form className="register-form" onSubmit={onSubmit} noValidate>
      {submitStatus && (
        <div
          className={`feedback-banner feedback-banner--${submitStatus.type}`}
          role={submitStatus.type === 'error' ? 'alert' : 'status'}
        >
          <div className="feedback-banner__icon" aria-hidden="true">
            {submitStatus.type === 'success' ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            )}
          </div>
          <div className="feedback-banner__content">
            <p className="feedback-banner__message">{submitStatus.message}</p>
            {submitStatus.user && (
              <p className="feedback-banner__meta">
                Akun: <strong>{submitStatus.user.fullName}</strong> (@{submitStatus.user.username}
                ) — {submitStatus.user.email}
              </p>
            )}
          </div>
        </div>
      )}

      <FormInput
        id="fullName"
        name="fullName"
        label="Nama Lengkap"
        value={values.fullName}
        placeholder="Masukkan nama lengkap Anda"
        autoComplete="name"
        error={errors.fullName}
        disabled={isSubmitting}
        onChange={onFieldChange}
      />

      <FormInput
        id="email"
        name="email"
        type="email"
        label="Alamat Email"
        value={values.email}
        placeholder="nama@domain.com"
        autoComplete="email"
        error={errors.email}
        disabled={isSubmitting}
        onChange={onFieldChange}
      />

      <FormInput
        id="username"
        name="username"
        label="Username"
        value={values.username}
        placeholder="Minimal 4 karakter tanpa spasi"
        autoComplete="username"
        error={errors.username}
        disabled={isSubmitting}
        onChange={onFieldChange}
        helperText="Digunakan sebagai identitas unik pembaca di katalog BookSales."
      />

      <div className="password-group">
        <FormInput
          id="password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          value={values.password}
          placeholder="Minimal 8 karakter"
          autoComplete="new-password"
          error={errors.password}
          disabled={isSubmitting}
          onChange={onFieldChange}
          rightAction={
            <PasswordToggleButton
              visible={showPassword}
              onToggle={() => setShowPassword((prev) => !prev)}
              label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
            />
          }
        />
        <PasswordStrength password={values.password} />
      </div>

      <FormInput
        id="confirmPassword"
        name="confirmPassword"
        type={showConfirmPassword ? 'text' : 'password'}
        label="Konfirmasi Password"
        value={values.confirmPassword}
        placeholder="Ketik ulang password Anda"
        autoComplete="new-password"
        error={errors.confirmPassword}
        disabled={isSubmitting}
        onChange={onFieldChange}
        rightAction={
          <PasswordToggleButton
            visible={showConfirmPassword}
            onToggle={() => setShowConfirmPassword((prev) => !prev)}
            label={
              showConfirmPassword
                ? 'Sembunyikan konfirmasi password'
                : 'Lihat konfirmasi password'
            }
          />
        }
      />

      <button type="submit" className="submit-button" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <span className="submit-button__spinner" aria-hidden="true" />
            <span>Memproses Pendaftaran...</span>
          </>
        ) : (
          <>
            <span>Daftar Akun BookSales</span>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
