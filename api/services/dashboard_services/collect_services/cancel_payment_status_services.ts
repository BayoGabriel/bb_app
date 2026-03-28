import { cancel_payment_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { cancel_payment_props } from '@/types/dashboard_types/collection_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_cancel_payment_status_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  setLoaderState: (x: boolean) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancel_payment_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: cancel_payment_props) => {
      const { pause, handle_restart } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        setLoaderState(true);

        pause?.();

        setTimeout(() => {
          handle_restart();
        }, 1500);
      }
    },
  });
};
