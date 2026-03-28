import API from '@/api/config';
import {
  bill_beneficiary_payload,
  bill_payment_payload,
  simple_payload,
} from '@/types/dashboard_types/bills_view_types';

export const get_dashboard_bills_airtime_networks_endpoint = (
  endpoint?: string
) => API.get(endpoint ?? '');

export const get_dashboard_bills_data_networks_endpoint = (network: string) =>
  API.get(`/open/bill/service/${network}`);

export const dashboard_pay_bills = (payload: bill_payment_payload) =>
  API.post('pay/bill', payload);

export const dashboard_bills_cashback = ({
  amount,
  category,
}: simple_payload) => API.get(`/open/bill/calculate/${amount}/${category}`);

export const get_percentage_discount_services = () => API.get(`/open/util`);

export const dashboard_bills_beneficiary = (
  payload: bill_beneficiary_payload
) => API.post('/open/bill/verify', payload);
