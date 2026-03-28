import { get_notification_count_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_notification_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_notification_count_services_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string
) => {
  return useQuery({
    queryKey: ['get_notification_count'],
    queryFn: async () => {
      try {
        const [
          { data: transaction_read },
          { data: announcements_read },
          { data: support_read },
        ] = await Promise.all([
          get_notification_count_endpoint(companyID, 'transaction'),
          get_notification_count_endpoint(companyID, 'announcements'),

          get_notification_count_endpoint(companyID, 'support'),
        ]);

        if (!transaction_read) {
          throw new Error('Invalid API response');
        }

        const { message, unReads: transaction_un_reads } = transaction_read;

        const { unReads: support_un_read } = support_read;

        const { unReads: announcements_un_read } = announcements_read;

        if (message === 'success') {
          return {
            transaction_un_reads,
            announcements_un_read,
            support_un_read,
          };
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
