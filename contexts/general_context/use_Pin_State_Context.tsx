import React, { createContext, ReactNode, useContext, useState } from 'react';

// Create Context
const Pin_State_Context = createContext<any>(null);

export const Pin_State_Provider = ({ children }: { children: ReactNode }) => {
  const [pin, setPin] = useState('');
  const [discount, setDiscount] = useState('');

  return (
    <Pin_State_Context.Provider
      value={{
        pin,
        setPin,
        discount,
        setDiscount,
      }}
    >
      {children}
    </Pin_State_Context.Provider>
  );
};

// Hook to access modal context
export const use_Pin_State_Handler = () => {
  const context = useContext(Pin_State_Context);
  if (!context) {
    throw new Error(
      'use_Pin_State_Handler must be used within a Pin_State_Provider'
    );
  }
  return context;
};
