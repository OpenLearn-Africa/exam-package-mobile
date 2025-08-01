import { NetworkTypes } from '@/api/payment/types';

export interface Bank {
  bank_name: string;
  bank_code: string;
  bank_type: string;
  ussd_code: null | string;
  ussd_transfer_code: null | string;
  bank_logo: string;
  country_code: string;
  currency_code: string;
}

export interface NetworkProvider {
  product: NetworkTypes;
  shortCode: NetworkTypes;
  name: string;
  logo: string;
}

export interface DataPlan {
  name: string;
  code: string;
  amount: number;
}

export interface CableProvider {
  product: string;
  shortCode: string;
  name: string;
  logo: string;
}

export interface CablePlan {
  name: string;
  code: string;
  amount: number;
}

export interface ElectricityProvider {
  product: string;
  shortCode: string;
  name: string;
  logo: string;
}

export interface BettingProvider {
  name: string;
  product: string;
  description: null | string;
  logo: string;
  active: boolean;
  limits: {
    fixed_price: boolean;
    min_amount: number;
    max_amount: number;
  };
}
