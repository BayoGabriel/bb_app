import { in_app_use_forgot_password_confirm_password_mutation } from '@/api/services/auth_services/in_app_forgot_password_auth_services/in_app_forgot_password_confirm_password_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Pin_State_Handler } from '@/contexts/general_context/use_Pin_State_Context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_validation_main_type } from '@/types/auth_types/sign_up_auth_types';
import { useEffect, useMemo } from 'react';

const in_app_forgot_confirm_passcode_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Get params internally
  const {
    phoneNumber,
    authType,
    otpRefEmail,
    otpEmail,
    otpRefPhone,
    otpPhone,
    email,
    pin,
  } = app_screen_extra_context_data();

  const { pin: c_pin, setPin } = use_Pin_State_Handler();

  const mutation = in_app_use_forgot_password_confirm_password_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  // Form submission handler
  const onValidateSetPassCode = (data: otp_validation_main_type) => {
    mutation?.mutate(data);
  };

  // Wrapper for form submission
  const handleFormSubmit = () => {
    loaderRef?.current?.expand();

    if (email) {
      onValidateSetPassCode({
        pin,
        phoneNumber,
        authType,
        otpRefEmail,
        otpEmail,
        otpRefPhone,
        otpPhone,
        email,
      });
    } else {
      onValidateSetPassCode({
        pin,
        phoneNumber,
        otpRefPhone,
        otpPhone,
      });
    }
  };

  useEffect(() => {
    if (c_pin.length === 6 && c_pin === pin) {
      handleFormSubmit();
    }
  }, [c_pin]);

  // Return all necessary values for the hook
  return useMemo(() => {
    return { status, setStatus, loaderRef, errorModalRef, setPin, pin: c_pin };
  }, [c_pin, status]);
};

export default in_app_forgot_confirm_passcode_model;
