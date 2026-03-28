import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { selfie_image_display_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Image, View } from 'react-native';

const Profile_Selfie_Image_Display: React.FC<selfie_image_display_props> = ({
  imageSource,
  image_function = false,
  Image_Function,
}) => {
  return (
    <View style={profile_selfie_styles.containerTwo}>
      <View style={profile_selfie_styles.containerTwoContent}>
        <View style={profile_selfie_styles.containerTwoContentWrapper}>
          {image_function ? (
            <Image_Function />
          ) : (
            <Image
              source={imageSource}
              style={profile_selfie_styles.containerTwoImage}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default Profile_Selfie_Image_Display;
