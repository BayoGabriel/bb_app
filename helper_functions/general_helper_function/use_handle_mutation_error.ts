import {
  error_content_message,
  error_content_title,
} from '@/constants/data/general_data/error_content';
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from '@/types/general_types/general_type';

export const handle_mutation_error = async (
  error: CustomAxiosError,
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet
) => {
  const errorMessage = error.message || error_content_message.auth;

  const errorTitle = error.title || error_content_title.processing;

  await loaderRef.current?.close();

  console.log(errorMessage, 'errorTitle___errorTitle');

  await setStatus({
    error: true,
    title: errorTitle,
    description: errorMessage,
  });

  errorModalRef.current?.expand();
};
