import { bulk_payment_adding_account_details_services } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_adding_account_details_services';
import { use_Bulk_Transfer_Context_Modal_Handler } from '@/contexts/dashboard_context/bulk_transfer_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { bulk_adding_account_details_props } from '@/types/dashboard_types/bank_type';
import { useMemo } from 'react';

export const bulk_payment_adding_account_details_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { editModalRef } = use_Bulk_Transfer_Context_Modal_Handler();

  const mutation = bulk_payment_adding_account_details_services(
    setStatus,
    loaderRef,
    errorModalRef,
    editModalRef
  );

  const handle_adding_group = (data: bulk_adding_account_details_props) => {
    mutation.mutate(data);
  };

  const handle_adding_inputed_data = (
    data: bulk_adding_account_details_props
  ) => {
    handle_adding_group(data);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_adding_inputed_data,
    }),
    [status.title]
  );
};
