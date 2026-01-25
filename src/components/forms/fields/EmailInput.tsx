import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

export interface EmailInputProps<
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
}

export function EmailInput<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  placeholder = 'email@example.com',
  disabled,
  autoFocus,
  className,
}: EmailInputProps<TFieldValues>) {
  return (
    <input
      {...field}
      type="email"
      placeholder={placeholder}
      disabled={disabled}
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus={autoFocus}
      autoComplete="email"
      className={`input w-full ${hasError ? 'input-error' : ''} ${className ?? ''}`}
      aria-invalid={hasError}
    />
  );
}
