import { useQuery } from '@tanstack/react-query';

import { listAvailableWallets } from '@/api/wallet';
import parseError from '@/utils/parseError';
import { LIST_AVAILABLE_WALLET_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';

export default function useListAvailableWallets() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_AVAILABLE_WALLET_KEY],
    queryFn: () => listAvailableWallets(),
  });

  return {
    wallets: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchWallets: refetch,
    isFetching,
    isLoading: isPending,
  };
}
