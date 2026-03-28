import { profile_upload_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import profile_document_extention_verification_modal from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_document_extention_verification_model';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_profile_document_upload_file_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const { handleFormSubmit } = profile_document_extention_verification_modal();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profile_upload_endpoint,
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
