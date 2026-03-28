import { dashboard_bills_cashback } from '@/api/endpoints/dashboard_endpoints/dashboard_bills_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_dashboard_bills_get_cashback_serivces_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  bills_Review_Ref: modalRefSheet,
  amount: any,
  category: string,
  set_bills_cashback: (x: any) => void
) => {
  return useQuery({
    queryKey: ['bills_cashback'],
    queryFn: async () => {
      try {
        const { data } = await dashboard_bills_cashback({ amount, category });

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, reward } = data;

        if (message === 'success') {
          set_bills_cashback(reward);

          setTimeout(() => {
            loaderRef.current?.close();

            bills_Review_Ref.current?.expand();
          }, 200);

          return reward;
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
