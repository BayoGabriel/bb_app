import { get_pos_transaction_history_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_pos_transaction_history_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  page: number,
  pos_limit: number,
  status: string,
  method: string,
  set_pos_transactions_list: (x: any) => void,
  setRefresh: (x: boolean) => void,
  setLoadMore: (x: boolean) => void,
  setLoaderDataState: (x: boolean) => void,
) => {
  return useQuery({
    queryKey: [
      'pos_transaction_history',
      { page, pos_limit, status, method, companyID },
    ],
    queryFn: async () => {
      try {
        const { data } = await get_pos_transaction_history_endpoint(
          page,
          pos_limit,
          status,
          method,
          companyID,
        );

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { payments, message } = data;

        // if (message === 'success') {
        setRefresh(false);
        setLoadMore(false);
        setLoaderDataState(false);

        set_pos_transactions_list(payments);

        return payments || [];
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
