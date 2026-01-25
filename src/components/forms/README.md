# Generic Form Builder

A type-safe, flexible form builder system built with **React Hook Form** and **Zod** validation, styled with **DaisyUI**.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Field Types](#field-types)
- [Validation](#validation)
- [Usage Patterns](#usage-patterns)
  - [Schema-Driven (Recommended)](#schema-driven-recommended)
  - [Composition Approach](#composition-approach)
- [API Reference](#api-reference)
- [Folder Structure for Forms](#folder-structure-for-forms)
- [Pre-built Schemas](#pre-built-schemas)
- [Future Enhancements](#future-enhancements)

---

## Overview

This form builder provides two approaches for building forms:

1. **Schema-Driven (`FormBuilder`)** - Define fields via configuration array. Best for most forms.
2. **Composition (`FormProvider` + `FormField`)** - Build forms with JSX composition. Best for complex, custom layouts.

Both approaches share:

- Zod schema validation
- Configurable validation modes (onSubmit, onBlur, onChange, onTouched)
- Type-safe form data
- DaisyUI styling with error states

---

## Architecture

```
src/components/forms/
├── index.ts                 # Public API exports
├── context.ts               # Shared form context
├── types.ts                 # TypeScript types
├── FormProvider.tsx         # Composition wrapper
├── FormField.tsx            # Field wrapper with error handling
├── FormBuilder.tsx          # Schema-driven form renderer
├── fields/                  # Individual field components
│   ├── TextInput.tsx
│   ├── EmailInput.tsx
│   ├── PasswordInput.tsx    # With show/hide toggle
│   ├── Textarea.tsx         # With auto-resize option
│   ├── Select.tsx
│   ├── Checkbox.tsx
│   ├── RadioGroup.tsx
│   └── FileUpload.tsx
└── schemas/                 # Pre-built Zod schemas
    ├── index.ts
    └── auth.ts              # Login, Register, etc.
```

---

## Installation

Dependencies required (already installed):

```bash
pnpm add react-hook-form zod @hookform/resolvers
```

---

## Quick Start

### 1. Define a Zod Schema

```typescript
// myForm.constants.ts
import { z } from 'zod';
import type { FieldConfig } from '@/components/forms';

export const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const CONTACT_DEFAULT_VALUES: ContactFormData = {
  name: '',
  email: '',
  message: '',
};

export const CONTACT_FIELDS: FieldConfig<ContactFormData>[] = [
  { name: 'name', type: 'text', label: 'Your Name', placeholder: 'John Doe' },
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
  },
  {
    name: 'message',
    type: 'textarea',
    label: 'Message',
    placeholder: 'How can we help?',
  },
];
```

### 2. Use FormBuilder

```tsx
import { FormBuilder } from '@/components/forms';
import {
  contactSchema,
  CONTACT_DEFAULT_VALUES,
  CONTACT_FIELDS,
  type ContactFormData,
} from './myForm.constants';

export const ContactForm = () => {
  const handleSubmit = async (data: ContactFormData) => {
    console.log(data);
  };

  return (
    <FormBuilder<ContactFormData>
      schema={contactSchema}
      fields={CONTACT_FIELDS}
      defaultValues={CONTACT_DEFAULT_VALUES}
      onSubmit={handleSubmit}
      submitLabel="Send Message"
      submitPosition="full"
    />
  );
};
```

---

## Field Types

| Type       | Component       | Features                                  |
| ---------- | --------------- | ----------------------------------------- |
| `text`     | `TextInput`     | Basic text input                          |
| `email`    | `EmailInput`    | Email with autocomplete                   |
| `password` | `PasswordInput` | Show/hide toggle button                   |
| `textarea` | `Textarea`      | Rows config, auto-resize option           |
| `select`   | `Select`        | Options array, placeholder                |
| `checkbox` | `Checkbox`      | Single checkbox with inline label         |
| `radio`    | `RadioGroup`    | Options array, horizontal/vertical layout |
| `file`     | `FileUpload`    | Accept types, multiple files, preview     |

---

## Validation

### Validation Modes

Set via the `mode` prop on `FormBuilder` or `FormProvider`:

| Mode        | Behavior                                                            |
| ----------- | ------------------------------------------------------------------- |
| `onSubmit`  | Validate only on form submit                                        |
| `onBlur`    | Validate when field loses focus                                     |
| `onChange`  | Validate on every keystroke (expensive)                             |
| `onTouched` | Validate on blur, then onChange after first error **(recommended)** |
| `all`       | Validate on both blur and change                                    |

### Per-Field Validation Trigger

Override form-level mode for specific fields:

```typescript
{
  name: 'password',
  type: 'password',
  validateOn: 'change',  // Real-time feedback for this field only
}
```

### Zod Schema Best Practices

```typescript
// Use .min(1) before other validations to show "required" first
const email = z
  .string()
  .min(1, 'Email is required') // Shows first if empty
  .email('Please enter a valid email'); // Shows if invalid format

// Cross-field validation with .refine()
const schema = z
  .object({
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'], // Error shows on confirmPassword field
  });
```

---

## Usage Patterns

### Schema-Driven (Recommended)

Best for: Most forms with standard layouts.

```tsx
<FormBuilder<LoginFormData>
  schema={loginSchema}
  fields={LOGIN_FIELDS}
  defaultValues={LOGIN_DEFAULT_VALUES}
  onSubmit={handleLogin}
  mode="onTouched"
  submitLabel="Sign In"
  submitPosition="full"
  isLoading={isLoading}
  showReset={true}
  resetLabel="Clear"
/>
```

#### Field Configuration Options

```typescript
interface FieldConfig {
  name: string; // Must match schema key
  type: FieldType; // 'text' | 'email' | 'password' | etc.
  label: string; // Field label
  placeholder?: string; // Placeholder text
  helperText?: string; // Help text below field
  validateOn?: 'blur' | 'change' | 'submit'; // Override form mode
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;

  // Conditional rendering
  showWhen?: (values) => boolean; // Show field based on other values

  // Type-specific options
  options?: SelectOption[]; // For select/radio
  rows?: number; // For textarea
  autoResize?: boolean; // For textarea
  accept?: string; // For file
  multiple?: boolean; // For file
  direction?: 'horizontal' | 'vertical'; // For radio
}
```

#### Conditional Fields Example

```typescript
const PROFILE_FIELDS: FieldConfig<ProfileFormData>[] = [
  {
    name: 'accountType',
    type: 'radio',
    label: 'Account Type',
    options: [
      { value: 'personal', label: 'Personal' },
      { value: 'business', label: 'Business' },
    ],
  },
  {
    name: 'companyName',
    type: 'text',
    label: 'Company Name',
    showWhen: (values) => values.accountType === 'business',
  },
];
```

### Composition Approach

Best for: Complex forms with custom layouts, multiple columns, or special UI requirements.

```tsx
import {
  FormProvider,
  FormField,
  EmailInput,
  PasswordInput,
  useFormContext,
} from '@/components/forms';

export const CustomLoginForm = () => {
  return (
    <FormProvider<LoginFormData>
      schema={loginSchema}
      onSubmit={handleLogin}
      defaultValues={{ email: '', password: '' }}
      mode="onTouched"
    >
      <div className="grid grid-cols-2 gap-4">
        <FormField name="email" label="Email">
          <EmailInput placeholder="you@example.com" />
        </FormField>

        <FormField name="password" label="Password">
          <PasswordInput />
        </FormField>
      </div>

      <SubmitButton />
    </FormProvider>
  );
};

// Access form state in child components
const SubmitButton = () => {
  const { isSubmitting } = useFormContext();
  return (
    <button type="submit" disabled={isSubmitting} className="btn btn-primary">
      {isSubmitting ? 'Loading...' : 'Submit'}
    </button>
  );
};
```

---

## API Reference

### FormBuilder Props

| Prop             | Type                                      | Default       | Description                 |
| ---------------- | ----------------------------------------- | ------------- | --------------------------- |
| `schema`         | `ZodType`                                 | required      | Zod validation schema       |
| `fields`         | `FieldConfig[]`                           | required      | Field configuration array   |
| `onSubmit`       | `(data) => void`                          | required      | Form submission handler     |
| `defaultValues`  | `Partial<T>`                              | `{}`          | Initial form values         |
| `mode`           | `ValidationMode`                          | `'onTouched'` | When to validate            |
| `submitLabel`    | `string`                                  | `'Submit'`    | Submit button text          |
| `submitPosition` | `'left' \| 'center' \| 'right' \| 'full'` | `'right'`     | Button alignment            |
| `showReset`      | `boolean`                                 | `false`       | Show reset button           |
| `resetLabel`     | `string`                                  | `'Reset'`     | Reset button text           |
| `isLoading`      | `boolean`                                 | `false`       | Disable form during loading |
| `className`      | `string`                                  | -             | Additional form classes     |

### FormProvider Props

Same as FormBuilder, minus `fields`, `submitLabel`, `submitPosition`, `showReset`, `resetLabel`, `isLoading`.

### FormField Props

| Prop         | Type                             | Description                    |
| ------------ | -------------------------------- | ------------------------------ |
| `name`       | `string`                         | Field name (must match schema) |
| `label`      | `string`                         | Field label                    |
| `helperText` | `string`                         | Help text below field          |
| `required`   | `boolean`                        | Show required indicator (\*)   |
| `validateOn` | `'blur' \| 'change' \| 'submit'` | Override validation mode       |
| `className`  | `string`                         | Wrapper class                  |

---

## Folder Structure for Forms

Recommended pattern for containers using forms:

```
src/containers/
└── Login/
    ├── Login.container.tsx      # Container component (arrow function, named export)
    ├── loginForm.constants.ts   # Schema, default values, field config
    └── index.ts                 # Re-exports
```

Example `loginForm.constants.ts`:

```typescript
import {
  loginSchema,
  type LoginFormData,
  type FieldConfig,
} from '@/components/forms';

export { loginSchema };
export type { LoginFormData };

export const LOGIN_DEFAULT_VALUES: LoginFormData = {
  email: '',
  password: '',
};

export const LOGIN_FIELDS: FieldConfig<LoginFormData>[] = [
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
  },
  { name: 'password', type: 'password', label: 'Password' },
];
```

---

## Pre-built Schemas

Located in `schemas/auth.ts`. Import from `@/components/forms`:

| Schema                 | Type                     | Status       |
| ---------------------- | ------------------------ | ------------ |
| `loginSchema`          | `LoginFormData`          | ✅ In use    |
| `registerSchema`       | `RegisterFormData`       | ✅ In use    |
| `forgotPasswordSchema` | `ForgotPasswordFormData` | 📋 Available |
| `resetPasswordSchema`  | `ResetPasswordFormData`  | 📋 Available |
| `changePasswordSchema` | `ChangePasswordFormData` | 📋 Available |
| `updateProfileSchema`  | `UpdateProfileFormData`  | 📋 Available |
| `verifyEmailSchema`    | `VerifyEmailFormData`    | 📋 Available |

---

## Future Enhancements

Potential improvements left for future development:

1. **Per-field validation mode** - Currently `validateOn` is defined in types but not fully implemented in `FormField`. The form-level mode is used.

2. **Error display options** - Planned but not implemented:

   ```typescript
   interface ErrorDisplayConfig {
     showErrorIcon?: boolean;
     errorPosition?: 'below' | 'above' | 'inline';
     animateError?: boolean;
   }
   ```

3. **Field-level validation rules** - The `validation` prop in field config can add RHF rules, but Zod schema is the primary validation source.

4. **Async validation** - Zod supports `.refine()` with async validators for things like checking email availability.

5. **Form arrays** - For dynamic lists of fields (e.g., multiple addresses).

---

## Dependencies

- `react-hook-form` ^7.x - Form state management
- `zod` ^4.x - Schema validation
- `@hookform/resolvers` ^5.x - Connects Zod to RHF
- `daisyui` ^5.x - UI components (input, select, checkbox, etc.)
