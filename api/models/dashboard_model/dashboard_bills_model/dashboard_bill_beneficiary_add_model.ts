import { use_dashboard_dashboard_add_mutation } from '@/api/services/dashboard_services/general_dashboard_model/dashboard_beneficiary_add_serivices';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { user_bill_beneficiary_add } from '@/types/dashboard_types/general_dashboard_type';
import { useMemo } from 'react';

const dashboard_bills_beneficary_add_model = (beneficiary_refetch?: any) => {
  const { status, setStatus, loaderRef, errorModalRef, loaderDataState } =
    use_Global_State_Modal_Handler();

  const {
    benficiaryRef,
    beneficiary_adding,
    set_beneficiary_adding,
    set_beneficiary_checker,
  } = use_Dashboard_Bills_State_Handler();

  const mutation = use_dashboard_dashboard_add_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    set_beneficiary_adding,
    set_beneficiary_checker,
    benficiaryRef,
    beneficiary_refetch
  );

  const handle_validate_form = (data: user_bill_beneficiary_add) => {
    mutation.mutate(data);
  };

  const handle_add_payout = (data: user_bill_beneficiary_add) => {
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
      handle_add_payout,
      beneficiary_adding,
    }),
    [status.description, status.title, loaderDataState, beneficiary_adding]
  );
};

export default dashboard_bills_beneficary_add_model;
