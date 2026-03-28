import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { profile_multiple_dropdown_styles } from '@/styles/dashboard_styles/account_reports_styles/profile_multiple_dropdown_styles';
import { profile_multiple_dropdown_type } from '@/types/components_types/shared_types';
import Ionicons from '@expo/vector-icons/Ionicons';
import { View as MotiView } from 'moti';

const Profile_Multiple_Content_Dropdown: React.FC<
  profile_multiple_dropdown_type
> = ({ description, title, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        profile_multiple_dropdown_styles.container,
        { paddingVertical: title ? 10 : 16 },
      ]}
      onPress={onPress}
    >
      <MotiView style={profile_multiple_dropdown_styles.contentWrapper}>
        <App_Text
          title={description}
          style={profile_multiple_dropdown_styles.topTextStyle}
        />

        {title && (
          <App_Text
            style={profile_multiple_dropdown_styles.bottomTextStyle}
            title={title}
          />
        )}
      </MotiView>

      <View style={profile_multiple_dropdown_styles.iconContentWrapper}>
        <Ionicons
          name={'chevron-down-outline'}
          size={20}
          color={COLORS.lightBlack}
        />
      </View>
    </TouchableOpacity>
  );
};

export default Profile_Multiple_Content_Dropdown;
