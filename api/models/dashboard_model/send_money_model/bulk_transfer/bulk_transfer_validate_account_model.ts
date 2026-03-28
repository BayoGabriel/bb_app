import { use_dashboard_bulk_transfer_validate_account_mutation } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_validate_account_services';
import { use_Bulk_Transfer_Context_Modal_Handler } from '@/contexts/dashboard_context/bulk_transfer_context';
import { use_Send_To_Bold_Context_Modal_Handler } from '@/contexts/dashboard_context/send_to_bold_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { transfer_validation_type } from '@/types/dashboard_types/bank_type';
import { useMemo } from 'react';

const bulk_transfer_validate_account_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    setLoaderState,
  } = use_Global_State_Modal_Handler();

  const {
    transfer_resolvered_beneficiary,
    set_transfer_resolvered_beneficiary,
  } = use_Send_To_Bold_Context_Modal_Handler();

  const { officeSalaryRef } = use_Bulk_Transfer_Context_Modal_Handler();

  const mutation = use_dashboard_bulk_transfer_validate_account_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    set_transfer_resolvered_beneficiary,
    officeSalaryRef,
    setLoaderState
  );

  const handle_validation_account = (data: transfer_validation_type) => {
    mutation.mutate(data);
  };

  const handle_submit_validation = (data: transfer_validation_type) => {
    const payload = data;

    handle_validation_account(payload);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      loaderDataState,
      handle_submit_validation,
      transfer_resolvered_beneficiary,
    }),
    [
      status.description,
      status.title,
      loaderDataState,
      transfer_resolvered_beneficiary,
    ]
  );
};

export default bulk_transfer_validate_account_model;
