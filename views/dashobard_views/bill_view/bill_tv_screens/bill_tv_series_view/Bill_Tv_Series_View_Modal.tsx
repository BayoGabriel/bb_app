import dashboard_bills_beneficary_list_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_beneficiary_list_model';
import dashboard_bills_beneficary_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_beneficiary_model';
import dashboard_bills_tv_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_tv_network_model';
import dashboard_bills_beneficary_remove_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_remove_model';
import in_app_lock_model from '@/api/models/dashboard_model/general_dashboard_model/in_app_lock_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Beneficiary_Modal from '@/components/modals/Beneficiary_Modal';
import Custom_Bills_Selection_Modal from '@/components/modals/Custom_Bills_Selection_Modal';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import In_App_Lock_Screen_Modal from '@/components/modals/In_App_Lock_Screen_Modal';
import Transaction_Success_Modal from '@/components/modals/Transaction_Success_Modal';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import Bills_Tv_Review_Screen_Modal from '@/components/screen_modals/Bills_Amount_Review_Tv_Screen_Modal';
import { Tv_Icon_Loader } from '@/components/ui/TvIconLoader';
import { COLORS } from '@/constants/Colors';
import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment, useCallback } from 'react';

const Bill_Tv_Series_View_Modal = ({ children }: children_Props) => {
  const { beneficiary_refetch } = dashboard_bills_beneficary_list_model(
    'bill',
    'tv-subscription',
  );

  const {
    benficiaryRemoveRef,
    card_number,
    loaderRef,
    errorModalRef,
    status,
    setStatus,
    tvDataRef,
    tv_sub_list,
    set_selected_tv,
    params,
    beneficiary_checker,
    benficiaryRef,
    beneficiary_adding,
    selected_tv,
    handle_add_beneficiary,
    balance,
    bills_Review_Ref,
    handle_submit_payout,
    bills_cashback,
    handle_submit_cashback_request,
    successModalRef,
    inAppRef,
    cancel_modal_on_press,
    remove_beneficiary,
    loaderMessage,
    verifyNowRef,
  } = dashboard_bills_tv_model(beneficiary_refetch);

  const { bills_beneficiary } = dashboard_bills_beneficary_model();

  const { authenticate, pin, setPin, biometric } =
    in_app_lock_model(handle_submit_payout);

  const { handle_add_payout } =
    dashboard_bills_beneficary_remove_model(beneficiary_refetch);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'processing request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Custom_Bills_Selection_Modal
        ref={tvDataRef}
        title={'Select Plan'}
        data={tv_sub_list}
        ComponentStyle={'70%'}
        HandleItems={useCallback(async (details) => {
          set_selected_tv({ ...details });
          tvDataRef.current?.close();
        }, [])}
      />

      <Beneficiary_Modal
        benficiaryRef={benficiaryRef}
        icon={
          <Tv_Icon_Loader
            intialValue={params?.image_state}
            flagIcon={set_amount_styles.topBankIconStyle}
          />
        }
        accountName={bills_beneficiary?.customerName}
        accountDetails={`${bills_beneficiary?.address} - ${card_number}`}
        toggleEnabled={beneficiary_checker}
        loader={beneficiary_adding}
        onToggleChange={handle_add_beneficiary}
        onCancel={() => benficiaryRef?.current?.close()}
        onConfirm={handle_submit_cashback_request}
      />

      <Delete_Reusable_Modal
        ref={benficiaryRemoveRef}
        onPress={() => {
          benficiaryRemoveRef?.current?.close();
          handle_add_payout({ _id: remove_beneficiary?._id });
        }}
        closeDeleteModal={() => {
          benficiaryRemoveRef?.current?.close();
        }}
        color={COLORS.Primary}
        title={'Delete Beneficiary'}
        sub_title={`Are you sure you want to remove \n ${'groupName'} from your beneficiaries list?`}
      />

      <Bills_Tv_Review_Screen_Modal
        params={params}
        inputValue={selected_tv?.variation_amount}
        balance={balance}
        reviewScreenModal={bills_Review_Ref}
        handlePayout={handle_submit_payout}
        reward={bills_cashback}
        inputedNumber={card_number}
      />

      <Transaction_Success_Modal
        successModalRef={successModalRef}
        symbol={'₦'}
        hasTitle={true}
        amount={selected_tv?.variation_amount}
        onPress={cancel_modal_on_press}
        Cancel_Modal_On_Press={cancel_modal_on_press}
        modalheight={'35%'}
        descriptionText="Network Data requested successfully submitted"
        icon={
          <Tv_Icon_Loader
            intialValue={params?.image_state}
            flagIcon={set_amount_styles.topBankIconStyle}
          />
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
          router.replace('/dashboard/profile/profile_verification');
          verifyNowRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Bill_Tv_Series_View_Modal;
