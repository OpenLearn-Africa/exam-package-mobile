import { useMutation } from '@tanstack/react-query';

import { loginUser } from '@/api/auth';
import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { useAuth } from '@/hooks/useAuth';
import { getFcmToken } from '@/utils/firebase';
import { LoginUserPayload } from '@/api/auth/types';

export default function useLoginUser() {
  const { handleLogin } = useAuth();

  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: async (payload: LoginUserPayload) => {
      const token = await getFcmToken();
      return loginUser({
        ...payload,
        fcmToken: token ?? '',
      });
    },
    onSuccess: (response: any) => {
      handleLogin(response.data?.data);
    },
  });

  return {
    loginUser: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
