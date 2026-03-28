import { get_dashboard_bills_data_networks_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_bills_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_dashboard_bills_data_networks_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  title: any,
  image_state: any,
  setLoaderDataState: (x: boolean) => void
) => {
  return useQuery({
    queryKey: ['bills_data_network', { title }],
    queryFn: async () => {
      try {
        const { data } = await get_dashboard_bills_data_networks_endpoint(
          title?.toLowerCase()
        );

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, variations } = data;

        if (message === 'success') {
          await variations?.map((item: any) => {
            item['title'] = item?.name;
            item['variation'] = item?.variation_code;
            item['image_state'] = image_state;

            return item;
          });

          loaderRef.current?.close();

          setTimeout(() => {
            setLoaderDataState(false);
          }, 2000);

          return variations;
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
