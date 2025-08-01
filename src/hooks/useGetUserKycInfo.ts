import { useQuery } from '@tanstack/react-query';

import parseError from '@/utils/parseError';
import { GET_USER_KYC_INFO } from '@/constants/queryKeys';

import type { AxiosError } from 'axios';
import { getUserKycInfo } from '@/api/kyc';

export default function useGetUserKycInfo() {
  const { data, status, error, refetch, isFetching, isPending } = useQuery({
    queryKey: [GET_USER_KYC_INFO],
    queryFn: () => getUserKycInfo(),
  });

  const kycInfo = data?.data?.data;

  const requirements = {
    bvn: kycInfo?.kyc.bvnn_status,
    nin: kycInfo?.kyc.ninn_status,
    selfie: kycInfo?.kyc.selfie_status,
    document: kycInfo?.kyc.document_info_status,
  };

  return {
    kycInfo,
    requirements,
    status,
    error: error ? (parseError(error as AxiosError<object>) as string) : undefined,
    refetchKycInfo: refetch,
    isFetching,
    isLoading: isPending,
  };
}
