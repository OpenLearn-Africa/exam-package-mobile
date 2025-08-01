import { Bank, CablePlan, DataPlan } from '@/models/payment';
import { GenericResponse } from '../types';

export type NetworkTypes = 'MTN' | 'AIRTEL' | 'GLO' | 'ETISALAT';
export type MeterType = 'PREPAID' | 'POSTPAID';
export interface ValidateAccountPayload {
  accountNo: string;
  bankCode: string;
}

export interface TransferFundPayload {
  accountNo: string;
  bankCode: string;
  amount: number;
  txnPin: string;
}

export type SuggestBankResponse = GenericResponse<{
  suggested_banks: Array<Bank>;
  other_bank: Array<Bank>;
}>;

export type ValidateAccountResponse = {
  account_name: string;
  account_no: string;
  bank_code: string;
  bank_name: string;
};

export interface BuyAirtimePayload {
  product: NetworkTypes;
  phoneNumber: string;
  amount: number;
  isPorted: boolean;
  txnPin: number | string;
}

export interface BuyCablePayload {
  product: string;
  code: string;
  smartCardNo: string;
  customerName: string;
  phoneNo: string;
  txnPin: number | string;
}

export interface BuyDataPayload {
  product: NetworkTypes;
  code: string;
  phoneNo: string;
  isPorted: boolean;
  txnPin: number | string;
}

export interface BuyElectricityPayload {
  product: string;
  meterNo: string;
  customerName: string;
  meterType: MeterType;
  amount: number;
  phoneNo: string;
  txnPin: number | string;
}

export interface BuyBettingPayload {
  product: string;
  customerId: string;
  phoneNo: string;
  amount: number;
  txnPin: number | string;
}

export interface VerifyCableCustomerQuery {
  product: string;
  smartCardNo: string;
}

export interface VerifyBettingCustomerQuery {
  product: string;
  customerId: string;
}

export interface VerifyElectricityCustomerPayload {
  meterNo: string;
  product: string;
  meterType: MeterType;
}

export interface VerifyBettingCustomerResponse {
  product: string;
  customer_id: string;
  profile: {
    first_name: null | string;
    surname: null | string;
    username: null | string;
  };
}

export interface VerifyElectricityCustomerResponse {
  product: string;
  customer_name: string;
  customer_address: string;
  meter_no: string;
  meter_type: MeterType;
}

export interface VerifyCableCustomerResponse {
  product: string;
  customer_name: string;
  customer_no: string;
  customer_type: string;
  smart_card_no: string;
  balance: string;
}

export interface ListDataPlansResponse {
  product: NetworkTypes;
  categories: DataPlan[];
}

export interface ListCablePlansResponse {
  product: string;
  categories: CablePlan[];
}
