import { use_dashboard_beneficiary_list_serivces_query } from '@/api/services/dashboard_services/general_dashboard_model/get_dashboard_beneficiary_list_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useEffect, useMemo } from 'react';

const dashboard_bills_beneficary_list_model = (
  type: string,
  serviceCategrory: string
) => {
  const { status, setStatus, loaderRef, errorModalRef, loaderDataState } =
    use_Global_State_Modal_Handler();

  const { refetch, isLoading, data } =
    use_dashboard_beneficiary_list_serivces_query(
      setStatus,
      loaderRef,
      errorModalRef,
      { type, serviceCategrory }
    );

  useEffect(() => {
    setTimeout(() => {
      refetch();
    }, 100);
  }, [refetch]);

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      loaderDataState,
      beneficiary_list_loader: isLoading,
      beneficiary_list: data,
      beneficiary_refetch: refetch,
    }),
    [status.description, isLoading, data]
  );
};

export default dashboard_bills_beneficary_list_model;
