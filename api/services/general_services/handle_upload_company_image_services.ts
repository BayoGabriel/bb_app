import { upload_conpany_image_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const handle_upload_company_image_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upload_conpany_image_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any) => {
      console.log(data.data, 'data.data___data.data');
      const { message } = data.data || {};

      if (message === 'success') {
        queryClient.invalidateQueries({ queryKey: ['bulk_payment_group'] });

        setTimeout(() => {
          loaderRef.current.close();

          setTimeout(() => {
            successModalRef.current?.expand();
          }, 20);
        }, 300);

        return;
      }

      loaderRef.current?.close();
    },
  });
};
