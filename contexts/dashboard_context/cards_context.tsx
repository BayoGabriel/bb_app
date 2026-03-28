import BottomSheet, { BottomSheetModal } from "@gorhom/bottom-sheet";
import { createContext, ReactNode, useContext, useRef, useState } from "react";

const Cards_Context = createContext<any>(null);

export const Cards_Provider = ({ children }: { children: ReactNode }) => {
  const [confirmPaymentToggle, setConfirmPaymentToggle] = useState(false);
  const reviewVirtualCardRef = useRef<BottomSheet>(null);
  const fundCardRef = useRef<BottomSheet>(null);
  const [amount, set_amount] = useState<any>("0");

  const [transaction_indicator, set_transaction_indicator] = useState(false);

  const handleOpenReviewVirtualCardModal = () =>
    reviewVirtualCardRef.current?.expand();
  const handleCloseReviewVirtualCardModal = () =>
    reviewVirtualCardRef.current?.close();
  const handleOpenFundCardModal = () => fundCardRef.current?.expand();
  const handleCloseFundCardModal = () => fundCardRef.current?.close();

  const updateToggle = () => {
    setConfirmPaymentToggle((pre) => !pre);
  };

  const [activeTab, setActiveTab] = useState<"virtual" | "physical">("virtual");
  const [activedCard, setActivedCard] = useState<"activated" | "none">(
    "activated"
  );
  const [showCardDetails, setShowCardDetails] = useState("true");

  const tabs = [
    { key: "virtual", label: "Virtual Card" },
    { key: "physical", label: "Physical Card" },
  ] as const;
  const physicalCardModalRef = useRef<BottomSheetModal>(null);
  const openPhysicalCardModal = () => physicalCardModalRef.current?.present();
  const closePhysicalCardModal = () => physicalCardModalRef.current?.close();
  return (
    <Cards_Context.Provider
      value={{
        handleCloseReviewVirtualCardModal,
        handleOpenReviewVirtualCardModal,
        handleOpenFundCardModal,
        handleCloseFundCardModal,
        confirmPaymentToggle,
        reviewVirtualCardRef,
        updateToggle,
        amount,
        set_amount,
        transaction_indicator,
        set_transaction_indicator,
        fundCardRef,
        activeTab,
        setActiveTab,
        tabs,
        physicalCardModalRef,
        openPhysicalCardModal,
        closePhysicalCardModal,
        activedCard,
        setActivedCard,
        showCardDetails,
        setShowCardDetails,
      }}
    >
      {children}
    </Cards_Context.Provider>
  );
};

// Hook to access modal context
export const use_Cards_Context_Modal_Handler = () => {
  const context = useContext(Cards_Context);
  if (!context) {
    throw new Error(
      "use_Cards_Context_Modal_Handler must be used within a Cards_Provider"
    );
  }
  return context;
};
