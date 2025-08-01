import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { requestOtp } from '@/api/auth';

export default function useRequestOtp() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: requestOtp,
  });

  return {
    requestOtp: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
