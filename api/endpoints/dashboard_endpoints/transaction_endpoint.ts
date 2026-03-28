import API from '@/api/config';
import { transaction_refund_props } from '@/types/dashboard_types/transaction_view_types';

export const transaction_refund_endpoint = (
  payload: transaction_refund_props
) => API.post('/pay/refund', payload);
