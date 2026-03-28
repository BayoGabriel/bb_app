import { profile_business_company_address_verification_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { profile_major_business_company_address_verification_model_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Keyboard } from 'react-native';

export const use_profile_business_company_address_verification_services_mutation =
  (
    setStatus: ErrorStateType,
    loaderRef: modalRefSheet,
    errorModalRef: modalRefSheet,
    successModalRef: modalRefSheet,
    companyId: string
  ) => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (
        payload: profile_major_business_company_address_verification_model_type
      ) =>
        profile_business_company_address_verification_endpoint(
          payload,
          companyId
        ),
      onError: async (error: CustomAxiosError) => {
        handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
      },
      onSuccess: async (data: any) => {
        const { message } = data.data || {};

        if (message === 'success') {
          await Keyboard.dismiss();

          setTimeout(() => {
            queryClient.invalidateQueries({ queryKey: ['user_data'] });

            successModalRef.current?.expand();

            loaderRef.current?.close();
          }, 200);
        }
      },
    });
  };
