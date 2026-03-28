import { get_transaction_history_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_transaction_history_overview_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  page: number,
  limit: number,
  companyID: string,
) => {
  return useQuery({
    queryKey: ['transaction_overview_history', companyID, page, limit],
    queryFn: async () => {
      try {
        const { data } = await get_transaction_history_endpoint(
          page,
          limit,
          companyID,
          '',
          '',
        );

        const { transactions, message } = data;

        if (message === 'success') {
          return transactions || [];
        }

        return [];
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef,
        );
        return null;
      }
    },
    enabled: !!companyID,
  });
};
