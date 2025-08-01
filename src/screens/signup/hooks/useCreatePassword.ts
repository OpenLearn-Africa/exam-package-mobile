import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { createPassword } from '@/api/auth';

export default function useCreatePassword() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: createPassword,
  });

  return {
    createPassword: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
