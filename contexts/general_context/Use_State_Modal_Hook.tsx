import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';

// Create Context
const Global_Modal_Context = createContext<any>(null);

export const Global_Modal_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const errorModalRef = useRef<BottomSheet>(null);
  const loaderRef = useRef<BottomSheet>(null);

  const logoutRef = useRef<BottomSheet>(null);

  const verifyNowRef = useRef<BottomSheetModal>(null);

  const benficiaryRemoveRef = useRef<BottomSheet>(null);

  const [refreshing, setRefreshing] = useState(false);

  const [status, setStatus] = useState({
    error: false,
    title: '',
    description: '',
  });

  const [loaderMessage, setLoaderMessage] = useState('');

  const [loaderState, setLoaderState] = useState(false);

  const [payment_indicator, set_payment_indicator] = useState(false);

  const [verify, set_verify] = useState(false);

  const [loaderDataState, setLoaderDataState] = useState(true);

  const [loader_modal_indicator, set_loader_modal_indicator] = useState('');

  const [user_name, set_user_name] = useState('');

  const [beneficiary, set_beneficiary] = useState('bold');

  const [remove_beneficiary, set_remove_beneficiary] = useState({});

  return (
    <Global_Modal_Context.Provider
      value={{
        errorModalRef,
        loaderRef,
        logoutRef,
        status,
        setStatus,
        loaderMessage,
        setLoaderMessage,
        loader_modal_indicator,
        set_loader_modal_indicator,
        loaderState,
        setLoaderState,
        loaderDataState,
        setLoaderDataState,
        user_name,
        set_user_name,
        verifyNowRef,
        verify,
        set_verify,
        refreshing,
        setRefreshing,
        payment_indicator,
        set_payment_indicator,
        remove_beneficiary,
        set_remove_beneficiary,
        benficiaryRemoveRef,
        beneficiary,
        set_beneficiary,
      }}
    >
      {children}
    </Global_Modal_Context.Provider>
  );
};

// Hook to access modal context
export const use_Global_State_Modal_Handler = () => {
  const context = useContext(Global_Modal_Context);
  if (!context) {
    throw new Error(
      'use_lobal_State_Modal_Handler must be used within a Global_Modal_Provider',
    );
  }
  return context;
};
