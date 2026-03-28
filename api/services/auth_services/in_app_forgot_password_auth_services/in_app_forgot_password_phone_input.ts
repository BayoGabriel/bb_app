import { send_otp_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { send_otp_type } from '@/types/auth_types/general_auth_type';
import { CustomAxiosError } from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const in_app_use_forgot_password_phone_input = () => {
  return useMutation({
    mutationFn: send_otp_endpoint,
    onError: async (error: CustomAxiosError, variables: send_otp_type) => {
      const { setStatus, loaderRef, errorModalRef } = variables;

      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: send_otp_type) => {
      const { phoneNumber, type, loaderRef, otpRefEmail, otpEmail, email } =
        variables;

      const { message, otpRef } = data.data || {};

      if (message === 'success') {
        if (type === 'email') {
          router.push({
            pathname:
              '/dashboard/profile/security/change_passcode/Email_OTP_Screen',
            params: {
              phoneNumber,
              otpRefEmail: otpRef,
              authType: type,
              otpEmail,
              email,
            },
          });
        } else {
          router.push({
            pathname:
              '/dashboard/profile/security/change_passcode/Number_OTP_Screen',
            params: {
              phoneNumber,
              otpRefPhone: otpRef,
              authType: type,
              otpRefEmail,
              otpEmail,
              email,
            },
          });
        }

        loaderRef.current?.close();
      }
    },
  });
};
