import { use_get_cashback_query } from '@/api/services/dashboard_services/profile_services/cashback_services/get_cashback_service';
import { app_screen_context_data } from '@/contexts/context';
import { use_Cashback_Context_Modal_Handler } from '@/contexts/dashboard_context/cashback_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useEffect, useMemo } from 'react';
import transactions_model from '../../transactions_model/transactions_model';

const cashback_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID, account } = app_screen_context_data();

  const { cashBackDataDisplay, setCashBackDataDisplay } =
    use_Cashback_Context_Modal_Handler();

  const {
    transactions,
    transaction_loading,
    loadmore,
    refresh,
    Load_more_transactions,
    referesh_pull_transactionH_history,
    set_selected_category,
  } = transactions_model();

  useEffect(() => {
    set_selected_category({ name: 'cashback', title: 'Cashback' });

    return () => {
      set_selected_category({ name: '', title: 'All Category' });
    };
  }, []);

  const { data, isLoading, isError, refetch } = use_get_cashback_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID
  );

  console.log(data, 'data____data');

  const structured_data = useMemo(() => {
    if (!data) return [];

    return [
      {
        title: 'Airtime Cashback',
        transactions: data.airtime?.txCounts ?? 0,
        amount: data.airtime?.sum ?? 0,
        percentage: 0,
      },
      {
        title: 'Data Cashback',
        transactions: data.data?.txCounts ?? 0,
        amount: data.data?.sum ?? 0,
        percentage: 0,
      },
      {
        title: 'Electricity Cashback',
        transactions: data.electricity?.txCounts ?? 0,
        amount: data.electricity?.sum ?? 0,
        percentage: 0,
      },
      {
        title: 'TV Cashback',
        transactions: data.tv?.txCounts ?? 0,
        amount: data.tv?.sum ?? 0,
        percentage: 0,
      },
    ];
  }, [data]);

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      cashback_balance: account?.cashBackBalance,
      cashbackData: data,
      structured_data,
      cashBackDataDisplay,
      isLoading,
      isError,
      setCashBackDataDisplay,
      refetch,
      transactions,
      transaction_loading,
      loadmore,
      refresh,
      Load_more_transactions,
      referesh_pull_transactionH_history,
    }),
    [
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      cashBackDataDisplay,
      account?.cashBackBalance,
      data,
      structured_data,
      isLoading,
      isError,
      setCashBackDataDisplay,
      refetch,
      transactions,
      transaction_loading,
      loadmore,
      refresh,
      Load_more_transactions,
      referesh_pull_transactionH_history,
    ]
  );
};

export default cashback_model;
