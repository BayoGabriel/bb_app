import { use_get_payment_status_query } from '@/api/services/dashboard_services/collect_services/get_payment_status';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { queryClient } from '@/lib/queryClient';
import { useEffect, useMemo } from 'react';

const scan_to_pay_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    payment_indicator,
    set_payment_indicator,
  } = use_Global_State_Modal_Handler();

  const {
    companyID,
    default_company: defaultCompany,
    user_data_refetch,
  } = app_screen_context_data();

  const {
    payment_state,
    set_payment_state,
    time_management,
    pause_time,
    set_pause_time,
  } = use_Scan_To_Pay_Context_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { description, accountNumber, amount } = params;

  const { data, isLoading, refetch } = use_get_payment_status_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    payment_state?.paymentReference,
    set_payment_state,
    set_payment_indicator,
  );

  // useEffect(() => {
  //   refetch();
  // }, []);

  // useFocusEffect(
  //   useCallback(() => {
  //     refetch();
  //   }, [refetch]),
  // );

  console.log(payment_state, 'payment_state?.statuspayment_state?.status');

  useEffect(() => {
    if (payment_state?.status === 'completed') {
      handle_complete_transaction();
    }
  }, [payment_state?.status]);

  const handle_complete_transaction = async () => {
    // queryClient.invalidateQueries({ queryKey: ['user_data'] });

    await user_data_refetch();

    queryClient.invalidateQueries({
      queryKey: ['get_pending_payment_normal'],
    });

    queryClient.invalidateQueries({
      queryKey: ['transaction_overview_history', companyID, 0, 3],
    });

    // queryClient.invalidateQueries({
    //   queryKey: [
    //     'transaction_history',
    //     { page: 0, limit: 10, companyID, category: '', status: '' },
    //   ],
    // });

    // queryClient.invalidateQueries({
    //   queryKey: ['get_pending_payment_normal', companyID],
    // });

    // queryClient.invalidateQueries({
    //   queryKey: ['get_total_notification_count'],
    // });

    // router.replace({
    //   pathname: '/dashboard/payment_collection/Scan_And_Pay_Success_Screen',
    //   params: {
    //     transferParams: JSON.stringify({
    //       ...defaultCompany,
    //       ...payment_state,
    //     }),
    //   },
    // });

    setTimeout(() => {
      // set_payment_state({});

      set_pause_time(true);
    }, 400);
  };

  const handle_refetch = () => {
    loaderRef.current?.expand();

    setTimeout(() => {
      refetch();
    }, 1000);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      description,
      accountNumber,
      amount,
      payment_data: data,
      payment_loader: isLoading,
      payment_state,
      time_management,
      handle_refetch,
      refetch,
      defaultCompany,

      payment_indicator,
      set_payment_indicator,

      pause_time,
      set_pause_time,
    }),
    [
      status?.title,
      data,
      isLoading,
      params,
      payment_state,
      time_management,
      defaultCompany,

      payment_indicator,

      pause_time,
    ],
  );
};

export default scan_to_pay_model;
