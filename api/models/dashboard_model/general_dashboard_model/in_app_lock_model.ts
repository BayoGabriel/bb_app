import { use_dashboard_authentication_mutation } from '@/api/services/dashboard_services/general_dashboard_model/dashboard_authentication_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Pin_State_Handler } from '@/contexts/general_context/use_Pin_State_Context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { use_biometric_auth } from '@/helper_functions/general_helper_function/use_biometric_auth';
import { user_auth_details } from '@/types/dashboard_types/general_dashboard_type';
import { storage_data } from '@/types/general_types/general_type';
import { useMemo } from 'react';

const in_app_lock_model = (handleLoginValidation: () => void) => {
  const { authenticate } = use_biometric_auth();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { accountNumber, deviceID, biometric }: storage_data =
    app_screen_extra_context_data();

  const { inAppRef } = use_Success_Context_Handler();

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
    inAppRef.current?.close();

    loaderRef.current?.expand();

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
    authenticate(
      () => {
        handleFormSubmit('auth');
      },
      {
        promptMessage: 'Confirm your identity',
        fallbackLabel: 'Use PIN',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      },
    );
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      mutation,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      setPin,
      pin,
      authenticate: handle_biometric,
      biometric,
    }),
    [mutation.isPending, status.description, pin],
  );
};

export default in_app_lock_model;
