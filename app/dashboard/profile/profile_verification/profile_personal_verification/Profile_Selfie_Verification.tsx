import { Profile_Selfie_Context_Provider } from '@/contexts/dashboard_context/profile_selfie_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_Selfie_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_selfie_verification_view/Profile_Selfie_Verification_View_Modal';
import Profile_Selfie_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_selfie_verification_view/Profile_Selfie_Verification_View_Screen';
import React, { Fragment } from 'react';

const Profile_Selfie_Verification = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <Success_Context_Provider>
          <Profile_Selfie_Context_Provider>
            <Profile_Selfie_Verification_View_Modal>
              <Profile_Selfie_Verification_View_Screen />
            </Profile_Selfie_Verification_View_Modal>
          </Profile_Selfie_Context_Provider>
        </Success_Context_Provider>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Profile_Selfie_Verification;
