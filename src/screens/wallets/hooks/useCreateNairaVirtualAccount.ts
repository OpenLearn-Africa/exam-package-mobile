import { useMutation, useQueryClient } from '@tanstack/react-query';

import parseError from '@/utils/parseError';

import type { AxiosError } from 'axios';
import { createNairaVirtualAccount } from '@/api/wallet';
import { GET_NAIRA_VIRTUAL_ACCOUNT_KEY } from '@/constants/queryKeys';

export default function useCreateNairaVirtualAccount() {
  const queryClient = useQueryClient();

  const { data, status, error, isPending, mutate, reset } = useMutation({
    mutationFn: createNairaVirtualAccount,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: [GET_NAIRA_VIRTUAL_ACCOUNT_KEY],
      });
    },
  });

  return {
    createAccount: mutate,
    data: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    isLoading: isPending,
    reset,
  };
}
