export type TransactionType = 'credit' | 'debit';

export interface Transaction {
  id: string;
  user_id: string;
  coin_name: string;
  network: null | string;
  txn_scope: string;
  txn_id: string;
  sequence_id: string;
  type: TransactionType;
  desc: string;
  coin_amount: string;
  amount_in_usd: string;
  balance_before: string;
  balance_after: string;
  estimated_return_in_ngn: string;
  status: string;
  failure_reason: null | string;
  createdAt: string;
  updatedAt: string;
}
