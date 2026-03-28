import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import Profile_Initial_Avatar from '@/components/widget/Profile_Initial_Avatar';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { business_profile_card_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';

const Business_Details_Profile_Card: React.FC<business_profile_card_props> = ({
  companyName,
  companyCategory,
  on_change_pic,
  logo,
  src,
}) => {
  return (
    <View style={{ gap: 14 }}>
      <Profile_Initial_Avatar
        value={companyName}
        onPress={on_change_pic}
        avatarStyle={manage_business_major_styles.topProfile}
        textStyle={manage_business_major_styles.profilePicText}
        subtitleStyle={manage_business_major_styles.profile_pic_text}
        logo={logo}
        src={src}
      />

      <Text_And_Loading_Text
        firstText={companyName}
        containerStyle={{ gap: 4 }}
        firstTextStyle={manage_business_major_styles.businessTextFirstName}
        secondText={companyCategory}
        secondTextStyle={manage_business_major_styles.businessTextSecondName}
      />
    </View>
  );
};

export default Business_Details_Profile_Card;
