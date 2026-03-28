import { dashboard_transfer_payout_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_transfer_endpoints';
import CONSTANT from '@/constants/contants';
import { sendMoneyStoreState } from '@/helper_functions/general_helper_function/send_money_storage_state';
import { handle_mutation_authentication_error } from '@/helper_functions/general_helper_function/use_handle_mutation_authentication_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { transfer_payout_payment_payload_type } from '@/types/dashboard_types/bank_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_dashboard_transfer_payout_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet,
  inAppRef: modalRefSheet,
  endpoint: string,
  isBold: boolean,
  params: any,
) => {
  const queryClient = useQueryClient();

  const { setItem: recentBold, getItem: getRecentBold } = Use_Local_Storage(
    CONSTANT.RECENT_BOLD_CONTACT,
  );

  const { setItem: recentBank, getItem: getRecentBank } = Use_Local_Storage(
    CONSTANT.RECENT_OTHER_BANK_CONTACT,
  );

  return useMutation({
    mutationFn: (payload: transfer_payout_payment_payload_type) =>
      dashboard_transfer_payout_endpoint(payload, endpoint),
    onError: async (error: CustomAxiosError) => {
      handle_mutation_authentication_error(
        error,
        setStatus,
        loaderRef,
        errorModalRef,
        inAppRef,
      );
    },
    onSuccess: async (
      data: any,
      variables: transfer_payout_payment_payload_type,
    ) => {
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

        if (isBold) {
          const storage = await getRecentBold();

          // Store the state
          await sendMoneyStoreState(storage, recentBold, params);
        } else {
          const storage = await getRecentBank();

          // Store the state
          await sendMoneyStoreState(storage, recentBank, params);
        }

        loaderRef.current?.close();

        successModalRef.current.expand();
      }
    },
  });
};
