import { useQuery } from '@tanstack/react-query';
import parseError from '@/utils/parseError';
import { GET_POINT_BREAKDOWN } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { getPointsBreakdown } from '@/api/points';

export default function usePointsBreakdown() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [GET_POINT_BREAKDOWN],
    queryFn: () => getPointsBreakdown(),
  });

  const pointBreakdown = data?.data?.data;

  return {
    pointBreakdown,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetch,
    isFetching,
    isLoading: isPending,
  };
}
