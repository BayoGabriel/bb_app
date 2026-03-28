import { transfer_beneficiary_add_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_transfer_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { user_beneficiary_list_type } from '@/types/dashboard_types/general_dashboard_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_dashboard_transfer_beneficiary_add_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  set_beneficiary_adding: (x: boolean) => void,
  set_beneficiary_checker: (x: boolean) => void,
  benficiaryRef: modalRefSheet,
  payload: user_beneficiary_list_type,
  beneficiary_refetch?: any
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transfer_beneficiary_add_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);

      benficiaryRef?.current?.close();

      set_beneficiary_adding(false);
    },
    onSuccess: async (data: any) => {
      const { message } = data.data || {};

      console.log(data.data, 'data.data__data.data');

      if (message === 'success') {
        beneficiary_refetch();

        set_beneficiary_adding(false);

        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        queryClient.invalidateQueries({
          queryKey: [
            'beneficiary_list',
            {
              type: payload?.type || '',
              service: payload?.serviceCategrory || '',
            },
          ],
        });

        set_beneficiary_checker(true);
      }
    },
  });
};
