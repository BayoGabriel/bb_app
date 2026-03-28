import { profile_send_otp_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { send_email_otp_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Keyboard } from 'react-native';

export const use_profile_send_email_otp_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profile_send_otp_endpoint,
    onError: async (
      error: CustomAxiosError,
      _variables: send_email_otp_type
    ) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: send_email_otp_type) => {
      const { email } = variables;

      const { message, otpRef } = data.data || {};

      if (message === 'success') {
        await Keyboard.dismiss();

        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ['user_data'] });

          router.push({
            pathname:
              '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Email_Otp',
            params: {
              otpRef,
              email,
            },
          });

          loaderRef.current?.close();
        }, 200);
      }
    },
  });
};
