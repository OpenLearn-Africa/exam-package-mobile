import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { assignDigitalWallet } from '@/api/wallet';

export default function useAssignDigitalWallet() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: assignDigitalWallet,
  });

  return {
    assignWallet: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
