import { useMutation } from '@tanstack/react-query';
import { convertPoint } from '@/api/points';
import parseError from '@/utils/parseError';
import type { AxiosError } from 'axios';

export default function useConvertPoint() {
  const { mutate, data, status, error, isPending, reset } = useMutation({
    mutationFn: convertPoint,
  });
  return {
    convert: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
