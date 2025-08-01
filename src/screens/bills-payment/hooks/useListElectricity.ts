import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_ELECTRICITY_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listElectricity } from '@/api/payment';

export default function useListElectricity() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_ELECTRICITY_KEY],
    queryFn: listElectricity,
  });

  return {
    electricity: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchElectricity: refetch,
    isFetching,
    isLoading: isPending,
  };
}
