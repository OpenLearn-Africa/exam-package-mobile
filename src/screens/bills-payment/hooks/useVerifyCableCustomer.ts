import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { verifyCableCustomer } from '@/api/payment';

export default function useVerifyCableCustomer() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: verifyCableCustomer,
  });

  return {
    verifyCableCustomer: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
