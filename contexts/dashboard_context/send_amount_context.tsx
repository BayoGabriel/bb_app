import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

// Create Context
const Send_Amount_Context = createContext<any>(null);

export const Send_Amount_Provider = ({ children }: { children: ReactNode }) => {
  const [modalLoader, setModalLoader] = useState(false);
  const [amount, setAmount] = useState('0');
  const modalReviewRef = useRef<BottomSheetModal>(null);
  const transferSuccessModal = useRef<BottomSheetModal>(null);
  const [description, setDescription] = useState('');
  const [transaction_indicator, set_transaction_indicator] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({
    code: 'NGN',
  });

  const handleKeyPress = (key: string) => {
    if (key === 'Delete') {
      setAmount(amount.slice(0, -1));
    } else if (amount.length < 6) {
      setAmount((prevCode) => prevCode + key);
    }
  };

  return (
    <Send_Amount_Context.Provider
      value={{
        amount,
        setAmount,
        modalReviewRef,
        transferSuccessModal,
        description,
        setDescription,
        selectedCurrency,
        setSelectedCurrency,
        handleKeyPress,
        modalLoader,
        setModalLoader,
        transaction_indicator,
        set_transaction_indicator,
      }}
    >
      {children}
    </Send_Amount_Context.Provider>
  );
};

// Hook to access modal context
export const use_Send_Amount_Context_Modal_Handler = () => {
  const context = useContext(Send_Amount_Context);
  if (!context) {
    throw new Error(
      'use_Send_Amount_Context_Modal_Handler must be used within a Send_Amount_Provider'
    );
  }
  return context;
};
