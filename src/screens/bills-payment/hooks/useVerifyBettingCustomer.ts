import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { VERIFY_BETTING_CUSTOMER_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { verifyBettingCustomer } from '@/api/payment';
import { VerifyBettingCustomerQuery } from '@/api/payment/types';

export default function useVerifyBettingCustomer(query: VerifyBettingCustomerQuery) {
  const { data, status, error, refetch, isFetching, isLoading } = useQuery({
    queryKey: [VERIFY_BETTING_CUSTOMER_KEY, query],
    queryFn: () => verifyBettingCustomer(query),
    enabled: !!query?.customerId && !!query?.product,
  });

  return {
    bettingCustomer: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchBettingCustomer: refetch,
    isFetching,
    isLoading,
  };
}
