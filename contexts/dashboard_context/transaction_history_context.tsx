import { createContext, ReactNode, useContext, useState } from 'react';

const Transactions_History_Context = createContext<any>(null);

export const Transactions_History_Context_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [page, set_page] = useState<any>(0);

  const [limit, set_limit] = useState<any>(20);

  const [category, set_category] = useState<any>('');

  return (
    <Transactions_History_Context.Provider
      value={{
        page,
        set_page,
        limit,
        set_limit,
        category,
        set_category,
      }}
    >
      {children}
    </Transactions_History_Context.Provider>
  );
};

// Hook to access modal context
export const use_Transactions_History_Context_Modal_Handler = () => {
  const context = useContext(Transactions_History_Context);
  if (!context) {
    throw new Error(
      'use_Transactions_History_Context_Modal_Handler must be used within a Transactions_History_Context_Provider'
    );
  }
  return context;
};
