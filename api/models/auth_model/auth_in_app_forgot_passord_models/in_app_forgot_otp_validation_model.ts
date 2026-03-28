import { in_app_use_forgot_phone_otp_validation_mutation } from '@/api/services/auth_services/in_app_forgot_password_auth_services/in_app_forgot_phone_otp_validation_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import { otp_validation_main_type } from '@/types/auth_types/sign_up_auth_types';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const in_app_forgot_otp_validation_model = ({
  otpRefEmail,
  phoneNumber,
  authType,
}: otp_validation_main_type) => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<general_checker_type>();

  // Mutation for API call
  const mutation = in_app_use_forgot_phone_otp_validation_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  // Form submission handler
  const onOtpValidate = (data: otp_validation_main_type) => {
    loaderRef.current?.expand();

    const { otpRefEmail, otpEmail, phoneNumber, authType } = data;

    mutation.mutate({
      otpRef: otpRefEmail,
      otp: otpEmail,
      phoneNumber,
      authType,
    });
  };

  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(
    (data: otp_validation_main_type) => {
      onOtpValidate({
        ...data,
        otpRefEmail,
        phoneNumber,
        authType,
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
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
    };
  }, [status.description, formState.isValid]);
};

export default in_app_forgot_otp_validation_model;
