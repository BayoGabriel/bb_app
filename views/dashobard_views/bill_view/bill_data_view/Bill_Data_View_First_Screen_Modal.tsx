import dashboard_bills_network_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_airtime_network_model';
import dashboard_bills_data_network_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_data_network_model';
import dashboard_bills_percentage_discount_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_bills_percentage_discount';
import in_app_lock_model from '@/api/models/dashboard_model/general_dashboard_model/in_app_lock_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Contact_List_General_Modal from '@/components/modals/Contact_List_General_Modal';
import Custom_Bills_Selection_Modal from '@/components/modals/Custom_Bills_Selection_Modal';
import In_App_Lock_Screen_Modal from '@/components/modals/In_App_Lock_Screen_Modal';
import Transaction_Success_Modal from '@/components/modals/Transaction_Success_Modal';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import Bills_Data_Amount_Review_Screen_Modal from '@/components/screen_modals/Bills_Data_Amount_Review_Screen_Modal';
import { Network_Loader_Icons } from '@/components/ui/Network_Icon_Loader';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment, useCallback } from 'react';

const Bill_Data_View_First_Screen_Modal = ({ children }: children_Props) => {
  const { contacts, isLoading } = useContacts();

  const {
    networkRef,
    airtime_network,
    set_selected_network,
    contactModalRef,
    selectContactFromContactList,
    selected_network,
    phone_number,
  } = dashboard_bills_network_model('/open/bill/data');

  const {
    loaderRef,
    errorModalRef,
    status,
    setStatus,
    data_network,
    networkDataRef,
    set_selected_network_data,
    refetch_data,
    setLoaderDataState,
    selected_network_data,
    bills_cashback,
    balance,
    bills_Review_Ref,
    handle_submit_payout,
    operation_data,
    successModalRef,
    inAppRef,
    cancel_modal_on_press,
    verifyNowRef,
  } = dashboard_bills_data_network_model();

  const { refetch_discount, discount, isFetching, setDiscount } =
    dashboard_bills_percentage_discount_model();

  const { authenticate, pin, setPin, biometric } =
    in_app_lock_model(handle_submit_payout);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'getting airtime networks...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Custom_Bills_Selection_Modal
        ref={networkRef}
        title={'Select Network'}
        data={airtime_network}
        billsType={'data'}
        ComponentStyle={'51%'}
        HandleItems={useCallback(async (details) => {
          set_selected_network({ ...details });
          networkRef.current?.close();
          await setLoaderDataState(true);

          setTimeout(() => {
            set_selected_network_data({});

            refetch_data();
          }, 1000);
        }, [])}
      />

      <Custom_Bills_Selection_Modal
        ref={networkDataRef}
        title={'Select Plan'}
        data={data_network}
        billsType={'data'}
        ComponentStyle={'70%'}
        HandleItems={useCallback((details) => {
          set_selected_network_data({ ...details });
          networkDataRef.current?.close();
        }, [])}
      />

      <Contact_List_General_Modal
        contactModalRef={contactModalRef}
        contacts={contacts}
        collectUserDetails={selectContactFromContactList}
        isLoading={isLoading}
      />

      <Bills_Data_Amount_Review_Screen_Modal
        params={{ ...selected_network }}
        inputValue={selected_network_data?.variation_amount}
        balance={balance}
        reviewScreenModal={bills_Review_Ref}
        handlePayout={handle_submit_payout}
        reward={bills_cashback}
        dataDiscount={operation_data?.dataDiscount}
        refetch={refetch_discount}
        approveDiscount={discount}
        dataDiscountRemaining={1}
        isRefetching={isFetching}
        setApproveDiscount={setDiscount}
        phone_number={phone_number}
      />

      <Transaction_Success_Modal
        successModalRef={successModalRef}
        symbol={'₦'}
        hasTitle={true}
        amount={selected_network_data?.variation_amount}
        onPress={cancel_modal_on_press}
        Cancel_Modal_On_Press={cancel_modal_on_press}
        modalheight={'35%'}
        descriptionText="Network Data requested successfully submitted"
        icon={
          <Network_Loader_Icons
            flagIcon={{ width: 60, height: 60 }}
            intialValue={selected_network.image_state}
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

export default Bill_Data_View_First_Screen_Modal;
