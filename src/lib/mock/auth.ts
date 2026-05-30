import { User, AuthTokens } from '@/types';

const MOCK_USERS: Record<string, { user: User; password: string }> = {
  'admin@example.com': {
    password: 'password123',
    user: {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      globalRole: 'admin',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
  },
  'user@example.com': {
    password: 'password123',
    user: {
      id: '2',
      name: 'Test User',
      email: 'user@example.com',
      globalRole: 'developer',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      isActive: true,
      createdAt: '2024-01-02T00:00:00Z',
      updatedAt: '2024-01-02T00:00:00Z',
    },
  },
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockLogin = async (
  email: string,
  password: string,
): Promise<{ user: User; tokens: AuthTokens }> => {
  await delay(500);

  const userRecord = MOCK_USERS[email];
  if (!userRecord || userRecord.password !== password) {
    throw new Error('Invalid email or password');
  }

  return {
    user: userRecord.user,
    tokens: {
      accessToken: `mock-access-token-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
      expiresIn: 3600,
    },
  };
};

export const mockRegister = async (
  name: string,
  email: string,
  password: string,
): Promise<{ user: User; tokens: AuthTokens }> => {
  await delay(500);

  if (MOCK_USERS[email]) {
    throw new Error('Email already exists');
  }

  const now = new Date().toISOString();
  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    globalRole: 'developer',
    avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    isActive: true,
    createdAt: now,
    updatedAt: now,
  };

  return {
    user: newUser,
    tokens: {
      accessToken: `mock-access-token-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
      expiresIn: 3600,
    },
  };
};

export const mockForgotPassword = async (email: string): Promise<void> => {
  await delay(500);
  if (!MOCK_USERS[email]) {
    throw new Error('User not found');
  }
};

export const mockResetPassword = async (
  token: string,
  password: string,
): Promise<void> => {
  await delay(500);
  if (!token) {
    throw new Error('Invalid reset token');
  }
};

export const mockRefreshToken = async (
  refreshToken: string,
): Promise<AuthTokens> => {
  await delay(300);
  if (!refreshToken.startsWith('mock-refresh-token-')) {
    throw new Error('Invalid refresh token');
  }

  return {
    accessToken: `mock-access-token-${Date.now()}`,
    refreshToken: `mock-refresh-token-${Date.now()}`,
    expiresIn: 3600,
  };
};
