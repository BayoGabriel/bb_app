import { bulk_transfer_transfer_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_bulk_transfer_endpoints';
import CONSTANT from '@/constants/contants';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { queryClient } from '@/lib/queryClient';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const bulk_payment_transfer_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet,
) => {
  const { removeItem } = Use_Local_Storage(CONSTANT.BULK_TRANSFER);

  return useMutation({
    mutationFn: bulk_transfer_transfer_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: any) => {
      const { companyID } = variables;

      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({
          queryKey: ['transaction_overview_history', companyID, 0, 3],
        });

        queryClient.invalidateQueries({
          queryKey: [
            'transaction_history',
            { page: 0, limit: 10, companyID, category: '', status: '' },
          ],
        });

        queryClient.invalidateQueries({ queryKey: ['bulk_payment_group'] });

        queryClient.invalidateQueries({ queryKey: ['get_notification_count'] });

        queryClient.invalidateQueries({
          queryKey: ['notifications'],
        });

        await queryClient.invalidateQueries({
          queryKey: ['get_total_notification_count'],
        });

        await queryClient.invalidateQueries({ queryKey: ['user_data'] });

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
