import { get_transaction_history_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_transaction_history_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  page: number,
  limit: number,
  companyID: string,
  category: string,
  status: string,
  set_transactions_list: (x: any) => void,
  setRefresh: (x: boolean) => void,
  setLoadMore: (x: boolean) => void,
  setLoaderDataState: (x: boolean) => void,
) => {
  return useQuery({
    queryKey: [
      'transaction_history',
      { page, limit, companyID, category, status },
    ],
    queryFn: async () => {
      try {
        const { data } = await get_transaction_history_endpoint(
          page,
          limit,
          companyID,
          category,
          status,
        );

        const { transactions, message } = data;

        // if (message === 'success') {
        setRefresh(false);
        setLoadMore(false);
        setLoaderDataState(false);

        set_transactions_list(transactions);

        return transactions || [];
        // }
      } catch (error) {
        setRefresh(false);

        setLoadMore(false);

        setLoaderDataState(false);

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
