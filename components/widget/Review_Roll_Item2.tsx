import { Small_Full_Profile } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { row_item_props } from '@/types/components_types/ui_types';
import React from 'react';
import { Text, View } from 'react-native';
import { Currency_Formatter } from './CurrencyFormatter';

const Review_Row_Item2: React.FC<row_item_props> = ({
  keyProp,
  title,
  state,
  currency,
  num,
  green,
  red,
  styles,
  numTitle,
}) => {
  const textColor = green
    ? COLORS.turquoiseGreen
    : red
    ? COLORS.lightButtonBg
    : COLORS.steelBlue;

  const currencyTextColor = green
    ? COLORS.turquoiseGreen
    : red
    ? COLORS.lightButtonBg
    : COLORS.steelBlue;

  return (
    <View style={styles.row} key={keyProp}>
      {/* Title */}
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{}}>
            <Text style={styles.titleText}>{title}</Text>
          </View>

          <View
            style={{ width: 1, height: 20, backgroundColor: COLORS.paleGray }}
          />

          <View style={styles.indicatorWrapper}>
            <View style={{ width: 20, height: 20 }}>
              <Small_Full_Profile />
            </View>

            <Text style={styles.titleText}>{numTitle}</Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionWrapper}>
        {num ? (
          <Currency_Formatter
            value={state || '0'}
            currency={currency ?? ''}
            textStlyes={[styles.descriptionText, { color: currencyTextColor }]}
          />
        ) : (
          <Text style={[styles.descriptionText, { color: textColor }]}>
            {state}
          </Text>
        )}
      </View>
    </View>
  );
};

export default Review_Row_Item2;
