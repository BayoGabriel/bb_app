import { sign_up_pin_confirmation_endpoint } from '@/api/endpoints/auth_endpoints/sign_up_auth_endpoints';
import CONSTANT from '@/constants/contants';
import handle_session_storage_and_navigation from '@/helper_functions/auth_helper_function/handle_session_storage_and_navigation';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { set_pin_confirmation_type } from '@/types/auth_types/sign_up_auth_types';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
  storage_data,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const use_sign_up_set_pin_comfirmation_services_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  const { setItem, getItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE,
  );

  return useMutation({
    mutationFn: sign_up_pin_confirmation_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: set_pin_confirmation_type) => {
      const { message, deviceID, payToken, token } = data.data || {};

      const { phoneNumber } = variables;

      if (message === 'success') {
        const data_to_be_stored: storage_data = {
          deviceID,
          payToken,
          token,
          accountNumber: phoneNumber,
          indicator: 'login',
        };

        handle_session_storage_and_navigation(
          loaderRef,
          data_to_be_stored,
          setItem,
          getItem,
          // '/auth/sign_up/Biometrics_Set_Up',
          '/auth/sign_up/Biometrics_Success',
          'signup',
        );
      }
    },
  });
};
