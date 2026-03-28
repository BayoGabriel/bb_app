import { profile_document_verification_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const use_profile_document_verification_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet,
  setLoaderMessage?: any
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profile_document_verification_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);

      setLoaderMessage('');
    },
    onSuccess: (data: any) => {
      const { message, otpRef } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        successModalRef.current?.expand();

        loaderRef.current?.close();

        setLoaderMessage('');
      }
    },
  });
};
