import {
  resend_validate_otp_endpoint,
  resend_validate_otp_new_user_endpoint,
} from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { otp_validating_work_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { get_expiry_time_for_a_min } from '@/utils/suggested_time';
import { useMutation } from '@tanstack/react-query';

export const use_resend_validate_otp_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  setLoaderState: (x: boolean) => void,
  set_otp_ref: (x: string) => void,
  restart: any,
  set_voice_call: (x: number) => void,
) => {
  return useMutation({
    mutationFn: (data: otp_validating_work_type) =>
      data?.from === 'new'
        ? resend_validate_otp_new_user_endpoint(data)
        : resend_validate_otp_endpoint(data),
    onError: async (error: CustomAxiosError) => {
      setTimeout(() => {
        setLoaderState(false);
      }, 500);
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: (data: any, variables: otp_validating_work_type) => {
      const { type } = variables;

      if (!data?.data) {
        throw new Error('Invalid API response');
      }

      console.log(data?.data, 'data?.data_____data?.data');

      const { otpRef } = data?.data || {};

      restart(get_expiry_time_for_a_min(), true);

      if (type === 'voice' || type === 'whatsapp') {
        set_voice_call(1);
      }

      setTimeout(() => {
        setLoaderState(false);

        set_otp_ref(otpRef);

        loaderRef.current?.close();
      }, 500);
    },
  });
};
