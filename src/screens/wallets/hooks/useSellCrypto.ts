import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { sellCrypto } from '@/api/transaction';

export default function useSellCrypto() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: sellCrypto,
  });

  return {
    sellCrypto: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
