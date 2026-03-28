import { use_profile_verification_email_otp_form } from '@/api/form_handlers/dashboard_form_handlers/dashboard_profile_personal_form_handler';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Auth_Set_Voice_Provider } from '@/contexts/auth_context/auth_sign_up_context/auth_set_voice_context';
import { App_Screen_Pick_Up_Context } from '@/contexts/context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { verify_otp_params } from '@/types/dashboard_types/profile_dashboard_view_types';
import Profile_Email_Otp_Wrapper from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_email_otp_view/Profile_Email_Otp_Wrapper';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Profile_Email_Otp = () => {
  const { email, otpRef }: verify_otp_params = useLocalSearchParams();

  const methods = use_profile_verification_email_otp_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <App_Screen_Pick_Up_Context.Provider value={{ email, otpRef }}>
          <Global_Modal_Provider>
            <Success_Context_Provider>
              <User_Layout_Config>
                <Auth_Set_Voice_Provider>
                  <Profile_Email_Otp_Wrapper />
                </Auth_Set_Voice_Provider>
              </User_Layout_Config>
            </Success_Context_Provider>
          </Global_Modal_Provider>
        </App_Screen_Pick_Up_Context.Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Profile_Email_Otp;
