import { clear_notification_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_notification_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_clear_notification_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clear_notification_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: any) => {
      const { payload } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        queryClient.invalidateQueries({ queryKey: ['get_notification_count'] });

        queryClient.invalidateQueries({
          queryKey: ['notifications'],
        });

        loaderRef.current?.close();

        setTimeout(() => {
          payload?.setLoaderState?.(false);
        }, 1000);
      }
    },
  });
};
