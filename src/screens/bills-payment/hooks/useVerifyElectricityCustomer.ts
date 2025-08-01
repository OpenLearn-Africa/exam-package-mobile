import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { verifyElectricityCustomer } from '@/api/payment';

export default function useVerifyElectricityCustomer() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: verifyElectricityCustomer,
  });

  return {
    verifyElectricityCustomer: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
