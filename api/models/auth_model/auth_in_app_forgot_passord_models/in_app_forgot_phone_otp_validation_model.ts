import { in_app_use_forgot_phone_otp_validation_mutation } from '@/api/services/auth_services/in_app_forgot_password_auth_services/in_app_forgot_phone_otp_validation_services';
import { use_Auth_Set_Voice_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_voice_context';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  otp_type,
  otp_validation_main_type,
} from '@/types/auth_types/sign_up_auth_types';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const in_app_forgot_phone_otp_validation_model = () => {
  // Get params internally
  const { otpRefEmail, otpEmail, otpRefPhone, phoneNumber, authType, email } =
    app_screen_extra_context_data();

  const { status, setStatus, loaderRef, errorModalRef, loaderState } =
    use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } = useFormContext<otp_type>();

  const { set_otp_ref, otp_ref } = use_Auth_Set_Voice_Modal_Handler();

  useEffect(() => {
    set_otp_ref(authType === 'email' ? otpRefEmail : otpRefPhone);
  }, [otpRefEmail, otpRefPhone]);

  // Mutation for API call
  const mutation = in_app_use_forgot_phone_otp_validation_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  // Form submission handler
  const onOtpValidate = (data: otp_validation_main_type) => {
    loaderRef.current?.expand();

    const {
      otpRefEmail,
      otpEmail,
      otpRefPhone,
      phoneNumber,
      authType,
      email,
      otp,
    } = data;

    mutation.mutate({
      otpRefEmail,
      otpRefPhone,
      otpEmail,
      otpRef: otp_ref,
      otp,
      phoneNumber,
      authType,
      email,
    });
  };

  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(
    (data: otp_type) => {
      onOtpValidate({
        ...data,
        otpRefEmail,
        otpEmail,
        otpRefPhone,
        phoneNumber,
        authType,
        email,
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    },
  );

  // Return all necessary values for the hook
  return useMemo(() => {
    return {
      control,
      handleFormSubmit,
      onOtpValidate,
      mutation,
      formState,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      phoneNumber,
      email,
      loaderState,
      otp_ref,
    };
  }, [status.description, formState.isValid, loaderState, otp_ref]);
};

export default in_app_forgot_phone_otp_validation_model;
