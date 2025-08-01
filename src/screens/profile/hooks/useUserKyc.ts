import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { userKyc } from '@/api/kyc';

export default function useUserKyc() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: userKyc,
  });

  return {
    userKyc: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
