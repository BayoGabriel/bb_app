import CONSTANT from '@/constants/contants';
import {
  error_content_message,
  error_content_title,
} from '@/constants/data/general_data/error_content';
import { sign_up_storage } from '@/constants/data/general_data/sign_up_storage_async';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';

import { router } from 'expo-router';

export const handle_user_mutation_error = async (
  error: CustomAxiosError,
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const { setItem, getItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE
  );

  const errorMessage = error.message || error_content_message.auth;

  const errorTitle = error.title || error_content_title.processing;

  await loaderRef.current?.close();

  await setStatus({
    error: true,
    title: errorTitle,
    description: errorMessage,
  });

  if (errorMessage === 'new device') {
    router.dismissAll();
    router.replace('/auth/sign_in');

    await setItem(sign_up_storage);

    return;
  }

  errorModalRef.current?.expand();
};
