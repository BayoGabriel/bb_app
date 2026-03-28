import { app_screen_context_data } from '@/contexts/context';
import { use_Cards_Context_Modal_Handler } from '@/contexts/dashboard_context/cards_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { use_debounced_bill_amount_validation } from '@/helper_functions/general_helper_function/use_debounce_bills_amount_validation';
import { useMemo } from 'react';

const cards_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();
  const {
    handleCloseReviewVirtualCardModal,
    handleOpenReviewVirtualCardModal,
    confirmPaymentToggle,
    reviewVirtualCardRef,
    updateToggle,
    amount,
    set_amount,
    transaction_indicator,
    set_transaction_indicator,
    handleOpenFundCardModal,
    handleCloseFundCardModal,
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
  } = use_Cards_Context_Modal_Handler();

  const { userData, account, companyID } = app_screen_context_data();

  // useEffect(() => {
  //   handleOpenReviewVirtualCardModal();

  // }, []);

  const handle_submit_request = () => {
    if (transaction_indicator) {
      errorModalRef.current?.expand();

      return;
    }

    loaderRef.current?.expand();

    // Call the refetch function to fetch data
    // refetch();
  };

  const { validateAmount } = use_debounced_bill_amount_validation({
    params: {},
    balance: account?.balance?.available,
    setStatus,
    set_transaction_indicator,
  });
  const handle_clear_state = () => {
    setStatus({
      description: ``,
      error: false,
      title: '',
    });
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      confirmPaymentToggle,
      reviewVirtualCardRef,
      handleCloseReviewVirtualCardModal,
      updateToggle,
      amount,
      set_amount,
      transaction_indicator,
      set_transaction_indicator,
      validateAmount,
      handle_clear_state,
      handle_submit_request,
      handleOpenReviewVirtualCardModal,
      handleOpenFundCardModal,
      handleCloseFundCardModal,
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
    }),
    [confirmPaymentToggle, amount]
  );
};

export default cards_model;
