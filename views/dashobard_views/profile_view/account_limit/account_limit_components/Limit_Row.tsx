import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { limit_row_type } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';

const Limit_Row = ({
  label,
  value,
  highlight,
  limit_title_style,
  limit_description_style,
}: limit_row_type) => {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <App_Text
        title={label}
        style={[
          {
            fontSize: SIZES.miniSmall,
            color: COLORS.lightBlackOpaces,
            fontWeight: 'normal',
          },
          limit_title_style,
        ]}
      />
      <App_Text
        title={value}
        style={[
          {
            fontSize: SIZES.miniSmall,
            color: highlight ? COLORS.turquoiseGreen : COLORS.lightBlackOpaces,
            fontWeight: highlight ? '600' : 'normal',
          },
          limit_description_style,
        ]}
      />
    </View>
  );
};

export default Limit_Row;
