import { AxiosError } from 'axios';
import { ApiResponse, AuthTokens, User } from '@/types';
import { apiClient } from '@/lib/api/client';

interface BackendUser {
  id: string;
  name: string;
  email: string;
  global_role: User['globalRole'];
  avatar_url: string | null;
  is_active: boolean;
  created_at: string;
}

interface BackendAuthResponse {
  access_token: string;
  refresh_token: string;
  user: BackendUser;
}

const mapUser = (u: BackendUser): User => ({
  id: u.id,
  name: u.name,
  email: u.email,
  globalRole: u.global_role,
  avatarUrl: u.avatar_url ?? undefined,
  isActive: u.is_active,
  createdAt: u.created_at,
  updatedAt: u.created_at,
});

const mapAuth = (
  data: BackendAuthResponse,
): { user: User; tokens: AuthTokens } => ({
  user: mapUser(data.user),
  tokens: {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresIn: 0,
  },
});

const unwrap = async <T>(
  promise: Promise<{ data: ApiResponse<T> }>,
): Promise<T> => {
  try {
    const res = await promise;
    if (!res.data.success || res.data.data === null) {
      throw new Error(
        res.data.error?.message || res.data.message || 'Request failed',
      );
    }
    return res.data.data as T;
  } catch (err) {
    if (err instanceof AxiosError) {
      const body = err.response?.data as ApiResponse<unknown> | undefined;
      throw new Error(
        body?.error?.message || body?.message || err.message,
      );
    }
    throw err;
  }
};

export const login = async (
  email: string,
  password: string,
): Promise<{ user: User; tokens: AuthTokens }> => {
  const data = await unwrap<BackendAuthResponse>(
    apiClient.post('/auth/login', { email, password }),
  );
  return mapAuth(data);
};

export const register = async (
  name: string,
  email: string,
  password: string,
): Promise<{ user: User; tokens: AuthTokens }> => {
  const data = await unwrap<BackendAuthResponse>(
    apiClient.post('/auth/register', { name, email, password }),
  );
  return mapAuth(data);
};

export const forgotPassword = async (email: string): Promise<void> => {
  await unwrap<unknown>(apiClient.post('/auth/password/forgot', { email }));
};

export const resetPassword = async (
  token: string,
  password: string,
): Promise<void> => {
  await unwrap<unknown>(
    apiClient.post('/auth/password/reset', { token, new_password: password }),
  );
};

export const refreshToken = async (refresh: string): Promise<AuthTokens> => {
  const data = await unwrap<BackendAuthResponse>(
    apiClient.post('/auth/refresh', { refresh_token: refresh }),
  );
  return mapAuth(data).tokens;
};

export const logout = async (refresh: string): Promise<void> => {
  try {
    await apiClient.post('/auth/logout', { refresh_token: refresh });
  } catch {
    // best-effort; tokens are cleared locally regardless
  }
};

export const getMe = async (): Promise<User> => {
  const data = await unwrap<BackendUser>(apiClient.get('/auth/me'));
  return mapUser(data);
};
