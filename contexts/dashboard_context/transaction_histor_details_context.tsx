import { createContext, ReactNode, useContext, useState } from 'react';

const Transactions_History_Details_Context = createContext<any>(null);

export const Transactions_History_Details_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [transaction, setTransaction] = useState({});

  return (
    <Transactions_History_Details_Context.Provider
      value={{
        transaction,
        setTransaction,
      }}
    >
      {children}
    </Transactions_History_Details_Context.Provider>
  );
};

// Hook to access modal context
export const use_Transactions_Details_Modal_Handler = () => {
  const context = useContext(Transactions_History_Details_Context);
  if (!context) {
    throw new Error(
      'use_Transactions_Details_Modal_Handler must be used within a Transactions_History_Provider'
    );
  }
  return context;
};
