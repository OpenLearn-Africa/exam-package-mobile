import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_BANK_DETAILS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listBanks } from '@/api/payment';

export default function useListBanks() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_BANK_DETAILS_KEY],
    queryFn: listBanks,
  });

  return {
    banks: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchBanks: refetch,
    isFetching,
    isLoading: isPending,
  };
}
