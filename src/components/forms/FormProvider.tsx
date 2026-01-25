import { useCallback } from 'react';
import {
  useForm,
  FormProvider as RHFFormProvider,
  type FieldValues,
} from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { FormContext } from './context';

import type { FormProviderProps, FormContextValue } from './types';

// ============================================================================
// Form Provider Component
// ============================================================================

export const FormProvider = <TFieldValues extends FieldValues>({
  schema,
  onSubmit,
  defaultValues,
  children,
  className,
  id,
  // Validation config
  mode = 'onTouched',
  reValidateMode = 'onChange',
  criteriaMode = 'firstError',
  shouldFocusError = true,
  delayError,
}: FormProviderProps<TFieldValues>) => {
  const form = useForm<TFieldValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    defaultValues: defaultValues as any,
    mode,
    reValidateMode,
    criteriaMode,
    shouldFocusError,
    delayError,
  });

  const handleSubmit = useCallback(
    async (data: TFieldValues) => {
      await onSubmit(data);
    },
    [onSubmit],
  );

  const contextValue: FormContextValue<TFieldValues> = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: form as any,
    mode,
    isSubmitting: form.formState.isSubmitting,
  };

  return (
    <FormContext.Provider value={contextValue as FormContextValue}>
      <RHFFormProvider {...form}>
        <form
          id={id}
          className={className}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onSubmit={form.handleSubmit(handleSubmit as any)}
          noValidate
        >
          {children}
        </form>
      </RHFFormProvider>
    </FormContext.Provider>
  );
};
