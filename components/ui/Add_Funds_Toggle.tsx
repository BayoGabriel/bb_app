import { Plus_Funds, Small_Check_Success_Green } from '@/assets';
import { add_funds_toggle_props } from '@/types/components_types/ui_types';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from './Text';

const Add_Funds_Toggle: React.FC<add_funds_toggle_props> = ({
  amountValue,
  onAddPress,
  styles,
}) => {
  const hasFunds = !!amountValue;

  if (!hasFunds) {
    return (
      <TouchableOpacity onPress={onAddPress} style={styles.iconButton}>
        <View style={{ width: 16, height: 16 }}>
          <Plus_Funds />
        </View>
        <App_Text title="Add Funds" style={styles.iconText} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.checkedCircle}>
      <View style={{ width: 16, height: 16 }}>
        <Small_Check_Success_Green />
      </View>
    </View>
  );
};

export default Add_Funds_Toggle;
