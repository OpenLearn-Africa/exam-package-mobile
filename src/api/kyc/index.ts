import { KycInfo } from '@/models/verification';
import request from '../requests';
import { GenericResponse } from '../types';
import { UserKycPayload } from './types';

export function getUserKycInfo() {
  return request.get<GenericResponse<KycInfo>>('/kyc');
}

export function userKyc(payload: UserKycPayload) {
  return request.post<GenericResponse<KycInfo>>('/kyc', payload);
}
