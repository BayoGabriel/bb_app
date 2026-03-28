import { use_Bulk_Transfer_Context_Modal_Handler } from "@/contexts/dashboard_context/bulk_transfer_context";
import { use_Global_State_Modal_Handler } from "@/contexts/general_context/Use_State_Modal_Hook";
import { useMemo } from "react";
import { Keyboard } from "react-native";

const bulk_transfer_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();
  const {
    bankModalRef,
    handleOpenBankModal,
    handleCloseBankModal,
    bank,
    setBank,
    showInfo,
    setShowInfo,
    accountNum,
    setAccountNum,
    handleGroupName,
    handleSend,
    contactModalRef,
    contacts,
    selectContactFromContactList,
    deleteModal,
    openDeleteModal,
    closeDeleteModal,
    isEditing,
    setIsEditing,
    handleOpenOfficeSalary,
    selectedCurrency,
    userBalance,
    transactionReviewRef,
    openTransactionReviewModal,
    closeTransactionReviewModal,
    openEditModal,
    editModalRef,
    closeEditModal,
    reviewModalRef,
        handleOpenReviewModal,
        handleCloseReviewModal,
  } = use_Bulk_Transfer_Context_Modal_Handler();
  const loadBeneficiaries = () => {
    // if (accountNum.length == 10) {
    //   loaderRef.current.expand();
    // }
    if (accountNum) {
      loaderRef.current.expand();
    }
  };

  useMemo(() => {
    if (accountNum.length == 10) {
      Keyboard.dismiss();
      loadBeneficiaries();
      setTimeout(() => {
        loaderRef.current.close();
      }, 1000);
    }
  }, [accountNum]);
  // Return all necessary values for the hook
  return useMemo(
    () => ({
      bankModalRef,
      handleOpenBankModal,
      handleCloseBankModal,
      bank,
      setBank,
      showInfo,
      setShowInfo,
      accountNum,
      setAccountNum,
      handleGroupName,
      handleSend,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      contactModalRef,
      contacts,
      selectContactFromContactList,
      deleteModal,
      openDeleteModal,
      closeDeleteModal,
      isEditing,
      setIsEditing,
      handleOpenOfficeSalary,
      selectedCurrency,
      userBalance,
      transactionReviewRef,
      openTransactionReviewModal,
      closeTransactionReviewModal,
      openEditModal,
      editModalRef,
      closeEditModal,
      reviewModalRef,
        handleOpenReviewModal,
        handleCloseReviewModal,
    }),
    []
  );
};

export default bulk_transfer_model;
