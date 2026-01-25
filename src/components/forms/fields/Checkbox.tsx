import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

export interface CheckboxProps<TFieldValues extends FieldValues = FieldValues> {
  /** Field props from FormField */
  field?: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError?: boolean;
  /** Checkbox label (displayed inline) */
  label?: string;
  /** Disable the checkbox */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function Checkbox<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  label,
  disabled,
  className,
}: CheckboxProps<TFieldValues>) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${className ?? ''}`}
    >
      <input
        type="checkbox"
        {...field}
        checked={!!field?.value}
        onChange={(e) => field?.onChange(e.target.checked)}
        disabled={disabled}
        className={`checkbox ${hasError ? 'checkbox-error' : ''}`}
        aria-invalid={hasError}
      />
      {label && (
        <span className={`text-sm ${hasError ? 'text-error' : ''}`}>
          {label}
        </span>
      )}
    </label>
  );
}
