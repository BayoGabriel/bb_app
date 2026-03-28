import { use_dashboard_bills_beneficiary_mutation } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_beneficiary_services';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { bill_beneficiary_payload } from '@/types/dashboard_types/bills_view_types';
import { useMemo } from 'react';

const dashboard_bills_beneficary_model = () => {
  const { status, setStatus, loaderRef, errorModalRef, loaderDataState } =
    use_Global_State_Modal_Handler();

  const { bills_beneficiary, set_bills_beneficiary } =
    use_Dashboard_Bills_State_Handler();

  const mutation = use_dashboard_bills_beneficiary_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    set_bills_beneficiary
  );

  const handle_validate_form = (data: bill_beneficiary_payload) => {
    mutation.mutate(data);
  };

  const handle_payout = (data: bill_beneficiary_payload) => {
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
      loaderDataState,
      bills_beneficiary,
      handle_payout,
    }),
    [status.description, status.title, loaderDataState, bills_beneficiary]
  );
};

export default dashboard_bills_beneficary_model;
