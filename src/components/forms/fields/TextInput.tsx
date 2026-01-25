import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

export interface TextInputProps<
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
  /** Input type (for extending) */
  type?: 'text' | 'email';
}

export function TextInput<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  placeholder,
  disabled,
  autoFocus,
  className,
  type = 'text',
}: TextInputProps<TFieldValues>) {
  return (
    <input
      {...field}
      type={type}
      placeholder={placeholder}
      disabled={disabled}
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus={autoFocus}
      className={`input w-full ${hasError ? 'input-error' : ''} ${className ?? ''}`}
      aria-invalid={hasError}
    />
  );
}
