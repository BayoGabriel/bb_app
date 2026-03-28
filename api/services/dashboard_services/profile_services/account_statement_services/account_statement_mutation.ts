import { get_account_statement_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_account_statement_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  userId: string,
  content: string
) => {
  return useQuery({
    queryKey: ['account_statement', { userId, content }],
    queryFn: async () => {
      try {
        const { data } = await get_account_statement_endpoint(userId, content);

        const { transactions, message } = data;

        if (message === 'success') {
          return transactions ?? [];
        }

        return [];
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );
        return null;
      }
    },
  });
};
