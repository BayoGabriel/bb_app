import { use_profile_business_company_verification_form } from '@/api/form_handlers/dashboard_form_handlers/dashboard_profile_business_form_handler';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Profile_First_Business_State_Hook_Provider } from '@/contexts/dashboard_context/profile_first_business_state_hook';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_First_Business_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_first_business_verification_view/Profile_First_Business_Verification_View_Modal';
import Profile_First_Business_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_first_business_verification_view/Profile_First_Business_Verification_View_Screen';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Profile_Business_Verification = () => {
  const methods = use_profile_business_company_verification_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Success_Context_Provider>
              <Profile_First_Business_State_Hook_Provider>
                <Profile_First_Business_Verification_View_Modal>
                  <Profile_First_Business_Verification_View_Screen />
                </Profile_First_Business_Verification_View_Modal>
              </Profile_First_Business_State_Hook_Provider>
            </Success_Context_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Profile_Business_Verification;
