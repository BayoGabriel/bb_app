import { use_analytic_service_query } from '@/api/services/dashboard_services/analytics_services/analytic_service';
import { app_screen_context_data } from '@/contexts/context';
import { use_Analytics_Context_Modal_Handler } from '@/contexts/dashboard_context/analytics_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const analytic_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID, account, company } = app_screen_context_data();

  const { time_status, set_time_status } =
    use_Analytics_Context_Modal_Handler();

  const { data, isLoading } = use_analytic_service_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    time_status,
  );

  const handle_status_time = (time: string) => {
    set_time_status(time);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      analytic_data: data,
      analytic_loading: isLoading,
      handle_status_time,
      account,
      company,
    }),
    [status, data, isLoading],
  );
};

export default analytic_model;
