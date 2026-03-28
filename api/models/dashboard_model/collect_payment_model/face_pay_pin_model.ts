import { use_collection_face_pay_mutation } from '@/api/services/dashboard_services/collect_services/collection_face_pay_services';
import { use_Auth_Set_Pin_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { face_payment_props } from '@/types/dashboard_types/collection_types';
import { router } from 'expo-router';
import { useMemo } from 'react';

const face_pay_pin_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
  } = use_Global_State_Modal_Handler();

  const { pin, setPin } = use_Auth_Set_Pin_Modal_Handler();

  const { set_payment_state } = use_Scan_To_Pay_Context_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { user_data_refetch } = app_screen_context_data();

  const handle_data_response = (data: any) => {
    router.replace({
      pathname: `/dashboard/payment_collection/Scan_And_Pay_Success_Screen`,
      params: {
        transferParams: JSON.stringify({ ...params }),
      },
    });

    set_payment_state({});

    loaderRef.current?.close();
    setLoaderState(false);
  };

  const mutation = use_collection_face_pay_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    params?.paymentReference,
    handle_data_response,
    user_data_refetch,
  );

  const handle_submit_face_details = (data: face_payment_props) => {
    mutation.mutate(data);
  };

  const handle_make_payment = () => {
    loaderRef.current?.expand();
    setLoaderState(true);

    const payload = {
      paymentReference: params?.paymentReference,
      companyID: params?.companyID,
      type: 'pin',
      pin,
    };

    handle_submit_face_details(payload);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_make_payment,
      setPin,
      pin,
      loaderState,
      params,
    }),
    [status.description, pin, loaderState, params],
  );
};

export default face_pay_pin_model;
