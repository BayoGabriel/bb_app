import { use_profile_verification_email_otp_services_mutation } from '@/api/services/dashboard_services/profile_services/profile_personal_verification_services/profile_verification_email_otp_services';
import { use_Auth_Set_Voice_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_voice_context';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { profile_email_verificaton_otp_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Keyboard } from 'react-native';

const profile_email_otp_verification_modal = () => {
  const { otpRef, email } = app_screen_extra_context_data();

  const { status, setStatus, loaderRef, errorModalRef, loaderState } =
    use_Global_State_Modal_Handler();

  const { successModalRef } = use_Success_Context_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<profile_email_verificaton_otp_type>();

  const { set_otp_ref, otp_ref } = use_Auth_Set_Voice_Modal_Handler();

  useEffect(() => {
    set_otp_ref(otpRef);
  }, [otpRef]);

  // Mutation for API call
  const mutation = use_profile_verification_email_otp_services_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
  );

  // Form submission handler
  const onOtpValidate = (data: profile_email_verificaton_otp_type) => {
    Keyboard.dismiss();

    setTimeout(() => {
      loaderRef.current?.expand();

      const { otp, otpRef, email } = data;

      mutation.mutate({ otp, otpRef, email });
    }, 300);
  };

  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(
    (data: { otp: string }) => {
      onOtpValidate({
        ...data,
        otpRef: otp_ref,
        email,
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    },
  );

  useMemo(() => ({ status }), [status]);

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      control,
      handleFormSubmit,
      onOtpValidate,
      mutation,
      formState,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      otp_ref,
      loaderState,
    }),
    [
      formState.isValid,
      mutation.isPending,
      status.description,
      otp_ref,
      loaderState,
    ],
  );
};

export default profile_email_otp_verification_modal;
