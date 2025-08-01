import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { SUGGEST_BANK_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { suggestBank } from '@/api/payment';

export default function useSuggestBank(accountNo: string) {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [SUGGEST_BANK_KEY],
    queryFn: () => suggestBank(accountNo),
    enabled: !!accountNo && accountNo?.length === 10,
  });

  return {
    bank: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchBanks: refetch,
    isFetching,
    isLoading: isPending,
  };
}
