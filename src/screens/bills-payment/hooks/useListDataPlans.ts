import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_MOBILE_PROVIDERS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listDataPlans } from '@/api/payment';
import { NetworkTypes } from '@/api/payment/types';

export default function useListDataPlans(provider: NetworkTypes) {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_MOBILE_PROVIDERS_KEY, provider],
    queryFn: () => listDataPlans(provider),
    enabled: !!provider,
  });

  return {
    dataPlans: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchDataPlans: refetch,
    isFetching,
    isLoading: isPending,
  };
}
