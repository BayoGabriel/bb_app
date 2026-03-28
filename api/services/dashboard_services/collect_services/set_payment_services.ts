import { dashboard_set_payment_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_set_payment_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  set_payment_state: (x: any) => void,
  refetch: any
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: dashboard_set_payment_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any) => {
      const { message, paymentData } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        set_payment_state(paymentData);

        setTimeout(() => {
          refetch();
        }, 500);
      }
    },
  });
};
