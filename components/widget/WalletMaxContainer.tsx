import { wallet_max_container_styles } from '@/styles/components_styles/widget_styles/wallet_max_container_styles';
import { wallet_max_container_type } from '@/types/components_types/widget_type';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Wallet_Max_Container = ({
  onPress,
  details,
  text,
  maxContainer,
  max,
}: wallet_max_container_type) => {
  return (
    <View style={[wallet_max_container_styles.maxContainer, maxContainer]}>
      <App_Text
        title={details}
        style={wallet_max_container_styles.amountValueText}
      />

      {max && (
        <TouchableOpacity
          onPress={onPress}
          style={wallet_max_container_styles.max}
        >
          <App_Text title={text} style={wallet_max_container_styles.maxText} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Wallet_Max_Container;
