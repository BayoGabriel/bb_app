import { use_operational_function_query } from '@/api/services/dashboard_services/general_dashboard_model/get_operational_function_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const get_operational_data_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Mutation for API call
  const { isLoading, data }: any = use_operational_function_query(
    setStatus,
    loaderRef,
    errorModalRef
  );

  // console.log(data, "Hello operational data");
  // Return all necessary values for the hook
  return useMemo(() => {
    return {
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      operation_loading: isLoading,
      operation_data: data,
    };
  }, [data, isLoading, status.description]);
};

export default get_operational_data_model;
