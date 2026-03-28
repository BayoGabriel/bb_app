import { get_dashboard_beneficiary_list } from '@/api/endpoints/dashboard_endpoints/dashboard_general_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import { user_beneficiary_list_type } from '@/types/dashboard_types/general_dashboard_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_dashboard_beneficiary_list_serivces_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  payload: user_beneficiary_list_type,
) => {
  return useQuery({
    queryKey: [
      'beneficiary_list',
      { type: payload?.type || '', service: payload?.serviceCategrory || '' },
    ],
    queryFn: async () => {
      try {
        const { data } = await get_dashboard_beneficiary_list(payload);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, beneficiaries } = data;

        if (message === 'success') {
          return beneficiaries;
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
