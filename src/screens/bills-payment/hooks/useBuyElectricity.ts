import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { buyElectricity } from '@/api/payment';

export default function useBuyElectricity() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: buyElectricity,
  });

  return {
    buyElectricity: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
