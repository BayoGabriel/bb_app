import { basic_User_Data_Endpoint } from '@/api/endpoints/auth_endpoints/forgot_password_endpoints';
import in_app_forgot_password_phone_input_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_password_phone_input';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const in_app_use_Forgot_Password_DataQuery = (
  queryVariables: general_checker_type,
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const { on_validate_forgot_phone_input } =
    in_app_forgot_password_phone_input_model();

  return useQuery({
    queryKey: ['in_app_basicUserData', queryVariables],
    queryFn: async () => {
      try {
        const { data } = await basic_User_Data_Endpoint(queryVariables);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { basicUserData, message } = data;

        if (message === 'success') {
          const { email, phoneNumber } = basicUserData;

          if (email) {
            on_validate_forgot_phone_input({
              phoneNumber,
              type: 'email',
              loaderRef,
              setStatus,
              errorModalRef,
              otpEmail: email,
              email,
            });
          } else {
            on_validate_forgot_phone_input({
              phoneNumber,
              type: 'phone',
              loaderRef,
              setStatus,
              errorModalRef,
              otpEmail: email,
              email,
            });
          }

          return basicUserData;
        }

        handle_mutation_error(
          { title: 'error processing request', message } as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );
        // Ensure a fallback value is always returned
        return null;
      } catch (error) {
        handle_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );

        return null; // Explicitly return null to prevent undefined errors
      }
    },
    enabled: false,
  });
};
