import { use_profile_business_company_address_verification_form } from '@/api/form_handlers/dashboard_form_handlers/dashboard_profile_business_form_handler';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Profile_Business_Company_Address_State_Provider } from '@/contexts/dashboard_context/business_address_company_state_hook';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { business_details_form_advanced_alternative_props } from '@/types/components_types/ui_types';
import Profile_Business_Address_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_business_address_verification_view/Profile_Business_Address_Verification_View_Modal';
import Profile_Business_Address_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_business_verifications_view/profile_business_address_verification_view/Profile_Business_Address_Verification_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Profile_Business_Address_Verification = () => {
  const {
    companyRegDate,
    companyName,
    companyRegNo,
    companyRegType,
    companyPhoneNumber,
    companyEmail,
    companyCategory,
  }: business_details_form_advanced_alternative_props = useLocalSearchParams();

  const methods = use_profile_business_company_address_verification_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <App_Screen_Extra_Context.Provider
          value={{
            companyRegDate,
            companyName,
            companyRegNo,
            companyRegType,
            companyPhoneNumber,
            companyEmail,
            companyCategory,
          }}
        >
          <Global_Modal_Provider>
            <User_Layout_Config>
              <Success_Context_Provider>
                <Profile_Business_Company_Address_State_Provider>
                  <Profile_Business_Address_Verification_View_Modal>
                    <Profile_Business_Address_Verification_View_Screen />
                  </Profile_Business_Address_Verification_View_Modal>
                </Profile_Business_Company_Address_State_Provider>
              </Success_Context_Provider>
            </User_Layout_Config>
          </Global_Modal_Provider>
        </App_Screen_Extra_Context.Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Profile_Business_Address_Verification;
