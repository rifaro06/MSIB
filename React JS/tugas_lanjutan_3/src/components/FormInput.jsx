export default function FormInput({
  id,
  name,
  label,
  type = 'text',
  value,
  placeholder,
  autoComplete,
  error,
  disabled = false,
  required = true,
  onChange,
  rightAction = null,
  helperText = null,
}) {
  const errorId = error ? `${id}-error` : undefined;
  const helperId = helperText && !error ? `${id}-helper` : undefined;

  return (
    <div className={`form-field ${error ? 'form-field--error' : ''}`}>
      <div className="form-field__label-row">
        <label className="form-field__label" htmlFor={id}>
          {label}
          {required && <span className="form-field__required" aria-hidden="true">*</span>}
        </label>
      </div>

      <div className="form-field__control">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId || helperId}
          className={`form-field__input ${rightAction ? 'form-field__input--with-action' : ''}`}
          onChange={(e) => onChange(name, e.target.value)}
        />
        {rightAction && <div className="form-field__action">{rightAction}</div>}
      </div>

      {error ? (
        <p id={errorId} className="form-field__error" role="alert">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className="form-field__helper">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
