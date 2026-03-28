import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { amount_row_props } from '@/types/components_types/widget_type';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Cirlce from '../ui/Circle';
import { Currency_Formatter } from './CurrencyFormatter';

const Amount_Row: React.FC<amount_row_props> = ({
  billsType,
  icon,
  image,
  amount,
  subAmount,
  discount = false,
  symbol,
}) => {
  return (
    <View style={amount_bills_review_modal_builder_styles.firstRow}>
      <View
        style={[amount_bills_review_modal_builder_styles.firstRow, { gap: 18 }]}
      >
        {billsType ? <Fragment>{icon}</Fragment> : <Cirlce image={image} />}

        <View style={{ gap: 2 }}>
          <Currency_Formatter
            value={amount}
            currency={symbol}
            textStlyes={
              amount_bills_review_modal_builder_styles.reviewDissolvedStyle
            }
          />

          {discount && subAmount !== undefined && (
            <Currency_Formatter
              value={subAmount}
              currency={symbol}
              textStlyes={
                amount_bills_review_modal_builder_styles.desciptionDesolvedStyle
              }
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default Amount_Row;
