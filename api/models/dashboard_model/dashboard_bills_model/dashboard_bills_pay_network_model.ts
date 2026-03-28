import { use_dashboard_bills_airtime_amount_center_mutation } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_airtime_amount_center_services';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { bill_payment_payload } from '@/types/dashboard_types/bills_view_types';
import { useMemo } from 'react';

const dashboard_bills_pay_network__model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { successModalRef, inAppRef } = use_Success_Context_Handler();

  const mutation = use_dashboard_bills_airtime_amount_center_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    inAppRef
  );

  const handle_validate_form = (data: bill_payment_payload) => {
    mutation.mutate(data);
  };

  const handle_payout = (data: bill_payment_payload) => {
    const payload = data;

    handle_validate_form(payload);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      handle_payout,
      inAppRef,
    }),
    [status.description, loaderRef.current]
  );
};

export default dashboard_bills_pay_network__model;
