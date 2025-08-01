export interface ReferralList {
  id: string;
  firstname: string | null;
  lastname: string | null;
  email: string;
  username: string;
}

export interface Referral {
  total_referred: number;
  total_verified_referrals: number;
  total_point_earning: number;
  my_referral_code: string;
  my_referral_list: ReferralList[];
}
