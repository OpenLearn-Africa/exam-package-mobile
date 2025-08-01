import request from '../requests';
import { BaseResponse, GenericResponse } from '../types';
import {
  ValidateAccountPayload,
  TransferFundPayload,
  SuggestBankResponse,
  ValidateAccountResponse,
  BuyAirtimePayload,
  BuyCablePayload,
  BuyDataPayload,
  BuyBettingPayload,
  NetworkTypes,
  VerifyCableCustomerQuery,
  VerifyBettingCustomerQuery,
  VerifyElectricityCustomerPayload,
  VerifyBettingCustomerResponse,
  VerifyElectricityCustomerResponse,
  VerifyCableCustomerResponse,
  ListDataPlansResponse,
  BuyElectricityPayload,
  ListCablePlansResponse,
} from './types';
import {
  Bank,
  BettingProvider,
  CableProvider,
  ElectricityProvider,
  NetworkProvider,
} from '@/models/payment';

export function listBanks() {
  return request.get<GenericResponse<Array<Bank>>>('/fiats/banks');
}

export function suggestBank(accountNo: string) {
  return request.get<SuggestBankResponse>(`/fiats/banks/suggest/${accountNo}`);
}

export function validateAccountNumber(payload: ValidateAccountPayload) {
  return request.post<GenericResponse<ValidateAccountResponse>>('/fiats/banks/verify', payload);
}

export function transferFund(payload: TransferFundPayload) {
  return request.post<GenericResponse<any>>('/fiats/transfer', payload);
}

export function listMobileProviders() {
  return request.get<GenericResponse<NetworkProvider[]>>('/bills/network');
}

export function listDataPlans(provider: NetworkTypes) {
  return request.get<GenericResponse<ListDataPlansResponse>>(`/bills/data/${provider}`);
}

export function listCableProviders() {
  return request.get<GenericResponse<CableProvider[]>>('/bills/cable');
}

export function listCablePlans(provider: string) {
  return request.get<GenericResponse<ListCablePlansResponse>>(`/bills/cable/${provider}`);
}

export function listElectricity() {
  return request.get<GenericResponse<ElectricityProvider[]>>('/bills/disco');
}

export function listBettingProviders() {
  return request.get<GenericResponse<BettingProvider[]>>('/bills/betting/providers');
}

export function verifyCableCustomer(payload: VerifyCableCustomerQuery) {
  return request.put<GenericResponse<VerifyCableCustomerResponse>>(
    `/bills/cable?product=${payload.product}&smartCardNo=${payload.smartCardNo}`,
  );
}

export function verifyBettingCustomer(params: VerifyBettingCustomerQuery) {
  return request.get<GenericResponse<VerifyBettingCustomerResponse>>(`/bills/betting`, { params });
}

export function verifyElectricityCustomer(payload: VerifyElectricityCustomerPayload) {
  return request.put<GenericResponse<VerifyElectricityCustomerResponse>>(`/bills/disco`, payload);
}

export function buyAirtime(payload: BuyAirtimePayload) {
  return request.post<BaseResponse>('/bills/airtime', payload);
}

export function buyCable(payload: BuyCablePayload) {
  return request.post<BaseResponse>('/bills/cable', payload);
}

export function buyDataPlan(payload: BuyDataPayload) {
  return request.post<BaseResponse>('/bills/data', payload);
}

export function buyElectricity(payload: BuyElectricityPayload) {
  return request.post<BaseResponse>('/bills/disco', payload);
}

export function buyBetting(payload: BuyBettingPayload) {
  return request.post<BaseResponse>('/bills/betting', payload);
}
