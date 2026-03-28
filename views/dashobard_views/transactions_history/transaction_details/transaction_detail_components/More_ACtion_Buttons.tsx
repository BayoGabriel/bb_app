import { Arrow_Reload_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import { more_action_btn_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_view_styles';
import { more_action_buttons_props } from '@/types/dashboard_types/transaction_view_types';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

const More_ACtion_Buttons = ({
  on_refund,
  openRefundModal,
}: more_action_buttons_props) => {
  return (
    <View style={more_action_btn_styles.container}>
      <App_Text title="More Actions" style={more_action_btn_styles.title} />
      <View
        style={[
          more_action_btn_styles.btn,
          { justifyContent: 'space-between' },
        ]}
      >
        <TouchableOpacity
          onPress={openRefundModal}
          style={more_action_btn_styles.btn}
        >
          <View style={more_action_btn_styles.btnIcon}>
            <Arrow_Reload_Icon />
          </View>
          <App_Text
            title="Refund Customer"
            style={more_action_btn_styles.btnText}
          />
        </TouchableOpacity>
        {/* <Pressable style={more_action_btn_styles.btn}>
          <View style={more_action_btn_styles.btnIcon}>
            <ClockIcon />
          </View>
          <App_Text
            title="View Records"
            style={more_action_btn_styles.btnText}
          />
        </Pressable> */}
      </View>
    </View>
  );
};

export default More_ACtion_Buttons;
