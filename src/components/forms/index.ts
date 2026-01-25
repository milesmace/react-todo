// Core components
export { FormProvider } from './FormProvider';
export { useFormContext } from './context';
export { FormField, type FieldChildProps } from './FormField';
export { FormBuilder } from './FormBuilder';

// Field components
export {
  TextInput,
  EmailInput,
  PasswordInput,
  Textarea,
  Select,
  Checkbox,
  RadioGroup,
  FileUpload,
  type TextInputProps,
  type EmailInputProps,
  type PasswordInputProps,
  type TextareaProps,
  type SelectProps,
  type CheckboxProps,
  type RadioGroupProps,
  type FileUploadProps,
} from './fields';

// Schemas
export {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  updateProfileSchema,
  verifyEmailSchema,
  type LoginFormData,
  type RegisterFormData,
  type ForgotPasswordFormData,
  type ResetPasswordFormData,
  type ChangePasswordFormData,
  type UpdateProfileFormData,
  type VerifyEmailFormData,
} from './schemas';

// Types
export type {
  // Validation types
  ValidationMode,
  FieldValidationTrigger,
  FormConfig,
  FieldValidation,
  // Field types
  FieldType,
  SelectOption,
  FieldConfig,
  BaseFieldConfig,
  TextFieldConfig,
  EmailFieldConfig,
  PasswordFieldConfig,
  TextareaFieldConfig,
  SelectFieldConfig,
  CheckboxFieldConfig,
  RadioFieldConfig,
  FileFieldConfig,
  // Component props
  FormProviderProps,
  FormFieldProps,
  FormBuilderProps,
  SubmitPosition,
  FormContextValue,
} from './types';
