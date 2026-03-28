import {
  get_company_datas_endpoint,
  get_user_datas_endpoint,
} from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import CONSTANT from '@/constants/contants';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';
import { Route, router } from 'expo-router';

export const use_user_data_function_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  route: Route
) => {
  return useQuery({
    queryKey: ['user_data'],
    queryFn: async () => {
      try {
        const { getItem } = Use_Local_Storage(CONSTANT.BOLD_APP_LOCAL_STORAGE);

        const details = await getItem();

        // Fetch user data and company data concurrently
        const [userResponse, companyResponse]: any = await Promise.all([
          get_user_datas_endpoint(),
          details?.companyID
            ? get_company_datas_endpoint(details.companyID)
            : Promise.resolve({ data: { companyData: {}, account: {} } }),
        ]);

        if (!userResponse) {
          throw new Error('Invalid API response');
        }

        const {
          companies,
          message,
          userData,
          verificationData,
          numberOfCompanies,
        } = userResponse.data;

        const { account, companyData } = companyResponse?.data; // No need for `.data` as it's returned directly

        if (message === 'success') {
          router.replace(route);

          return {
            companies,
            userData,
            verificationData,
            numberOfCompanies,
            companyData,
            account,
          };
        }

        return null;
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );

        return error; // Explicitly return null to prevent undefined errors
      }
    },
    enabled: !!false,
  });
};
