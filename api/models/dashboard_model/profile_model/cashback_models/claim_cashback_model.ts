import { use_claim_cashback_services_mutation } from '@/api/services/dashboard_services/profile_services/cashback_services/claim_cashback_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { claim_cashback_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import { useMemo } from 'react';

export const claim_cashback_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const mutation = use_claim_cashback_services_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  const handle_claim = (data: claim_cashback_props) => {
    mutation.mutate(data);
  };

  const handle_summited_claim = () => {
    loaderRef?.current?.expand();

    handle_claim({ companyID });
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_summited_claim,
    }),
    [status, setStatus, loaderRef, errorModalRef]
  );
};
