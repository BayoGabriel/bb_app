import { use_total_notification_count_services_query } from '@/api/services/dashboard_services/profile_services/messages_services/get_total_notification_count';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const get_total_notification_count_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { data, isLoading } = use_total_notification_count_services_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID
  );

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      notifications_unread_count: data ?? {},
      isLoading,
    }),
    [status, data, isLoading]
  );
};

export default get_total_notification_count_model;
