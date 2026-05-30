'use client';

import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import {
  login as loginApi,
  register as registerApi,
  forgotPassword as forgotPasswordApi,
  resetPassword as resetPasswordApi,
  logout as logoutApi,
  getMe as getMeApi,
} from './api';
import { toast } from 'sonner';

export const useLogin = () => {
  const router = useRouter();
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      return loginApi(email, password);
    },
    onSuccess: (data) => {
      login(data.user, data.tokens);
      toast.success('Logged in successfully');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Login failed');
    },
  });
};

export const useRegister = () => {
  const router = useRouter();
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: async ({
      name,
      email,
      password,
    }: {
      name: string;
      email: string;
      password: string;
    }) => {
      return registerApi(name, email, password);
    },
    onSuccess: (data) => {
      login(data.user, data.tokens);
      toast.success('Account created successfully');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Registration failed');
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async ({ email }: { email: string }) => {
      return forgotPasswordApi(email);
    },
    onSuccess: () => {
      toast.success('Password reset email sent');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to send reset email');
    },
  });
};

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const logoutLocal = useAuthStore((s) => s.logout);

  return useMutation({
    mutationFn: async () => {
      const refresh = localStorage.getItem('refreshToken');
      if (refresh) {
        await logoutApi(refresh);
      }
    },
    onSettled: () => {
      logoutLocal();
      queryClient.clear();
      router.push('/login');
    },
  });
};

export const useMe = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setUser = useAuthStore((s) => s.setUser);
  const logoutLocal = useAuthStore((s) => s.logout);
  const router = useRouter();

  const query = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: getMeApi,
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  useEffect(() => {
    if (query.isError && isAuthenticated) {
      logoutLocal();
      router.push('/login');
    }
  }, [query.isError, isAuthenticated, logoutLocal, router]);

  return query;
};

export const useResetPassword = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: async ({
      token,
      password,
    }: {
      token: string;
      password: string;
    }) => {
      return resetPasswordApi(token, password);
    },
    onSuccess: () => {
      toast.success('Password reset successful');
      router.push('/login');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to reset password');
    },
  });
};
