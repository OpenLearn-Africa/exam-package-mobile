export enum PointAction {
  refill = 'refill',
  referral = 'referral',
  trading = 'trading',
  order_review = 'order_review',
  app_rating = 'app_rating',
  point_conversion = 'point_conversion',
}

export enum PointTransactionType {
  credit = 'credit',
  debit = 'debit',
}

export interface PointTransaction {
  id: string;
  user_id: string;
  action: PointAction;
  type: PointTransactionType;
  amount: string;
  amount_in_usd: string;
  balance_before: string;
  balance_after: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}
