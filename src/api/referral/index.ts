import { Referral } from '@/models/referral';
import request from '../requests';
import { GenericResponse } from '../types';

export function referralList() {
  return request.get<GenericResponse<Referral>>('misc/refferals');
}
