import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_CABLE_PROVIDERS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listCableProviders } from '@/api/payment';

export default function useListCableProviders() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_CABLE_PROVIDERS_KEY],
    queryFn: listCableProviders,
  });

  return {
    cableProviders: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchDataPlans: refetch,
    isFetching,
    isLoading: isPending,
  };
}
