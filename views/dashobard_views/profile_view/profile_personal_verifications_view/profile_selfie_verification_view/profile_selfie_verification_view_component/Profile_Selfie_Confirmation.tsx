import Profile_Selfie_Comfirm_Type from '@/layouts/Profile_Selfie_Comfirm_Type';
import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { selfie_ponfirmation_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Image, View } from 'react-native';

const Profile_Selfie_Confirmation: React.FC<selfie_ponfirmation_props> = ({
  navTitle = 'Confirm Selfie',
  disable,
  onCancel,
  onContinue,
  cancelTitle = 'Retake',
  height,
  imageUri,
}) => {
  return (
    <Profile_Selfie_Comfirm_Type
      navTitle={navTitle}
      disable={disable}
      onCancel={onCancel}
      onContinue={onContinue}
      cancelTitle={cancelTitle}
      height={height}
      extraComponent={
        <View style={profile_selfie_styles.picWrapper}>
          <Image source={{ uri: imageUri }} style={profile_selfie_styles.pic} />
        </View>
      }
    />
  );
};

export default Profile_Selfie_Confirmation;
