import App_Button from '@/components/ui/buttons/Button';
import { COLORS } from '@/constants/Colors';
import { action_buttons_styles } from '@/styles/dashboard_styles/payment_collection_styles/action_button_styles';
import React from 'react';
import { View } from 'react-native';

const Action_Buttons = ({
  isRunning,
  status,
  onRegenerate,
  onCancelOrDone,
  onDone,
}: {
  isRunning: any;
  status: string;
  onRegenerate?: () => void;
  onCancelOrDone?: () => void;
  onDone?: () => void;
}) => {
  if (status === 'cancelled' || status === 'failed') {
    return (
      <View style={action_buttons_styles.row}>
        {/* <View style={{ width: '48%' }}>
          <App_Button
            style={[
              action_buttons_styles.button,
              { backgroundColor: COLORS.buttonFaintBGColor },
            ]}
            titleColor={COLORS.greyBlue}
            title="Cancel"
            backgroundColor={COLORS.buttonFaintBGColor}
            onPress={onCancelOrDone}
          />
        </View> */}
        <View style={{ width: '100%' }}>
          <App_Button
            style={[
              action_buttons_styles.button,
              { backgroundColor: COLORS.primaryBlack },
            ]}
            title="Regenerate Code"
            onPress={onRegenerate}
            titleColor={COLORS.white}
          />
        </View>
      </View>
    );
  }

  if (status === 'completed' || status === 'pending') {
    return (
      <View style={action_buttons_styles.singleRow}>
        <App_Button
          style={[
            action_buttons_styles.fullButton,
            { backgroundColor: COLORS.buttonFaintBGColor },
          ]}
          title={status === 'pending' ? 'Cancel' : 'Done'}
          titleColor={COLORS.greyBlue}
          backgroundColor={COLORS.buttonFaintBGColor}
          onPress={status === 'pending' ? onCancelOrDone : onDone}
        />
      </View>
    );
  }

  return null;
};

export default Action_Buttons;
