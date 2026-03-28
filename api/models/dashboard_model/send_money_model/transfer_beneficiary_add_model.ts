import { use_dashboard_transfer_beneficiary_add_mutation } from '@/api/services/dashboard_services/transfer_services/transfer_beneficiary_add_services';
import { use_Send_To_Bold_Context_Modal_Handler } from '@/contexts/dashboard_context/send_to_bold_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { transfer_beneficiary_add_type } from '@/types/dashboard_types/bank_type';
import { useMemo } from 'react';

const dashboard_transfer_beneficary_add_model = (
  type: string,
  serviceCategrory: string,
  beneficiary_refetch?: any
) => {
  const { status, setStatus, loaderRef, errorModalRef, loaderDataState } =
    use_Global_State_Modal_Handler();

  const {
    benficiaryRef,
    beneficiary_adding,
    set_beneficiary_adding,
    set_beneficiary_checker,
  } = use_Send_To_Bold_Context_Modal_Handler();

  const mutation = use_dashboard_transfer_beneficiary_add_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    set_beneficiary_adding,
    set_beneficiary_checker,
    benficiaryRef,
    {
      type: type || '',
      serviceCategrory: serviceCategrory || '',
    },
    beneficiary_refetch
  );

  const handle_validate_form = (data: transfer_beneficiary_add_type) => {
    mutation.mutate(data);
  };

  const handle_add_beneficiary = (data: transfer_beneficiary_add_type) => {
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
      handle_add_beneficiary,
      beneficiary_adding,
    }),
    [status.description, status.title, loaderDataState, beneficiary_adding]
  );
};

export default dashboard_transfer_beneficary_add_model;
