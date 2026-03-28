import { use_set_payment_mutation } from '@/api/services/dashboard_services/collect_services/set_payment_services';
import {
  app_operational_screen_context_data,
  app_screen_context_data,
} from '@/contexts/context';
import { use_Set_Payment_Context_Modal_Handler } from '@/contexts/dashboard_context/set_payment';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { use_debounced_bill_amount_collect_validation } from '@/helper_functions/general_helper_function/use_debounced_bill_amount_collect_validation';
import { payment_data_props } from '@/types/dashboard_types/collection_types';
import { useMemo } from 'react';
import { Keyboard } from 'react-native';
import scan_to_pay_timer_model from './scan_to_pay_timer_model';

const set_payment_model = () => {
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

  const {
    amount,
    set_amount,
    transaction_indicator,
    set_transaction_indicator,
    description,
    setDescription,
    payment_state,
    set_payment_state,
  } = use_Set_Payment_Context_Modal_Handler();

  const { refetch } = scan_to_pay_timer_model();

  const { account, companyID } = app_screen_context_data();

  const { operation_data } = app_operational_screen_context_data();

  const mutation = use_set_payment_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    set_payment_state,
    refetch,
  );

  const handle_make_payment = (data: payment_data_props) => {
    mutation.mutate(data);
  };

  const handle_payment_payload = () => {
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

    const payload = {
      amount,
      description,
      currency: 'NGN',
      channel: 'pos-bold',
      companyID,
    };

    handle_make_payment(payload);
  };

  const { validateAmount } = use_debounced_bill_amount_collect_validation({
    operation_data,
    balance: account?.balance?.available,
    setStatus,
    set_transaction_indicator,
    setLoaderState,
    companyID,
    set_verify,
  });

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      amount,
      set_amount,
      transaction_indicator,
      set_transaction_indicator,
      validateAmount,
      balance: account?.balance?.available,
      description,
      setDescription,
      handle_payment_payload,
      loaderState,
      payment_state,
      verifyNowRef,
      set_verify,
    }),
    [
      status,
      amount,
      transaction_indicator,
      validateAmount,
      account?.balance?.available,
      loaderState,
      description,
      payment_state,
      verify,
    ],
  );
};

export default set_payment_model;
