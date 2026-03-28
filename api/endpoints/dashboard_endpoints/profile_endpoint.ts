import API from '@/api/config';
import {
  business_upgrade_props,
  claim_cashback_props,
  profile_address_verification_extention_type,
  profile_business_company_address_verification_advanced_model_type,
  profile_bvn_verification_type,
  profile_document_verification_extention_type,
  profile_email_verificaton_otp_type,
  profile_major_business_company_address_verification_model_type,
  send_email_otp_type,
} from '@/types/dashboard_types/profile_dashboard_view_types';

export const profile_handle_upgrade_endpoint = (payload: any) =>
  API.post('/verification/verify', payload);

export const profile_business_upgrade_endpoint = (
  payload: business_upgrade_props,
  companyID: string
) => API.post(`/company/data/${companyID}`, payload);

export const get_profile_verification_progress_endpoint = () =>
  API.get('/verification/progress');

export const get_company_verification_progress_endpoint = (Id: string) =>
  API.get(`/company/progress/${Id}`);

export const profile_send_otp_endpoint = (payload: send_email_otp_type) =>
  API.post('/auth/send-otp', payload);

export const profile_verify_email_otp_endpoint = (
  payload: profile_email_verificaton_otp_type
) => API.post('/verification/verify-email', payload);

export const profile_bvn_verification_endpoint = (
  payload: profile_bvn_verification_type
) => API.post('/verification/verify-bvn', payload);

export const profile_address_verification_endpoint = (
  payload: profile_address_verification_extention_type
) => API.post('/verification/address', payload);

export const profile_selfie_verification_endpoint = (payload: any) =>
  API.post('/upload/selfie', payload);

export const profile_upload_endpoint = (payload: any) =>
  API.post('/upload/identity', payload);

export const profile_document_verification_endpoint = (
  payload: profile_document_verification_extention_type
) => API.post('/verification/document', payload);

export const profile_business_company_verification_endpoint = (
  payload: profile_business_company_address_verification_advanced_model_type
) => API.post(`/company/add`, payload);

export const profile_business_company_address_verification_endpoint = (
  payload: profile_major_business_company_address_verification_model_type,
  companyId: string
) => API.post(`/company/address/${companyId}`, payload);

export const profile_business_address_upload_endpoint = (
  payload: any,
  endpoint: string
) => API.post(`${endpoint}`, payload);

export const upload_conpany_image_endpoint = (payload: any) => {
  return API.post(`/upload/company/logo/${payload?.companyId}`, payload);
};

export const claim_cashback_endpoint = (payload: claim_cashback_props) =>
  API.post(`/user/cashback/claim`, payload);
