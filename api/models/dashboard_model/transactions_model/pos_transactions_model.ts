import { use_pos_transaction_history_query } from '@/api/services/general_services/get_pos_transaction_history_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Transactions_His_Context_Modal_Handler } from '@/contexts/dashboard_context/transaction_his_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo } from 'react';

const pos_transactions_model = () => {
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
    pos_limit,
    set_pos_limit,
    page_limit,
    selected_category,
    selected_status,
    refList,
    pos_load_more,
    set_pos_load_more,
    refresh,
    setRefresh,

    pos_transactions_list,
    set_pos_transactions_list,

    history_indicator,

    pos_status_ref,
    pos_payment_method_ref,

    selected_pos_status,
    set_selected_pos_status,
    selected_pos_method,
    set_selected_pos_method,
  } = use_Transactions_His_Context_Modal_Handler();

  const { companyID, default_company } = app_screen_context_data();

  const { isLoading, refetch } = use_pos_transaction_history_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    Number(page + 1),
    pos_limit,
    selected_pos_status?.name,
    selected_pos_method?.name,
    set_pos_transactions_list,
    setRefresh,
    set_pos_load_more,
    setLoaderDataState,
  );

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const pos_load_more_transactions = async () => {
    if (pos_transactions_list?.length >= pos_limit) {
      if (!pos_load_more) {
        set_pos_load_more(true);

        await set_pos_limit((prev: any) => prev + page_limit);

        setTimeout(() => {
          refetch();
        }, 200);
      }
    }
  };

  const referesh_pull_pos_transactionH_history = async () => {
    if (refresh) return;

    set_page(0);
    set_pos_load_more(false);
    setRefresh(true);
    refetch();
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      refList,
      errorModalRef,
      pos_transactions_list: pos_transactions_list,
      pos_transaction_loading: loaderDataState,
      refetch,
      selected_category,
      selected_status,
      pos_load_more,
      set_pos_load_more,
      refresh,
      setRefresh,
      pos_load_more_transactions,
      referesh_pull_pos_transactionH_history,
      loaderDataState,

      history_indicator,

      pos_status_ref,
      pos_payment_method_ref,

      set_selected_pos_status,
      set_selected_pos_method,

      selected_pos_status,
      selected_pos_method,

      default_company,
    }),
    [
      status,
      isLoading,
      selected_status,
      selected_category,
      loaderDataState,
      refresh,
      pos_transactions_list,
      history_indicator,
      selected_pos_status,
      selected_pos_method,
      pos_load_more,
    ],
  );
};

export default pos_transactions_model;
