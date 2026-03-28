import { profile_business_address_upload_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_profile_business_document_upload_file_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  endpoint: string,
  handleFormSubmit: () => void
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) =>
      profile_business_address_upload_endpoint(formData, endpoint),
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any) => {
      const { message } = data.data || {};

      queryClient.invalidateQueries({ queryKey: ['user_data'] });

      handleFormSubmit();
    },
  });
};
