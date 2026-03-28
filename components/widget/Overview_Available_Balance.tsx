import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import { overview_available_balance_props } from '@/types/components_types/widget_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import Text_And_Loading_Text from '../ui/Text_And_Loading_Text';

const Overview_Available_Balance: React.FC<
  overview_available_balance_props
> = ({ loading, balance, containerStyle, secondTextStyle }) => {
  return (
    <View style={[overview_card_styles.childrenWrapperTop, containerStyle]}>
      <Text_And_Loading_Text
        firstText="Available"
        secondText={balance}
        containerStyle={{ gap: 0 }}
        secondTextStyle={[
          overview_card_styles.secondTextStyle,
          secondTextStyle,
        ]}
        text_label={false}
        loading={loading}
        loaderHeight={35}
        loaderWidth="70%"
      />
    </View>
  );
};

export default memo(Overview_Available_Balance);
