import API from '@/api/config';

import {
  auth_type,
  otp_validating_work_type,
  otp_validation_type,
  send_otp_type,
} from '@/types/auth_types/general_auth_type';

export const send_otp_endpoint = (payload: send_otp_type) => {
  return API.post('/auth/send-otp', payload);
};

export const resend_validate_otp_endpoint = (
  payload: otp_validating_work_type,
) => {
  return API.post('/auth/send-otp', payload);
};

export const resend_validate_otp_new_user_endpoint = (
  payload: otp_validating_work_type,
) => {
  return API.post('/open/check-user-exist', payload);
};

export const send_in_otp_endpoint = (payload: auth_type) =>
  API.post('/auth/send-otp', payload);

export const otp_validation_endpoint = (payload: otp_validation_type) =>
  API.post('/open/otp/verify', payload);

export const get_user_datas_endpoint = () => API.get('/user/data');

export const get_company_datas_endpoint = (CompanyID: string) =>
  API.get(`/company/data/${CompanyID}?isSwitch=true`);

export const get_company_datas_without_switch_endpoint = (CompanyID: string) =>
  API.get(`/company/data/${CompanyID}`);

export const get_operation_data_endpoint = () => API.get(`/open/fees`);

export const get_transaction_history_endpoint = (
  page: number,
  limit: number,
  CompanyID: string,
  category: string,
  status: string,
) => {
  return API.get(
    `/company/transactions/${page}/${limit}?companyID=${CompanyID}&category=${category}&status=${status}&currency=NGN`,
  );
};

export const get_pos_transaction_history_endpoint = (
  page: number,
  limit: number,
  status: string,
  method: string,
  CompanyID: string,
) => {
  return API.get(
    `/pos/payments/${CompanyID}?page=${page}&limit=${limit}&status=${status}&collectionMethod=${method}`,
  );
};

export const get_transaction_details_endpoint = (TransactionID: string) =>
  API.get(`/user/transactions/${TransactionID}`);

export const get_account_statement_endpoint = (
  userID: string,
  content: string,
) => {
  return API.get(`/open/statement/${userID}/${content}`);
};

export const get_unread_notification_endpoint = (companyID: string) =>
  API.get(`/user/notifications/unread/${companyID}`);

export const clear_all_notification_endpoint = (companyID: string) =>
  API.post(`/user/notifications/read/${companyID}`);

export const get_account_limit_endpoint = (
  companyID: string,
  accountID: string,
) => API.get(`/company/account/limit/${companyID}/${accountID}`);

export const get_user_cashback_transaction = (companyID: string) =>
  API.get(`/company/cashback/counts?companyID=${companyID}`);
