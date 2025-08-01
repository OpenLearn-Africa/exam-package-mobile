import { TransactionType } from '@/models/transaction';

export interface ListCryptoTransactionQuery {
  type?: TransactionType;
}

export interface WithdrawCryptoPayload {
  txnPin: number | string;
  amount: number;
  tokenName: string;
  type: string;
  address?: string;
  protocol: string;
}

export interface SwapCryptoPayload {
  sourceToken: string;
  targetToken: string;
  amount: number | string;
  txnPin: number | string;
}

export interface TradeCryptoPayload {
  tokenName: string;
  amount: number | string;
  txnPin: string | number;
}
