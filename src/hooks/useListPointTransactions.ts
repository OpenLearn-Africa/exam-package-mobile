import { useQuery } from '@tanstack/react-query';
import parseError from '@/utils/parseError';
import { GET_USER_POINT_TRANSACTIONS } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listPointTransactions } from '@/api/points';

export default function useListPointTransactions() {
  //query params will be passed later
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [GET_USER_POINT_TRANSACTIONS],
    queryFn: () => listPointTransactions(), //query params will be passed later
  });

  const pointTransactions = data?.data?.data.data;

  return {
    pointTransactions,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetch,
    isFetching,
    isLoading: isPending,
  };
}
