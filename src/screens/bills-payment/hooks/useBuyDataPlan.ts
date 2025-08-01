import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { buyDataPlan } from '@/api/payment';

export default function useBuyDataPlan() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: buyDataPlan,
  });

  return {
    buyDataPlan: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
