import { use_dashboard_bills_data_networks_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_data_network_Services';
import { use_dashboard_bills_get_cashback_serivces_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_get_cashback_services';
import { use_dashboard_beneficiary_checker_serivces_query } from '@/api/services/dashboard_services/general_dashboard_model/dashboard_beneficiary_checker_services';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Dashboard_Bills_Amount_Handler } from '@/contexts/dashboard_context/dashboard_bills_amount_context';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { bill_payment_payload } from '@/types/dashboard_types/bills_view_types';
import trim_copy_paste_numbers from '@/utils/trim_copy_paste_numbers';
import { useEffect, useMemo } from 'react';
import { Keyboard } from 'react-native';
import dashboard_bills_beneficary_add_model from './dashboard_bill_beneficiary_add_model';
import dashboard_bills_beneficary_model from './dashboard_bills_beneficiary_model';
import dashboard_bills_pay_network__model from './dashboard_bills_pay_network_model';

const dashboard_bills_tv_model = (beneficiary_refetch?: any) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    setLoaderDataState,
    loaderMessage,
    setLoaderMessage,
    verifyNowRef,
  } = use_Global_State_Modal_Handler();

  const { successModalRef, inAppRef } = use_Success_Context_Handler();

  const { account, companyID } = app_screen_context_data();

  const { params } = app_screen_extra_context_data();

  const { handle_payout } = dashboard_bills_beneficary_model();

  const { handle_add_payout } =
    dashboard_bills_beneficary_add_model(beneficiary_refetch);

  const { handle_payout: handle_payout_tv_bills } =
    dashboard_bills_pay_network__model();

  const {
    benficiaryRemoveRef,
    benficiaryRef,
    tvDataRef,
    card_number,
    set_card_number,
    selected_tv,
    set_selected_tv,
    show_label,
    set_show_label,
    bills_beneficiary,
    beneficiary_checker,
    set_beneficiary_checker,
    beneficiary_adding,
    set_beneficiary_adding,
    remove_beneficiary,
    set_remove_beneficiary,
  } = use_Dashboard_Bills_State_Handler();

  const { bills_Review_Ref, bills_cashback, set_bills_cashback } =
    use_Dashboard_Bills_Amount_Handler();

  const { refetch: beneficiaryCheckerRefch } =
    use_dashboard_beneficiary_checker_serivces_query(
      setStatus,
      loaderRef,
      errorModalRef,
      benficiaryRef,
      { category: 'bill', serviceID: params?.title, billerNumber: card_number },
      set_beneficiary_checker,
    );

  const { refetch: refetch_cashback } =
    use_dashboard_bills_get_cashback_serivces_query(
      setStatus,
      loaderRef,
      errorModalRef,
      bills_Review_Ref,
      selected_tv?.variation_amount,
      'data',
      set_bills_cashback,
    );

  const { data, refetch, isLoading } = use_dashboard_bills_data_networks_query(
    setStatus,
    loaderRef,
    errorModalRef,
    params?.title,
    params?.image_state,
    setLoaderDataState,
  );

  useEffect(() => {
    if (isLoading) {
      setLoaderMessage('getting tv list...');

      setTimeout(() => {
        loaderRef.current?.expand();
      }, 50);
    }
  }, [isLoading]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const handleInput = async (value: string) => {
    set_card_number(value);
  };

  const onFocus = async () => {
    set_show_label(true);
    const pastedPhoneNumber = await trim_copy_paste_numbers();

    if (pastedPhoneNumber) {
      set_card_number(pastedPhoneNumber);
    }
  };

  const onBlur = async () => {
    Keyboard.dismiss();
  };

  const handle_submit_request = () => {
    Keyboard.dismiss();

    if (!companyID) {
      verifyNowRef?.current?.present();

      return;
    }

    setLoaderMessage('getting beneficiary...');

    setTimeout(() => {
      loaderRef.current.expand();

      const payload = {
        serviceID: params?.title,
        billerNumber: card_number,
        billType: selected_tv?.variation_code,
        refched: beneficiaryCheckerRefch,
      };

      handle_payout(payload);
    }, 100);
  };

  const handle_add_beneficiary = () => {
    set_beneficiary_adding(true);

    const payload = {
      category: 'bill',
      tag: bills_beneficiary?.customerName,
      serviceCategrory: 'tv-subscription',
      serviceID: params?.title,
      serviceName: selected_tv?.name,
      customerName: bills_beneficiary?.customerName,
      billerNumber: card_number,
      variationCode: selected_tv?.variation_amount,
      billType: selected_tv?.variation_code,
    };

    handle_add_payout(payload);
  };

  const handle_submit_cashback_request = () => {
    benficiaryRef.current?.close();

    setTimeout(() => {
      loaderRef.current?.expand();

      // Call the refetch function to fetch data
      refetch_cashback();
    }, 100);
  };

  const handle_submit_payout = () => {
    bills_Review_Ref.current?.close();

    setTimeout(() => {
      loaderRef.current?.expand();

      const payload: bill_payment_payload = {
        serviceID: params?.serviceID?.toLowerCase(),
        billerNumber: card_number,
        serviceCategrory: `tv-subscription`,
        variationCode: selected_tv?.variation,
        billType: params?.title?.toLowerCase(),
        amount: Number(selected_tv?.variation_amount),
        category: 'bill',
        accountNumber: account?.accountNumber,
        companyID: companyID,
      };

      handle_payout_tv_bills(payload);
    }, 100);
  };

  const handle_router_beneficiry_to_transfer = async (item: any) => {
    benficiaryRef.current?.close();

    setTimeout(async () => {
      loaderRef.current?.expand();

      await set_selected_tv({
        image_state: item?.serviceID,
        serviceID: item?.serviceID,
        name: item?.serviceName,
        title: item?.serviceName,
        variation: item?.billType,
        variation_amount: item?.variationCode,
        variation_code: item?.billType,
      });

      await set_card_number(item?.billerNumber);

      refetch_cashback();
    }, 100);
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
      tvDataRef,
      benficiaryRef,
      benficiaryRemoveRef,
      bills_Review_Ref,
      successModalRef,
      inAppRef,
      selected_tv,
      set_selected_tv,
      card_number,
      set_card_number,
      tv_loader: isLoading,
      tv_sub_list: data,
      handleInput,
      show_label,
      onFocus,
      onBlur,
      loaderDataState,
      handle_submit_request,
      params,
      bills_beneficiary,
      beneficiary_checker,
      beneficiary_adding,
      handle_add_beneficiary,
      balance: account?.balance?.available,
      handle_submit_payout,
      bills_cashback,
      handle_submit_cashback_request,
      cancel_modal_on_press,
      remove_beneficiary,
      set_remove_beneficiary,
      loaderMessage,
      verifyNowRef,
      handle_router_beneficiry_to_transfer,
    }),
    [
      status.description,
      status.title,
      data,
      show_label,
      card_number,
      loaderDataState,
      selected_tv,
      isLoading,
      params,
      bills_beneficiary,
      beneficiary_checker,
      beneficiary_adding,
      bills_cashback,
      remove_beneficiary,
      loaderMessage,
    ],
  );
};

export default dashboard_bills_tv_model;
