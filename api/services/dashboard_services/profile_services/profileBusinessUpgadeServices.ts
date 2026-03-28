import { profile_business_upgrade_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import { business_upgrade_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import {
  CustomAxiosError,
  ErrorStateType,
  loader_message_state_type,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_profile_business_upgrade_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet,
  setLoaderMessage: loader_message_state_type,
  companyID: string
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: business_upgrade_props) =>
      profile_business_upgrade_endpoint(payload, companyID),
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);

      setLoaderMessage('');

      successModalRef.current?.close();
    },
    onSuccess: (data: any) => {
      const { message } = data.data || {};

      queryClient.invalidateQueries({ queryKey: ['user_data'] });

      router.replace('/dashboard/tab_screen/Profile');

      setLoaderMessage('');

      successModalRef.current?.close();

      loaderRef.current?.close();
    },
  });
};
