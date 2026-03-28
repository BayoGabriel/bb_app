import { update_business_user_endpoint } from '@/api/endpoints/dashboard_endpoints/business_users_management_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';

export const handle_update_user_management_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: update_business_user_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variable) => {
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({
          queryKey: ['company_users_list', companyID],
        });

        router.back();

        loaderRef.current?.close();

        return;
      }

      loaderRef.current?.close();
    },
  });
};
