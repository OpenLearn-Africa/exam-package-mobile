import { useQuery } from '@tanstack/react-query';

import { getNairaVirtualAccount } from '@/api/wallet';
import parseError from '@/utils/parseError';
import { GET_NAIRA_VIRTUAL_ACCOUNT_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';

export default function useGetNairaVirtualAccount() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [GET_NAIRA_VIRTUAL_ACCOUNT_KEY],
    queryFn: () => getNairaVirtualAccount(),
  });

  return {
    virtualAccount: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchAccounts: refetch,
    isFetching,
    isLoading: isPending,
  };
}
