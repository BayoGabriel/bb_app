import { profile_handle_upgrade_endpoint } from '@/api/endpoints/dashboard_endpoints/profile_endpoint';
import { handle_mutation_error } from '@/helper_functions/general_helper_function/use_handle_mutation_error';
import {
  CustomAxiosError,
  ErrorStateType,
  loader_message_state_type,
  modalRefSheet,
} from '@/types/general_types/general_type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';

export const use_profile_handle_upgrade_mutation = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  successModalRef: modalRefSheet,
  setLoaderMessage: loader_message_state_type
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: profile_handle_upgrade_endpoint,
    onError: async (error: CustomAxiosError) => {
      await handle_mutation_error(error, setStatus, loaderRef, errorModalRef);

      setLoaderMessage('');

      successModalRef.current?.close();

      router.replace('/dashboard/tab_screen/Profile');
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
