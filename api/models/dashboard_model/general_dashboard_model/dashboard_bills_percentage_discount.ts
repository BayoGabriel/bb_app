import { use_get_pecentage_discount_services_query } from '@/api/services/dashboard_services/general_dashboard_model/get_pecentage_discount_services';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Pin_State_Handler } from '@/contexts/general_context/use_Pin_State_Context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const dashboard_bills_percentage_discount_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { discount, setDiscount } = use_Pin_State_Handler();

  const { selected_network_data } = use_Dashboard_Bills_State_Handler();

  const { refetch, isFetching } = use_get_pecentage_discount_services_query(
    setStatus,
    loaderRef,
    errorModalRef,
    setDiscount,
    selected_network_data?.variation_amount
  );

  const refetch_discount = () => {
    refetch();
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      selected_network_data,
      discount,
      refetch_discount,
      isFetching,
      setDiscount,
    }),
    [status.description, selected_network_data, discount, isFetching]
  );
};

export default dashboard_bills_percentage_discount_model;
