import { use_otp_validation_mutation } from '@/api/services/auth_services/general_auth_services/otp_validation_services';
import { use_Auth_Set_Voice_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_voice_context';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_validation_type } from '@/types/auth_types/general_auth_type';
import { otp_type } from '@/types/auth_types/sign_up_auth_types';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import send_otp_model from '../sign_up_auth_model/send_otp_model';

const otp_validation_model = () => {
  const { otpRef, phoneNumber, authType } = app_screen_extra_context_data();

  const { status, setStatus, loaderRef, errorModalRef, loaderState } =
    use_Global_State_Modal_Handler();

  const { on_validate_send_otp } = send_otp_model();

  const { set_otp_ref, otp_ref } = use_Auth_Set_Voice_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } = useFormContext<otp_type>();

  useEffect(() => {
    set_otp_ref(otpRef);
  }, [otpRef]);

  // Mutation for API call
  const mutation = use_otp_validation_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  // Form submission handler
  const on_otp_validate = (data: otp_validation_type) => {
    loaderRef.current?.expand();

    const { otp, otpRef, phoneNumber, authType } = data;

    mutation.mutate({ otp, otpRef, phoneNumber, authType });
  };

  // Wrapper for form submission
  const handle_form_submit = handleSubmit(
    (data: { otp: string }) => {
      on_otp_validate({
        ...data,
        otpRef: otp_ref,
        phoneNumber,
        authType,
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    },
  );

  const handle_resend_otp = (type: string) => {
    on_validate_send_otp({
      phoneNumber,
      type: type,
      loaderRef,
      setStatus,
      errorModalRef,
      authType,
    });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      control,
      handle_form_submit,
      mutation,
      formState,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      phoneNumber,
      authType,
      handle_resend_otp,
      loaderState,
    }),
    [status.description, formState.isValid, otp_ref, loaderState],
  );
};

export default otp_validation_model;
