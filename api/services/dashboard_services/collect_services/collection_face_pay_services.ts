import { collection_face_pay_endpoint } from '@/api/endpoints/dashboard_endpoints/dashboard_collect_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { queryClient } from '@/lib/queryClient';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation } from '@tanstack/react-query';

export const use_collection_face_pay_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  paymentReference: string,
  handle_data: (x: any) => void,
  user_data_refetch?: any,
) => {
  return useMutation({
    mutationFn: collection_face_pay_endpoint,
    onError: async (error: CustomAxiosError) => {
      handle_mutation_error(error, setStatus, loaderRef, errorModalRef);
    },
    onSuccess: async (data: any, variable: any) => {
      const { companyID } = variable;

      const { message, data: details } = data.data || {};

      console.log(details, 'setting s');

      if (message === 'success') {
        // await queryClient.refetchQueries({ queryKey: ['user_data'] });

        // await queryClient.invalidateQueries({ queryKey: ['user_data'] });

        await user_data_refetch?.();

        // queryClient.invalidateQueries({
        //   queryKey: [
        //     'transaction_history',
        //     { page: 0, limit: 10, companyID, category: '', status: '' },
        //   ],
        // });

        queryClient.invalidateQueries({
          queryKey: ['transaction_overview_history', companyID, 0, 3],
        });

        queryClient.invalidateQueries({
          queryKey: ['get_payment_status_normal', paymentReference],
        });

        handle_data({ ...details });
      }
    },
  });
};

// queryClient.invalidateQueries({
//           queryKey: ['get_payment_status_normal', paymentReference],
//         });

// queryClient.invalidateQueries({
//   queryKey: ['transaction_overview_history', companyID, 0, 3],
// });

// queryClient.invalidateQueries({
//   queryKey: [
//     'transaction_history',
//     { page: 0, limit: 10, companyID, category: '', status: '' },
//   ],
// });

//         queryClient.invalidateQueries({
//           queryKey: ['get_pending_payment_normal', companyID],
//         });

//         queryClient.invalidateQueries({
//           queryKey: ['get_total_notification_count'],
//         });

//         queryClient.invalidateQueries({ queryKey: ['user_data'] });
