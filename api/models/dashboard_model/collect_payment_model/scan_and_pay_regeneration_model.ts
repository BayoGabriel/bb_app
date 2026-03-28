import { use_get_payment_regenerate_status_query } from '@/api/services/dashboard_services/collect_services/get_payment_regenerate_status';
import { app_screen_context_data } from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const scan_to_pay_regenerate_model = (handle_restart?: any) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    payment_indicator,
    set_payment_indicator,
  } = use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const {
    payment_state,
    time_management,
    set_time_management,
    set_payment_state,
  } = use_Scan_To_Pay_Context_Modal_Handler();

  const { isLoading, refetch } = use_get_payment_regenerate_status_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    payment_state?.paymentReference,
    set_time_management,
    set_payment_state,
    handle_restart,
    set_payment_indicator,
  );

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      payment_loader: isLoading,
      time_management,
      regenerate_refetch: refetch,
      payment_indicator,
    }),
    [status?.title, isLoading, time_management, payment_indicator],
  );
};

export default scan_to_pay_regenerate_model;
