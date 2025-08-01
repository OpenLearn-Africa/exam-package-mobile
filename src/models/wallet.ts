export interface DigitalWallet {
  coin: string;
  token: string;
  address: null | string;
  qrcode: null | string;
  balance: number;
  usdBalance: number;
  cryptoBalance: number;
  ngnBalance: number;
}

export interface NairaVirtualAccount {
  id: string;
  user_id: string;
  type: string;
  balance: number;
  bank_name: string;
  account_name: string;
  account_no: string;
  reference: string;
  is_active: false;
  createdAt: string;
  updatedAt: string;
}

export interface DigitalWalletAddress {
  protocol: string;
  address: string;
  qrcode: string;
}
