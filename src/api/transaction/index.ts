import request from '../requests';
import { GenericPaginatedResponse, BaseResponse, GenericResponse } from '../types';
import { Transaction } from '@/models/transaction';
import {
  ListCryptoTransactionQuery,
  WithdrawCryptoPayload,
  SwapCryptoPayload,
  TradeCryptoPayload,
} from './types';

export function listCryptoTransactions(params?: ListCryptoTransactionQuery) {
  return request.get<GenericPaginatedResponse<Transaction>>('/transactions/cryptos', { params });
}

export function withdrawCrypto(payload: WithdrawCryptoPayload) {
  // console.log({ payload });
  return request.post<BaseResponse>('/cryptos/withdraw', payload);
}

export function swapCrypto(payload: SwapCryptoPayload) {
  return request.post<BaseResponse>('/cryptos/swap', payload);
}

export function listCryptoRates() {
  return request.get<GenericResponse<any>>('/cryptos/rates');
}

export function buyCrypto(payload: TradeCryptoPayload) {
  return request.post<BaseResponse>('/cryptos/buy', payload);
}

export function sellCrypto(payload: TradeCryptoPayload) {
  return request.post<BaseResponse>('/cryptos/sell', payload);
}
