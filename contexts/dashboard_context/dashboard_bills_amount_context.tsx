import BottomSheet from '@gorhom/bottom-sheet';
import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';

// Create Context
const Dashboard_Bills_Amount_Context = createContext<any>(null);

export const Dashboard_Bills_Amount_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const bills_Review_Ref = useRef<BottomSheet>(null);

  const [amount, set_amount] = useState<any>('0');

  const [transaction_indicator, set_transaction_indicator] = useState(false);

  const [bills_cashback, set_bills_cashback] = useState(0);

  return (
    <Dashboard_Bills_Amount_Context.Provider
      value={{
        bills_Review_Ref,
        bills_cashback,
        set_bills_cashback,
        amount,
        set_amount,
        transaction_indicator,
        set_transaction_indicator,
      }}
    >
      {children}
    </Dashboard_Bills_Amount_Context.Provider>
  );
};

// Hook to access modal context
export const use_Dashboard_Bills_Amount_Handler = () => {
  const context = useContext(Dashboard_Bills_Amount_Context);
  if (!context) {
    throw new Error(
      'use_Dashboard_Bills_Amount_Handler must be used within a Dashboard_Bills_Amount_Provider'
    );
  }
  return context;
};
