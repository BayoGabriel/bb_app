import { use_profile_send_email_otp_form } from '@/api/form_handlers/dashboard_form_handlers/dashboard_profile_personal_form_handler';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_Email_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_email_verification_view/Profile_Email_Verification_View_Modal';
import Profile_Email_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_email_verification_view/Profile_Email_Verification_View_Screen';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Profile_Email_Verification = () => {
  const methods = use_profile_send_email_otp_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Profile_Email_Verification_View_Modal>
              <Profile_Email_Verification_View_Screen />
            </Profile_Email_Verification_View_Modal>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Profile_Email_Verification;
