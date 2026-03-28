import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import {
  get_verification_button_title,
  handle_business_verification_press,
} from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/get_verification_button_title';
import Profile_Description_Text_Component_Without_Children from '@/layouts/Profile_Description_Text_Component_Without_Children';
import { owner_verification_style } from '@/styles/components_styles/shared_styles/owner_verification_styles';
import React, { Fragment } from 'react';
import Profile_Owner_And_Business_Verification from './Profile_Owner_And_Business_Verification';

const Profile_Verification_Index_Component = () => {
  const {
    verify_state,
    verify_company_state,
    start_verification,
    handle_upgrade_business,
  } = app_screen_extra_context_data();

  const { userData, company } = app_screen_context_data();

  return (
    <Fragment>
      <Profile_Description_Text_Component_Without_Children
        navTitle="Business Verification"
        MainContainerStyle={owner_verification_style.MainContainerStyle}
        app_bar_main_Styles={owner_verification_style.app_bar_styles}
        buttonWrapperStyle={owner_verification_style.buttonWrapperStyle}
        // disable={is_verification_disabled(verificationData)}
        disable={
          company?.verificationStatus === 'verified' || !userData?.isVerified
        }
        buttonTitle={
          company?.verificationStatus === 'verified'
            ? 'verified'
            : get_verification_button_title(verify_state, userData)
        }
        onPress={() =>
          userData?.isVerified &&
          handle_business_verification_press(
            verify_company_state,
            start_verification,
            handle_upgrade_business,
          )
        }
      >
        <Profile_Owner_And_Business_Verification
          verifyState={verify_company_state?.verifications}
          businessVerifyState={verify_company_state?.verifications}
        />
      </Profile_Description_Text_Component_Without_Children>
    </Fragment>
  );
};

export default Profile_Verification_Index_Component;
