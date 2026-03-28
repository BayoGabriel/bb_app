import { createContext, ReactNode, useContext, useState } from "react";

const Cashback_Context = createContext<any>(null);

export const Cashback_Provider = ({ children }: { children: ReactNode }) => {
  const [cashBackDataDisplay, setCashBackDataDisplay] = useState<
    "Overview" | "Transactions"
  >("Overview");

  return (
    <Cashback_Context.Provider
      value={{ cashBackDataDisplay, setCashBackDataDisplay }}
    >
      {children}
    </Cashback_Context.Provider>
  );
};

// Hook to access modal context
export const use_Cashback_Context_Modal_Handler = () => {
  const context = useContext(Cashback_Context);
  if (!context) {
    throw new Error(
      "use_Cashback_Context_Modal_Handler must be used within a Cashback_Provider"
    );
  }
  return context;
};
