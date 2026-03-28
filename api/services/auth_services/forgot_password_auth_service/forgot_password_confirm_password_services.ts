import { forgot_confirm_password_validation_endpoint } from '@/api/endpoints/auth_endpoints/forgot_password_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_forgot_password_confirm_password_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  return useMutation({
    mutationFn: forgot_confirm_password_validation_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any) => {
      const { message } = data.data || {};

      if (message === 'success') {
        router.push({
          pathname: '/auth/forgot_password/Forgot_Password_Success_Screen',
        });
      }
    },
  });
};
