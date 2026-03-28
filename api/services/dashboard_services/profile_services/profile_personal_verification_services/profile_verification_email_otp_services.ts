import { profile_verify_email_otp_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { profile_email_verificaton_otp_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Keyboard } from 'react-native';

export const use_profile_verification_email_otp_services_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profile_verify_email_otp_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (
      data: any,
      _variables: profile_email_verificaton_otp_type
    ) => {
      const { message } = data.data || {};

      if (message === 'success') {
        await Keyboard.dismiss();

        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ['user_data'] });

          successModalRef.current?.expand();

          loaderRef.current?.close();
        }, 200);
      }
    },
  });
};
