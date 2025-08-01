import { useQuery } from '@tanstack/react-query';
import parseError from '@/utils/parseError';
import { GET_USER_POINT_BALANCE } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { getPointBalance } from '@/api/points';

export default function useGetUserPointBalance() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [GET_USER_POINT_BALANCE],
    queryFn: () => getPointBalance(),
  });

  const pointBalance = data?.data?.data || 0;

  return {
    pointBalance,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetch,
    isFetching,
    isLoading: isPending,
  };
}
