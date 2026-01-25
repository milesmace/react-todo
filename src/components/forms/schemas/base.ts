import { z } from 'zod';

const email = z
  .email('Please enter a valid email address')
  .nonempty('Email is required');

const password = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters');

const passwordStrong = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

const name = z.string().min(1, 'Name is required').max(100, 'Name is too long');

const timezone = z.string().optional();

export { email, password, passwordStrong, name, timezone };
