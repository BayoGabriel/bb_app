import { get_company_verification_progress_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  loader_message_state_type,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_company_verification_progress_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  setLoaderMessage: loader_message_state_type,
  Id: string,
  numberOfCompanies: number
) => {
  return useQuery({
    queryKey: ['company_verification_progress'],
    queryFn: async () => {
      try {
        if (numberOfCompanies <= 0) return null;

        const { data } = await get_company_verification_progress_endpoint(Id);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, data: verifications } = data;

        console.log(verifications, 'verifications____verssifications');

        if (message === 'success') {
          loaderRef.current?.close();

          setLoaderMessage('');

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

        return error; // Explicitly return null to prevent undefined errors
      }
    },
    // enabled: false,
    // staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
