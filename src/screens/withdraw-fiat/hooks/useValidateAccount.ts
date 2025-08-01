import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { validateAccountNumber } from '@/api/payment';

export default function useValidateAccount() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: validateAccountNumber,
  });

  return {
    validateAccount: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
