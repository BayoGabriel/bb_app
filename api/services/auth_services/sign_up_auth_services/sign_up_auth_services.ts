import { check_user_auth_endpoint } from '@/api/endpoints/auth_endpoints/sign_up_auth_endpoints';
import send_otp_model from '@/api/models/auth_model/sign_up_auth_model/send_otp_model';
import CONSTANT from '@/constants/contants';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
  String_state_function_type,
} from '@/types/general_types/general_type';

import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_sign_up_screen_service_mutation = (
  setStatus: ErrorStateType,
  setLoaderMessage: String_state_function_type,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const { on_validate_send_otp } = send_otp_model();

  // Handle signup case
  const handle_sign_up = (
    phoneNumber: string,
    otpRef: string,
    authType: string
  ) => {
    handle_loader_and_navigate(
      loaderRef,
      setLoaderMessage,
      'Creating your account...',
      '/auth/OTP',
      { phoneNumber, otpRef, authType }
    );
  };

  // Handle login case
  const handle_login = (phoneNumber: string, authType: string) => {
    setLoaderMessage('Logging you in...');
    on_validate_send_otp({
      phoneNumber,
      type: 'phone',
      loaderRef,
      setStatus,
      errorModalRef,
      authType,
    });
  };

  return useMutation({
    mutationFn: check_user_auth_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: general_checker_type) => {
      const { status, message, otpRef } = data.data || {};
      const { phoneNumber } = variables;

      if (status === 200 || status === 201) {
        switch (message) {
          case CONSTANT.LOGIN_USER:
            handle_login(phoneNumber, CONSTANT.LOGIN_USER);
            break;

          default:
            handle_sign_up(phoneNumber, otpRef, CONSTANT.SIGNUP_USER);
            break;
        }
      }
    },
  });
};

// Helper function to handle loader updates and navigation
const handle_loader_and_navigate = (
  loaderRef: modalRefSheet,
  loaderMessage: String_state_function_type,
  loaderText: string,
  navigatePath: string,
  navigateParams?: Record<string, any>
) => {
  loaderMessage(loaderText);
  setTimeout(() => {
    if (navigatePath) {
      router.push({
        pathname: '/auth/OTP',
        params: navigateParams,
      });
    }
    loaderRef.current?.close();
  }, 1000);
};
