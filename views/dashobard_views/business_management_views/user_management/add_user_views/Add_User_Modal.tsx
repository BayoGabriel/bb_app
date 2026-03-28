import user_management_model from '@/api/models/dashboard_model/business_management/user_management_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import App_Successful_Full_Modal from '@/components/modals/App_Successful_Full_Modal';
import { COLORS } from '@/constants/Colors';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment } from 'react';

const Add_User_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef, successModalRef } =
    user_management_model();
  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Sending Invite...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
      <App_Successful_Full_Modal
        ref={successModalRef}
        title={'Invite sent successfully'}
        text={'Return to the dashboard and wait for users to accept,'}
        buttonText={'Done'}
        showSubButton={false}
        buttonPress={() => {
          router.back();
        }}
        titleColorButton={COLORS.balanceBlue}
        buttonStyle={COLORS.buttonFaintBGColor}
      />
    </Fragment>
  );
};

export default Add_User_Modal;
