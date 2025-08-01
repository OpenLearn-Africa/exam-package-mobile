export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstname: string;
  lastname: string;
  balance: {
    ngn_balance: string;
    usd_balance: string;
  };
  user_status: string;
  is_email_verified: boolean;
  is_phone_verified: boolean;
  middlename?: string;
  access_code: boolean;
  txn_pin: boolean;
}
