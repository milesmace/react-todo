import {
  loginSchema,
  type LoginFormData,
  type FieldConfig,
} from '@/components/forms';

// ============================================================================
// Login Form Schema
// ============================================================================

export { loginSchema };
export type { LoginFormData };

// ============================================================================
// Login Form Default Values
// ============================================================================

export const LOGIN_DEFAULT_VALUES: LoginFormData = {
  email: '',
  password: '',
};

// ============================================================================
// Login Form Field Configuration
// ============================================================================

export const LOGIN_FIELDS: FieldConfig<LoginFormData>[] = [
  {
    name: 'email',
    type: 'email',
    label: 'Email Address',
    placeholder: 'you@example.com',
    validateOn: 'blur',
    validation: {
      required: 'Email is required',
    },
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    placeholder: '••••••••',
    validation: {
      required: 'Password is required',
    },
  },
];
