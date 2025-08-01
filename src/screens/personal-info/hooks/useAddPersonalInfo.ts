import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { addPersonalInfo } from '@/api/user';

export default function useAddPersonalInfo() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: addPersonalInfo,
  });

  return {
    addPersonalInfo: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
