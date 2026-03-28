import { use_profile_send_email_otp_mutation } from '@/api/services/dashboard_services/profile_services/profile_personal_verification_services/profile_email_verification_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  send_email_otp_email_type,
  send_email_otp_type,
} from '@/types/dashboard_types/profile_dashboard_view_types';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const profile_email_verification_model = () => {
  const { userData } = app_screen_context_data();

  const { phoneNumber } = userData;

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<send_email_otp_email_type>();

  // Mutation for API call
  const mutation = use_profile_send_email_otp_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  // Form submission handler
  const onValidateSendEmailOtp = async (data: send_email_otp_type) => {
    loaderRef.current?.expand();

    const { phoneNumber, type, email } = data;

    mutation.mutate({
      phoneNumber,
      type,
      email: email?.trim(),
      phone: '',
    });
  };
  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(
    (data: { email: string }) => {
      onValidateSendEmailOtp({
        ...data,
        type: 'email',
        phoneNumber,
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
  );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handleSubmit,
      formState,
      control,
      handleFormSubmit,
      onValidateSendEmailOtp,
    }),
    [formState.isValid, mutation.isPending, status.description]
  );
};

export default profile_email_verification_model;
