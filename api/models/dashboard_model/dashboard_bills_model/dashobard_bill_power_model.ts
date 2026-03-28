import { use_dashboard_bills_airtime_networks_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_airtime_network_services';
import { use_dashboard_beneficiary_checker_serivces_query } from '@/api/services/dashboard_services/general_dashboard_model/dashboard_beneficiary_checker_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import trim_copy_paste_numbers from '@/utils/trim_copy_paste_numbers';
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { Keyboard } from 'react-native';
import dashboard_bills_beneficary_add_model from './dashboard_bill_beneficiary_add_model';
import dashboard_bills_beneficary_model from './dashboard_bills_beneficiary_model';

const dashboard_bills_power_model = (beneficiary_refetch?: any) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    loaderMessage,
    setLoaderMessage,
  } = use_Global_State_Modal_Handler();

  const { userData } = app_screen_context_data();

  const { handle_payout } = dashboard_bills_beneficary_model();

  const { handle_add_payout } =
    dashboard_bills_beneficary_add_model(beneficiary_refetch);

  const {
    benficiaryRemoveRef,
    benficiaryRef,
    powerModalRef,
    power_number,
    set_power_number,
    selected_power,
    set_selected_power,
    show_label,
    set_show_label,
    radioButtons,
    selected_power_type_id,
    set_selected_power_type_id,
    bills_beneficiary,
    beneficiary_checker,
    set_beneficiary_checker,
    beneficiary_adding,
    set_beneficiary_adding,
    remove_beneficiary,
    set_remove_beneficiary,
  } = use_Dashboard_Bills_State_Handler();

  const { refetch: beneficiaryCheckerRefch } =
    use_dashboard_beneficiary_checker_serivces_query(
      setStatus,
      loaderRef,
      errorModalRef,
      benficiaryRef,
      {
        category: 'bill',
        serviceID: selected_power?.title,
        billerNumber: power_number,
      },
      set_beneficiary_checker,
    );

  const { isLoading, data, refetch } =
    use_dashboard_bills_airtime_networks_query(
      setStatus,
      loaderRef,
      errorModalRef,
      '/open/bill/electricity-bill',
    );

  useEffect(() => {
    if (isLoading) {
      setLoaderMessage('getting power list...');

      setTimeout(() => {
        loaderRef.current?.expand();
      }, 50);
    }
  }, [isLoading]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const handleInput = async (value: string) => {
    set_power_number(value);
  };

  const onFocus = async () => {
    set_show_label(true);
    const pastedPhoneNumber = await trim_copy_paste_numbers();

    if (pastedPhoneNumber) {
      set_power_number(pastedPhoneNumber);
    }
  };

  const onBlur = async () => {
    Keyboard.dismiss();
  };

  const handle_submit_request = () => {
    Keyboard.dismiss();

    setLoaderMessage('getting beneficiary...');

    setTimeout(() => {
      loaderRef.current.expand();

      const payload = {
        serviceID: selected_power?.title,
        billerNumber: power_number,
        billType: selected_power_type_id === '1' ? 'prepaid' : 'postpaid',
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
      serviceCategrory: 'electricity-bill',
      serviceID: selected_power?.serviceID,
      serviceName: selected_power?.name,
      customerName: bills_beneficiary?.customerName,
      billerNumber: power_number,
      variationCode: bills_beneficiary?.address,
      billType: selected_power_type_id === '1' ? 'prepaid' : 'postpaid',
    };

    handle_add_payout(payload);
  };

  const handle_route = () => {
    const data = {
      ...selected_power,
      inputedNumber: power_number,
      symbol: '₦',
      serviceCategory: 'electricity-bill',
      billType: selected_power_type_id === '1' ? 'prepaid' : 'postpaid',
    };

    router.push({
      pathname: '/dashboard/bills/Bills_Amount_Center',
      params: {
        airtimeParams: JSON.stringify(data),
      },
    });

    benficiaryRef?.current?.close();
  };

  const handle_router_beneficiry_to_transfer = (item: any) => {
    let payload = {
      image_state: `${item?.serviceID
        ?.split('-')[0]
        .toLowerCase()} electricity`,
      inputedNumber: item?.billerNumber,
      name: item?.serviceName,
      variation: item?.billType,
      billType: item?.billType,
      serviceCategory: item?.serviceCategrory,
      serviceID: item?.serviceID,
      category: item?.category,
      symbol: '₦',
      title: `${item?.serviceID?.split('-')[0]} Electricity`,
    };

    router.push({
      pathname: '/dashboard/bills/Bills_Amount_Center',
      params: {
        airtimeParams: JSON.stringify(payload),
      },
    });

    benficiaryRef.current?.close();
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      powerModalRef,
      benficiaryRef,
      userData,
      selected_power,
      set_selected_power,
      power_number,
      power_loader: isLoading,
      power_list: data,
      handleInput,
      onFocus,
      onBlur,
      show_label,
      handle_route,
      loaderDataState,
      radioButtons,
      selected_power_type_id,
      set_selected_power_type_id,
      handle_submit_request,
      handle_add_beneficiary,
      beneficiary_checker,
      beneficiary_adding,
      benficiaryRemoveRef,
      remove_beneficiary,
      set_remove_beneficiary,
      loaderMessage,
      handle_router_beneficiry_to_transfer,
    }),
    [
      status.description,
      data,
      isLoading,
      selected_power,
      power_number,
      show_label,
      loaderDataState,
      radioButtons,
      selected_power_type_id,
      beneficiary_checker,
      remove_beneficiary,
      loaderMessage,
      bills_beneficiary,
      beneficiary_adding,
    ],
  );
};

export default dashboard_bills_power_model;
