import { sign_in_pin_ndpoint } from '@/api/endpoints/auth_endpoints/sign_in_auth_endpoint';
import CONSTANT from '@/constants/contants';
import handle_session_login_storage from '@/helper_functions/auth_helper_function/handle_session_login_storage';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { login_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
  storage_data,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const use_sign_in_pin_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  handle_login_validation: () => void,
) => {
  const { setItem, getItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE,
  );

  return useMutation({
    mutationFn: sign_in_pin_ndpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variables: login_type) => {
      const { phoneNumber } = variables;

      const { message, deviceID, payToken, token } = data.data || {};

      if (message === 'success') {
        const data_to_be_stored: storage_data = {
          deviceID,
          payToken,
          token,
          accountNumber: phoneNumber,
          indicator: 'dashboard',
        };

        await handle_session_login_storage(
          data_to_be_stored,
          setItem,
          getItem,
          handle_login_validation,
        );

        return;
      }
    },
  });
};
