import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  useController,
  useFormContext as useRHFFormContext,
  type FieldValues,
  type Path,
  type ControllerRenderProps,
} from 'react-hook-form';

import { useFormContext } from './context';

import type { FormFieldProps } from './types';

// ============================================================================
// Types for field children
// ============================================================================

export interface FieldChildProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Field props from controller */
  field: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError: boolean;
  /** Whether field is disabled */
  disabled?: boolean;
}

// ============================================================================
// Form Field Component
// ============================================================================

export const FormField = <TFieldValues extends FieldValues = FieldValues>({
  name,
  label,
  helperText,
  required,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  validateOn: _validateOn,
  className,
  children,
}: FormFieldProps<TFieldValues>) => {
  const { mode } = useFormContext<TFieldValues>();
  const { control } = useRHFFormContext<TFieldValues>();

  // validateOn is passed through props for future per-field validation mode support
  // Currently the form-level mode is used

  const {
    field,
    fieldState: { error, isTouched },
  } = useController({
    name,
    control,
  });

  const hasError =
    !!error && (isTouched || mode === 'all' || mode === 'onChange');
  const errorMessage = error?.message;

  // Clone children and pass field props
  const renderChildren = (): ReactNode => {
    if (isValidElement(children)) {
      const childProps: FieldChildProps<TFieldValues> = {
        field: field as ControllerRenderProps<TFieldValues, Path<TFieldValues>>,
        hasError,
        disabled: (children as ReactElement<{ disabled?: boolean }>).props
          ?.disabled,
      };

      return cloneElement(
        children as ReactElement<FieldChildProps<TFieldValues>>,
        childProps,
      );
    }
    return children;
  };

  return (
    <fieldset className={`fieldset ${className ?? ''}`}>
      {label && (
        <legend className="fieldset-legend">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </legend>
      )}

      {renderChildren()}

      {helperText && !hasError && (
        <p className="fieldset-label text-base-content/60">{helperText}</p>
      )}

      {hasError && errorMessage && (
        <p className="fieldset-label text-error">{errorMessage}</p>
      )}
    </fieldset>
  );
};
