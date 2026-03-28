import { add_business_user_list_endpoint } from '@/api/endpoints/dashboard_endpoints/business_users_management_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const add_business_management_users_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: add_business_user_list_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variable) => {
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['company_users_list'] });

        setTimeout(() => {
          loaderRef.current.close();

          setTimeout(() => {
            successModalRef.current?.expand();
          }, 20);
        }, 300);

        return;
      }

      loaderRef.current?.close();
    },
  });
};
