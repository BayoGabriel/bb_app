import { useRef, useState } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import { useErrorState } from './error_hook';

export const useModalHandler = () => {
  // Modal references
  const errorModalRef = useRef<BottomSheet>(null);
  const loaderRef = useRef<BottomSheet>(null);

  // State for error and loader handling
  const [status, setStatus] = useErrorState();
  const [loaderMessage, setLoaderMessage] = useState('');

  return {
    errorModalRef,
    loaderRef,
    status,
    setStatus,
    loaderMessage,
    setLoaderMessage,
  };
};
