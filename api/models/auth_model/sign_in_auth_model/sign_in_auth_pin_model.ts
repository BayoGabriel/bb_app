import { use_sign_in_pin_mutation } from '@/api/services/auth_services/sign_in_auth_services/sign_in_pin_services';
import { use_user_and_company_data_function_query } from '@/api/services/general_services/get_user_and_company_services';
import { use_Auth_Set_Pin_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { use_biometric_auth } from '@/helper_functions/general_helper_function/use_biometric_auth';
import { login_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';

const sign_in_auth_pin_model = () => {
  const { authenticate } = use_biometric_auth();

  const { otpRef, phoneNumber, otp, biometric } = app_screen_context_data();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { pin, setPin } = use_Auth_Set_Pin_Modal_Handler();

  // Mutation for API call
  const { refetch }: any = use_user_and_company_data_function_query(
    setStatus,
    loaderRef,
    errorModalRef,
    false,
    '/dashboard/tab_screen',
  );

  const handle_login_validation = () => {
    refetch();
  };

  // Mutation for API call
  const mutation = use_sign_in_pin_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    handle_login_validation,
  );

  // Form submission handler
  const on_login_validate = (data: login_type) => {
    loaderRef.current?.expand();

    const { otp, otpRef, phoneNumber, pin, isBiometric } = data;

    mutation.mutate({ otp, otpRef, phoneNumber, pin, isBiometric });
  };

  // Wrapper for form submission
  const handle_form_submit = (type: string) => {
    loaderRef.current?.expand();

    on_login_validate({
      otp,
      otpRef,
      phoneNumber,
      pin: type === 'pin' ? pin : '',
      isBiometric: type === 'auth' ? true : false,
    });
  };

  useMemo(() => {
    if (pin.length === 6) {
      handle_form_submit('pin');
    }
  }, [pin]);

  const handle_biometric = () => {
    authenticate(() => {
      handle_form_submit('auth');
    });
  };

  // useMemo(() => {
  //   if (mutation.isSuccess) {
  //     setTimeout(() => {
  //       handle_login_validation();
  //     }, 400);
  //   }
  // }, [mutation.isSuccess]);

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
      biometric,
      authenticate: handle_biometric,
    }),
    [status.description, pin],
  );
};

export default sign_in_auth_pin_model;
