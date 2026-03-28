import { COLORS } from '@/constants/Colors';
import { balance_currency_component_styles } from '@/styles/components_styles/ui_styles/balance_currency_component_styles';
import { balance_currency_component_type } from '@/types/components_types/ui_types';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import AppText from './Text';

const Balance_Currency_Component = ({
  currency,
  switchDetailsTextContainer,
  currencyTitle,
  balance,
  onPress,
  indicatorshow,
  component,
  componentItem,
}: balance_currency_component_type) => {
  return (
    <Pressable
      onPress={onPress}
      style={balance_currency_component_styles.container}
    >
      <View style={balance_currency_component_styles.currencyWrapper}>
        <View
          style={[
            balance_currency_component_styles.switchDetailsTextContainer,
            switchDetailsTextContainer,
          ]}
        >
          <AppText
            title={currency}
            style={balance_currency_component_styles.switchDetailsText}
          />
        </View>

        <AppText
          title={currencyTitle}
          style={balance_currency_component_styles.switchDetailsTitleText}
        />
      </View>

      <View style={balance_currency_component_styles.currencyFigure}>
        <Text style={balance_currency_component_styles.balanceStyle}>
          <Text style={balance_currency_component_styles.balanceStyle}>
            Balance:{' '}
          </Text>
          {!component ? (
            <Text style={balance_currency_component_styles.balanceStyleAmount}>
              {balance}
            </Text>
          ) : (
            <>{componentItem}</>
          )}
        </Text>

        {indicatorshow && (
          <Ionicons name={'chevron-down'} size={20} color={COLORS.steelBlue} />
        )}
      </View>
    </Pressable>
  );
};

export default Balance_Currency_Component;
