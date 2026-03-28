import { confirm_bank_transfer_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_confirm_bank_transfer_services_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  params: any,
  user_data_refetch: any,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirm_bank_transfer_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: any) => {
      const { companyID } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        // queryClient.invalidateQueries({ queryKey: ['user_data'] });
        await user_data_refetch();

        queryClient.invalidateQueries({
          queryKey: ['get_payment_status_normal', params?.paymentReference],
        });

        queryClient.invalidateQueries({
          queryKey: ['transaction_overview_history', companyID, 0, 3],
        });

        queryClient.invalidateQueries({
          queryKey: [
            'transaction_history',
            { page: 0, limit: 10, companyID, category: '', status: '' },
          ],
        });

        queryClient.invalidateQueries({
          queryKey: ['get_pending_payment_normal', companyID],
        });

        queryClient.invalidateQueries({
          queryKey: ['get_total_notification_count'],
        });

        router.replace({
          pathname: '/dashboard/payment_collection/Scan_And_Pay_Success_Screen',
          params: {
            transferParams: JSON.stringify(params),
          },
        });

        loaderRef.current?.close();
      }
    },
  });
};
