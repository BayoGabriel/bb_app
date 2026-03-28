import { otp_validation_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import CONSTANT from '@/constants/contants';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { otp_validation_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_otp_validation_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  return useMutation({
    mutationFn: otp_validation_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: otp_validation_type) => {
      const { phoneNumber, otp, otpRef, authType } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        switch (authType) {
          case CONSTANT.SIGNUP_USER:
            router.push({
              pathname: '/auth/sign_up/Set_Pin',
              params: { phoneNumber, otp, otpRef },
            });

            break;

          case CONSTANT.LOGIN_USER:
            router.push({
              pathname: '/auth/sign_in/Pin_Screen',
              params: { phoneNumber, otp, otpRef },
            });

            break;

          default:
            console.warn('Unhandled message type:', message);
            break;
        }

        loaderRef.current?.close();
      }
    },
  });
};
