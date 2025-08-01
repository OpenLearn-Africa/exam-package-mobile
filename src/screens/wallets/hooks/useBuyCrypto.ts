import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { buyCrypto } from '@/api/transaction';

export default function useBuyCrypto() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: buyCrypto,
  });

  return {
    buyCrypto: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
