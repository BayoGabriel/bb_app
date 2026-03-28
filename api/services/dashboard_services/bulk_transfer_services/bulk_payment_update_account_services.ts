import { bulk_transfer_update_account_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_bulk_transfer_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const bulk_payment_update_account_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulk_transfer_update_account_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: any) => {
      const { callback } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['bulk_payment_group'] });

        callback();

        setTimeout(() => {
          loaderRef.current.close();
        }, 300);

        return;
      }

      loaderRef.current?.close();
    },
  });
};
