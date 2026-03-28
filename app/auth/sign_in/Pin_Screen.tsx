import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import { Auth_Set_Pin_Provider } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import { App_Screen_Context } from '@/contexts/context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_screen_params_type } from '@/types/auth_types/general_auth_type';
import Sign_In_Pin_View_Modal from '@/views/auth_views/sign_in_view/sign_in_pin_view/Sign_In_Pin_View_Modal';
import Sign_In_Pin_View_Screen from '@/views/auth_views/sign_in_view/sign_in_pin_view/Sign_In_Pin_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Pin_Screen = () => {
  const { otpRef, phoneNumber, otp }: otp_screen_params_type =
    useLocalSearchParams();

  const { accountNumber, deviceID, biometric } = user_storage_model();

  return (
    <Fragment>
      <App_Screen_Context
        value={{ otpRef, phoneNumber, otp, accountNumber, deviceID, biometric }}
      >
        <Global_Modal_Provider>
          <Auth_Set_Pin_Provider>
            <Sign_In_Pin_View_Modal>
              <Sign_In_Pin_View_Screen />
            </Sign_In_Pin_View_Modal>
          </Auth_Set_Pin_Provider>
        </Global_Modal_Provider>
      </App_Screen_Context>
    </Fragment>
  );
};

export default Pin_Screen;
