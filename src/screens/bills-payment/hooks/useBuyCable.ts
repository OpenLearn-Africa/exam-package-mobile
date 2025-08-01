import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { buyCable } from '@/api/payment';

export default function useBuyCable() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: buyCable,
  });

  return {
    buyCable: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
