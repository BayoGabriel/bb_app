import { basic_User_Data_Endpoint } from '@/api/endpoints/auth_endpoints/forgot_password_endpoints';
import forgot_password_phone_input_model from '@/api/models/auth_model/forgot_password_model/forgot_password_phone_input';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_Forgot_Password_DataQuery = (
  queryVariables: general_checker_type,
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  const { on_validate_forgot_phone_input } =
    forgot_password_phone_input_model();

  return useQuery({
    queryKey: ['basicUserData', queryVariables],
    queryFn: async () => {
      try {
        const formattedPhone = queryVariables?.phoneNumber?.startsWith('0')
          ? queryVariables?.phoneNumber.slice(1)
          : queryVariables?.phoneNumber;

        const phoneNumber = `234${formattedPhone}`;

        const { data } = await basic_User_Data_Endpoint({ phoneNumber });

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
          errorModalRef,
        );
        // Ensure a fallback value is always returned
        return null;
      } catch (error) {
        handle_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef,
        );

        return null; // Explicitly return null to prevent undefined errors
      }
    },
    enabled: false,
  });
};
