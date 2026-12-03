import { evaluatePasswordStrength } from '../utils/validation';

export default function PasswordStrength({ password }) {
  const { score, label, level, hint } = evaluatePasswordStrength(password);

  return (
    <div className="password-strength" aria-live="polite">
      <div className="password-strength__header">
        <span className="password-strength__title">Kekuatan Password</span>
        <span className={`password-strength__badge password-strength__badge--${level}`}>
          {label}
        </span>
      </div>

      <div className="password-strength__bars" role="presentation">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={`password-strength__bar ${
              score >= segment ? `password-strength__bar--${level}` : ''
            }`}
          />
        ))}
      </div>

      <p className="password-strength__hint">{hint}</p>
    </div>
  );
}
