import { use_confirm_bank_transfer_services_mutation } from '@/api/services/dashboard_services/collect_services/confirm_bank_transfer_services';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const transfer_payment_collection_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID, default_company, user_data_refetch } =
    app_screen_context_data();

  const { params } = app_screen_extra_context_data();

  const { paymentConfirmation } = use_Scan_To_Pay_Context_Modal_Handler();

  const mutation = use_confirm_bank_transfer_services_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    params,
    user_data_refetch,
  );

  const open_confirm_modal = () => {
    paymentConfirmation?.current?.expand();
  };

  const handle_confirm_payment = () => {
    paymentConfirmation?.current?.close();

    loaderRef.current?.expand();

    setTimeout(() => {
      const payload = {
        paymentReference: params?.paymentReference,
        companyID,
      };

      mutation.mutate(payload);
    }, 300);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      paymentConfirmation,
      params,
      open_confirm_modal,
      handle_confirm_payment,
      default_company,
    }),
    [status, setStatus, loaderRef, errorModalRef, params],
  );
};

export default transfer_payment_collection_model;
