import { company_upload_image_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_general_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_upload_company_profile_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: any) =>
      company_upload_image_endpoint(payload, companyID),
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any) => {
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        setTimeout(() => {
          loaderRef?.current?.close();
        }, 400);
      }
    },
  });
};
