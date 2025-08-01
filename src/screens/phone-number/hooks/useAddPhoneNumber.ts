import { useMutation } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { addPhoneNumber } from '@/api/user';

export default function useAddPhoneNumber() {
  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: addPhoneNumber,
  });

  console.log(error);

  return {
    addPhoneNumber: mutate,
    data: data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
