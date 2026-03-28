import { get_all_banks_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_transfer_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_dashboard_banks_list_serivces_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  return useQuery({
    queryKey: ['get_banks'],
    queryFn: async () => {
      try {
        const { data } = await get_all_banks_endpoint();

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, banks } = data;

        if (message === 'success') {
          return banks;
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
