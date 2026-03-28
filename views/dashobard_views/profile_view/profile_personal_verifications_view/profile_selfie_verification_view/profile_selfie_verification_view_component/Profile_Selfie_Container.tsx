import { PROFILE_SELFIE_MASK } from '@/assets';
import Aligned_Buttom_Button from '@/components/ui/buttons/AlignedButtomButton';
import { COLORS } from '@/constants/Colors';
import { profile_selfie_instructions_details } from '@/constants/data/dashboard_data/profile_bvn_form_fields';
import Body_Container from '@/layouts/Body_Container';
import { profile_selfie_container_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import Profile_Selfie_Section from './Profile_Selfie_Section';

const Profile_Selfie_Container: React.FC<profile_selfie_container_props> = ({
  title = 'Take a Selfie',
  buttonTitle = 'Take a Selfie',
  isLoading,
  onPress,
}) => {
  return (
    <Body_Container
      MainContainer={{ backgroundColor: COLORS.white }}
      navTitle="Verify Information"
      children={
        <Profile_Selfie_Section
          title={title}
          instructions={profile_selfie_instructions_details}
          imageSource={PROFILE_SELFIE_MASK}
        />
      }
      LowerContent={
        <Aligned_Buttom_Button
          disable={isLoading}
          title={buttonTitle}
          onPress={onPress}
        />
      }
    />
  );
};

export default Profile_Selfie_Container;
