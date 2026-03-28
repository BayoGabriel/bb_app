import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { pending_payment_double_text_props } from '@/types/dashboard_types/collection_types';
import React from 'react';
import { View } from 'react-native';

const Pending_Payment_Double_Text = ({
  title,
  value,
  value_styles,
}: pending_payment_double_text_props) => {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <App_Text
        title={`${title}:`}
        style={{
          fontSize: SIZES.xminiSmall,
          fontWeight: '400',
        }}
      />

      <App_Text
        title={value}
        style={[
          {
            fontSize: SIZES.miniSmall,
            fontWeight: '500',
            color: COLORS.viewOrange,
          },
          value_styles,
        ]}
      />
    </View>
  );
};

export default Pending_Payment_Double_Text;
