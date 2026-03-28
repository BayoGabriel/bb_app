import { CLOCk, VECTOR, VECTOR_RED } from '@/assets';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { summary_styles } from '@/styles/dashboard_styles/summary_styles';
import { overview_payment_type } from '@/types/components_types/widget_type';
import React from 'react';
import { Image, View } from 'react-native';

const Summary_Metrics = ({
  total_inflow = 0,
  total_outflow = 0,
  pending = 0,
  net_balance = 0,
  net = true,
  title = 'Summary Metrics',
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

      <View style={summary_styles.row}>
        <View style={summary_styles.item}>
          <View
            style={[summary_styles.iconWrap, { backgroundColor: '#E7F1FF' }]}
          >
            <Image
              source={VECTOR}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </View>
          <View style={summary_styles.textWrap}>
            <App_Text title="Total Inflow" style={summary_styles.label} />

            <Currency_Formatter
              value={total_inflow}
              currency="₦"
              textStlyes={summary_styles.amount}
            />
          </View>
        </View>

        <View style={summary_styles.item}>
          <View
            style={[summary_styles.iconWrap, { backgroundColor: '#FFECEC' }]}
          >
            <Image
              source={VECTOR_RED}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </View>
          <View style={summary_styles.textWrap}>
            <App_Text title="Total Outflow" style={summary_styles.label} />
            <Currency_Formatter
              value={total_outflow}
              currency="₦"
              textStlyes={summary_styles.amount}
            />
          </View>
        </View>

        <View style={summary_styles.item}>
          <View
            style={[summary_styles.iconWrap, { backgroundColor: '#FFF5E5' }]}
          >
            <Image
              source={CLOCk}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </View>
          <View style={summary_styles.textWrap}>
            <App_Text title="Total Pending" style={summary_styles.label} />
            <Currency_Formatter
              value={pending}
              currency="₦"
              textStlyes={summary_styles.amount}
            />
          </View>
        </View>
      </View>

      {/* Net Balance Row */}
      {net && (
        <View style={summary_styles.netBalanceContainer}>
          <App_Text
            title="Net Balance (Income - Outcome):"
            style={summary_styles.netLabel}
          />

          <Currency_Formatter
            value={net_balance}
            currency="₦"
            textStlyes={summary_styles.netAmount}
          />
        </View>
      )}
    </View>
  );
};

export default Summary_Metrics;
