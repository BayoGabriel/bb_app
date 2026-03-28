import { createContext, ReactNode, useContext, useRef, useState } from 'react';

const Verify_Payment_Context = createContext<any>(null);

export const Verify_Payment_Provider = ({ children }: { children: ReactNode }) => {
  
  return (
    <Verify_Payment_Context.Provider
      value={{
      }}
    >
      {children}
    </Verify_Payment_Context.Provider>
  );
};

// Hook to access modal context
export const use_Verify_Payment_Context_Modal_Handler = () => {
  const context = useContext(Verify_Payment_Context);
  if (!context) {
    throw new Error(
      'use_Verify_Payment_Context_Modal_Handler must be used within a Verify_Payment_Provider'
    );
  }
  return context;
};
