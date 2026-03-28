import API from '@/api/config';
import {
  user_auth_details,
  user_beneficiary_list_type,
  user_bill_beneficiary_add,
  user_bill_beneficiary_details,
  user_bill_beneficiary_remove,
} from '@/types/dashboard_types/general_dashboard_type';

export const dashboard_authentication_endpoint = (payload: user_auth_details) =>
  API.post('/auth/authenticate', payload);

export const get_dashboard_beneficiary_checker_endpoint = (
  payload: user_bill_beneficiary_details,
) =>
  API.get(
    `/user/beneficiary/check?category=${payload?.category}&billerNumber=${payload?.billerNumber}&serviceID=${payload?.serviceID}`,
  );

export const handle_dashboard_beneficiary_add_endpoint = (
  payload: user_bill_beneficiary_add,
) => API.post(`user/beneficiary/add`, payload);

export const get_dashboard_beneficiary_list = (
  payload: user_beneficiary_list_type,
) =>
  API.get(
    `/user/beneficiary/${payload?.type}?serviceCategrory=${payload?.serviceCategrory}`,
  );

export const handle_dashboard_beneficiary_remove_endpoint = (
  payload: user_bill_beneficiary_remove,
) => API.post(`/user/beneficiary/delete`, payload);

export const get_analytics_endpoint = (companyID: string, time: string) => {
  return API.get(
    `/company/analytics?companyID=${companyID}&time=${time}&currency=NGN`,
  );
};

export const company_upload_image_endpoint = (
  payload: any,
  companyID: string,
) => {
  return API.post(`/upload/company/logo/${companyID}`, payload);
};
