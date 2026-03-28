import { use_get_payment_timer_status_query } from '@/api/services/dashboard_services/collect_services/get_payment_timer_status';
import { app_screen_context_data } from '@/contexts/context';
import { use_Set_Payment_Context_Modal_Handler } from '@/contexts/dashboard_context/set_payment';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const scan_to_pay_timer_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { payment_state, set_payment_state } =
    use_Set_Payment_Context_Modal_Handler();

  const { refetch } = use_get_payment_timer_status_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    payment_state?.paymentReference,
    set_payment_state,
  );

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      refetch,
    }),
    [status?.title],
  );
};

export default scan_to_pay_timer_model;
