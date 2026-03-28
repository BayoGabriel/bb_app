import {
  app_operational_screen_context_data,
  app_screen_context_data,
} from '@/contexts/context';
import { use_Security_Modal_Handler } from '@/contexts/dashboard_context/security_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const change_passcode_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
  } = use_Global_State_Modal_Handler();

  const {
    amount,
    set_amount,
    transaction_indicator,
    set_transaction_indicator,
    description,
    setDescription,
    changeSecurityState,
    newPasscode,
    set_new_passcode,
    confirm_passcode,
    set_confirm_passcode,
    securityState,
    successModalRef,
    handleCloeSeSuccessModal,
    handleOpenSuccessModal,
  } = use_Security_Modal_Handler();

  const { account, companyID } = app_screen_context_data();

  const { operation_data } = app_operational_screen_context_data();

  // const mutation = use_set_payment_mutation(
  //   setStatus,
  //   loaderRef,
  //   errorModalRef,
  // );

  const securityTitle =
    securityState == 'current'
      ? 'Enter  current passcode'
      : securityState == 'new'
        ? 'Create new passcode'
        : 'Confirm new passcode';

  const securityDescription =
    securityState == 'current'
      ? 'Before proceeding to change the passcode, please enter the current passcode.'
      : securityState == 'new'
        ? 'Create a 6 digit passcode to make your Boldswitch business account more secure'
        : 'Please confirm the PIN created to see if they match';

  const submitSecuritySection = () => {
    console.log('ji', securityState);

    securityState == 'current'
      ? changeSecurityState('new')
      : securityState == 'new'
        ? changeSecurityState('confirm')
        : handleOpenSuccessModal();
  };

  const disableSecurity =
    securityState == 'current'
      ? amount.length < 6
      : securityState == 'new'
        ? newPasscode.length < 6
        : confirm_passcode.length < 6 && newPasscode !== confirm_passcode;

  const securityField =
    securityState == 'current'
      ? amount
      : securityState == 'new'
        ? newPasscode
        : confirm_passcode;

  const setSecurityField =
    securityState == 'current'
      ? set_amount
      : securityState == 'new'
        ? set_new_passcode
        : set_confirm_passcode;

  // const { validateAmount } = use_debounced_bill_amount_collect_validation({
  //   operation_data,
  //   balance: account?.balance?.available,
  //   setStatus,
  //   set_transaction_indicator,
  //   setLoaderState,
  // });

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      amount,
      set_amount,
      transaction_indicator,
      set_transaction_indicator,
      // validateAmount,
      balance: account?.balance?.available,
      description,
      setDescription,
      loaderState,
      submitSecuritySection,
      newPasscode,
      set_new_passcode,
      confirm_passcode,
      set_confirm_passcode,
      securityState,
      securityTitle,
      securityDescription,
      disableSecurity,
      securityField,
      setSecurityField,
      successModalRef,
      handleCloeSeSuccessModal,
    }),
    [
      status,
      amount,
      transaction_indicator,
      // validateAmount,
      account?.balance?.available,
      loaderState,
      newPasscode,
      confirm_passcode,
      securityState,
    ],
  );
};

export default change_passcode_model;
