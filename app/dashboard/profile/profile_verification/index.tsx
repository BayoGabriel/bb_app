import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_verification_view/Profile_Verification_View_Modal';
import Profile_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_verification_view/Profile_Verification_View_Screen';
import React, { Fragment } from 'react';

const Profile_Verification = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Success_Context_Provider>
            <Profile_Verification_View_Modal>
              <Profile_Verification_View_Screen />
            </Profile_Verification_View_Modal>
          </Success_Context_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Profile_Verification;
