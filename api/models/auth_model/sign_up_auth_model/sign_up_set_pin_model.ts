import { use_Auth_Set_Pin_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import { app_screen_context_data } from '@/contexts/context';
import { set_pin_confirmation_type } from '@/types/auth_types/sign_up_auth_types';
import { router } from 'expo-router';
import { useMemo } from 'react';

const sign_up_set_pin_model = () => {
  const { phoneNumber, otp, otpRef } = app_screen_context_data();

  const { pin, setPin } = use_Auth_Set_Pin_Modal_Handler();

  // Form submission handler
  const on_validate = (data: set_pin_confirmation_type) => {
    const { pin, otpRef, phoneNumber, otp } = data;

    setTimeout(() => {
      router.push({
        pathname: '/auth/sign_up/Set_Pin_Comfirmation',
        params: { phoneNumber, otp, otpRef, pin },
      });
    }, 200);
  };

  // Wrapper for form submission
  const handle_submit_form = () => {
    on_validate({ pin, phoneNumber, otp, otpRef });
  };

  useMemo(() => {
    if (pin?.length === 6) {
      handle_submit_form();
    }
  }, [pin]);

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      handle_submit_form,
      pin,
      setPin,
    }),
    [pin]
  );
};

export default sign_up_set_pin_model;
