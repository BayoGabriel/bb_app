import { get_pending_payment_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_get_pending_payment_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
) => {
  return useQuery({
    queryKey: ['get_pending_payment_normal', companyID],
    queryFn: async () => {
      try {
        const { data } = await get_pending_payment_endpoint(companyID);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, pendingPayments } = data;

        if (message === 'success') {
          return pendingPayments;
        }

        loaderRef.current?.close();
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
    enabled: !!companyID, // ✅ no auto fetch until you manually call refetch()
    // retry: false, // ✅ disable retry loops
    // refetchInterval: false, // ✅ no polling
    refetchInterval: (query) => {
      console.log(query, 'query____query');

      const status = query.state.data?.status;

      if (!status) return 30000; // 👈 start polling immediately

      return status.toLowerCase() === 'pending' ? 2000 : false;
    },
  });
};
