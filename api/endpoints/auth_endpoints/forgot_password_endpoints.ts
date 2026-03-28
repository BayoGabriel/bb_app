import API from '@/api/config';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import { otp_validation_main_type } from '@/types/auth_types/sign_up_auth_types';

export const basic_User_Data_Endpoint = (payload: general_checker_type) => {
  return API.get(`/open/user/basic/${payload?.phoneNumber}`);
};

export const change_User_Pin_Endpoint = (payload: otp_validation_main_type) =>
  API.post('/auth/change-pin', payload);

export const forgot_otp_validation_endpoint = (
  payload: otp_validation_main_type,
) => API.post('/open/otp/verify', payload);

export const forgot_confirm_password_validation_endpoint = (
  payload: otp_validation_main_type,
) => {
  return API.post('/auth/change-pin', payload);
};
