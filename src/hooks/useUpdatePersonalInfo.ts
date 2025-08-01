import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { updatePersonalInfo } from '@/api/user';

export default function useUpdatePersonalInfo() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: updatePersonalInfo,
  });

  return {
    updatePersonalInfo: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
