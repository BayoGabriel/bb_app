import { use_Verify_Payment_Context_Modal_Handler } from '@/contexts/dashboard_context/verify_payment_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const verify_payment_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const {} = use_Verify_Payment_Context_Modal_Handler();



  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
    }),
    [status, setStatus, loaderRef, errorModalRef]
  );
};

export default verify_payment_model;
