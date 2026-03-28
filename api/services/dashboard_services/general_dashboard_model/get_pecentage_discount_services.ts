import { get_percentage_discount_services } from '@/api/endpoints/dashboard_endpoints/dashboard_bills_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery, useQueryClient } from '@tanstack/react-query';

export const use_get_pecentage_discount_services_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  setDiscount: (x: boolean) => void,
  amount: any
) => {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ['utils_discount'],
    queryFn: async () => {
      try {
        const { data } = await get_percentage_discount_services();

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, util } = data;

        if (message === 'success') {
          queryClient.invalidateQueries({ queryKey: ['user_data'] });

          if (util) {
            if (Number(util?.discountVault?.balance) >= Number(amount)) {
              setDiscount(true);
            }
          }
          setDiscount(true);
          return util ?? {};
        }

        loaderRef.current?.close();
        // Ensure a fallback value is always returned
        return null;
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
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
