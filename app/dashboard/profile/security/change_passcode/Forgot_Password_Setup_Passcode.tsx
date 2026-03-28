import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_screen_params_type } from '@/types/auth_types/general_auth_type';
import In_App_Forgot_Password_Setup_New_Passcode_Modal from '@/views/dashobard_views/security/in_app_forgot_password_view/in_app_forgot_password_setup_passcode_view/In_App_Forgot_Password_Setup_New_Passcode_Modal';
import In_App_Forgot_Password_Setup_New_Passcode_View from '@/views/dashobard_views/security/in_app_forgot_password_view/in_app_forgot_password_setup_passcode_view/In_App_Forgot_Password_Setup_New_Passcode_View';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Forgot_Password_Setup_Passcode = () => {
  const {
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
          <User_Layout_Config>
            <Pin_State_Provider>
              <In_App_Forgot_Password_Setup_New_Passcode_Modal>
                <In_App_Forgot_Password_Setup_New_Passcode_View />
              </In_App_Forgot_Password_Setup_New_Passcode_Modal>
            </Pin_State_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context>
    </Fragment>
  );
};

export default Forgot_Password_Setup_Passcode;
