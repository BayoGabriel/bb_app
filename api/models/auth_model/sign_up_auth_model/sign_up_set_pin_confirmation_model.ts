import { use_sign_up_set_pin_comfirmation_services_mutation } from '@/api/services/auth_services/sign_up_auth_services/sign_up_set_pin_comfirmation_services';
import { use_Auth_Set_Pin_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { set_pin_confirmation_type } from '@/types/auth_types/sign_up_auth_types';
import { useMemo } from 'react';

const sign_up_set_pin_confirmation_model = () => {
  const { phoneNumber, otp, otpRef, pin } = app_screen_context_data();

  const { confirm_pin, setComfirmPin } = use_Auth_Set_Pin_Modal_Handler();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Mutation for API call
  const mutation = use_sign_up_set_pin_comfirmation_services_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  // Form submission handler
  const onValidateSetPassCode = (data: set_pin_confirmation_type) => {
    loaderRef.current?.expand();

    const { pin, otpRef, phoneNumber, otp } = data;

    const countryCode = phoneNumber.slice(0, 3);

    const payload = { pin, otpRef, phoneNumber, otp, countryCode };

    console.log(payload, 'payloadpayload_____payloadpayloadpayload');

    mutation.mutate(payload);
  };

  // Wrapper for form submission
  const handleFormSubmit = () => {
    onValidateSetPassCode({
      pin,
      otpRef,
      phoneNumber,
      otp,
    });
  };

  useMemo(() => {
    if (confirm_pin.length === 6) {
      if (confirm_pin !== pin) {
        setStatus({
          error: true,
          title: 'Error processing request...',
          description: 'PIN and Confirm PIN do not match. Please try again.',
        });

        errorModalRef.current?.expand();

        return;
      }

      handleFormSubmit();
    }
  }, [confirm_pin]);

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      setComfirmPin,
      confirm_pin,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
    }),
    [status.description, confirm_pin]
  );
};

export default sign_up_set_pin_confirmation_model;
