import { use_reset_payment_mutation } from '@/api/services/dashboard_services/collect_services/reset_payment_services';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

export const scan_to_pay_timer_reset_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    set_payment_indicator,
    payment_indicator,
  } = use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { params } = app_screen_extra_context_data();

  const { description, amount } = params;

  const { payment_state, set_payment_state, time_management } =
    use_Scan_To_Pay_Context_Modal_Handler();

  const reset_mutation = use_reset_payment_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    set_payment_state,
  );

  const handle_reset_payment = (regenerate_refetch: any) => {
    loaderRef.current?.expand();

    const payload = {
      amount,
      description,
      currency: 'NGN',
      channel: 'pos-bold',
      companyID,
      regenerate_refetch,
    };

    reset_mutation.mutate(payload);
  };

  const handleRegenerate = (regenerate_refetch: any) => {
    set_payment_indicator(true);

    handle_reset_payment(regenerate_refetch);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      payment_state,
      handleRegenerate,
      time_management,
      payment_indicator,
    }),
    [payment_state, time_management, payment_indicator],
  );
};
