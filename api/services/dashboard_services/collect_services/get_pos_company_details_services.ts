import { get_pos_company_details_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_get_pos_company_details_services_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  payment_state: any,
  set_payment_indicator: (x: boolean) => void,
  set_pause_time?: (x: any) => void,
) => {
  return useQuery({
    queryKey: ['get_pos_company_details'],
    queryFn: async () => {
      try {
        const { data } = await get_pos_company_details_endpoint(companyID);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, accountData } = data;

        if (message === 'success') {
          router.push({
            pathname: `/dashboard/payment_collection/Bank_Transfer`,
            params: {
              company_details: JSON.stringify({
                ...payment_state,
                ...accountData,
              }),
            },
          });

          setTimeout(() => {
            loaderRef.current?.close();

            set_payment_indicator(false);

            set_pause_time?.(true);
          }, 200);

          return accountData;
        }

        setTimeout(() => {
          loaderRef.current?.close();

          set_payment_indicator(false);
        }, 200);
        // Ensure a fallback value is always returned
        return null;
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef,
        );

        return error;
      }
    },
    enabled: false, // ✅ no auto fetch until you manually call refetch()
    retry: false, // ✅ disable retry loops
    refetchInterval: false, // ✅ no polling
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
