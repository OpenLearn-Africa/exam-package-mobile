import request from '../requests';
import { GenericPaginatedResponse, GenericResponse, GenericSortQuery } from '../types';
import { PointTransaction } from '@/models/pointsTransaction';
import { ConvertPointPayload, ConvertResponseData, GetBreakdownResponseData } from './types';

export function listPointTransactions(params?: GenericSortQuery) {
  return request.get<GenericPaginatedResponse<PointTransaction>>('/misc/points/transactions', {
    params,
  });
}
export function convertPoint(payload: ConvertPointPayload) {
  return request.post<GenericResponse<ConvertResponseData>>('/misc/points', payload);
}

export function getPointBalance() {
  return request.get<GenericResponse<number>>('/misc/points');
}

export function getPointsBreakdown() {
  return request.get<GenericResponse<GetBreakdownResponseData>>('/misc/reward-points');
}
