import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { LIST_SECURITY_QUESTION_KEY } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { listSecurityQuestions } from '@/api/auth';

export default function useListSecurityQuestions() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [LIST_SECURITY_QUESTION_KEY],
    queryFn: () => listSecurityQuestions(),
  });

  return {
    securityQuestions: data?.data?.data,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchSecurityQuestions: refetch,
    isFetching,
    isLoading: isPending,
  };
}
