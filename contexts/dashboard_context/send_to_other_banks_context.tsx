import { Bank } from '@/types/dashboard_types/bank_type';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

// Create Context
const Send_To_Other_Banks_Context = createContext<any>(null);

export const Send_To_Other_Banks_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const benficiaryRef = useRef<BottomSheet>(null);

  const bankModalRef = useRef<BottomSheet>(null);

  const handleOpenBankModal = () => bankModalRef.current?.expand();
  const handleCloseBankModal = () => bankModalRef.current?.close();
  const beneficiaryRef = useRef<BottomSheetModal>(null);
  const [bank, setBank] = useState<Bank>({ name: '', code: '' });
  const [showInfo, setShowInfo] = useState(false);
  const [accountNum, setAccountNum] = useState('');
  const [beneficiary_checker, set_beneficiary_checker] = useState(false);
  const [beneficiary_adding, set_beneficiary_adding] = useState(false);
  const [transfer_resolvered_beneficiary, set_transfer_resolvered_beneficiary] =
    useState<any>({});

  const handleInput = (value: string) => {
    setAccountNum(value);
    if (value.length < 10) {
      setShowInfo(false);
    }
  };
  const handleSend = (data: Bank) => {
    setBank(data);
  };
  return (
    <Send_To_Other_Banks_Context.Provider
      value={{
        benficiaryRef,
        bankModalRef,
        handleOpenBankModal,
        handleCloseBankModal,
        bank,
        setBank,
        showInfo,
        setShowInfo,
        accountNum,
        setAccountNum,
        handleInput,
        handleSend,
        beneficiaryRef,
        beneficiary_checker,
        set_beneficiary_checker,
        beneficiary_adding,
        set_beneficiary_adding,
        transfer_resolvered_beneficiary,
        set_transfer_resolvered_beneficiary,
      }}
    >
      {children}
    </Send_To_Other_Banks_Context.Provider>
  );
};

// Hook to access modal context
export const use_Send_To_Other_Banks_Context_Modal_Handler = () => {
  const context = useContext(Send_To_Other_Banks_Context);
  if (!context) {
    throw new Error(
      'use_Send_To_Other_Banks_Context_Modal_Handler must be used within a Send_To_Other_Banks_Provider'
    );
  }
  return context;
};
