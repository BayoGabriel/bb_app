import BottomSheet from '@gorhom/bottom-sheet';
import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';

// Create Context
const Success_Context = createContext<any>(null);

export const Success_Context_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const successModalRef = useRef<BottomSheet>(null);
  const webViewRef = useRef<BottomSheet>(null);
  const cameraRef = useRef<BottomSheet>(null);
  const DocumentmodalRef = useRef<BottomSheet>(null);
  const photoModalRef = useRef<BottomSheet>(null);
  const inAppRef = useRef<BottomSheet>(null);

  const [biometric, set_biometric] = useState(false);

  return (
    <Success_Context.Provider
      value={{
        successModalRef,
        webViewRef,
        cameraRef,
        DocumentmodalRef,
        photoModalRef,
        inAppRef,
        biometric,
        set_biometric,
      }}
    >
      {children}
    </Success_Context.Provider>
  );
};

// Hook to access modal context
export const use_Success_Context_Handler = () => {
  const context = useContext(Success_Context);
  if (!context) {
    throw new Error(
      'use_Success_Context_Handler must be used within a Success_Context_Provider'
    );
  }
  return context;
};
