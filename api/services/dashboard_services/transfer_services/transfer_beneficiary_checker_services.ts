import { get_transfer_beneficiary_checker_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_transfer_endpoints';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import { transfer_beneficiary_checker_type } from '@/types/dashboard_types/bank_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_transfer_beneficiary_checker_serivces_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  benficiaryRef: modalRefSheet,
  payload: transfer_beneficiary_checker_type,
  set_beneficiary_checker: (x: boolean) => void
) => {
  return useQuery({
    queryKey: [
      'transfer_beneficiary_checker',
      {
        category: payload?.category,
        accountNumber: payload?.accountNumber,
      },
    ],
    queryFn: async () => {
      try {
        const { data } = await get_transfer_beneficiary_checker_endpoint(
          payload
        );

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message } = data;

        if (message === 'This data has already been added to beneficiary!') {
          set_beneficiary_checker(true);
        } else {
          set_beneficiary_checker(false);
        }

        // setTimeout(() => {
        loaderRef.current?.close();

        // setTimeout(() => {
        benficiaryRef.current?.expand();
        //   }, 5);
        // }, 50);

        return {};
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
