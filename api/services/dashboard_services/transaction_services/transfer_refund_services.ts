import { transaction_refund_endpoint } from '@/api/endpoints/dashboard_endpoints/transaction_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_transfer_refund_services_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  setTransaction: (x: any) => void,
  transaction: any
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transaction_refund_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any) => {
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        queryClient.invalidateQueries({
          queryKey: ['transaction_history'],
        });

        setTransaction({
          ...transaction,
          isRefundable: false,
          status: 'refunded',
          entry: 'DEBIT',
        });

        loaderRef.current?.close();
      }
    },
  });
};
