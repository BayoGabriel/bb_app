import { dashboard_bills_beneficiary } from '@/api/endpoints/dashboard_endpoints/dashboard_bills_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_dashboard_bills_beneficiary_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  set_bills_beneficiary: (x: any) => void
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: dashboard_bills_beneficiary,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: any) => {
      const { refched } = variables;
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        set_bills_beneficiary(data.data);

        refched();
      }
    },
  });
};
