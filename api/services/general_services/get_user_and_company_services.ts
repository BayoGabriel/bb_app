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

export const use_user_and_company_data_function_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  enabled: boolean,
  route?: Route,
) => {
  return useQuery({
    queryKey: ['user_data'],
    queryFn: async () => {
      try {
        const { getItem, setItem } = Use_Local_Storage(
          CONSTANT.BOLD_APP_LOCAL_STORAGE,
        );

        const cachedCompany = await getItem();

        // Fetch user data
        const userRes: any = await get_user_datas_endpoint();
        const userResponse = userRes?.data;

        if (!userResponse) {
          throw new Error('Invalid API response: No user data');
        }

        const {
          companies,
          message,
          userData,
          verificationData,
          numberOfCompanies,
        } = userResponse;

        if (message !== 'success') {
          throw new Error('User data fetch unsuccessful');
        }

        const defaultCompany = await companies?.find(
          (item: any) => item?.isDefault === true,
        );

        const companyID =
          cachedCompany?.companyID ?? defaultCompany?.companyID ?? null;

        let company_data_response = null;

        if (companyID) {
          const companyRes = await get_company_datas_endpoint(companyID);

          company_data_response = companyRes?.data;

          await setItem({
            ...cachedCompany,
            companyID: defaultCompany?.companyID,
            firstName: userData?.firstName,
            lastName: userData?.lastName,
          });
        }

        setTimeout(() => {
          if (!enabled) {
            router.replace(route ?? '/dashboard/tab_screen');
          }
        }, 1000);

        return {
          companies,
          userData,
          defaultCompany,
          verificationData,
          numberOfCompanies,
          companyID,
          companyData: company_data_response?.companyData,
          account: company_data_response?.account,
        };
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef,
        );

        return null; // Ensures the function always returns a valid result
      }
    },
    enabled: !!enabled,
  });
};
