import { claim_cashback_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_claim_cashback_services_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: claim_cashback_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any) => {
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        queryClient.invalidateQueries({ queryKey: ['transaction_history'] });

        queryClient.invalidateQueries({
          queryKey: ['transaction_overview_history'],
        });

        queryClient.invalidateQueries({
          queryKey: ['get_total_notification_count'],
        });

        queryClient.invalidateQueries({ queryKey: ['get_notification_count'] });

        queryClient.invalidateQueries({
          queryKey: ['notifications'],
        });

        setTimeout(() => {
          loaderRef.current?.close();
        }, 500);
      }
    },
  });
};
