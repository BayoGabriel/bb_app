import { get_dashboard_beneficiary_checker_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_general_endpoint';
import { handle_user_mutation_error } from '@/helper_functions/general_helper_function/use_handle_user_mutation_error';
import { user_bill_beneficiary_details } from '@/types/dashboard_types/general_dashboard_type';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useQuery } from '@tanstack/react-query';

export const use_dashboard_beneficiary_checker_serivces_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  benficiaryRef: modalRefSheet,
  payload: user_bill_beneficiary_details,
  set_beneficiary_checker: (x: boolean) => void
) => {
  return useQuery({
    queryKey: [
      'bills_beneficiary_checker',
      {
        category: payload?.category,
        billerNumber: payload?.billerNumber,
        serviceID: payload?.serviceID,
      },
    ],
    queryFn: async () => {
      try {
        const { data } = await get_dashboard_beneficiary_checker_endpoint(
          payload
        );

        if (!data) {
          throw new Error('Invalid API response');
        }

        const { message } = data;

        if (message === 'success') {
          //   set_bills_cashback(reward);

          if (message === 'success') {
            set_beneficiary_checker(false);
          } else {
            set_beneficiary_checker(true);
          }

          setTimeout(() => {
            loaderRef.current?.close();
          }, 100);

          setTimeout(() => {
            benficiaryRef.current?.expand();
          }, 200);

          return {};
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
