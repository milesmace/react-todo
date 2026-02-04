export const API_ROUTES = {
  // Auth Routes
  LOGIN: '/auth/login/',
  REGISTER: '/auth/register/',
  REFRESH_TOKEN: '/auth/login/refresh/',
  ME: '/me/',
  VERIFY_EMAIL: '/auth/verify-email/',
  RESEND_EMAIL_VERIFICATION: '/auth/verify-email/resend/',
  FORGOT_PASSWORD: '/auth/forgot-password/',
  RESET_PASSWORD: '/auth/reset-password/',

  // Todo Routes
  LIST_TODOS: '/todos/',
  TODO: (id: number) => `/todos/${id}/`,
} as const;
