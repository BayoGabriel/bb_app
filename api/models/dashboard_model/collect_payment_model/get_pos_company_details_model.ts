import { use_get_pos_company_details_services_query } from '@/api/services/dashboard_services/collect_services/get_pos_company_details_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const get_pos_company_details_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    payment_indicator,
    set_payment_indicator,
  } = use_Global_State_Modal_Handler();

  const { payment_state, set_pause_time } =
    use_Scan_To_Pay_Context_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { refetch } = use_get_pos_company_details_services_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    payment_state,
    set_payment_indicator,
    set_pause_time,
  );

  const handle_get_pos_details = () => {
    loaderRef?.current?.expand();

    setTimeout(() => {
      refetch();
    }, 200);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_get_pos_details,
      payment_indicator,
    }),
    [status?.title, payment_indicator],
  );
};

export default get_pos_company_details_model;
