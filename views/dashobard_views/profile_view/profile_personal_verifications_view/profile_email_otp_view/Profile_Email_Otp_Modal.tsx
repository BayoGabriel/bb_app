import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import profile_email_otp_verification_modal from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_email_otp_verification_modal';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import App_Successful_Full_Modal from '@/components/modals/App_Successful_Full_Modal';
import Vioce_Call_Modal from '@/components/modals/Vioce_Call_Modal';
import { COLORS } from '@/constants/Colors';
import close_modal_and_navigate from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/general_profile_helper_function';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_Email_Otp_Modal = ({ children }: children_Props) => {
  const { loaderRef, errorModalRef, status, setStatus, successModalRef } =
    profile_email_otp_verification_modal();

  const { handle_send_otp, voiceModalRef } = resend_otp_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'verify otp...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <App_Successful_Full_Modal
        ref={successModalRef}
        title={'Email Verified'}
        text={'Congrats! Your email has been verified'}
        buttonText={'Complete this later'}
        subButtonText={'Continue to Verify BVN'}
        showSubButton={true}
        subButtonPress={() => {
          close_modal_and_navigate(
            successModalRef,
            '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Bvn_Verification',
          );
        }}
        buttonPress={async () =>
          close_modal_and_navigate(
            successModalRef,
            '/dashboard/tab_screen/Profile',
          )
        }
        titleColorButton={COLORS.white}
      />

      <Vioce_Call_Modal
        ref={voiceModalRef}
        handlePress={() => {
          voiceModalRef.current?.close();

          handle_send_otp('voice', '');
        }}
        handlePressWhatsApp={() => {
          voiceModalRef.current?.close();

          handle_send_otp('whatsapp', '');
        }}
      />
    </Fragment>
  );
};

export default Profile_Email_Otp_Modal;
