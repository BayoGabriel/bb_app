import { get_analytics_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_general_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_analytic_service_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  time: string
) => {
  return useQuery({
    queryKey: ['get_analytic'],
    queryFn: async () => {
      try {
        const { data } = await get_analytics_endpoint(companyID, time);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, analytics } = data;

        if (message === 'success') {
          return analytics;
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
  });
};
