import { get_operation_data_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_operational_function_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  return useQuery({
    queryKey: ['operation_data'],
    queryFn: async () => {
      try {
        // Fetch user data and company data concurrently
        const { data }: any = await get_operation_data_endpoint();

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, operationsFees } = data;

        if (message === 'success') {
          return operationsFees;
        }

        return null;
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );

        return error; // Explicitly return null to prevent undefined errors
      }
    },
  });
};
