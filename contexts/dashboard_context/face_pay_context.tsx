import BottomSheet from '@gorhom/bottom-sheet';
import { useCameraPermissions } from 'expo-camera';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

const Face_Pay_Context = createContext<any>(null);

export const Face_Pay_Provider = ({ children }: { children: ReactNode }) => {
  const cameraRef = useRef<any>(null);
  const howItWorksModalRef = useRef<BottomSheet>(null);

  const benficiaryRef = useRef<BottomSheet>(null);

  const [permission, requestPermission] = useCameraPermissions();

  const [beneficiary_details, set_beneficiary_details] = useState({});

  const [zoom, setZoom] = useState(0);

  return (
    <Face_Pay_Context.Provider
      value={{
        cameraRef,
        howItWorksModalRef,
        zoom,
        setZoom,
        permission,
        requestPermission,
        benficiaryRef,
        beneficiary_details,
        set_beneficiary_details,
      }}
    >
      {children}
    </Face_Pay_Context.Provider>
  );
};

// Hook to access modal context
export const use_Face_Pay_Context_Modal_Handler = () => {
  const context = useContext(Face_Pay_Context);
  if (!context) {
    throw new Error(
      'use_Face_Pay_Context_Modal_Handler must be used within a Face_Pay_Provider',
    );
  }
  return context;
};
