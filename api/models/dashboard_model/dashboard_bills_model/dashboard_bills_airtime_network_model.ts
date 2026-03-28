import { use_dashboard_bills_airtime_networks_query } from '@/api/services/dashboard_services/dashboard_bills_services/dashboard_bills_airtime_network_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Dashboard_Bills_State_Handler } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { collect_user_details } from '@/helper_functions/general_helper_function/collect_user_details';
import { handle_select_contact_helper } from '@/helper_functions/general_helper_function/contact_list_selection_helper_function';
import { get_network_provider } from '@/utils/get_phone_number_network';
import trim_copy_paste_numbers from '@/utils/trim_copy_paste_numbers';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo } from 'react';
import { Keyboard } from 'react-native';

const dashboard_bills_network_model = (endpoint?: string) => {
  const { status, setStatus, loaderRef, errorModalRef, loaderDataState } =
    use_Global_State_Modal_Handler();

  const { userData } = app_screen_context_data();

  const {
    networkRef,
    contactModalRef,
    selected_network,
    set_selected_network,
    phone_number,
    set_phone_number,
    show_label,
    set_show_label,
    selected_network_data,
  } = use_Dashboard_Bills_State_Handler();

  const { isLoading, data, refetch } =
    use_dashboard_bills_airtime_networks_query(
      setStatus,
      loaderRef,
      errorModalRef,
      endpoint
    );

  useEffect(() => {
    if (isLoading) loaderRef.current?.expand();
  }, [isLoading]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const handle_initial_number_selection = async () => {
    if (userData && data) {
      let number = 0 + userData?.phoneNumber?.slice(3);

      await SelectNetwork(number, data);
      set_phone_number(number);
    }
  };

  useEffect(() => {
    handle_initial_number_selection();
  }, [data, userData]);

  const handleInput = async (value: string) => {
    // Handle the numeric value, e.g., store it in the state
    value.length >= 15 ? '0' + value.split(' ').join('').slice(-10) : value;
    const phoneNumberTrimmed = value.split(' ').join('').trim();
    set_phone_number(phoneNumberTrimmed.substring(0, 11));
    SelectNetwork(phoneNumberTrimmed, data);

    if (value.length === 11) Keyboard.dismiss();
  };

  const onFocus = async () => {
    set_show_label(true);
    const pastedPhoneNumber = await trim_copy_paste_numbers();

    if (pastedPhoneNumber) {
      set_phone_number(pastedPhoneNumber);
      SelectNetwork(pastedPhoneNumber, data?.services);
    }
  };

  const onBlur = async () => {
    Keyboard.dismiss();
  };

  const SelectNetwork = useCallback(
    async (value: any, services: any) => {
      const findNumberNetwork = await get_network_provider(value, services);
      set_selected_network(findNumberNetwork);
    },
    [selected_network, phone_number]
  );

  const selectContactFromContactList = useCallback(
    (details: any) => {
      handle_select_contact_helper({
        details,
        collect_user_details,
        contactModalRef,
        errorModalRef,
        setStatus,
        set_phone_number,
        SelectNetwork,
        services: data,
      });
    },
    [phone_number, status]
  );

  const handle_route = () => {
    const data = {
      ...selected_network,
      inputedNumber: phone_number?.startsWith('0')
        ? phone_number
        : '0' + phone_number,
      symbol: '₦',
      serviceCategory: 'airtime',
    };

    router.push({
      pathname: '/dashboard/bills/Bills_Amount_Center',
      params: {
        airtimeParams: JSON.stringify(data),
      },
    });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      networkRef,
      contactModalRef,
      userData,
      selected_network,
      set_selected_network,
      phone_number,
      airtime_loader: isLoading,
      airtime_network: data,
      handleInput,
      onFocus,
      onBlur,
      selectContactFromContactList,
      show_label,
      handle_route,
      selected_network_data,
      loaderDataState,
    }),
    [
      status.description,
      status.title,
      data,
      selected_network,
      phone_number,
      show_label,
      selected_network_data,
      loaderDataState,
    ]
  );
};

export default dashboard_bills_network_model;
