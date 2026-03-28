import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { business_account_info_list_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';

const Business_Account_Info_List: React.FC<
  business_account_info_list_props
> = ({ items }) => {
  return (
    <View style={{ gap: 18 }}>
      {items.map((item, index) => (
        <View key={index} style={{ gap: 4 }}>
          <App_Text
            title={item.label}
            style={{
              fontWeight: '400',
              fontSize: SIZES.small,
              color: COLORS.greyBlue,
            }}
          />
          <App_Text
            title={item.value || '-'}
            style={{
              fontWeight: '500',
              fontSize: SIZES.miniSmall,
              color: COLORS.midnightBlue,
            }}
          />
        </View>
      ))}
    </View>
  );
};

export default Business_Account_Info_List;
