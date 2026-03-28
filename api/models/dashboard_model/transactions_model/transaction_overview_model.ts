import { use_transaction_history_overview_query } from '@/api/services/general_services/get_transaction_history_overview_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const transactions_overview_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { isLoading, data, refetch } = use_transaction_history_overview_query(
    setStatus,
    loaderRef,
    errorModalRef,
    0,
    3,
    companyID,
  );

  // useFocusEffect(
  //   useCallback(() => {
  //     refetch();
  //   }, [refetch]),
  // );

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      transactions: data,
      transaction_loading: isLoading,
      refetch,
    }),
    [status, isLoading, data],
  );
};

export default transactions_overview_model;
