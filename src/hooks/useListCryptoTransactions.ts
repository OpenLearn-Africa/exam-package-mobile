import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_CRYPTO_TRANSACTIONS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listCryptoTransactions } from '@/api/transaction';
import { ListCryptoTransactionQuery } from '@/api/transaction/types';

export default function useListCryptoTransactions(query?: ListCryptoTransactionQuery) {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_CRYPTO_TRANSACTIONS_KEY, query],
    queryFn: () => listCryptoTransactions(query),
  });

  return {
    transactions: data?.data?.data?.data,
    paginationData: data?.data?.data?.paginationData,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchTransactions: refetch,
    isFetching,
    isLoading: isPending,
  };
}
