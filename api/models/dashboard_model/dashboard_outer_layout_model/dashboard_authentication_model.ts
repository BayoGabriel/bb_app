import { use_dashboard_authentication_mutation } from '@/api/services/dashboard_services/general_dashboard_model/dashboard_authentication_services';
import { use_user_and_company_data_function_query } from '@/api/services/general_services/get_user_and_company_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Pin_State_Handler } from '@/contexts/general_context/use_Pin_State_Context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { use_biometric_auth } from '@/helper_functions/general_helper_function/use_biometric_auth';
import { user_auth_details } from '@/types/dashboard_types/general_dashboard_type';
import { storage_data } from '@/types/general_types/general_type';
import { useMemo } from 'react';

const dashboard_authentication_model = () => {
  const { authenticate } = use_biometric_auth();

  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    user_name,
    set_user_name,
  } = use_Global_State_Modal_Handler();

  const {
    accountNumber,
    deviceID,
    biometric,
    firstName,
    lastName,
  }: storage_data = app_screen_context_data();

  const { refetch } = use_user_and_company_data_function_query(
    setStatus,
    loaderRef,
    errorModalRef,
    false,
    '/dashboard/tab_screen',
  );

  const handleLoginValidation = () => {
    refetch();
  };

  const { pin, setPin } = use_Pin_State_Handler();

  // Mutation for API call
  const mutation = use_dashboard_authentication_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    handleLoginValidation,
  );

  // Form submission handler
  const onUserAuthValidate = (data: user_auth_details) => {
    loaderRef.current?.expand();

    const { phoneNumber, pin, isBiometric, deviceID } = data;

    mutation.mutate({ phoneNumber, pin, isBiometric, deviceID });
  };

  // Wrapper for form submission
  const handleFormSubmit = (type: string) => {
    onUserAuthValidate({
      phoneNumber: accountNumber,
      pin: type === 'pin' ? pin : null,
      isBiometric: type === 'auth',
      deviceID,
    });
  };

  useMemo(() => {
    if (pin.length === 6) {
      handleFormSubmit('pin');
    }
  }, [pin]);

  const handle_biometric = () => {
    authenticate(() => {
      handleFormSubmit('auth');
    });
  };

  return useMemo(
    () => ({
      mutation,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      setPin,
      pin,
      biometric,
      authenticate: handle_biometric,
      user_name,
      firstName,
      lastName,
    }),
    [
      mutation.isPending,
      status.description,
      pin,
      user_name,
      accountNumber,
      deviceID,
      biometric,
      firstName,
      lastName,
    ],
  );
};

export default dashboard_authentication_model;
