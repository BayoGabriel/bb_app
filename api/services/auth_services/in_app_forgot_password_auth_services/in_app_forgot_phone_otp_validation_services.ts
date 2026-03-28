import { forgot_otp_validation_endpoint } from '@/api/endpoints/auth_endpoints/forgot_password_endpoints';
import in_app_forgot_password_phone_input_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_password_phone_input';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { otp_validation_main_type } from '@/types/auth_types/sign_up_auth_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const in_app_use_forgot_phone_otp_validation_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const { on_validate_forgot_phone_input } =
    in_app_forgot_password_phone_input_model();

  return useMutation({
    mutationFn: forgot_otp_validation_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: otp_validation_main_type) => {
      const {
        otpRefEmail,
        otpEmail,
        otpRefPhone,
        phoneNumber,
        authType,
        otp,
        email,
      } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        if (authType === 'email') {
          on_validate_forgot_phone_input({
            phoneNumber: phoneNumber || '',
            type: 'phone',
            loaderRef,
            setStatus,
            errorModalRef,
            otpRefEmail,
            otpEmail: otp,
            email,
          });
        } else {
          router.push({
            pathname:
              '/dashboard/profile/security/change_passcode/Forgot_Password_Setup_Passcode',
            params: {
              authType,
              phoneNumber,
              otpRefEmail,
              otpEmail,
              otpRefPhone,
              otpPhone: otp,
              email,
            },
          });
        }

        loaderRef.current?.close();
      }
    },
  });
};
