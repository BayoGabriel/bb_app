import App_Button from '@/components/ui/buttons/Button';
import { COLORS } from '@/constants/Colors';
import { action_buttons_styles } from '@/styles/dashboard_styles/payment_collection_styles/action_button_styles';
import { action_button_types } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';

const Add_User_Action_Buttons = ({
  status,
  onRegenerate,
  onCancelOrDone,
  disable_cancel,
  disable_send,
}: action_button_types) => {
  return (
    <View style={action_buttons_styles.row}>
      <View style={{ width: '48%' }}>
        <App_Button
          style={[
            action_buttons_styles.button,
            { backgroundColor: COLORS.buttonFaintBGColor },
          ]}
          titleColor={COLORS.greyBlue}
          title="Cancel"
          disable={disable_cancel}
          backgroundColor={COLORS.buttonFaintBGColor}
          onPress={onCancelOrDone}
        />
      </View>
      <View style={{ width: '48%' }}>
        <App_Button
          style={[
            action_buttons_styles.button,
            { backgroundColor: COLORS.primaryBlack },
          ]}
          title="Send Invite"
          disable={disable_send}
          onPress={onRegenerate}
          titleColor={COLORS.white}
        />
      </View>
    </View>
  );
};

export default Add_User_Action_Buttons;
