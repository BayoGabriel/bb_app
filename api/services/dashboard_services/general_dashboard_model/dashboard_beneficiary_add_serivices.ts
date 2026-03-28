import { handle_dashboard_beneficiary_add_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_general_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_dashboard_dashboard_add_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  set_beneficiary_adding: (x: boolean) => void,
  set_beneficiary_checker: (x: boolean) => void,
  benficiaryRef: modalRefSheet,
  beneficiary_refetch?: any
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handle_dashboard_beneficiary_add_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);

      benficiaryRef?.current?.close();
    },
    onSuccess: async (data: any) => {
      const { message } = data.data || {};

      if (message === 'success') {
        beneficiary_refetch();

        set_beneficiary_adding(false);

        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        set_beneficiary_checker(true);
      }
    },
  });
};
