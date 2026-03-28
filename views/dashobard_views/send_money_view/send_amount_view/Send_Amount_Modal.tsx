import in_app_lock_model from '@/api/models/dashboard_model/general_dashboard_model/in_app_lock_model';
import send_amount_model from '@/api/models/dashboard_model/send_money_model/send_amount_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import In_App_Lock_Screen_Modal from '@/components/modals/In_App_Lock_Screen_Modal';
import Transaction_Success_Modal from '@/components/modals/Transaction_Success_Modal';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import Transfer_Amount_Review_Screen_Modal from '@/components/screen_modals/Transfer_Amount_Review_Screen_Modal';
import { Bank_Loader_Icon } from '@/components/ui/labels/Bank_Icon_Loader';
import { Verify_Bold_Icon } from '@/components/widget/Verify_Bold_Icon';
import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment } from 'react';

const Send_Amount_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    modalReviewRef,
    isBold,
    imageExtension,
    receiverName,
    receiverAccount,
    bankName,
    logoImage,
    transactionType,
    category,
    selectedCurrency,
    fees_amount,
    amount,
    balance,
    handle_make_payment,
    successModalRef,
    inAppRef,
    cancel_modal_on_press,
    verifyNowRef,
    set_verify,
    displayAccount,
  } = send_amount_model();

  const { authenticate, pin, setPin, biometric } =
    in_app_lock_model(handle_make_payment);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Processing Payment...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Transfer_Amount_Review_Screen_Modal
        params={{
          title: transactionType,
          serviceCategory: category,
          symbol: selectedCurrency.code === 'NGN' ? '₦' : '$',
          receiverName: receiverName,
          inputedNumber: `${displayAccount}`,
          image_state: bankName || 'ALAT by WEMA',
          convinience_fee: fees_amount(),
        }}
        isBold={isBold}
        bankName={bankName}
        imageExtension={imageExtension}
        inputValue={amount}
        balance={balance}
        reviewScreenModal={modalReviewRef}
        reward={0}
        handlePayout={handle_make_payment}
        logoImage={logoImage}
      />

      <Transaction_Success_Modal
        successModalRef={successModalRef}
        symbol={'₦'}
        hasTitle={true}
        amount={amount}
        onPress={cancel_modal_on_press}
        Cancel_Modal_On_Press={cancel_modal_on_press}
        modalheight={'35%'}
        descriptionText={`Transfer to ${receiverName} is successfully confirmed.`}
        icon={
          <Fragment>
            {!isBold ? (
              <Bank_Loader_Icon
                intialValue={bankName || 'ALAT by WEMA'}
                flagIcon={set_amount_styles.bankIconImageAdvStyle}
              />
            ) : (
              <Verify_Bold_Icon
                image={imageExtension}
                styles={set_amount_styles.bankIconImageAdvStyle}
              />
            )}
          </Fragment>
        }
      />

      <In_App_Lock_Screen_Modal
        pin={pin}
        setPin={setPin}
        modalheight={'78%'}
        inAppRef={inAppRef}
        authenticate={authenticate}
        biometric={biometric}
      />

      <Verify_Now_Modal
        ref={verifyNowRef}
        adjustHieght={'35%'}
        buttonTitle="Create Business Account"
        title="Business account required"
        message="You need to create a business account to perform transactions on Boldswitch Business."
        onPress={() => {
          set_verify(false);
          router.replace('/dashboard/profile/profile_verification');
          verifyNowRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Send_Amount_Modal;
