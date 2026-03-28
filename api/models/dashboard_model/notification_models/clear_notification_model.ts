import { use_clear_notification_mutation } from '@/api/services/dashboard_services/profile_services/messages_services/clear_notification_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { clear_notification_props } from '@/types/dashboard_types/general_dashboard_type';
import { useMemo } from 'react';

const clear_notification_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Mutation for API call
  const mutation = use_clear_notification_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  const handle_clear_notification = async (data: clear_notification_props) => {
    mutation.mutate(data);
  };

  const handle_update_notification = async (data: clear_notification_props) => {
    handle_clear_notification(data);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_update_notification,
      mutation,
    }),
    [mutation.isPending, status.description, status.title]
  );
};

export default clear_notification_model;
