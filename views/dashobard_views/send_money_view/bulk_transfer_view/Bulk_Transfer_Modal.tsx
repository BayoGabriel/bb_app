import in_app_lock_model from '@/api/models/dashboard_model/general_dashboard_model/in_app_lock_model';
import { bulk_payment_initial_page_model } from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_initial_page_model';
import { ROUND_BOLD_ICON } from '@/assets';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Bulk_Review_Modal from '@/components/modals/Bulk_Review_Modal';
import In_App_Lock_Screen_Modal from '@/components/modals/In_App_Lock_Screen_Modal';
import Transaction_Success_Modal from '@/components/modals/Transaction_Success_Modal';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import { router } from 'expo-router';
import React, { Fragment, ReactNode } from 'react';

const Bulk_Transfer_View_Modal = ({ children }: { children: ReactNode }) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    reviewModalRef,
    handle_complete_pay,
    transfer_bulk,
    successModalRef,
    inAppRef,
    cancel_modal_on_press,
    calculateTotalAmount,
    verifyNowRef,
    balance,
    userData,
  } = bulk_payment_initial_page_model();

  const { authenticate, pin, setPin, biometric } =
    in_app_lock_model(handle_complete_pay);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Processing request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Bulk_Review_Modal
        reviewModalRef={reviewModalRef}
        onPress={handle_complete_pay}
        reviewState={transfer_bulk}
        totalAmount={calculateTotalAmount(transfer_bulk)}
        image={ROUND_BOLD_ICON}
        amount={balance}
        amount_value={balance > calculateTotalAmount(transfer_bulk)}
      />

      <Transaction_Success_Modal
        successModalRef={successModalRef}
        symbol={'₦'}
        hasTitle={true}
        amount={calculateTotalAmount(transfer_bulk).toString()}
        onPress={cancel_modal_on_press}
        Cancel_Modal_On_Press={cancel_modal_on_press}
        modalheight={'35%'}
        descriptionText="Transfer is successfully confirmed."
        icon={<Fragment></Fragment>}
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
          router.push('/dashboard/profile/profile_verification');
          verifyNowRef.current?.close();
        }}
      />
    </Fragment>
  );
};
export default Bulk_Transfer_View_Modal;
