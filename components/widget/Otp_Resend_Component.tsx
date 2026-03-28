import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style';
import { otp_resend_adv_component_props } from '@/types/components_types/widget_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import Resend_Code_Widget from '../shared/Resend_Code_Widget';
import Otp_Input from '../ui/otp_inputs/Otp_Input';

const Otp_Resend_Component = ({
  control,
  seconds,
  onResend,
  isRunning,
  voice_call,
  email,
  loaderState,
  onOpenOptions,
}: otp_resend_adv_component_props) => {
  return (
    <View style={{ gap: 20 }}>
      <View style={OTP_Screen_Style.otpContainer}>
        <Otp_Input
          control_name="otp"
          control={control}
          secureTextEntry={true}
          type="otp"
        />
      </View>

      <Resend_Code_Widget
        seconds={seconds}
        isRunning={isRunning}
        voiceCall={voice_call}
        onResend={() => onResend('email', '', email)}
        loadResend={loaderState}
        onOpenOptions={onOpenOptions}
      />
    </View>
  );
};

export default memo(Otp_Resend_Component);
