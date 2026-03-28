import { use_dashboard_transfer_payout_mutation } from '@/api/services/dashboard_services/transfer_services/transfer_payout_services';
import {
  app_operational_screen_context_data,
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Send_Amount_Context_Modal_Handler } from '@/contexts/dashboard_context/send_amount_context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { transfer_fees } from '@/helper_functions/general_helper_function/send_money_calculate_transfer_fee';
import { use_debounced_transfer_amount_validation } from '@/helper_functions/general_helper_function/use_debounce_transfer_amount_validation';
import { transfer_payout_payment_payload_type } from '@/types/dashboard_types/bank_type';
import { useMemo } from 'react';
import { Keyboard } from 'react-native';

const send_amount_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
    verifyNowRef,
    verify,
    set_verify,
  } = use_Global_State_Modal_Handler();

  const { successModalRef, inAppRef } = use_Success_Context_Handler();

  const { userData, account, companyID } = app_screen_context_data();

  const { operation_data } = app_operational_screen_context_data();

  const transfer_to_other_bank_max =
    operation_data?.transfer?.NGN?.transferToOtherBankMax;

  const transfer_to_other_bank_fees_max =
    operation_data?.transfer?.NGN?.transferToOtherBankFeesMax;

  const transfer_to_other_bank_fees =
    operation_data?.transfer?.NGN?.transferToOtherBankFees;

  const { params } = app_screen_extra_context_data();

  const {
    isBold,
    imageExtension,
    receiverName,
    receiverAccount,
    bankName,
    displayAccount,
    transactionType,
    category,
    bankCode,
    encryptedAccountNumber,
    type,
    logoImage,
    isBusinessAccount,
  } = params;

  console.log(isBusinessAccount, 'isBusinessAccount___isBusinessAccount');

  const {
    amount,
    setAmount,
    modalReviewRef,
    transferSuccessModal,
    selectedCurrency,
    setSelectedCurrency,
    handleKeyPress,
    modalLoader,
    setModalLoader,
    description,
    setDescription,
    transaction_indicator,
    set_transaction_indicator,
  } = use_Send_Amount_Context_Modal_Handler();

  const mutation = use_dashboard_transfer_payout_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    inAppRef,
    isBold ? '/pay/bold' : '/pay/bank',
    isBold,
    params,
  );

  const handle_payout_to_endpoint = (
    data: transfer_payout_payment_payload_type,
  ) => {
    mutation.mutate(data);
  };

  const fees_amount = () => {
    return transfer_fees({
      free_transfers: userData?.freeTransfers || 0,
      transactionType,
      bold_transfer_fees: operation_data?.transfer?.NGN?.boldTransferFees,
      use_bold_transfer_fees: operation_data?.transfer?.USD?.boldTransferFees,
      amount,
      code: selectedCurrency.code,
      transfer_to_other_bank_max,
      transfer_to_other_bank_fees_max,
      transfer_to_other_bank_fees,
    });
  };

  const { validateAmount } = use_debounced_transfer_amount_validation({
    operation_data,
    isBold,
    balance: account?.balance?.available,
    setStatus,
    set_transaction_indicator,
    transfer_to_other_bank_max,
    transfer_to_other_bank_fees_max,
    transfer_to_other_bank_fees,
    setLoaderState,
    companyID,
    set_verify,
  });

  const handle_review_payout = () => {
    Keyboard.dismiss();

    if (verify) {
      verifyNowRef?.current?.present();

      return;
    }

    if (loaderState) {
      errorModalRef.current?.expand();

      return;
    }

    modalReviewRef.current?.expand();
  };

  const handle_make_payment = () => {
    console.log(receiverAccount, 'loving work');
    modalReviewRef.current?.close();

    setTimeout(() => {
      loaderRef.current?.expand();

      const face_pay_payload = {
        receiverAccount: receiverAccount,
        currency: selectedCurrency?.code === 'NGN' ? 'NGN' : 'USD',
        amount: Number(amount),
        comment: description ? description : '',
        category: 'transfer',
        isBold: true,
        isFacePay: true,
        encryptedAccountNumber: encryptedAccountNumber,
        accountNumber: account?.accountNumber,
        companyID: companyID,
      };

      const bold_to_bold_payload = {
        receiverAccount: receiverAccount,
        currency: selectedCurrency?.code === 'NGN' ? 'NGN' : 'USD',
        amount: Number(amount),
        comment: description ? description : '',
        category: 'transfer',
        isBold: true,
        accountNumber: account?.accountNumber,
        isBusinessAccount: isBusinessAccount,
        companyID: companyID,
      };

      const bold_to_other_bank = {
        bankCode: bankCode,
        bankAccount: receiverAccount,
        bankName: bankName,
        beneficiaryName: receiverName,
        currency: 'NGN',
        amount: Number(amount),
        comment: description ? description : '',
        category: 'transfer',
        accountNumber: account?.accountNumber,
        companyID: companyID,
      };

      handle_payout_to_endpoint(
        isBold
          ? type === 'FacePay'
            ? face_pay_payload
            : bold_to_bold_payload
          : bold_to_other_bank,
      );
    }, 40);
  };

  const cancel_modal_on_press = () => {
    setAmount('0');

    successModalRef.current?.close();
  };

  return useMemo(
    () => ({
      amount,
      setAmount,
      modalReviewRef,
      transferSuccessModal,
      selectedCurrency,
      setSelectedCurrency,
      handleKeyPress,
      modalLoader,
      setModalLoader,
      description,
      setDescription,
      transaction_indicator,
      set_transaction_indicator,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      validateAmount,
      userData,
      balance: account?.balance?.available,
      isBold,
      imageExtension,
      receiverName,
      receiverAccount,
      bankName,
      displayAccount,
      transactionType,
      category,
      bankCode,
      logoImage,
      isBusinessAccount,
      fees_amount,
      handle_review_payout,
      handle_make_payment,
      loaderState,
      successModalRef,
      inAppRef,
      cancel_modal_on_press,
      verifyNowRef,
      set_verify,
    }),
    [
      description,
      amount,
      selectedCurrency,
      description,
      transaction_indicator,
      loaderState,
      status?.description,
    ],
  );
};
export default send_amount_model;
