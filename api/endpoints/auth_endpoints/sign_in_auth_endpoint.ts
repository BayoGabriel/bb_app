import API from '@/api/config';
import { login_type } from '@/types/auth_types/general_auth_type';

export const sign_in_pin_ndpoint = (payload: login_type) => {
  return API.post('/auth/login', payload);
};
