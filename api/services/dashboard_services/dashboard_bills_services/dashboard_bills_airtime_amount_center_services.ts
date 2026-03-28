import { dashboard_pay_bills } from '@/api/endpoints/dashboard_endpoints/dashboard_bills_endpoints';
import { handle_mutation_authentication_error } from '@/helper_functions/general_helper_function/use_handle_mutation_authentication_error';
import { queryClient } from '@/lib/queryClient';
import { bill_payment_payload } from '@/types/dashboard_types/bills_view_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const use_dashboard_bills_airtime_amount_center_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet,
  inAppRef: modalRefSheet,
) => {
  return useMutation({
    mutationFn: dashboard_pay_bills,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_authentication_error(
        error,
        setStatus,
        loaderRef,
        errorModalRef,
        inAppRef,
      );
    },
    onSuccess: async (data: any, variables: bill_payment_payload) => {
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

        await queryClient.invalidateQueries({
          queryKey: ['get_total_notification_count'],
        });

        await queryClient.invalidateQueries({ queryKey: ['user_data'] });

        loaderRef.current?.close();
        successModalRef.current.expand();
      }
    },
  });
};
