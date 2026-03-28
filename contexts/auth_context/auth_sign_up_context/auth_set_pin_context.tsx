import React, { createContext, ReactNode, useContext, useState } from 'react';

// Create Context
const Auth_Set_Pin_Context = createContext<any>(null);

export const Auth_Set_Pin_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [confirm_pin, setComfirmPin] = useState('');
  const [pin, setPin] = useState('');

  return (
    <Auth_Set_Pin_Context.Provider
      value={{
        confirm_pin,
        setComfirmPin,
        pin,
        setPin,
      }}
    >
      {children}
    </Auth_Set_Pin_Context.Provider>
  );
};

// Hook to access modal context
export const use_Auth_Set_Pin_Modal_Handler = () => {
  const context = useContext(Auth_Set_Pin_Context);
  if (!context) {
    throw new Error(
      'use_Auth_Set_Pin_Modal_Handler must be used within a Auth_Set_Pin_Provider'
    );
  }
  return context;
};
