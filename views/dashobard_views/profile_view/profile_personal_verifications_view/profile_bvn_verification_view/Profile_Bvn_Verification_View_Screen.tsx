import profile_bvn_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_bvn_verification_model';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import React, { Fragment } from 'react';
import Profile_BVN_Verification_Form from './profile_bvn_verification_view_components/Profile_Bvn_Verification_Form';

const Profile_Bvn_Verification_View_Screen = () => {
  const { formState, handleFormSubmit, control } =
    profile_bvn_verification_model();

  return (
    <Fragment>
      <Profile_Description_Wrapper
        navTitle="Verification"
        disable={!formState?.isValid}
        buttonTitle={'Verify'}
        title="Please your BVN"
        content="Kindly provide your Bank Verification Number (BVN) to verify your identify"
        onPress={handleFormSubmit}
        children={<Profile_BVN_Verification_Form control={control} />}
      />
    </Fragment>
  );
};

export default Profile_Bvn_Verification_View_Screen;
