import { User } from '@/models/user';
import request from '../requests';
import { GenericResponse } from '../types';
import { AddPersonalInfoPayload, AddPhonePayload, VerifyPhoneNumberPayload } from './types';

export function addPersonalInfo(payload: AddPersonalInfoPayload) {
  return request.post<GenericResponse<User>>('/users/', payload);
}

export function updatePersonalInfo(payload: Omit<AddPersonalInfoPayload, 'username'>) {
  return request.put<GenericResponse<User>>('/users/', payload);
}

export function addPhoneNumber(payload: AddPhonePayload) {
  return request.post<GenericResponse<User>>('/auth/phone', payload);
}

export function verifyPhoneNumber(payload: VerifyPhoneNumberPayload) {
  return request.post<GenericResponse<User>>('/auth/verify/phone', payload);
}
