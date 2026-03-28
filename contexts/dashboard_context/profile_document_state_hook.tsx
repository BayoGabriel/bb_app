import React, { createContext, ReactNode, useContext, useState } from 'react';

// Create Context
const Profile_Docuement_Context = createContext<any>(null);

export const Profile_Document_State_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [selectedId, setSelectedId] = useState<any>({});

  const [imagePicked, setImagePicked] = useState<any>();

  const [openModal, setOpenModal] = useState(false);

  return (
    <Profile_Docuement_Context.Provider
      value={{
        selectedId,
        setSelectedId,
        imagePicked,
        setImagePicked,
        openModal,
        setOpenModal,
      }}
    >
      {children}
    </Profile_Docuement_Context.Provider>
  );
};

// Hook to access modal context
export const use_Profile_Document_State_Handler = () => {
  const context = useContext(Profile_Docuement_Context);
  if (!context) {
    throw new Error('useModalHandler must be used within a ModalProvider');
  }
  return context;
};
