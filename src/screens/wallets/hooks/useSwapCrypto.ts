import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { swapCrypto } from '@/api/transaction';

export default function useSwapCrypto() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: swapCrypto,
  });

  return {
    swapCrypto: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
