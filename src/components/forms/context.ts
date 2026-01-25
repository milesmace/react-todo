import { createContext, useContext } from 'react';
import type { FieldValues } from 'react-hook-form';

import type { FormContextValue } from './types';

// ============================================================================
// Form Context (shared between FormProvider and FormBuilder)
// ============================================================================

export const FormContext = createContext<FormContextValue | null>(null);

export function useFormContext<
  TFieldValues extends FieldValues = FieldValues,
>(): FormContextValue<TFieldValues> {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error(
      'useFormContext must be used within a FormProvider or FormBuilder',
    );
  }
  return context as FormContextValue<TFieldValues>;
}
