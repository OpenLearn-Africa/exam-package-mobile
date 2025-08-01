import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { transferFund } from '@/api/payment';

export default function useTransferFund() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: transferFund,
  });

  return {
    transferFund: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
