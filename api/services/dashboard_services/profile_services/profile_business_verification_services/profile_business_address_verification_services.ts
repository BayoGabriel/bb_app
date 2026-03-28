import { profile_business_company_verification_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import CONSTANT from '@/constants/contants';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Keyboard } from 'react-native';

export const use_profile_business_address_verification_services_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  const { getItem, setItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE
  );

  return useMutation({
    mutationFn: profile_business_company_verification_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any) => {
      const details = await getItem();

      const { message, companyID } = data.data || {};

      if (message === 'success') {
        await Keyboard.dismiss();

        await setItem({ ...details, companyID });

        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ['user_data'] });

          successModalRef.current?.expand();

          loaderRef.current?.close();
        }, 200);
      }
    },
  });
};
