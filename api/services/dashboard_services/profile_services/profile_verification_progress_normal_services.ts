import { get_profile_verification_progress_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery, useQueryClient } from '@tanstack/react-query';

export const use_profile_verification_progress_normal_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['profile_verification_progress'],
    queryFn: async () => {
      try {
        const { data } = await get_profile_verification_progress_endpoint();

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, data: verifications } = data;

        if (message === 'success') {
          queryClient.invalidateQueries({ queryKey: ['user_data'] });

          return { verifications };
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
