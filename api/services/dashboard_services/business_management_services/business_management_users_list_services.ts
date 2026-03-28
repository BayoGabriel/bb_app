import { get_dashboard_business_user_list_endpoint } from '@/api/endpoints/dashboard_endpoints/business_users_management_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';

export const business_management_user_list_services = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  companyData: any,
  account: any
) => {
  return useQuery({
    queryKey: ['company_users_list', companyID],
    queryFn: async () => {
      try {
        const { data } = await get_dashboard_business_user_list_endpoint(
          companyID
        );

        const { message, users } = data;

        if (message === 'success') {
          router.push({
            pathname: '/dashboard/profile/business_management/user_management',
            params: {
              company_users: JSON.stringify({ users, companyData, account }),
            },
          });

          loaderRef.current?.close();

          return users;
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
