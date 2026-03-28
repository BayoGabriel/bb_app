import API from '@/api/config';
import {
  cancel_payment_props,
  face_payment_props,
  payment_data_props,
} from '@/types/dashboard_types/collection_types';

export const dashboard_set_payment_endpoint = (payload: payment_data_props) =>
  API.post('/pos/collect', payload);

export const get_payment_status_endpoint = (
  companyID: string,
  paymentReference: string
) => {
  return API.get(`/pos/status/${companyID}/${paymentReference}`);
};

export const get_pending_payment_endpoint = (companyID: string) => {
  return API.get(`/pos/pending/${companyID}`);
};

export const cancel_payment_endpoint = (payload: cancel_payment_props) => {
  return API.post('/pos/cancel', payload);
};

export const collection_face_pay_endpoint = (payload: face_payment_props) => {
  console.log(payload?.paymentReference, 'Loving this work');

  return API.post('/pos/face', payload);
};

export const get_pos_company_details_endpoint = (companyID: string) => {
  return API.get(`/pos/account?companyID=${companyID}`);
};

export const confirm_bank_transfer_endpoint = (
  payload: cancel_payment_props
) => {
  return API.post('/pos/confirm', payload);
};
