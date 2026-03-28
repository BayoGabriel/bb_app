import { use_send_otp_mutation } from '@/api/services/auth_services/sign_up_auth_services/send_otp_services';
import { send_otp_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';

const send_otp_model = () => {
  // Mutation for API call
  const mutation = use_send_otp_mutation();

  // Form submission handler
  const on_validate_send_otp = (data: send_otp_type) => {
    const { phoneNumber, type, loaderRef, setStatus, errorModalRef, authType } =
      data;

    mutation.mutate({
      phoneNumber,
      type,
      loaderRef,
      setStatus,
      errorModalRef,
      authType,
    });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      on_validate_send_otp,
    }),
    []
  );
};

export default send_otp_model;
