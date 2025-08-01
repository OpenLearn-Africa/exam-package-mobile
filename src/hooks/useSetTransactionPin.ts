import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { setTransactionPin } from '@/api/auth';

export default function useSetTransactionPin() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: setTransactionPin,
  });

  return {
    setTransactionPin: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
