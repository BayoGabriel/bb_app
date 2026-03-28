import API from '@/api/config';
import {
  transfer_beneficiary_add_type,
  transfer_beneficiary_checker_type,
  transfer_payout_payment_payload_type,
  transfer_validation_type,
} from '@/types/dashboard_types/bank_type';

export const dashboard_account_validation_endpoint = (
  payload: transfer_validation_type
) => API.post('/open/bank/resolve', payload);

export const get_transfer_beneficiary_checker_endpoint = (
  payload: transfer_beneficiary_checker_type
) =>
  API.get(
    `/user/beneficiary/check?category=${payload?.category}&accountNumber=${payload?.accountNumber}`
  );

export const transfer_beneficiary_add_endpoint = (
  payload: transfer_beneficiary_add_type
) => API.post(`/user/beneficiary/add`, payload);

export const dashboard_transfer_payout_endpoint = (
  payload: transfer_payout_payment_payload_type,
  endpoint: string
) => {
  console.log(payload, endpoint, 'payload_____payload');

  return API.post(endpoint, payload);
};

export const get_all_banks_endpoint = () => API.get(`/open/bank/institutions`);
