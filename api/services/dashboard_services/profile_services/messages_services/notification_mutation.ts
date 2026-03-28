import { get_notification_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_notification_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import { notification_props } from '@/types/dashboard_types/general_dashboard_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_notifications_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  payload: notification_props,
  setRefresh: (x: boolean) => void,
  setLoadMore: (x: boolean) => void,
  setLoaderDataState: (x: boolean) => void,
  set_notification_list: (x: any) => void
) => {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      try {
        const { data } = await get_notification_endpoint(payload);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { notifications, message } = data;

        if (message === 'success') {
          setRefresh(false);
          setLoadMore(false);
          setLoaderDataState(false);

          set_notification_list(notifications);
          return notifications ?? [];
        }

        setRefresh(false);
        setLoadMore(false);
        setLoaderDataState(false);
        set_notification_list([]);
        return [];
      } catch (error) {
        setRefresh(false);

        setLoadMore(false);

        setLoaderDataState(false);

        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );
        return null;
      }
    },
  });
};
