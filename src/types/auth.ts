export type User = {
  id: number;
  email: string;
  name: string;
  timezone: string;
  email_verified: boolean;
  created_at: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access: string;
  user: User;
};

export type RegisterRequest = {
  email: string;
  password: string;
  name?: string;
  timezone?: string;
};

export type RegisterResponse = {
  message: string;
  email: string;
  name: string;
  email_verified: boolean;
};

export type RefreshResponse = {
  access: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ResetPasswordRequest = {
  token: string;
  password: string;
};

export type ChangePasswordRequest = {
  old_password: string;
  new_password: string;
};

export type VerifyEmailRequest = {
  token: string;
};

export type UpdateProfileRequest = {
  name?: string;
  timezone?: string;
};
