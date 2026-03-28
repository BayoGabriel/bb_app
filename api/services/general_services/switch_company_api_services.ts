import { get_company_datas_endpoint } from '@/api/endpoints/auth_endpoints/general_auth_endpoints';
import CONSTANT from '@/constants/contants';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { queryClient } from '@/lib/queryClient';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_switch_company_api_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  setLoaderState: (x: boolean) => void,
  set_selected_business: (x: any) => void,
) => {
  return useQuery({
    queryKey: ['switch_company'],
    queryFn: async () => {
      try {
        const { getItem, setItem } = Use_Local_Storage(
          CONSTANT.BOLD_APP_LOCAL_STORAGE,
        );

        const cachedCompany = await getItem();

        // Fetch user data
        const companyRes = await get_company_datas_endpoint(
          cachedCompany?.companyID,
        );

        if (!companyRes?.data) {
          throw new Error('Invalid API response: No user data');
        }

        const { message, companyData, account } = companyRes?.data;

        if (message !== 'success') {
          throw new Error('Company data does not exist.');
        }

        queryClient.invalidateQueries({ queryKey: ['user_data'] });

        queryClient.invalidateQueries({
          queryKey: [
            'transaction_overview_history',
            cachedCompany?.companyID,
            0,
            3,
          ],
        });

        queryClient.invalidateQueries({
          queryKey: ['get_pending_payment_normal', cachedCompany?.companyID],
        });

        await queryClient.invalidateQueries({
          queryKey: ['get_total_notification_count', cachedCompany?.companyID],
        });

        setTimeout(() => {
          set_selected_business(null);
          setLoaderState(false);
        }, 3000);

        return {
          companyData,
          account,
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
    enabled: !!false,
  });
};
