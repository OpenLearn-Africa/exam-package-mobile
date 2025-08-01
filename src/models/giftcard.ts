export interface GiftCard {
  id: string;
  name: string;
  country_code: string;
  image: string;
  background: null | string;
  type: string;
  code: null | string;
  wallet_address: null | string;
  qrcode: null | string;
  createdAt: null | string;
  updatedAt: string;
}

export interface GiftCardOrder {
  id: string;
  product_id: string;
  product_name: string;
  items: string;
  user_id: string;
  type: string;
  category: string;
  images: Array<{
    url: string;
    public_id: string;
  }>;
  order_file: Array<{
    url: string;
    public_id: string;
  }>;
  ecode: string | null;
  return_in_ngn: number;
  return_in_usd: number;
  status: string | null;
  fund_disbursed: boolean;
  attended_by_id: string | null;
  fund_disbursed_by_id: string | null;
  mark_as_seen: boolean;
  rating: number | null;
  comment: string | null;
  has_received_trading_point: boolean;
  createdAt: string;
  updatedAt: string;
}
