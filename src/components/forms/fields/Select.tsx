import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

import type { SelectOption } from '../types';

export interface SelectProps<TFieldValues extends FieldValues = FieldValues> {
  /** Field props from FormField */
  field?: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError?: boolean;
  /** Options for the select */
  options: SelectOption[];
  /** Placeholder text (first option) */
  placeholder?: string;
  /** Disable the select */
  disabled?: boolean;
  /** Auto-focus this select */
  autoFocus?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function Select<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  options,
  placeholder,
  disabled,
  autoFocus,
  className,
}: SelectProps<TFieldValues>) {
  return (
    <select
      {...field}
      disabled={disabled}
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus={autoFocus}
      className={`select w-full ${hasError ? 'select-error' : ''} ${className ?? ''}`}
      aria-invalid={hasError}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
          disabled={option.disabled}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}
