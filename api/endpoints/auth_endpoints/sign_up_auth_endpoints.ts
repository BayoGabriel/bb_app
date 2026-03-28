import API from '@/api/config';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import { set_pin_confirmation_type } from '@/types/auth_types/sign_up_auth_types';

export const check_user_auth_endpoint = (payload: general_checker_type) => {
  return API.post('/open/check-user-exist', payload);
};

export const sign_up_pin_confirmation_endpoint = (
  payload: set_pin_confirmation_type
) => {
  return API.post('/open/register-user', payload);
};
