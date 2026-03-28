import { App_Screen_Extra_Context } from '@/contexts/context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_screen_params_type } from '@/types/auth_types/general_auth_type';
import Forgot_Password_Confirm_New_Passcode_View from '@/views/auth_views/forgot_password_view/forgot_password_confirm_new_passcode_view/Forgot_Password_Confirm_New_Passcode_View';
import Forgot_Password_Confirm_New_Passcode_View_Modal from '@/views/auth_views/forgot_password_view/forgot_password_confirm_new_passcode_view/Forgot_Password_Confirm_New_Passcode_View_Modal';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Confirm_Passcode = () => {
  const {
    pin,
    phoneNumber,
    authType,
    otpRefEmail,
    otpEmail,
    otpRefPhone,
    otpPhone,
    email,
  }: otp_screen_params_type = useLocalSearchParams();

  return (
    <Fragment>
      <App_Screen_Extra_Context
        value={{
          pin,
          phoneNumber,
          authType,
          otpRefEmail,
          otpEmail,
          otpRefPhone,
          otpPhone,
          email,
        }}
      >
        <Global_Modal_Provider>
          <Pin_State_Provider>
            <Forgot_Password_Confirm_New_Passcode_View_Modal>
              <Forgot_Password_Confirm_New_Passcode_View />
            </Forgot_Password_Confirm_New_Passcode_View_Modal>
          </Pin_State_Provider>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context>
    </Fragment>
  );
};

export default Confirm_Passcode;
