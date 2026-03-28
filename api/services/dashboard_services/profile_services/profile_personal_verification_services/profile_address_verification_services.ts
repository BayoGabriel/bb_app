import { profile_address_verification_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Keyboard } from 'react-native';

export const use_profile_address_verification_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profile_address_verification_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any) => {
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
