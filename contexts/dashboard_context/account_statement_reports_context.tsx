import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { createContext, ReactNode, useContext, useRef, useState } from "react";

const Account_Statement_Context = createContext<any>(null);

export const Account_Statement_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [Account_StatementDataDisplay, setAccount_StatementDataDisplay] =
    useState<"Overview" | "Transactions">("Overview");
  const [successVisible, setSuccessVisible] = useState(false);
  const modalRef = useRef<BottomSheetModal>(null);
  const [visible, setVisible] = useState(false);
  const [content, setContent] = useState("");

  return (
    <Account_Statement_Context.Provider
      value={{
        Account_StatementDataDisplay,
        setAccount_StatementDataDisplay,
        successVisible,
        setSuccessVisible,
        modalRef,
        visible,
        setVisible,
        content,
        setContent,
      }}
    >
      {children}
    </Account_Statement_Context.Provider>
  );
};

// Hook to access modal context
export const use_Account_Statement_Context_Modal_Handler = () => {
  const context = useContext(Account_Statement_Context);
  if (!context) {
    throw new Error(
      "use_Account_Statement_Context_Modal_Handler must be used within a Account_Statement_Provider"
    );
  }
  return context;
};
