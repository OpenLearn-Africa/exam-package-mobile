import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_GIFT_CARD_ORDERS_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listGiftCardsOrders } from '@/api/giftcard';

export default function useListOrders() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_GIFT_CARD_ORDERS_KEY],
    queryFn: () => listGiftCardsOrders(),
  });

  return {
    orders: data?.data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchOrders: refetch,
    isFetching,
    isLoading: isPending,
  };
}
