import { DigitalWalletAddress } from '@/models/wallet';

export interface AssignDigitalWalletPayload {
  tokenName: string;
}

export interface AssignDigitalWalletResponse {
  tokenName: string;
  address: Array<DigitalWalletAddress>;
}
