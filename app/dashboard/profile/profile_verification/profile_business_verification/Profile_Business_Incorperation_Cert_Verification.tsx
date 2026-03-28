import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Profile_Document_State_Provider } from '@/contexts/dashboard_context/profile_document_state_hook';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_Business_Cooperation_Cert_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_business_cooperation_cert_verification_view/Profile_Business_Cooperation_Cert_Verification_View_Modal';
import Profile_Business_Cooperation_Cert_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_business_cooperation_cert_verification_view/Profile_Business_Cooperation_Cert_Verification_View_Screen';
import React, { Fragment } from 'react';

const Profile_Business_Incorperation_Cert_Verification = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Success_Context_Provider>
            <Profile_Document_State_Provider>
              <Profile_Business_Cooperation_Cert_Verification_View_Modal>
                <Profile_Business_Cooperation_Cert_Verification_View_Screen />
              </Profile_Business_Cooperation_Cert_Verification_View_Modal>
            </Profile_Document_State_Provider>
          </Success_Context_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Profile_Business_Incorperation_Cert_Verification;
