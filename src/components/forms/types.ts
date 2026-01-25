import type { ReactNode } from 'react';
import type {
  FieldValues,
  Path,
  UseFormReturn,
  RegisterOptions,
} from 'react-hook-form';

import type { ZodType } from 'zod';

// ============================================================================
// Validation Types
// ============================================================================

export type ValidationMode =
  | 'onSubmit'
  | 'onBlur'
  | 'onChange'
  | 'onTouched'
  | 'all';

export type FieldValidationTrigger = 'blur' | 'change' | 'submit';

export interface FormConfig {
  /** When to validate (default: 'onSubmit') */
  mode?: ValidationMode;
  /** When to re-validate after error (default: 'onChange') */
  reValidateMode?: Exclude<ValidationMode, 'onTouched' | 'all'>;
  /** Show first error or all errors */
  criteriaMode?: 'firstError' | 'all';
  /** Auto-focus first error field */
  shouldFocusError?: boolean;
  /** Delay before showing error (ms) */
  delayError?: number;
}

export interface FieldValidation {
  /** true or custom message */
  required?: string | boolean;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  min?: { value: number; message: string };
  max?: { value: number; message: string };
  pattern?: { value: RegExp; message: string };
  validate?: RegisterOptions['validate'];
}

// ============================================================================
// Field Types
// ============================================================================

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'file';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface BaseFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Field name - must match schema key */
  name: Path<TFieldValues>;
  /** Field type */
  type: FieldType;
  /** Label text */
  label: string;
  /** Placeholder text */
  placeholder?: string;
  /** Helper text below field */
  helperText?: string;
  /** Field-level validation rules (merged with schema) */
  validation?: FieldValidation;
  /** Override form-level validation trigger */
  validateOn?: FieldValidationTrigger;
  /** Disable the field */
  disabled?: boolean;
  /** Auto-focus this field */
  autoFocus?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Conditional rendering based on form values */
  showWhen?: (values: TFieldValues) => boolean;
}

export interface TextFieldConfig<TFieldValues extends FieldValues = FieldValues>
  extends BaseFieldConfig<TFieldValues> {
  type: 'text';
}

export interface EmailFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'email';
}

export interface PasswordFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'password';
}

export interface TextareaFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'textarea';
  /** Number of visible rows */
  rows?: number;
  /** Enable auto-resize */
  autoResize?: boolean;
}

export interface SelectFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'select';
  /** Options for the select */
  options: SelectOption[];
}

export interface CheckboxFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'checkbox';
}

export interface RadioFieldConfig<
  TFieldValues extends FieldValues = FieldValues,
> extends BaseFieldConfig<TFieldValues> {
  type: 'radio';
  /** Options for the radio group */
  options: SelectOption[];
  /** Layout direction */
  direction?: 'horizontal' | 'vertical';
}

export interface FileFieldConfig<TFieldValues extends FieldValues = FieldValues>
  extends BaseFieldConfig<TFieldValues> {
  type: 'file';
  /** Accepted file types (e.g., "image/*,.pdf") */
  accept?: string;
  /** Allow multiple files */
  multiple?: boolean;
}

export type FieldConfig<TFieldValues extends FieldValues = FieldValues> =
  | TextFieldConfig<TFieldValues>
  | EmailFieldConfig<TFieldValues>
  | PasswordFieldConfig<TFieldValues>
  | TextareaFieldConfig<TFieldValues>
  | SelectFieldConfig<TFieldValues>
  | CheckboxFieldConfig<TFieldValues>
  | RadioFieldConfig<TFieldValues>
  | FileFieldConfig<TFieldValues>;

// ============================================================================
// Form Provider Types
// ============================================================================

export interface FormProviderProps<TFieldValues extends FieldValues>
  extends FormConfig {
  /** Zod schema for validation */
  schema: ZodType<TFieldValues>;
  /** Form submission handler */
  onSubmit: (data: TFieldValues) => void | Promise<void>;
  /** Initial/default values */
  defaultValues?: Partial<TFieldValues>;
  /** Form children */
  children: ReactNode;
  /** Additional form className */
  className?: string;
  /** Form ID */
  id?: string;
}

// ============================================================================
// Form Field Types
// ============================================================================

export interface FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Field name - must match schema key */
  name: Path<TFieldValues>;
  /** Label text */
  label?: string;
  /** Helper text below field */
  helperText?: string;
  /** Mark as required (shows indicator) */
  required?: boolean;
  /** Override form-level validation trigger */
  validateOn?: FieldValidationTrigger;
  /** Additional wrapper className */
  className?: string;
  /** Field children (input component) */
  children: ReactNode;
}

// ============================================================================
// Form Builder Types
// ============================================================================

export type SubmitPosition = 'left' | 'center' | 'right' | 'full';

export interface FormBuilderProps<TFieldValues extends FieldValues>
  extends FormConfig {
  /** Zod schema for validation */
  schema: ZodType<TFieldValues>;
  /** Field configurations */
  fields: FieldConfig<TFieldValues>[];
  /** Form submission handler */
  onSubmit: (data: TFieldValues) => void | Promise<void>;
  /** Initial/default values */
  defaultValues?: Partial<TFieldValues>;
  /** Submit button label */
  submitLabel?: string;
  /** Submit button position */
  submitPosition?: SubmitPosition;
  /** Show reset button */
  showReset?: boolean;
  /** Reset button label */
  resetLabel?: string;
  /** Loading state */
  isLoading?: boolean;
  /** Additional form className */
  className?: string;
  /** Form ID */
  id?: string;
}

// ============================================================================
// Form Context Types
// ============================================================================

export interface FormContextValue<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** React Hook Form methods */
  form: UseFormReturn<TFieldValues>;
  /** Form-level validation mode */
  mode: ValidationMode;
  /** Whether form is submitting */
  isSubmitting: boolean;
}
