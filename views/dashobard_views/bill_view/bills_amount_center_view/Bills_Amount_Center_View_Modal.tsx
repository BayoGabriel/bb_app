import dashboard_bills_airtime_network_amount_center_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_airtime_network_amount_center_model';
import in_app_lock_model from '@/api/models/dashboard_model/general_dashboard_model/in_app_lock_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import In_App_Lock_Screen_Modal from '@/components/modals/In_App_Lock_Screen_Modal';
import Transaction_Success_Modal from '@/components/modals/Transaction_Success_Modal';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import Bills_Amount_Review_Screen_Modal from '@/components/screen_modals/Bills_Amount_Review_Screen_Modal';
import { Network_Loader_Icons } from '@/components/ui/Network_Icon_Loader';
import { Power_Loader_Icons } from '@/components/ui/Power_Icon_Loader';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment } from 'react';

const Bills_Amount_Center_View_Modal = ({ children }: children_Props) => {
  const {
    inAppRef,
    loaderRef,
    errorModalRef,
    status,
    setStatus,
    bills_Review_Ref,
    params,
    amount,
    handle_submit_payout,
    bills_cashback,
    balance,
    successModalRef,
    handle_clear_state,
    cancel_modal_on_press,
    verifyNowRef,
    set_verify,
  } = dashboard_bills_airtime_network_amount_center_model();

  const { authenticate, pin, setPin, biometric } =
    in_app_lock_model(handle_submit_payout);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Processing Request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Bills_Amount_Review_Screen_Modal
        params={params}
        inputValue={amount}
        balance={balance}
        reviewScreenModal={bills_Review_Ref}
        handlePayout={handle_submit_payout}
        reward={bills_cashback}
      />

      <Transaction_Success_Modal
        successModalRef={successModalRef}
        symbol={params?.symbol}
        hasTitle={true}
        amount={amount}
        onPress={cancel_modal_on_press}
        Cancel_Modal_On_Press={cancel_modal_on_press}
        modalheight={'35%'}
        descriptionText="Airtime requested successfully submitted"
        icon={
          <Fragment>
            {params?.serviceCategory === 'electricity-bill' ? (
              <Power_Loader_Icons
                flagIcon={{ width: 60, height: 60 }}
                intialValue={params?.image_state}
              />
            ) : (
              <Network_Loader_Icons
                flagIcon={{ width: 60, height: 60 }}
                intialValue={params.image_state}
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

export default Bills_Amount_Center_View_Modal;
