import { useCallback } from 'react';
import {
  useForm,
  FormProvider as RHFFormProvider,
  useWatch,
  type FieldValues,
  type Path,
} from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { FormContext } from './context';
import {
  TextInput,
  EmailInput,
  PasswordInput,
  Textarea,
  Select,
  Checkbox,
  RadioGroup,
  FileUpload,
} from './fields';
import { FormField } from './FormField';

import type {
  FormBuilderProps,
  FieldConfig,
  SelectFieldConfig,
  RadioFieldConfig,
  TextareaFieldConfig,
  FileFieldConfig,
  FormContextValue,
  ValidationMode,
} from './types';

// ============================================================================
// Form Builder Component
// ============================================================================

export const FormBuilder = <TFieldValues extends FieldValues>({
  schema,
  fields,
  onSubmit,
  defaultValues,
  submitLabel = 'Submit',
  isLoading = false,
  className,
  id,
  // Validation config
  mode = 'onTouched',
  reValidateMode = 'onChange',
  criteriaMode = 'firstError',
  shouldFocusError = true,
  delayError,
}: FormBuilderProps<TFieldValues>) => {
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
    mode: mode as ValidationMode,
    isSubmitting: form.formState.isSubmitting,
  };

  return (
    <FormContext.Provider value={contextValue as FormContextValue}>
      <RHFFormProvider {...form}>
        <form
          id={id}
          className={`flex flex-col gap-2 ${className ?? ''}`}
          onSubmit={form.handleSubmit(handleSubmit)}
          noValidate
        >
          <FormBuilderFields fields={fields} />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full"
            >
              {isLoading && (
                <span className="loading loading-spinner loading-sm" />
              )}
              {submitLabel}
            </button>
          </div>
        </form>
      </RHFFormProvider>
    </FormContext.Provider>
  );
};

// ============================================================================
// Field Renderer (separated to handle conditional fields)
// ============================================================================

interface FormBuilderFieldsProps<TFieldValues extends FieldValues> {
  fields: FieldConfig<TFieldValues>[];
}

function FormBuilderFields<TFieldValues extends FieldValues>({
  fields,
}: FormBuilderFieldsProps<TFieldValues>) {
  // Watch all form values for conditional rendering
  const formValues = useWatch<TFieldValues>();

  return (
    <>
      {fields.map((fieldConfig) => {
        // Check conditional rendering
        if (
          fieldConfig.showWhen &&
          !fieldConfig.showWhen(formValues as TFieldValues)
        ) {
          return null;
        }

        return <RenderField key={fieldConfig.name} config={fieldConfig} />;
      })}
    </>
  );
}

// ============================================================================
// Individual Field Renderer
// ============================================================================

interface RenderFieldProps<TFieldValues extends FieldValues> {
  config: FieldConfig<TFieldValues>;
}

function RenderField<TFieldValues extends FieldValues>({
  config,
}: RenderFieldProps<TFieldValues>) {
  const {
    name,
    type,
    label,
    placeholder,
    helperText,
    validation,
    validateOn,
    disabled,
    autoFocus,
    className,
  } = config;

  // Determine if field is required (for UI indicator)
  const isRequired = !!validation?.required;

  // Render the appropriate field component based on type
  const renderFieldInput = () => {
    switch (type) {
      case 'text':
        return (
          <TextInput
            placeholder={placeholder}
            disabled={disabled}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={autoFocus}
          />
        );

      case 'email':
        return (
          <EmailInput
            placeholder={placeholder}
            disabled={disabled}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={autoFocus}
          />
        );

      case 'password':
        return (
          <PasswordInput
            placeholder={placeholder}
            disabled={disabled}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={autoFocus}
          />
        );

      case 'textarea': {
        const textareaConfig = config as TextareaFieldConfig<TFieldValues>;
        return (
          <Textarea
            placeholder={placeholder}
            disabled={disabled}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={autoFocus}
            rows={textareaConfig.rows}
            autoResize={textareaConfig.autoResize}
          />
        );
      }

      case 'select': {
        const selectConfig = config as SelectFieldConfig<TFieldValues>;
        return (
          <Select
            options={selectConfig.options}
            placeholder={placeholder}
            disabled={disabled}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={autoFocus}
          />
        );
      }

      case 'checkbox':
        return <Checkbox label={label} disabled={disabled} />;

      case 'radio': {
        const radioConfig = config as RadioFieldConfig<TFieldValues>;
        return (
          <RadioGroup
            options={radioConfig.options}
            direction={radioConfig.direction}
            disabled={disabled}
          />
        );
      }

      case 'file': {
        const fileConfig = config as FileFieldConfig<TFieldValues>;
        return (
          <FileUpload
            accept={fileConfig.accept}
            multiple={fileConfig.multiple}
            disabled={disabled}
          />
        );
      }

      default:
        return null;
    }
  };

  // Checkbox has its own label handling
  const fieldLabel = type === 'checkbox' ? undefined : label;

  return (
    <FormField<TFieldValues>
      name={name as Path<TFieldValues>}
      label={fieldLabel}
      helperText={helperText}
      required={isRequired}
      validateOn={validateOn}
      className={className}
    >
      {renderFieldInput()}
    </FormField>
  );
}
