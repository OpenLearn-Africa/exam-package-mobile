import { Token } from '@/models/auth';
import { User } from '@/models/user';
import { KycDetails } from '@/models/verification';

export type PinPurpose =
  | 'CREATE_PIN'
  | 'RESET_PIN'
  | 'CHANGE_PHONE'
  | 'UNLOCK_ACCOUNT'
  | 'CREATE_ACCOUNT'
  | 'CREATE_ACCESS_CODE'
  | 'RESET_ACCESS_CODE'
  | 'RESET_PASSWORD'
  | 'VERIFY_PHONE'
  | 'VERIFY_EMAIL';
export interface LoginUserPayload {
  userInfo: string;
  accessCode: boolean;
  password: string;
  source: string;
  fcmToken: string;
}

export interface LoginUserResponse {
  user: User;
  token: Token;
  kyc_details: KycDetails;
}

export interface RequestOtpPayload {
  purpose: PinPurpose;
  user: string;
  channel: 'email' | 'phone';
}

export interface VerifyOtpPayload {
  otp: string;
  email: string;
}

export interface VerifyOtpResponse {
  user: {
    email: string;
    id: string;
    is_email_verified: boolean;
  };
  token: string;
}

export interface CreatePasswordPayload {
  password: string;
  email: string;
  token: string;
}

export interface CreatePasswordResponse {
  token: Token;
  user: {
    email: string;
    id: string;
    is_email_verified: boolean;
  };
}

export interface VerifyPhoneOtpPayload {
  otp: string;
  purpose: string;
}

export interface UpdatePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export interface ListSecurityQuestionsResponse {
  id: string;
  question: string;
}

interface AnswerResponse {
  question_id: string;
  answer: string;
}
export interface SetTransactionPinPayload {
  txnPin: string;
  otpCode: string;
  secureQue: AnswerResponse[];
}
export interface SetAccessCodePayload {
  accessCode: string;
  otpCode: string;
}
