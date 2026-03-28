import { get_dashboard_bills_airtime_networks_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_bills_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_dashboard_bills_airtime_networks_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  endpoint?: string
) => {
  return useQuery({
    queryKey: ['bills_network', endpoint ?? 'default'],
    queryFn: async () => {
      try {
        const { data } = await get_dashboard_bills_airtime_networks_endpoint(
          endpoint
        );

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, services } = data;

        if (message === 'success') {
          services?.map((item: any) => {
            if (endpoint?.includes('electricity-bill')) {
              item['title'] = `${item?.serviceID?.split('-')[0]} Electricity`;
              item['image_state'] = `${item?.serviceID
                ?.split('-')[0]
                .toLowerCase()} electricity`;

              return item;
            } else {
              item['title'] = item?.serviceID;
              item['variation'] = item?.name;
              item['image_state'] = item?.serviceID
                ?.split('-')[0]
                .toLowerCase();

              return item;
            }
          });

          loaderRef.current?.close();

          return services;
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
