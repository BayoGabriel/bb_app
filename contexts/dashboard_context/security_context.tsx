import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { createContext, ReactNode, useContext, useRef, useState } from "react";

const Security_Context = createContext<any>(null);

export const Security_Provider = ({ children }: { children: ReactNode }) => {
  const [modalLoader, setModalLoader] = useState(false);
  const [amount, set_amount] = useState("");
  const [newPasscode, set_new_passcode] = useState("");
  const [currentPin, setCurrentPin] = useState("");
  const [confirm_passcode, set_confirm_passcode] = useState("");
  const [newTransactionPin, set_new_transaction_pin] = useState("");
  const [confirm_transaction_pin, set_confirm_transaction_pin] = useState("");
  const successModalRef = useRef<BottomSheetModal>(null);
  const transactionSuccessModalRef = useRef<BottomSheetModal>(null);

  const [description, setDescription] = useState("");
  const [transaction_indicator, set_transaction_indicator] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({
    code: "NGN",
  });
  const [securityState, set_security_state] = useState<
    "current" | "new" | "confirm"
  >("current");
  const [resetStage, setResetStage] = useState<"old" | "new">("old");

  const handleOpenSuccessModal = () => successModalRef.current?.expand();

  const handleCloeSeSuccessModal = () => successModalRef.current?.close();
  const handleOpenTransactionSuccessModal = () =>
    transactionSuccessModalRef.current?.expand();

  const handleCloeSeTransactionSuccessModal = () =>
    transactionSuccessModalRef.current?.close();

  // const handleKeyPress = (key: string, func:sny) => {

  //   if (key === "Delete") {
  //     set_amount(amount.slice(0, -1));
  //   } else if (amount.length < 6) {
  //     set_amount((prevCode) => prevCode + key);
  //   }
  // };

  const changeSecurityState = (val: "current" | "new" | "confirm") => {
    set_security_state(val);
  };
  return (
    <Security_Context.Provider
      value={{
        amount,
        set_amount,
        successModalRef,
        description,
        setDescription,
        selectedCurrency,
        setSelectedCurrency,
        // handleKeyPress,
        modalLoader,
        setModalLoader,
        transaction_indicator,
        set_transaction_indicator,
        changeSecurityState,
        newPasscode,
        set_new_passcode,
        confirm_passcode,
        set_confirm_passcode,
        securityState,
        handleCloeSeSuccessModal,
        handleOpenSuccessModal,
        resetStage,
        setResetStage,
        newTransactionPin,
        set_new_transaction_pin,
        confirm_transaction_pin,
        set_confirm_transaction_pin,
        currentPin,
        setCurrentPin,
        handleCloeSeTransactionSuccessModal,
        handleOpenTransactionSuccessModal,
        transactionSuccessModalRef,
      }}
    >
      {children}
    </Security_Context.Provider>
  );
};

// Hook to access modal context
export const use_Security_Modal_Handler = () => {
  const context = useContext(Security_Context);
  if (!context) {
    throw new Error(
      "use_Security_Modal_Handler must be used within a Business_Management"
    );
  }
  return context;
};
