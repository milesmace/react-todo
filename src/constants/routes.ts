const AUTH = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
} as const;

const HOME = '/';

export const ROUTES = Object.freeze({
  HOME,
  NOT_FOUND: '*',
  ...AUTH,
});
