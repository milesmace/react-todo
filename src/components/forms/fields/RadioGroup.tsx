import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

import type { SelectOption } from '../types';

export interface RadioGroupProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Field props from FormField */
  field?: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError?: boolean;
  /** Options for the radio group */
  options: SelectOption[];
  /** Layout direction */
  direction?: 'horizontal' | 'vertical';
  /** Disable all options */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function RadioGroup<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  options,
  direction = 'vertical',
  disabled,
  className,
}: RadioGroupProps<TFieldValues>) {
  const directionClass =
    direction === 'horizontal'
      ? 'flex flex-row flex-wrap gap-4'
      : 'flex flex-col gap-2';

  return (
    <div
      className={`${directionClass} ${className ?? ''}`}
      role="radiogroup"
      aria-invalid={hasError}
    >
      {options.map((option) => {
        const isDisabled = disabled || option.disabled;
        const isChecked = field?.value === option.value;

        return (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-3 ${isDisabled ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            <input
              type="radio"
              name={field?.name}
              value={option.value}
              checked={isChecked}
              onChange={() => field?.onChange(option.value)}
              onBlur={field?.onBlur}
              disabled={isDisabled}
              className={`radio ${hasError ? 'radio-error' : ''}`}
            />
            <span className={`text-sm ${hasError ? 'text-error' : ''}`}>
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
