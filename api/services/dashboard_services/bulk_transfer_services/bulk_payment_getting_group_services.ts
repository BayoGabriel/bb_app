import { get_bulk_transfer_group_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_bulk_transfer_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const bulk_payment_getting_group_serivces_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyId: string,
  set_group_account_list: (x: any) => void,
  set_get_group_id: (x: any) => void,
  get_group_id: any,
) => {
  return useQuery({
    queryKey: ['bulk_payment_group'],
    queryFn: async () => {
      try {
        const { data } = await get_bulk_transfer_group_endpoint(companyId);

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message, companyGroups } = data;

        console.log(companyGroups, get_group_id, 'season of work');

        if (message === 'success') {
          const group = companyGroups?.find(
            (item: any) => item?._id === get_group_id?.id,
          );

          console.log(group, 'fixing all this work');

          if (group) {
            set_group_account_list(group?.accounts);

            set_get_group_id({ id: group?._id });
          }

          setTimeout(() => {
            loaderRef.current?.close();
          }, 200);

          return companyGroups;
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
    // staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
