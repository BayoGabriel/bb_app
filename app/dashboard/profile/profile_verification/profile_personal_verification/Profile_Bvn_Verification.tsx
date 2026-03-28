import { use_profile_bvn_verification_form } from '@/api/form_handlers/dashboard_form_handlers/dashboard_profile_personal_form_handler';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_Bvn_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_bvn_verification_view/Profile_Bvn_Verification_View_Modal';
import Profile_Bvn_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_bvn_verification_view/Profile_Bvn_Verification_View_Screen';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Profile_Bvn_Verification = () => {
  const methods = use_profile_bvn_verification_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <Global_Modal_Provider>
          <Success_Context_Provider>
            <Profile_Bvn_Verification_View_Modal>
              <Profile_Bvn_Verification_View_Screen />
            </Profile_Bvn_Verification_View_Modal>
          </Success_Context_Provider>
        </Global_Modal_Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Profile_Bvn_Verification;
