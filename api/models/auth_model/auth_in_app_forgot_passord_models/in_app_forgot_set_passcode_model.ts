import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Pin_State_Handler } from '@/contexts/general_context/use_Pin_State_Context';
import { otp_validation_main_type } from '@/types/auth_types/sign_up_auth_types';
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';

const in_app_forgot_set_passcode_model = () => {
  // Get params internally
  const {
    phoneNumber,
    authType,
    otpRefEmail,
    otpEmail,
    otpRefPhone,
    otpPhone,
    email,
  } = app_screen_extra_context_data();

  const { pin, setPin } = use_Pin_State_Handler();

  // Form submission handler
  const onValidateSetPassCode = (data: otp_validation_main_type) => {
    const {
      pin,
      phoneNumber,
      authType,
      otpRefEmail,
      otpEmail,
      otpRefPhone,
      otpPhone,
      email,
    } = data;

    router.push({
      pathname: '/dashboard/profile/security/change_passcode/Confirm_Passcode',
      params: {
        pin,
        phoneNumber,
        authType,
        otpRefEmail,
        otpEmail,
        otpRefPhone,
        otpPhone,
        email,
      },
    });
  };

  // Wrapper for form submission
  const handleFormSubmit = () => {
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
  };

  useEffect(() => {
    if (pin.length === 6) {
      handleFormSubmit();
    }
  }, [pin]);

  // Return all necessary values for the hook
  return useMemo(() => {
    return {
      setPin,
      pin,
    };
  }, [pin]);
};

export default in_app_forgot_set_passcode_model;
