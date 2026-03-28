import { use_dashboard_bills_airtime_networks_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_airtime_network_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useEffect, useMemo } from 'react';

const dashboard_bills_tv_list_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { isLoading, data, refetch } =
    use_dashboard_bills_airtime_networks_query(
      setStatus,
      loaderRef,
      errorModalRef,
      '/open/bill/tv-subscription'
    );

  useEffect(() => {
    if (isLoading) loaderRef.current?.expand();
  }, [isLoading]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      tv_loader: isLoading,
      tv_list: data,
    }),
    [status.description, data, isLoading]
  );
};

export default dashboard_bills_tv_list_model;
