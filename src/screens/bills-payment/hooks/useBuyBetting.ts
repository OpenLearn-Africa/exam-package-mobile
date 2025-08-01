import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { buyBetting } from '@/api/payment';

export default function useBuyBetting() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: buyBetting,
  });

  return {
    buyBetting: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
