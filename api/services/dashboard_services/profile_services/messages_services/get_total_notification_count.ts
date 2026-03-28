import { get_total_notification_count_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_notification_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_total_notification_count_services_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
) => {
  return useQuery({
    queryKey: ['get_total_notification_count', companyID],
    queryFn: async () => {
      try {
        const data = await get_total_notification_count_endpoint(companyID);

        if (!data?.data) {
          throw new Error('Invalid API response');
        }

        const { message, unReads } = data?.data;

        if (message === 'success') {
          return unReads;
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
    enabled: !!companyID,
  });
};
