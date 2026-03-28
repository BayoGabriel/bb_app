import { otp_fields_style } from '@/styles/components_styles/ui_styles/otp_field_styles';
import { otp_input_props } from '@/types/components_types/ui_types';
import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { View } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';

const Pin_Sub_Otp_Input: React.FC<otp_input_props> = ({
  control_name,
  number = 6,
  control,
}) => {
  return (
    <Controller
      name={control_name}
      control={control}
      rules={{
        required: 'OTP is required',
        minLength: {
          value: number,
          message: 'OTP must be 6 digits',
        },
      }}
      render={({ field: { onChange }, fieldState: { error } }) => {
        const [otpValue, setOtpValue] = useState('');

        return (
          // <View style={otp_fields_style.pinStyleContainer}>
          <>
            <OtpInput
              numberOfDigits={number}
              focusColor="green"
              focusStickBlinkingDuration={500}
              blurOnFilled={true}
              disabled={false}
              type="numeric"
              onTextChange={(text) => {
                setOtpValue(text);
                onChange(text);
              }}
              onFilled={(text) => console.log(`OTP is ${text}`)}
              hideStick={true}
              textInputProps={{
                accessibilityRole: 'text',
                accessibilityLabel: 'OTP digit',
                allowFontScaling: false,
              }}
              secureTextEntry={false}
              theme={{
                containerStyle: otp_fields_style.container as never,
                pinCodeContainerStyle:
                  otp_fields_style.pinCodeContainer as never,
                pinCodeTextStyle: otp_fields_style.pinCodeText as never,
                // focusStickStyle: styles.focusStick,
                // focusedPinCodeContainerStyle: styles.activePinCodeContainer,
              }}
            />
            <View style={otp_fields_style.pinhideContainer} />
            {/* </View> */}
          </>
        );
      }}
    />
  );
};

export default Pin_Sub_Otp_Input;
