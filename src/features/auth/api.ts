import { AuthTokens, User } from '@/types';
import {
  mockLogin,
  mockRegister,
  mockForgotPassword,
  mockResetPassword,
  mockRefreshToken,
} from '@/lib/mock/auth';

// TODO: Replace mock imports with real axios calls once backend is ready
// import { apiClient } from '@/lib/api/client';

export const login = async (
  email: string,
  password: string,
): Promise<{ user: User; tokens: AuthTokens }> => {
  return mockLogin(email, password);
};

export const register = async (
  name: string,
  email: string,
  password: string,
): Promise<{ user: User; tokens: AuthTokens }> => {
  return mockRegister(name, email, password);
};

export const forgotPassword = async (email: string): Promise<void> => {
  return mockForgotPassword(email);
};

export const resetPassword = async (
  token: string,
  password: string,
): Promise<void> => {
  return mockResetPassword(token, password);
};

export const refreshToken = async (
  refreshToken: string,
): Promise<AuthTokens> => {
  return mockRefreshToken(refreshToken);
};
