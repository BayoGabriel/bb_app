import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import { income_and_payments_props } from '@/types/components_types/widget_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import Text_And_Loading_Text from '../ui/Text_And_Loading_Text';

const Income_And_Payments: React.FC<income_and_payments_props> = ({
  loading,
  income,
  pendingPayments,
  containerStyle,
  textStyles,
}) => {
  return (
    <View style={[overview_card_styles.detailsStyle, containerStyle]}>
      <Text_And_Loading_Text
        firstText="This week income"
        secondText={income}
        containerStyle={{
          width: '40%',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
        firstTextStyle={[
          overview_card_styles.firstTextIncomeStyle,
          textStyles?.firstTextStyle,
        ]}
        secondTextStyle={[
          overview_card_styles.secondTextIncomeStyle,
          textStyles?.secondTextStyle,
        ]}
        text_label={false}
        loading={loading}
        loaderHeight={25}
        loaderWidth={90}
      />

      <Text_And_Loading_Text
        firstText="Pending Payments"
        secondText={pendingPayments}
        firstTextStyle={[
          overview_card_styles.firstTextIncomeStyle,
          textStyles?.firstTextStyle,
        ]}
        secondTextStyle={[
          overview_card_styles.secondTextIncomeStyle,
          textStyles?.secondTextStyle,
        ]}
        text_label={false}
        loading={loading}
        loaderHeight={25}
        loaderWidth={90}
      />
    </View>
  );
};

export default memo(Income_And_Payments);
