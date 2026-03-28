import { Edit_Svg_Icon } from '@/assets/svgs/Edit_Svg_Icon';
import { profile_description_text_component_style } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_description_text_component_styles';
import { business_info_card_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Profile_Major_Business_Info_Card: React.FC<business_info_card_props> = ({
  title,
  headers,
  values,
  onEdit,
}) => {
  return (
    <View style={profile_description_text_component_style.subContentContainer}>
      <Text
        style={profile_description_text_component_style.subContentContainHeader}
      >
        {title}
      </Text>

      <View style={{ gap: 12 }}>
        <View style={{ gap: 20 }}>
          {headers.map((label, index) => (
            <View key={index} style={{ gap: 2 }}>
              <Text
                style={
                  profile_description_text_component_style.subContentContainOne
                }
              >
                {label}
              </Text>
              <Text
                style={
                  profile_description_text_component_style.subContentContainTwo
                }
              >
                {values[index] || 'N/A'}
              </Text>
            </View>
          ))}
        </View>

        {onEdit && (
          <TouchableOpacity
            onPress={onEdit}
            style={profile_description_text_component_style.BusinessAddressEdit}
          >
            <View style={{ width: 20, height: 21 }}>
              <Edit_Svg_Icon />
            </View>

            <Text
              style={
                profile_description_text_component_style.BusinessAddressEditText
              }
            >
              Edit
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Profile_Major_Business_Info_Card;
