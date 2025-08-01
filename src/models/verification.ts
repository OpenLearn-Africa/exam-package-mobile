export interface KycDetails {
  status: 'verified';
  bvnn_status: 1 | 0;
  ninn_status: 1 | 0;
  selfie_status: 1 | 0;
  document_info_status: 1 | 0;
  address_status: 1 | 0;
  dob_status: 1 | 0;
}

export interface KycInfo {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  username: string;
  date_of_birth: null;
  kyc: {
    id: string;
    user_id: string;
    bvnn: null;
    bvnn_status: 0 | 0;
    hashed_bvnn: null;
    ninn: null;
    ninn_status: 0 | 0;
    hashed_ninn: null;
    document: 'voterscard';
    document_info: null;
    document_info_status: 0 | 0;
    selfie: null;
    selfie_status: 0 | 0;
    address: null;
    address_status: 0 | 0;
    createdAt: string;
    updatedAt: string;
  };
}
