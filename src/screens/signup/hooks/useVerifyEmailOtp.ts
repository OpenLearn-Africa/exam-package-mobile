import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { verifyEmailOtp } from '@/api/auth';

export default function useVerifyEmailOtp() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: verifyEmailOtp,
  });

  return {
    verifyEmailOtp: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
