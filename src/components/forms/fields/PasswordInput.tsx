import { useState } from 'react';
import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

export interface PasswordInputProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Field props from FormField */
  field?: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Disable the input */
  disabled?: boolean;
  /** Auto-focus this input */
  autoFocus?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Hide the show/hide toggle */
  hideToggle?: boolean;
}

export function PasswordInput<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  placeholder = '••••••••',
  disabled,
  autoFocus,
  className,
  hideToggle = false,
}: PasswordInputProps<TFieldValues>) {
  const [showPassword, setShowPassword] = useState(false);

  const toggleVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="relative">
      <input
        {...field}
        type={showPassword ? 'text' : 'password'}
        placeholder={placeholder}
        disabled={disabled}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        autoComplete="current-password"
        className={`input w-full pr-12 ${hasError ? 'input-error' : ''} ${className ?? ''}`}
        aria-invalid={hasError}
      />
      {!hideToggle && (
        <button
          type="button"
          onClick={toggleVisibility}
          disabled={disabled}
          className="text-base-content/60 hover:text-base-content absolute top-1/2 right-3 -translate-y-1/2 transition-colors disabled:opacity-50"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <EyeOffIcon className="h-5 w-5" />
          ) : (
            <EyeIcon className="h-5 w-5" />
          )}
        </button>
      )}
    </div>
  );
}

// ============================================================================
// Icons (inline to avoid external dependency)
// ============================================================================

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}
