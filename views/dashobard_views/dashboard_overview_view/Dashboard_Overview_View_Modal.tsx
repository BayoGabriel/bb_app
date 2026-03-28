import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';

import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Manage_Business_Modal from '@/components/modals/Manage_Business_Modal';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import WIthdraw_Modal from './dashboard_overview_view_components/Withdraw_Modal';

const Dashboard_Overview_View_Modal = ({ children }: children_Props) => {
  const {
    sendMoneyModalRef,
    manageBusinessModalRef,
    companies,
    handle_manage_business,
    handle_select_company,
    selected_business,
    loaderState,
    default_company,

    verifyNowRef,

    status,
    setStatus,
    loaderRef,
    errorModalRef,
  } = dashboard_overview_model();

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

      {/* <Beneficiary_Modal ref={sendMoneyModalRef} /> */}

      {/* <Send_Money_First_Modal ref={sendMoneyModalRef} /> */}
      {/* <Beneficiary_Modal ref={sendMoneyModalRef} />  */}
      {/* <Transfer_Successful_Confirmed_Modal ref={sendMoneyModalRef} /> */}

      <WIthdraw_Modal ref={sendMoneyModalRef} />

      <Manage_Business_Modal
        ref={manageBusinessModalRef}
        businesses={companies}
        handle_select_company={handle_select_company}
        handle_manage_business={handle_manage_business}
        selected_business={selected_business}
        loaderState={loaderState}
        default_business={default_company}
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

export default Dashboard_Overview_View_Modal;
