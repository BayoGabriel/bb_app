import otp_validation_model from '@/api/models/auth_model/general_auth_model/otp_validation_model';
import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Vioce_Call_Modal from '@/components/modals/Vioce_Call_Modal';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Sign_Up_Otp_Screen_View_Modal = ({ children }: children_Props) => {
  const { voiceModalRef, handle_send_otp, isRunning } = resend_otp_model();

  const { loaderRef, errorModalRef, status, setStatus, authType } =
    otp_validation_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'verifying Otp...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Vioce_Call_Modal
        ref={voiceModalRef}
        handlePress={() => {
          voiceModalRef.current?.close();

          handle_send_otp('voice', authType === 'Signup User' ? 'new' : '');
        }}
        handlePressWhatsApp={() => {
          voiceModalRef.current?.close();

          handle_send_otp('whatsapp', authType === 'Signup User' ? 'new' : '');
        }}
      />
    </Fragment>
  );
};

export default Sign_Up_Otp_Screen_View_Modal;
