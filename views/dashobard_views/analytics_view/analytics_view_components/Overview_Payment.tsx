import { VECTOR, VECTOR_RED } from '@/assets';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { summary_styles } from '@/styles/dashboard_styles/summary_styles';
import { overview_payment_type } from '@/types/components_types/widget_type';
import React from 'react';
import { Image, View } from 'react-native';

const Overview_Payment = ({
  total_inflow,
  total_outflow,
  title,
  net,
}: overview_payment_type) => {
  return (
    <View style={summary_styles.container}>
      <App_Text
        title={title}
        style={{
          fontWeight: '500',
          fontSize: SIZES.miniSmall,
          color: COLORS.greyBlue,
          marginBottom: 15,
        }}
      />
      <View style={summary_styles.adv_row}>
        <View style={summary_styles.textWrap}>
          <View style={summary_styles.item}>
            <Image
              source={VECTOR}
              style={{ width: 10, height: 10 }}
              resizeMode="contain"
            />
            <App_Text title="Total Inflow" style={summary_styles.label} />
          </View>
          <Currency_Formatter
            value={total_inflow}
            currency="₦"
            textStlyes={summary_styles.amount}
          />
        </View>
        <View style={summary_styles.textWrap}>
          <View style={summary_styles.item}>
            <Image
              source={VECTOR_RED}
              style={{ width: 10, height: 10 }}
              resizeMode="contain"
            />
            <App_Text title="Total Outflow" style={summary_styles.label} />
          </View>
          <Currency_Formatter
            value={total_outflow}
            currency="₦"
            textStlyes={summary_styles.amount}
          />
        </View>
      </View>
      {net && (
        <View style={summary_styles.netBalanceContainer}>
          <App_Text
            title="Net Balance (Income - Outcome):"
            style={summary_styles.netLabel}
          />
          <Currency_Formatter
            value={total_inflow - total_outflow}
            currency="₦"
            textStlyes={summary_styles.netAmount}
          />
        </View>
      )}
    </View>
  );
};

export default Overview_Payment;
