import { send_otp_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { send_otp_type } from '@/types/auth_types/general_auth_type';
import { CustomAxiosError } from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_send_otp_mutation = () => {
  return useMutation({
    mutationFn: send_otp_endpoint,
    onError: async (error: CustomAxiosError, variables: send_otp_type) => {
      const { setStatus, loaderRef, errorModalRef } = variables;

      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: send_otp_type) => {
      const { phoneNumber, type, loaderRef, authType } = variables;

      const { message, otpRef } = data.data || {};

      if (message === 'success') {
        router.push({
          pathname: '/auth/OTP',
          params: { phoneNumber, otpRef, type, authType },
        });

        loaderRef.current?.close();
      }
    },
  });
};
