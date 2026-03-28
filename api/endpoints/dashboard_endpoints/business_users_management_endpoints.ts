import API from '@/api/config';
import {
  manage_user_form_type,
  update_user_form_type,
} from '@/types/auth_types/general_auth_type';

export const get_dashboard_business_user_list_endpoint = (companyID: string) =>
  API.get(`/company/users?companyID=${companyID}`);

export const add_business_user_list_endpoint = (
  payload: manage_user_form_type
) => {
  return API.post('/company/user/add', payload);
};

export const check_business_existing_user_endpoint = (
  companyID: string,
  phoneNumber: string
) => API.get(`/company/user/check?phoneNumber=${phoneNumber}`);

export const update_business_user_endpoint = (
  payload: update_user_form_type
) => {
  return API.post('/company/user/change', payload);
};

export const update_business_status_user_endpoint = (
  payload: update_user_form_type
) => {
  return API.post('/company/user/update', payload);
};
