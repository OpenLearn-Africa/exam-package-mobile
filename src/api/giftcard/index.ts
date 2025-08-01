import request from '../requests';
import { BaseResponse, GenericPaginatedResponse, GenericResponse } from '../types';
import { GiftCard, GiftCardOrder } from '@/models/giftcard';

export function listGiftCards() {
  return request.get<GenericResponse<GiftCard[]>>('/giftcards');
}

export function listGiftCardsOrders() {
  return request.get<GenericPaginatedResponse<GiftCardOrder>>('/giftcards/orders');
}

export function getGiftCardOrder(id: string) {
  return request.get<GenericResponse<GiftCardOrder>>(`/giftcards/orders/${id}`);
}

export function createGiftCardOrder(payload: {
  productId: string;
  category: string;
  items: string;
  files: string;
  countryCode: string;
  txnPin: string;
}) {
  return request.post<BaseResponse>(`/giftcards/orders/`, payload);
}

export function reviewGiftcardOrder(payload: { orderId: string; rating: number; comment: string }) {
  return request.put<GenericResponse<BaseResponse>>(`/giftcards/orders/review`, payload);
}
