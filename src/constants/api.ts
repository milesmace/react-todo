export const API_ROUTES = {
  LOGIN: '/auth/login/',
  REGISTER: '/auth/register/',
  REFRESH_TOKEN: '/auth/login/refresh/',
  VERIFY_EMAIL: '/auth/verify-email/',
  RESEND_EMAIL_VERIFICATION: '/auth/verify-email/resend/',
  FORGOT_PASSWORD: '/auth/forgot-password/',
  RESET_PASSWORD: '/auth/reset-password/',
} as const;
