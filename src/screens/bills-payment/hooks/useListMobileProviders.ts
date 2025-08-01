import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_MOBILE_PROVIDERS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listMobileProviders } from '@/api/payment';

export default function useListMobileProviders() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_MOBILE_PROVIDERS_KEY],
    queryFn: listMobileProviders,
  });

  return {
    mobileProviders: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchMobileProviders: refetch,
    isFetching,
    isLoading: isPending,
  };
}
