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

export const use_user_data_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
) => {
  return useQuery({
    queryKey: ['user_data'],
    queryFn: async () => {
      try {
        const { getItem, setItem } = Use_Local_Storage(
          CONSTANT.BOLD_APP_LOCAL_STORAGE,
        );

        const cachedCompany = await getItem();

        const userRes: any = await get_user_datas_endpoint();
        const userResponse = userRes?.data;

        if (!userResponse) {
          throw new Error('Invalid API response');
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

        if (message === 'success') {
          return {
            companies,
            userData,
            defaultCompany,
            verificationData,
            numberOfCompanies,
            companyData: company_data_response?.companyData,
            account: company_data_response?.account,
          };
        }

        return null;
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef,
        );

        return error; // Explicitly return null to prevent undefined errors
      }
    },
  });
};
