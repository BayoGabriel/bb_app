import API from '@/api/config';
import {
  bulk_adding_account_details_props,
  bulk_adding_group_props,
  bulk_delete_group_props,
  bulk_payment_transfer_props,
} from '@/types/dashboard_types/bank_type';

export const bulk_transfer_adding_group_endpoint = (
  payload: bulk_adding_group_props,
) => API.post('/company/group/create', payload);

export const get_bulk_transfer_group_endpoint = (companyId: string) =>
  API.get(`/company/group/${companyId}`);

export const bulk_transfer_delete_group_endpoint = (
  payload: bulk_delete_group_props,
) => {
  return API.post('/company/group/delete', payload);
};

export const bulk_transfer_delete_account_endpoint = (
  payload: bulk_delete_group_props,
) => {
  return API.post('/company/group/account/delete', payload);
};

export const bulk_transfer_update_account_endpoint = (
  payload: bulk_delete_group_props,
) => {
  return API.post('/company/group/amount', payload);
};

export const bulk_transfer_adding_account_details_endpoint = (
  payload: bulk_adding_account_details_props,
) => {
  return API.post('/company/group/add', payload);
};

export const bulk_transfer_transfer_endpoint = (
  payload: bulk_payment_transfer_props,
) => {
  return API.post('/pay/bulk', payload);
};
