import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { updatePassword } from '@/api/auth';

export default function useUpdatePassword() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: updatePassword,
  });

  return {
    updatePassword: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
