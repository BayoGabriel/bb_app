import API from '@/api/config';
import {
  clear_notification_props,
  notification_props,
} from '@/types/dashboard_types/general_dashboard_type';

export const get_notification_count_endpoint = (
  companyID: string,
  type: string
) =>
  API.get(`/company/notifications/unread?companyID=${companyID}&type=${type}`);

export const get_total_notification_count_endpoint = (companyID: string) =>
  API.get(`/company/notifications/unread?companyID=${companyID}`);

export const clear_notification_endpoint = (
  payload: clear_notification_props
) => API.post('/company/notifications/read', payload);

export const get_notification_endpoint = (payload: notification_props) =>
  API.get(
    `/company/notifications/${payload?.page}/${payload?.limit}/${payload?.type}?companyID=${payload?.companyID}`
  );
