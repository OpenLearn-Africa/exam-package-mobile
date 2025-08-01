import request from '../requests';
import { BaseResponse, GenericResponse } from '../types';
import {
  CreatePasswordPayload,
  CreatePasswordResponse,
  ListSecurityQuestionsResponse,
  LoginUserPayload,
  LoginUserResponse,
  RequestOtpPayload,
  SetAccessCodePayload,
  SetTransactionPinPayload,
  UpdatePasswordPayload,
  VerifyOtpPayload,
  VerifyOtpResponse,
  VerifyPhoneOtpPayload,
} from './types';

export function loginUser(payload: LoginUserPayload) {
  return request.post<GenericResponse<LoginUserResponse>>('/auth/login', payload);
}

export function requestOtp(payload: RequestOtpPayload) {
  return request.post<BaseResponse>('/auth/otp', payload);
}

export function verifyEmailOtp(payload: VerifyOtpPayload) {
  return request.post<GenericResponse<VerifyOtpResponse>>('/auth/email', payload);
}

export function createPassword({ token, ...payload }: CreatePasswordPayload) {
  return request.post<GenericResponse<CreatePasswordResponse>>('/auth/password', payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export function verifyPhoneOtp(payload: VerifyPhoneOtpPayload) {
  return request.post<BaseResponse>('/auth/email', payload);
}

export function updatePassword(payload: UpdatePasswordPayload) {
  return request.put<GenericResponse<CreatePasswordResponse>>('/auth/password', payload);
}

export function listSecurityQuestions() {
  return request.get<GenericResponse<ListSecurityQuestionsResponse[]>>('/auth/security-questions');
}

export function setAccessCode(payload: SetAccessCodePayload) {
  return request.post<BaseResponse>('/auth/access-code', payload);
}

export function setTransactionPin(payload: SetTransactionPinPayload) {
  return request.post<BaseResponse>('/auth/trans-pin', payload);
}
