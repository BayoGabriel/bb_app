import in_app_forgot_phone_otp_validation_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_phone_otp_validation_model';
import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Vioce_Call_Modal from '@/components/modals/Vioce_Call_Modal';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const In_App_Forgot_Password_Number_OTP_Screen_View_Modal = ({
  children,
}: children_Props) => {
  const { loaderRef, errorModalRef, setStatus, status } =
    in_app_forgot_phone_otp_validation_model();

  const { handle_send_otp, voiceModalRef } = resend_otp_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Validating otp...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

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

export default In_App_Forgot_Password_Number_OTP_Screen_View_Modal;
