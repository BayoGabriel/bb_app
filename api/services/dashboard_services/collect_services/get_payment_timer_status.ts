import { get_payment_status_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_get_payment_timer_status_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  paymentReference: string,
  set_payment_state: (x: any) => void,
) => {
  return useQuery({
    queryKey: ['get_payment_status', paymentReference],
    queryFn: async () => {
      try {
        const { data } = await get_payment_status_endpoint(
          companyID,
          paymentReference,
        );

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, payment } = data;

        if (message === 'success') {
          setTimeout(() => {
            router.replace({
              pathname: '/dashboard/payment_collection/Scan_And_Pay',
              params: { payment_data: JSON.stringify(payment) },
            });

            loaderRef.current?.close();

            setTimeout(() => {
              set_payment_state(payment);
            }, 100);
          }, 100);

          return payment;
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
    enabled: false, // ✅ no auto fetch until you manually call refetch()
    retry: false, // ✅ disable retry loops
    refetchInterval: false, // ✅ no polling
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
