import { get_payment_status_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_get_cancel_payment_status_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  paymentReference: string,
  set_payment_state?: (x: any) => void,
  set_payment_indicator?: (x: any) => void,
) => {
  return useQuery({
    queryKey: ['get_cancel_payment_status_normal', paymentReference],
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

          setTimeout(() => {
            loaderRef.current?.close();

            set_payment_indicator?.(false);
          }, 600);

          return payment;
        }

        setTimeout(() => {
          loaderRef.current?.close();

          set_payment_indicator?.(false);
        }, 2000);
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
    enabled: !!false, // ✅ no auto fetch until you manually call refetch()
    retry: false, // ✅ disable retry loops
  });
};
