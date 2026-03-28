import get_business_profile_verification_progress_model from '@/api/models/dashboard_model/profile_model/business_profile_verification_progress_model';
import profile_handle_upgrade_model from '@/api/models/dashboard_model/profile_model/profile_handle_upgrade_model';
import get_profile_verification_progress_model from '@/api/models/dashboard_model/profile_model/profile_verification_progress_model';
import { App_Screen_Extra_Context } from '@/contexts/context';
import use_verification_navigator from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/use_profile_verification_navigator';
import React, { Fragment } from 'react';
import Profile_Verification_Index_Component from './profile_verification_view_component/Profile_Verification_Index_Component';

const Profile_Verification_View_Screen = () => {
  const { webViewRef, data } = get_profile_verification_progress_model();

  const { companyData } = get_business_profile_verification_progress_model();

  const { start_verification } = use_verification_navigator(
    data?.verifications,
    companyData,
    webViewRef,
  );

  const { handleFormSubmit } = profile_handle_upgrade_model();

  // const { handleUpgradeBusiness } = profile_business_upgrade_model();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{
          verify_state: data?.verifications,
          verify_company_state: companyData,
          handle_upgrade: handleFormSubmit,
          start_verification,
          // handle_upgrade_business: handleUpgradeBusiness,
        }}
      >
        <Profile_Verification_Index_Component />
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Profile_Verification_View_Screen;
