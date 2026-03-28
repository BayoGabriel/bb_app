import { use_resend_validate_otp_mutation } from '@/api/services/auth_services/sign_up_auth_services/resend_validate_otp_services';
import { use_Auth_Set_Voice_Modal_Handler } from '@/contexts/auth_context/auth_sign_up_context/auth_set_voice_context';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_validating_work_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';

const resend_otp_model = () => {
  const { phoneNumber } = app_screen_extra_context_data();

  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
  } = use_Global_State_Modal_Handler();

  const {
    voiceModalRef,
    set_otp_ref,
    otp_ref,
    seconds,
    minutes,
    restart,
    isRunning,
    voice_call,
    set_voice_call,
  } = use_Auth_Set_Voice_Modal_Handler();

  // Mutation for API call
  const mutation = use_resend_validate_otp_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderState,
    set_otp_ref,
    restart,
    set_voice_call,
  );

  // Form submission handler
  const on_validate_send_otp = (data: otp_validating_work_type) => {
    console.log(data, 'nice work');
    const { phoneNumber, type, from, email } = data;

    mutation.mutate({
      phoneNumber,
      type,
      from,
      email,
    });
  };

  const handle_send_otp = (type: string, from: string, email?: string) => {
    setLoaderState(true);

    on_validate_send_otp({ type, phoneNumber, from, email });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      on_validate_send_otp,
      seconds,
      minutes,
      loaderState,
      setLoaderState,
      handle_send_otp,
      voiceModalRef,
      otp_ref,
      isRunning,
      restart,
      voice_call,
    }),
    [
      seconds,
      minutes,
      status?.description,
      loaderState,
      otp_ref,
      isRunning,
      voice_call,
    ],
  );
};

export default resend_otp_model;
