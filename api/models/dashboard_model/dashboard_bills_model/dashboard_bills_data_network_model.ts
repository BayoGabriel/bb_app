import { use_dashboard_bills_data_networks_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_data_network_Services';
import { use_dashboard_bills_get_cashback_serivces_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_get_cashback_services';
import {
  app_operational_screen_context_data,
  app_screen_context_data,
} from '@/contexts/context';
import { use_Dashboard_Bills_Amount_Handler } from '@/contexts/dashboard_context/dashboard_bills_amount_context';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Pin_State_Handler } from '@/contexts/general_context/use_Pin_State_Context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { bill_payment_payload } from '@/types/dashboard_types/bills_view_types';
import { useEffect, useMemo } from 'react';
import dashboard_bills_pay_network__model from './dashboard_bills_pay_network_model';

const dashboard_bills_data_network_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    setLoaderDataState,
    verifyNowRef,
  } = use_Global_State_Modal_Handler();

  const { successModalRef, inAppRef } = use_Success_Context_Handler();

  const { discount } = use_Pin_State_Handler();

  const { account, companyID } = app_screen_context_data();

  const { operation_data } = app_operational_screen_context_data();

  const {
    networkDataRef,
    selected_network_data,
    set_selected_network_data,
    selected_network,
    phone_number,
  } = use_Dashboard_Bills_State_Handler();

  const { bills_Review_Ref, bills_cashback, set_bills_cashback } =
    use_Dashboard_Bills_Amount_Handler();

  const { refetch: refetch_cashback } =
    use_dashboard_bills_get_cashback_serivces_query(
      setStatus,
      loaderRef,
      errorModalRef,
      bills_Review_Ref,
      selected_network_data?.variation_amount,
      'data',
      set_bills_cashback
    );

  const { data, refetch } = use_dashboard_bills_data_networks_query(
    setStatus,
    loaderRef,
    errorModalRef,
    selected_network?.title,
    selected_network?.image_state,
    setLoaderDataState
  );

  useEffect(() => {
    if (selected_network?.title) {
      refetch();
    }
  }, [selected_network]);

  const refetch_data = () => {
    setTimeout(() => {
      refetch();
    }, 1000);
  };

  const handle_submit_request = () => {
    if (!companyID) {
      verifyNowRef?.current?.present();

      return;
    }

    loaderRef.current?.expand();

    // Call the refetch function to fetch data
    refetch_cashback();
  };

  const { handle_payout } = dashboard_bills_pay_network__model();

  const handle_submit_payout = () => {
    bills_Review_Ref.current?.close();

    loaderRef.current?.expand();

    const payload: bill_payment_payload = {
      serviceID: selected_network?.serviceID?.toLowerCase(),
      billerNumber: phone_number,
      serviceCategrory: `data`,
      variationCode: selected_network?.variation,
      billType: selected_network?.title?.toLowerCase(),
      amount: Number(selected_network_data?.variation_amount),
      category: 'bill',
      dataDiscountApplied: discount,
      accountNumber: account?.accountNumber,
      companyID: companyID,
    };

    handle_payout(payload);
  };

  const cancel_modal_on_press = () => {
    successModalRef.current?.close();
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      networkDataRef,
      successModalRef,
      inAppRef,
      data_network: data,
      selected_network_data,
      set_selected_network_data,
      refetch_data,
      loaderDataState,
      setLoaderDataState,
      handle_submit_request,
      bills_cashback,
      balance: account?.balance?.available,
      bills_Review_Ref,
      handle_submit_payout,
      operation_data,
      phone_number,
      discount,
      cancel_modal_on_press,
      verifyNowRef,
    }),
    [
      status.description,
      data,
      selected_network,
      selected_network_data,
      loaderDataState,
      bills_cashback,
      account,
      phone_number,
      discount,
    ]
  );
};

export default dashboard_bills_data_network_model;
