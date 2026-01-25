import {
  registerSchema,
  type RegisterFormData,
  type FieldConfig,
} from '@/components/forms';

// ============================================================================
// Register Form Schema
// ============================================================================

export { registerSchema };
export type { RegisterFormData };

// ============================================================================
// Register Form Default Values
// ============================================================================

export const REGISTER_DEFAULT_VALUES: RegisterFormData = {
  email: '',
  password: '',
  confirmPassword: '',
  name: '',
  terms: false,
};

// ============================================================================
// Register Form Field Configuration
// ============================================================================

export const REGISTER_FIELDS: FieldConfig<RegisterFormData>[] = [
  {
    name: 'email',
    type: 'email',
    label: 'Email Address',
    placeholder: 'you@example.com',
    validateOn: 'blur',
    helperText: "We'll send a verification link to this email",
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    placeholder: '••••••••',
    validateOn: 'change',
    helperText: 'Min 8 characters, uppercase, lowercase, and number required',
  },
  {
    name: 'confirmPassword',
    type: 'password',
    label: 'Confirm Password',
    placeholder: '••••••••',
    validateOn: 'blur',
  },
  {
    name: 'name',
    type: 'text',
    label: 'Full Name',
    placeholder: 'John Doe',
  },
  {
    name: 'terms',
    type: 'checkbox',
    label: 'I agree to the Terms of Service and Privacy Policy',
  },
];
