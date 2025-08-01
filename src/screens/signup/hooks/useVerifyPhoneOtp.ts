import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { verifyPhoneOtp } from '@/api/auth';

export default function useVerifyPhoneOtp() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: verifyPhoneOtp,
  });

  return {
    createPassword: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
