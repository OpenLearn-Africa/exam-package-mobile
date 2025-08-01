import request from '../requests';
import { GenericResponse } from '../types';
import { DigitalWallet, NairaVirtualAccount } from '@/models/wallet';
import { AssignDigitalWalletPayload, AssignDigitalWalletResponse } from './types';

export function listAvailableWallets() {
  return request.get<GenericResponse<Array<DigitalWallet>>>('/cryptos/wallets');
}

export function getNairaVirtualAccount() {
  return request.get<GenericResponse<NairaVirtualAccount>>('/fiats/virtual-account');
}

export function assignDigitalWallet(payload: AssignDigitalWalletPayload) {
  return request.post<GenericResponse<AssignDigitalWalletResponse>>(
    '/cryptos/assign-address',
    payload,
  );
}

export function createNairaVirtualAccount() {
  return request.post<GenericResponse<{ virtualAccount: NairaVirtualAccount }>>(
    '/fiats/virtual-account',
  );
}
