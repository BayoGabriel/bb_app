import { check_business_existing_user_endpoint } from '@/api/endpoints/dashboard_endpoints/business_users_management_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const check_business_management_exiting_user_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  phoneNumber: any,
  handle_summit_user: () => void
) => {
  return useQuery({
    queryKey: ['check_business_user', companyID],
    queryFn: async () => {
      try {
        const { data } = await check_business_existing_user_endpoint(
          companyID,
          phoneNumber
        );

        console.log(data, 'data_____data____data');

        const { message } = data;

        if (message === 'success') {
          handle_summit_user();

          return { data };
        }

        loaderRef.current?.close();

        return [];
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );
        return null;
      }
    },
    enabled: false,
  });
};
