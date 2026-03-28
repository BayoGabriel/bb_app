import BottomSheet from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

const Transactions_Context = createContext<any>(null);

export const Transactions_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const successModalRef = useRef<BottomSheet>(null);
  const photoModalRef = useRef<BottomSheet>(null);
  const refundModal = useRef<BottomSheet>(null);

  const viewRef: any = useRef(null);

  const [amount, set_amount] = useState<any>('0');

  const openRefundModal = () => refundModal.current?.expand();
  const closeRefundModal = () => refundModal.current?.close();

  const [send_receipt, set_send_receipt] = useState(false);

  const [transaction_indicator, set_transaction_indicator] = useState(false);
  const [selected, setSelected] = useState('employee');
  const { control } = useForm({
    defaultValues: {
      pin: '',
    },
  });
  const transactionPinRef = useRef<BottomSheet>(null);
  const handleOpenTrnasactionPinModal = () =>
    transactionPinRef.current?.expand();
  const handleCloseTransactionPinModal = () =>
    transactionPinRef.current?.close();
  return (
    <Transactions_Context.Provider
      value={{
        selected,
        setSelected,
        control,
        successModalRef,
        transactionPinRef,
        handleCloseTransactionPinModal,
        handleOpenTrnasactionPinModal,
        amount,
        set_amount,
        transaction_indicator,
        set_transaction_indicator,
        openRefundModal,
        closeRefundModal,
        refundModal,
        photoModalRef,

        viewRef,

        send_receipt,
        set_send_receipt,
      }}
    >
      {children}
    </Transactions_Context.Provider>
  );
};

// Hook to access modal context
export const use_Transactions_Modal_Handler = () => {
  const context = useContext(Transactions_Context);
  if (!context) {
    throw new Error(
      'use_Transactions_Modal_Handler must be used within a Transactions',
    );
  }
  return context;
};
