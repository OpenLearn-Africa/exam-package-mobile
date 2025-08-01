import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_CRYPTO_RATES_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listCryptoRates } from '@/api/transaction';

export default function useListCryptoRates() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_CRYPTO_RATES_KEY],
    queryFn: () => listCryptoRates(),
  });

  return {
    rates: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchRates: refetch,
    isFetching,
    isLoading: isPending,
  };
}
