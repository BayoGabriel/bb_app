import { dashboard_account_validation_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_transfer_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_dashboard_bulk_transfer_validate_account_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  set_transfer_resolvered_beneficiary: (x: any) => void,
  officeSalaryRef: modalRefSheet,
  setLoaderState: (x: boolean) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: dashboard_account_validation_endpoint,
    onError: async (error: CustomAxiosError) => {
      officeSalaryRef?.current?.close();

      setLoaderState(false);

      setTimeout(() => {
        handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
      }, 100);
    },
    onSuccess: async (data: any, variables: any) => {
      const { refetch } = variables;
      const { message } = data.data || {};

      if (message === 'success') {
        loaderRef.current?.close();

        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        set_transfer_resolvered_beneficiary(data.data);

        refetch();
      }
    },
  });
};
