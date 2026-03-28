import App_Text from '@/components/ui/Text';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { profile_selfie_section_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import Profile_Selfie_Image_Display from './Profile_Selfie_Image_Display';
import Profile_Selfie_Instructions from './Profile_Selfie_Instructions';

const Profile_Selfie_Section: React.FC<profile_selfie_section_props> = ({
  title,
  instructions,
  imageSource,
  image_function = false,
  Image_Function,
}) => {
  return (
    <View style={profile_selfie_styles.mainContainer}>
      <App_Gap_Content_Seperator
        containerOne={
          <App_Text
            title={title}
            style={profile_selfie_styles.textTitleStyle}
          />
        }
        containerTwo={
          <App_Gap_Content_Seperator
            containerOne={
              <Profile_Selfie_Instructions instructions={instructions} />
            }
            containerTwo={
              <Profile_Selfie_Image_Display
                imageSource={imageSource}
                image_function={image_function}
                Image_Function={Image_Function}
              />
            }
            gap={59}
          />
        }
        gap={35}
      />
    </View>
  );
};

export default Profile_Selfie_Section;
