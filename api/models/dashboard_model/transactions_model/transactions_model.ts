import { use_transaction_history_query } from '@/api/services/general_services/get_transaction_history_service';
import { app_screen_context_data } from '@/contexts/context';
import { use_Transactions_His_Context_Modal_Handler } from '@/contexts/dashboard_context/transaction_his_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const transactions_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    setLoaderDataState,
  } = use_Global_State_Modal_Handler();

  const {
    page,
    set_page,
    limit,
    set_limit,
    page_limit,
    selected_category,
    set_selected_category,
    selected_status,
    set_selected_status,
    categories_ref,
    status_ref,
    refList,
    loadmore,
    setLoadMore,
    refresh,
    setRefresh,

    transactions_list,
    set_transactions_list,

    history_indicator,
    set_history_indicator,

    pos_transactions_list,
    selected_pos_status,
    selected_pos_method,
  } = use_Transactions_His_Context_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { isLoading, refetch } = use_transaction_history_query(
    setStatus,
    loaderRef,
    errorModalRef,
    page,
    limit,
    companyID,
    selected_category?.name,
    selected_status?.name,
    set_transactions_list,
    setRefresh,
    setLoadMore,
    setLoaderDataState,
  );

  // useFocusEffect(
  //   useCallback(() => {
  //     refetch();
  //   }, [refetch]),
  // );

  const Load_more_transactions = async () => {
    if (transactions_list?.length >= limit) {
      if (!loadmore) {
        setLoadMore(true);

        await set_limit((prev: any) => prev + page_limit);

        setTimeout(() => {
          refetch();
        }, 200);
      }
    }
  };

  const referesh_pull_transactionH_history = async () => {
    if (refresh) return;

    set_page(0);
    setLoadMore(false);
    setRefresh(true);
    refetch();
  };

  const handle_indicator_history = (text: string) => {
    set_history_indicator(text);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      refList,
      errorModalRef,
      transactions: transactions_list,
      transaction_loading: loaderDataState,
      refetch,
      categories_ref,
      status_ref,
      selected_category,
      set_selected_category,
      selected_status,
      set_selected_status,
      loadmore,
      setLoadMore,
      refresh,
      setRefresh,
      Load_more_transactions,
      referesh_pull_transactionH_history,
      loaderDataState,

      history_indicator,
      handle_indicator_history,

      pos_transactions_list,
      selected_pos_status,
      selected_pos_method,
    }),
    [
      status,
      isLoading,
      selected_status,
      selected_category,
      loaderDataState,
      refresh,
      transactions_list,
      history_indicator,

      pos_transactions_list,
      selected_pos_status,
      selected_pos_method,

      loadmore,
    ],
  );
};

export default transactions_model;
