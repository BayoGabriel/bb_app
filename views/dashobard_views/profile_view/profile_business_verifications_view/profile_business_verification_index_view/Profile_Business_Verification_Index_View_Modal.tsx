import get_profile_verification_progress_model from '@/api/models/dashboard_model/profile_model/profile_verification_progress_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Web_View_Modal from '@/components/modals/Web_View_Modal';
import settings from '@/config/settings';
import { app_screen_context_data } from '@/contexts/context';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment } from 'react';

const Business_Profile_Verification_View_Modal = ({
  children,
}: children_Props) => {
  const {
    loaderRef,
    errorModalRef,
    status,
    setStatus,
    loaderMessage,
    webViewRef,
  } = get_profile_verification_progress_model();

  const { userData } = app_screen_context_data();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={loaderMessage}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Web_View_Modal
        ref={webViewRef}
        ComponentStyle={'100%'}
        uri={`${settings.faceV}${userData?.accountNumber}`}
        onDismiss={() => {
          router.replace('/dashboard/tab_screen/Profile');
        }}
        modalRef={webViewRef}
      />
    </Fragment>
  );
};

export default Business_Profile_Verification_View_Modal;
