import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_BETTING_PROVIDERS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listBettingProviders } from '@/api/payment';

export default function useListBettingProviders() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_BETTING_PROVIDERS_KEY],
    queryFn: listBettingProviders,
  });

  return {
    bettingProviders: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchBettingProviders: refetch,
    isFetching,
    isLoading: isPending,
  };
}
