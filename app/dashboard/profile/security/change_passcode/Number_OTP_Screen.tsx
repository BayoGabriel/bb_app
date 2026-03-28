import { use_otp_form_handlers } from '@/api/form_handlers/auth_form_handlers/general_auth_form_handlers';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Auth_Set_Voice_Provider } from '@/contexts/auth_context/auth_sign_up_context/auth_set_voice_context';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { otp_screen_params_type } from '@/types/auth_types/general_auth_type';
import In_App_Forgot_Password_Number_OTP_Screen_View from '@/views/dashobard_views/security/in_app_forgot_password_view/in_app_forgot_password_number_otp_screen_view/In_App_Forgot_Password_Number_OTP_Screen_View';
import In_App_Forgot_Password_Number_OTP_Screen_View_Modal from '@/views/dashobard_views/security/in_app_forgot_password_view/in_app_forgot_password_number_otp_screen_view/In_App_Forgot_Password_Number_OTP_Screen_View_Modal';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Number_OTP_Screen = () => {
  const methods = use_otp_form_handlers();

  const {
    phoneNumber,
    otpRef,
    authType,
    otpRefEmail,
    otpEmail,
    otpRefPhone,
    email,
  }: otp_screen_params_type = useLocalSearchParams();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <App_Screen_Extra_Context
          value={{
            phoneNumber,
            otpRef,
            authType,
            otpRefEmail,
            otpEmail,
            otpRefPhone,
            email,
          }}
        >
          <Global_Modal_Provider>
            <User_Layout_Config>
              <Auth_Set_Voice_Provider>
                <In_App_Forgot_Password_Number_OTP_Screen_View_Modal>
                  <In_App_Forgot_Password_Number_OTP_Screen_View />
                </In_App_Forgot_Password_Number_OTP_Screen_View_Modal>
              </Auth_Set_Voice_Provider>
            </User_Layout_Config>
          </Global_Modal_Provider>
        </App_Screen_Extra_Context>
      </FormProvider>
    </Fragment>
  );
};

export default Number_OTP_Screen;
