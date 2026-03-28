import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import BottomSheet from '@gorhom/bottom-sheet';
import { useMemo, useRef } from 'react';

const payment_request_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();
  const success_modal_ref = useRef<BottomSheet>(null);

  const {
    details,
    amount
  } = use_Scan_To_Pay_Context_Modal_Handler();
  
  const handle_press = () => {
    loaderRef.current?.expand();
  
      setTimeout(() => {
        success_modal_ref.current?.expand();
        loaderRef.current?.close();
      }, 1000);
  }


  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      success_modal_ref,
      details,
      handle_press,
      amount
    }),
    [status, setStatus, loaderRef, errorModalRef, details]
  );
};

export default payment_request_model;
