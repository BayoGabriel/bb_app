import Global_App_Button from '@/components/ui/buttons/Global_App-Button';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { empty_bulk_state_props } from '@/types/dashboard_types/bank_type';
import React from 'react';
import { View } from 'react-native';

const Empty_Bulk_State: React.FC<empty_bulk_state_props> = ({
  message,
  buttonTitle,
  onPress,
  buttonColor = COLORS.RareBlue,
  containerStyle,
}) => {
  return (
    <View style={[bulk_transfer_styles.emptyContainer, containerStyle]}>
      <App_Text title={message} style={bulk_transfer_styles.beginStyle} />

      <View style={bulk_transfer_styles.buttonContainer}>
        <Global_App_Button
          title={buttonTitle}
          width={'66%'}
          style={bulk_transfer_styles.addPaymentButton}
          titleColor={buttonColor}
          onPress={onPress}
        />
      </View>

      <View style={{ flex: 0.2 }} />
    </View>
  );
};

export default Empty_Bulk_State;
