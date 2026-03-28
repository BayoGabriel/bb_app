import { modalRefSheet } from '@/types/general_types/general_type';
import { router } from 'expo-router';

const close_modal_and_navigate = (modalRef: modalRefSheet, route: string) => {
  if (modalRef?.current) {
    modalRef.current?.close();
  }

  router.replace(route as never);
};

export default close_modal_and_navigate;
