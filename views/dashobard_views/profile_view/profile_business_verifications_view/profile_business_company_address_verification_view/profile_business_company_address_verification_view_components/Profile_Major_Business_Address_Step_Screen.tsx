import Profile_Comfirm_Screen_Type from '@/layouts/Profile_Comfirmation_Screen';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import { profile_description_text_component_style } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_description_text_component_styles';
import { profile_step_screen_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React, { Fragment } from 'react';
import { useWindowDimensions } from 'react-native';
import Profile_Info_Major_Business_Section from './Profile_Info_Major_Business_Section';
import ProfileMajorBusinessAddressVerificationForm from './Profile_Major_Business_Address_Verification_Form';

const Profile_Major_Business_Address_Step_Screen: React.FC<
  profile_step_screen_props
> = ({
  isDetailsOpen,
  disableButton,
  onContinueToDetails,
  onContinue,
  onCancel,
  control,
  sections,
}) => {
  const { height } = useWindowDimensions();

  return (
    <Fragment>
      {!isDetailsOpen ? (
        <Profile_Description_Wrapper
          navTitle={'Setup business profile'}
          disable={disableButton}
          buttonTitle={'Continue'}
          title={'Business Address'}
          content={'Where is your business located?'}
          onPress={onContinueToDetails}
        >
          <ProfileMajorBusinessAddressVerificationForm control={control} />
        </Profile_Description_Wrapper>
      ) : (
        <Profile_Comfirm_Screen_Type
          navTitle={'Confirm Business Details'}
          disable={false}
          onCancel={onCancel}
          onContinue={onContinue}
          title={'Ownership & Verification'}
          content={'Confirm your ownership and verify your details.'}
          height={height}
          mainContainerStyle={
            profile_description_text_component_style.maxContainer
          }
          mainContainerComfirm={
            profile_description_text_component_style.mainContainerComfirm
          }
          extraComponent={
            <Profile_Info_Major_Business_Section sections={sections} />
          }
        />
      )}
    </Fragment>
  );
};

export default Profile_Major_Business_Address_Step_Screen;
