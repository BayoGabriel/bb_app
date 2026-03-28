import { use_dashboard_bills_get_cashback_serivces_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_get_cashback_services';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Dashboard_Bills_Amount_Handler } from '@/contexts/dashboard_context/dashboard_bills_amount_context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { use_debounced_bill_amount_validation } from '@/helper_functions/general_helper_function/use_debounce_bills_amount_validation';
import { bill_payment_payload } from '@/types/dashboard_types/bills_view_types';
import { useMemo } from 'react';
import { Keyboard } from 'react-native';
import dashboard_bills_pay_network__model from './dashboard_bills_pay_network_model';

const dashboard_bills_airtime_network_amount_center_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
    verifyNowRef,
    verify,
    set_verify,
  } = use_Global_State_Modal_Handler();

  const { successModalRef, inAppRef } = use_Success_Context_Handler();

  const {
    bills_Review_Ref,
    bills_cashback,
    set_bills_cashback,
    amount,
    set_amount,
    transaction_indicator,
    set_transaction_indicator,
  } = use_Dashboard_Bills_Amount_Handler();

  const { userData, account, companyID } = app_screen_context_data();

  const { params } = app_screen_extra_context_data();

  const { refetch } = use_dashboard_bills_get_cashback_serivces_query(
    setStatus,
    loaderRef,
    errorModalRef,
    bills_Review_Ref,
    amount,
    params?.serviceCategory,
    set_bills_cashback,
  );

  const { handle_payout } = dashboard_bills_pay_network__model();

  const handle_submit_payout = () => {
    bills_Review_Ref.current?.close();

    loaderRef.current?.expand();

    const payload: bill_payment_payload = {
      serviceID: params?.serviceID?.toLowerCase(),
      billerNumber: params?.inputedNumber,
      serviceCategrory: params?.serviceCategory,
      variationCode: params?.variation,
      billType: params?.title?.toLowerCase(),
      amount: Number(amount),
      category: 'bill',
      accountNumber: account?.accountNumber,
      companyID: companyID,
    };

    handle_payout(payload);
  };

  const handle_submit_request = () => {
    Keyboard.dismiss();

    if (verify) {
      verifyNowRef?.current?.present();

      return;
    }

    if (loaderState) {
      errorModalRef.current?.expand();

      return;
    }

    loaderRef.current?.expand();

    // Call the refetch function to fetch data
    refetch();
  };

  const { validateAmount } = use_debounced_bill_amount_validation({
    params,
    balance: account?.balance?.available,
    setStatus,
    set_transaction_indicator,
    setLoaderState,
    companyID,
    set_verify,
  });

  const handle_clear_state = () => {
    setStatus({
      description: ``,
      error: false,
      title: '',
    });
  };

  const cancel_modal_on_press = () => {
    set_amount('0');

    successModalRef.current?.close();
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      inAppRef,
      errorModalRef,
      bills_Review_Ref,
      successModalRef,
      userData,
      amount,
      set_amount,
      params,
      transaction_indicator,
      set_transaction_indicator,
      validateAmount,
      handle_submit_payout,
      handle_submit_request,
      handle_clear_state,
      cancel_modal_on_press,
      bills_cashback,
      balance: account?.balance?.available,
      loaderState,
      verifyNowRef,
      set_verify,
    }),
    [
      status.description,
      transaction_indicator,
      validateAmount,
      amount,
      params,
      bills_cashback,
      loaderState,
      verify,
    ],
  );
};

export default dashboard_bills_airtime_network_amount_center_model;
