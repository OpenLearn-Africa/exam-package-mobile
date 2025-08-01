import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { withdrawCrypto } from '@/api/transaction';

export default function useWithdrawCrypto() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: withdrawCrypto,
  });

  return {
    withdrawCrypto: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
