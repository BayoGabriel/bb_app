import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { profile_details_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';

const Profile_Image_Details: React.FC<profile_details_props> = ({
  text,
  sub_text,
  detailsStyles,
  headerTextStyle,
  subContentStyle,
  numberStyle,
}) => {
  return (
    <View style={[indentity_styles.detailsWrapper, detailsStyles]}>
      <App_Text
        title={text}
        style={[indentity_styles.textHeader, headerTextStyle]}
      />

      {sub_text && (
        <View style={[indentity_styles.countryUserContent, subContentStyle]}>
          {/* <View style={indentity_styles.flagImage}>
            <Fited_Nigeria_Flag />
          </View> */}

          {sub_text && (
            <App_Text
              title={sub_text}
              style={[indentity_styles.phoneNumber, numberStyle]}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default Profile_Image_Details;
