import { Fited_Nigeria_Flag } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { currency_switcher_styles } from '@/styles/components_styles/ui_styles/currency_switcher_styles';
import { switch_props } from '@/types/components_types/ui_types';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Currency_Switch = ({
  selectedCurrency,
  setModalCurrency,
}: switch_props) => {
  return (
    <TouchableOpacity
      style={currency_switcher_styles.switchContainerLeft}
      onPress={setModalCurrency}
    >
      <View style={currency_switcher_styles.currenyStyleWrapperSelected}>
        <View style={currency_switcher_styles.currenyStyleWrapper}>
          <Fited_Nigeria_Flag />
        </View>

        <Text
          style={[
            currency_switcher_styles.boldBalanceTitleStyle,
            { color: COLORS.greyBlue },
          ]}
        >
          {'NGN'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default Currency_Switch;
