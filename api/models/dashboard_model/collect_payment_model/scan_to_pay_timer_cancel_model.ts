import { use_cancel_payment_status_mutation } from '@/api/services/dashboard_services/collect_services/cancel_payment_status_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';
import scan_to_pay_cancel_status_model from './scan_and_pay_cancel_status_model';

export const scan_to_pay_timer_cancel_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderState,
    payment_indicator,
    set_payment_indicator,
  } = use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { cancel_refetch } = scan_to_pay_cancel_status_model();

  const { payment_state, time_management } =
    use_Scan_To_Pay_Context_Modal_Handler();

  const mutation = use_cancel_payment_status_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderState,
  );

  const handle_cancel_payment = () => {
    set_payment_indicator(true);

    loaderRef.current?.expand();

    const payload = {
      paymentReference: payment_state?.paymentReference,
      companyID,
      handle_restart: cancel_refetch,
    };

    mutation.mutate(payload);
  };

  const handle_cancel_payment_for_timer = (pause: any) => {
    set_payment_indicator(true);

    loaderRef.current?.expand();

    const payload = {
      paymentReference: payment_state?.paymentReference,
      companyID,
      handle_restart: cancel_refetch,
      pause,
    };

    mutation.mutate(payload);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      payment_state,
      time_management,
      handle_cancel_payment,
      handle_cancel_payment_for_timer,
      payment_indicator,
    }),
    [status.title, payment_state, time_management, payment_indicator],
  );
};
