import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { setAccessCode } from '@/api/auth';

export default function useSetAccessCode() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: setAccessCode,
  });

  return {
    setAccessCode: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
