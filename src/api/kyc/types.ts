export interface UserKycPayload {
  type: 'BVN' | 'NIN';
  typeNo: string;
  dob: string;
}
