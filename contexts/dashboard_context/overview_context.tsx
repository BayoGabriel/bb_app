import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

// Create Context
const Overview_Context = createContext<any>(null);

export const OverView_Provider = ({ children }: { children: ReactNode }) => {
  const accountModalRef = useRef<BottomSheet>(null);

  const qrCodeModalRef = useRef<BottomSheet>(null);

  const sendMoneyModalRef = useRef<BottomSheetModal>(null);

  const manageBusinessModalRef = useRef<BottomSheetModal>(null);

  const handleOpenAccountModel = () => accountModalRef.current?.expand();

  const handleCloseAccountModel = () => accountModalRef.current?.close();

  const handleOpenQrCodeModal = () => qrCodeModalRef.current?.expand();

  const handleCloseQrCodeModal = () => qrCodeModalRef.current?.close();

  const handleOpenSendMoneyModalRef = () =>
    sendMoneyModalRef.current?.present();

  const handleCloseSendMoneyModalRef = () => sendMoneyModalRef.current?.close();

  const handleOpenManageBusinessModalRef = () =>
    manageBusinessModalRef.current?.present();

  const handleCloseManageBusinessModalRef = () =>
    manageBusinessModalRef.current?.close();

  const [selected_business, set_selected_business] = useState<string | null>(
    null
  );

  return (
    <Overview_Context.Provider
      value={{
        accountModalRef,
        handleOpenAccountModel,
        handleCloseAccountModel,
        qrCodeModalRef,
        handleOpenQrCodeModal,
        handleCloseQrCodeModal,
        sendMoneyModalRef,
        handleOpenSendMoneyModalRef,
        handleCloseSendMoneyModalRef,
        manageBusinessModalRef,
        handleOpenManageBusinessModalRef,
        handleCloseManageBusinessModalRef,
        selected_business,
        set_selected_business,
      }}
    >
      {children}
    </Overview_Context.Provider>
  );
};

// Hook to access modal context
export const use_Overview_Context_Modal_Handler = () => {
  const context = useContext(Overview_Context);
  if (!context) {
    throw new Error(
      'use_Overview_Context_Modal_Handler must be used within a OverView_Provider'
    );
  }
  return context;
};
