import { use_dashboard_dashboard_remove_mutation } from '@/api/services/dashboard_services/general_dashboard_model/dashboard_beneficiary_remove_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { user_bill_beneficiary_remove } from '@/types/dashboard_types/general_dashboard_type';
import { useMemo } from 'react';

const dashboard_bills_beneficary_remove_model = (beneficiary_refetch?: any) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderMessage,
    setLoaderMessage,
  } = use_Global_State_Modal_Handler();

  const mutation = use_dashboard_dashboard_remove_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    beneficiary_refetch
  );

  const handle_validate_form = (data: user_bill_beneficiary_remove) => {
    mutation.mutate(data);
  };

  const handle_add_payout = (data: user_bill_beneficiary_remove) => {
    setLoaderMessage('Removing Beneficiary...');

    loaderRef?.current?.expand();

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
      loaderMessage,
      handle_add_payout,
    }),
    [status.description, status.title, loaderMessage]
  );
};

export default dashboard_bills_beneficary_remove_model;
