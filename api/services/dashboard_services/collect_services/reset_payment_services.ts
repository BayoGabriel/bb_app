import { dashboard_set_payment_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { payment_data_props } from '@/types/dashboard_types/collection_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const use_reset_payment_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  set_payment_state: (x: any) => void,
) => {
  return useMutation({
    mutationFn: dashboard_set_payment_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: payment_data_props) => {
      const { regenerate_refetch } = variables;

      const { message, paymentData } = data.data || {};

      if (message === 'success') {
        console.log(paymentData, 'paymentData_____paymentData_____paymentData');

        set_payment_state({ ...paymentData });

        setTimeout(() => {
          regenerate_refetch();
        }, 600);
      }
    },
  });
};
