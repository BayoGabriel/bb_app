import { in_app_use_forgot_password_phone_input } from '@/api/services/auth_services/in_app_forgot_password_auth_services/in_app_forgot_password_phone_input';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { send_otp_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';

const in_app_forgot_password_phone_input_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Mutation for API call
  const mutation = in_app_use_forgot_password_phone_input();

  // Form submission handler
  const on_validate_forgot_phone_input = (data: send_otp_type) => {
    const {
      phoneNumber,
      type,
      loaderRef,
      setStatus,
      errorModalRef,
      otpRefEmail,
      otpEmail,
      email,
    } = data;

    mutation.mutate({
      phoneNumber,
      type,
      loaderRef,
      setStatus,
      errorModalRef,
      otpRefEmail,
      otpEmail,
      email,
    });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      on_validate_forgot_phone_input,
      loaderRef,
      errorModalRef,
    }),
    [status.description]
  );
};

export default in_app_forgot_password_phone_input_model;
