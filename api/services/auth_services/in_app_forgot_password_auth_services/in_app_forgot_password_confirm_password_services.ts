import { forgot_confirm_password_validation_endpoint } from '@/api/endpoints/auth_endpoints/forgot_password_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { otp_validation_main_type } from '@/types/auth_types/sign_up_auth_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const in_app_use_forgot_password_confirm_password_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  return useMutation({
    mutationFn: forgot_confirm_password_validation_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: otp_validation_main_type) => {
      const { message } = data.data || {};

      if (message === 'success') {
        router.push({
          pathname:
            '/dashboard/profile/security/change_passcode/Forgot_Password_Success_Screen',
        });
      }
    },
  });
};
