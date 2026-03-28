import { send_in_otp_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import CONSTANT from '@/constants/contants';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { auth_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_sign_in_auth_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  return useMutation({
    mutationFn: send_in_otp_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: auth_type) => {
      const { phoneNumber, type } = variables;

      const { message, otpRef } = data.data || {};

      if (message === 'success') {
        router.push({
          pathname: '/auth/OTP',
          params: { phoneNumber, otpRef, type, authType: CONSTANT.LOGIN_USER },
        });

        loaderRef.current?.close();
      }
    },
  });
};
