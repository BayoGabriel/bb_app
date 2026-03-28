import membership_color from '@/helper_functions/general_helper_function/membership_color';
import {
  app_bar_styles,
  profile_badge_styles,
} from '@/styles/components_styles/app_bar_styles';
import { profile_badge_button_props } from '@/types/components_types/shared_types';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Profile_Badge_Button: React.FC<profile_badge_button_props> = ({
  onPress,
  prifile_with_image = false,
  ProfileIcon,
  profileImage,
  memberShipLevel = 1,
  titleAdditional,
  containerStyle,
  imageStyle,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[profile_badge_styles.container, containerStyle]}
    >
      {prifile_with_image ? (
        <View style={{ width: 40, height: 40 }}>
          <ProfileIcon />
        </View>
      ) : (
        <Image
          source={profileImage}
          style={[
            app_bar_styles.iconSizeStyle,
            {
              borderColor: membership_color(memberShipLevel),
            },
            profile_badge_styles.image,
            imageStyle,
          ]}
        />
      )}

      {titleAdditional && (
        <App_Text
          title={titleAdditional}
          style={[profile_badge_styles.text, textStyle]}
        />
      )}
    </TouchableOpacity>
  );
};

export default Profile_Badge_Button;
