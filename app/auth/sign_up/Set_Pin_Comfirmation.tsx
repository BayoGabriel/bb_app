import { Auth_Set_Pin_Provider } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import { App_Screen_Context } from '@/contexts/context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_screen_params_type } from '@/types/auth_types/general_auth_type';
import Sign_Up_Set_Pin_Comfirmation_Screen_Modal from '@/views/auth_views/sign_up_view/sign_up_set_pin_comfirmation_screen_view/Sign_Up_Set_Pin_Comfirmation_Screen_Modal';
import Sign_Up_Set_Pin_Comfirmation_Screen_View from '@/views/auth_views/sign_up_view/sign_up_set_pin_comfirmation_screen_view/Sign_Up_Set_Pin_Comfirmation_Screen_View';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Set_Pin_Comfirmation = () => {
  const { phoneNumber, otp, otpRef, pin }: otp_screen_params_type =
    useLocalSearchParams();

  return (
    <Fragment>
      <App_Screen_Context value={{ phoneNumber, otp, otpRef, pin }}>
        <Global_Modal_Provider>
          <Auth_Set_Pin_Provider>
            <Sign_Up_Set_Pin_Comfirmation_Screen_Modal>
              <Sign_Up_Set_Pin_Comfirmation_Screen_View />
            </Sign_Up_Set_Pin_Comfirmation_Screen_Modal>
          </Auth_Set_Pin_Provider>
        </Global_Modal_Provider>
      </App_Screen_Context>
    </Fragment>
  );
};

export default Set_Pin_Comfirmation;
