import { createContext, ReactNode, useContext, useState } from 'react';

const Set_Payment_Context = createContext<any>(null);

export const Set_Payment_Provider = ({ children }: { children: ReactNode }) => {
  const [amount, set_amount] = useState<any>('0');

  const [transaction_indicator, set_transaction_indicator] = useState(false);

  const [description, setDescription] = useState('');

  const handleChangeText = () => {};

  const [payment_state, set_payment_state] = useState({ paymentReference: '' });

  return (
    <Set_Payment_Context.Provider
      value={{
        amount,
        set_amount,
        transaction_indicator,
        set_transaction_indicator,
        description,
        setDescription,
        payment_state,
        set_payment_state,
      }}
    >
      {children}
    </Set_Payment_Context.Provider>
  );
};

// Hook to access modal context
export const use_Set_Payment_Context_Modal_Handler = () => {
  const context = useContext(Set_Payment_Context);
  if (!context) {
    throw new Error(
      'use_Set_Payment_Context_Modal_Handler must be used within a Set_Payment_Provider',
    );
  }
  return context;
};
