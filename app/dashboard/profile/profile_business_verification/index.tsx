import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Business_Profile_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_business_verification_index_view/Profile_Business_Verification_Index_View_Modal';
import Business_Profile_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_business_verification_index_view/Profile_Business_Verification_Index_View_Screen';
import React, { Fragment } from 'react';

const Profile_Verification = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Success_Context_Provider>
            <Business_Profile_Verification_View_Modal>
              <Business_Profile_Verification_View_Screen />
            </Business_Profile_Verification_View_Modal>
          </Success_Context_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Profile_Verification;
