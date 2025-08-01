export interface AddPersonalInfoPayload {
  firstname: string;
  lastname: string;
  middlename?: string;
  username: string;
  referral?: string;
}

export interface AddPhonePayload {
  phone: string;
}

export interface VerifyPhoneNumberPayload {
  otp: string;
  phone: string;
}
