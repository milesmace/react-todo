import { z } from 'zod';

import { email, password, passwordStrong, name, timezone } from './base';

// ============================================================================
// Login Schema
// ============================================================================

export const loginSchema = z.object({
  email,
  password,
});

export type LoginFormData = z.infer<typeof loginSchema>;

// ============================================================================
// Register Schema
// ============================================================================

export const registerSchema = z
  .object({
    email,
    password: passwordStrong,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    name: name.optional(),
    terms: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

// ============================================================================
// Forgot Password Schema
// ============================================================================

export const forgotPasswordSchema = z.object({
  email,
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

// ============================================================================
// Reset Password Schema
// ============================================================================

export const resetPasswordSchema = z
  .object({
    password: passwordStrong,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    token: z.string().min(1, 'Reset token is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

// ============================================================================
// Change Password Schema
// ============================================================================

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordStrong,
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })
  .refine((data) => data.oldPassword !== data.newPassword, {
    message: 'New password must be different from current password',
    path: ['newPassword'],
  });

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

// ============================================================================
// Update Profile Schema
// ============================================================================

export const updateProfileSchema = z.object({
  name,
  timezone,
});

export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;

// ============================================================================
// Verify Email Schema
// ============================================================================

export const verifyEmailSchema = z.object({
  token: z.string().min(1, 'Verification token is required'),
});

export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;
