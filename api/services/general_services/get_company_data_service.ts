import { get_company_datas_without_switch_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_company_data_query = (
  companyID: string,
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  return useQuery({
    queryKey: ['company_data', companyID],
    queryFn: async () => {
      try {
        const response =
          await get_company_datas_without_switch_endpoint(companyID);
        const { companyData, account } = response.data;

        router.push({
          pathname: '/dashboard/profile/business_management/business_detail',
          params: {
            company_data: JSON.stringify({ companyData, account }),
          },
        });

        loaderRef.current?.close();

        return { companyData, account };
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef,
        );
        return null;
      }
    },
    enabled: false,
  });
};
