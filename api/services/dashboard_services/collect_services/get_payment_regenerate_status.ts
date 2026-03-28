import { get_payment_status_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import moment from 'moment';

export const use_get_payment_regenerate_status_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  paymentReference: string,
  set_time_management: (x: any) => void,
  set_payment_state?: (x: any) => void,
  handle_restart?: any,
  set_payment_indicator?: (x: any) => void,
) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['get_payment_regenerate_status'],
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
          set_payment_state?.(payment);

          const expiresAt = moment(payment?.expires_at);

          // 🧭 Still valid — store expiration timestamp
          set_time_management(expiresAt.toDate());

          setTimeout(() => {
            handle_restart(expiresAt.toDate(), true);
          }, 800);

          setTimeout(() => {
            loaderRef.current?.close();

            set_payment_indicator?.(false);
          }, 2000);

          return payment;
        }

        loaderRef.current?.close();

        set_payment_indicator?.(false);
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
