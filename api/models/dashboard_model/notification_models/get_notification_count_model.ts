import { use_notification_count_services_query } from '@/api/services/dashboard_services/profile_services/messages_services/get_notification_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';
import clear_notification_model from './clear_notification_model';

const get_notification_count_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { handle_update_notification } = clear_notification_model();

  const { companyID } = app_screen_context_data();

  const { data, isLoading } = use_notification_count_services_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID
  );

  const handle_clear_notification = () => {
    loaderRef?.current?.expand();

    const payload = { _id: '', type: 'all', companyID };

    handle_update_notification(payload);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      notifications_unread_count: data ?? {},
      isLoading,
      handle_clear_notification,
    }),
    [status, data, isLoading]
  );
};

export default get_notification_count_model;
