import { bulk_transfer_adding_account_details_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_bulk_transfer_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { queryClient } from '@/lib/queryClient';
import { bulk_adding_account_details_props } from '@/types/dashboard_types/bank_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const bulk_payment_adding_account_details_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  editModalRef: modalRefSheet,
) => {
  return useMutation({
    mutationFn: bulk_transfer_adding_account_details_endpoint,
    onError: async (
      error: CustomAxiosError,
      variables: bulk_adding_account_details_props,
    ) => {
      const { handle_clear_salary_details } = variables;

      handle_clear_salary_details?.();

      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (
      data: any,
      variables: bulk_adding_account_details_props,
    ) => {
      const { handle_clear_salary_details } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        await queryClient.invalidateQueries({
          queryKey: ['bulk_payment_group'],
        });

        setTimeout(() => {
          handle_clear_salary_details?.();
          loaderRef.current.close();

          setTimeout(() => {
            editModalRef.current?.expand();
          }, 100);
        }, 300);

        return;
      }

      loaderRef.current?.close();
    },
  });
};
