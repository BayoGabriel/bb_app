import { handle_dashboard_beneficiary_remove_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_general_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_dashboard_dashboard_remove_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  beneficiary_refetch?: any
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handle_dashboard_beneficiary_remove_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any) => {
      const { message } = data.data || {};

      if (message === 'success') {
        beneficiary_refetch();

        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        setTimeout(() => {
          loaderRef?.current?.close();
        }, 500);
      }
    },
  });
};
