import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_CABLE_PLANS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listCablePlans } from '@/api/payment';

export default function useListCablePlans(provider: string) {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_CABLE_PLANS_KEY, provider],
    queryFn: () => listCablePlans(provider),
    enabled: !!provider,
  });

  return {
    cablePlans: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchCablePlans: refetch,
    isFetching,
    isLoading: isPending,
  };
}
