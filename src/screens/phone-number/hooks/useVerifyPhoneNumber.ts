import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { verifyPhoneNumber } from '@/api/user';

export default function useVerifyPhoneNumber() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: verifyPhoneNumber,
  });

  console.log(error);

  return {
    verifyPhoneNumber: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
