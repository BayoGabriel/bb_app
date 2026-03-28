import { createContext, ReactNode, useContext, useState } from 'react';

// Create Context
const Profile_Selfie_Context = createContext<any>(null);

export const Profile_Selfie_Context_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [faceDetector, setFaceDatector] = useState('');
  const [savePictView, setSavePicView] = useState('');
  const [faceData, setFaceData] = useState([]);

  return (
    <Profile_Selfie_Context.Provider
      value={{
        faceDetector,
        setFaceDatector,
        savePictView,
        setSavePicView,
        faceData,
        setFaceData,
      }}
    >
      {children}
    </Profile_Selfie_Context.Provider>
  );
};

// Hook to access modal context
export const use_Profile_Selfie_Context_Handler = () => {
  const context = useContext(Profile_Selfie_Context);
  if (!context) {
    throw new Error(
      'use_Profile_Selfie_Context_Handler must be used within a Profile_Selfie_Context_Provider'
    );
  }
  return context;
};
