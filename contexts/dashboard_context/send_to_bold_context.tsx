import { Bank } from '@/types/dashboard_types/bank_type';
import BottomSheet from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

// Create Context
const Send_To_Bold_Context = createContext<any>(null);

export const Send_To_Bold_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const bankModalRef = useRef<BottomSheet>(null);

  const benficiaryRef = useRef<BottomSheet>(null);

  const benficiaryRemoveRef = useRef<BottomSheet>(null);

  const sendToBoldModalRef = useRef<BottomSheet>(null);
  const contactModalRef = useRef<BottomSheet>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [accountNum, setAccountNum] = useState('');

  const [beneficiary_checker, set_beneficiary_checker] = useState(false);

  const [beneficiary_adding, set_beneficiary_adding] = useState(false);

  const [transfer_resolvered_beneficiary, set_transfer_resolvered_beneficiary] =
    useState<any>({});

  const [bank, setBank] = useState<Bank>({ name: '', code: '' });

  const [remove_beneficiary, set_remove_beneficiary] = useState<any>({});

  const [button_title, set_button_title] = useState('Personal');

  const handleInput = (value: string) => {
    setAccountNum(value);
  };

  const handleOpenSendToBoldModal = () => sendToBoldModalRef.current?.expand();

  const handleCloeSendToBoldModal = () => sendToBoldModalRef.current?.close();

  const handleOpenBankModal = () => bankModalRef.current?.expand();
  const handleCloseBankModal = () => bankModalRef.current?.close();

  return (
    <Send_To_Bold_Context.Provider
      value={{
        benficiaryRef,
        benficiaryRemoveRef,
        sendToBoldModalRef,
        handleCloeSendToBoldModal,
        handleOpenSendToBoldModal,
        showInfo,
        accountNum,
        setAccountNum,
        handleInput,
        contactModalRef,
        transfer_resolvered_beneficiary,
        set_transfer_resolvered_beneficiary,
        beneficiary_checker,
        set_beneficiary_checker,
        beneficiary_adding,
        set_beneficiary_adding,
        bank,
        setBank,
        bankModalRef,
        handleOpenBankModal,
        handleCloseBankModal,
        remove_beneficiary,
        set_remove_beneficiary,
        button_title,
        set_button_title,
      }}
    >
      {children}
    </Send_To_Bold_Context.Provider>
  );
};

// Hook to access modal context
export const use_Send_To_Bold_Context_Modal_Handler = () => {
  const context = useContext(Send_To_Bold_Context);
  if (!context) {
    throw new Error(
      'use_Send_To_Bold_Context_Modal_Handler must be used within a Send_Money_Provider'
    );
  }
  return context;
};
