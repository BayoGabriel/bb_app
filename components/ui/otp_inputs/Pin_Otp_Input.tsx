import { otp_fields_style } from '@/styles/components_styles/ui_styles/otp_field_styles';
import { otp_input_props } from '@/types/components_types/ui_types';
import React from 'react';
import { View } from 'react-native';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';

const Pin_Otp_Input: React.FC<otp_input_props> = ({
  secureTextEntry = false,
  number = 6,
  code,
  styles,
  setCode,
}) => {
  return (
    <View style={[otp_fields_style.pinStyleContainer, styles]}>
      <CodeField
        value={code}
        onChangeText={(text: any) => setCode?.(text)}
        cellCount={6}
        rootStyle={otp_fields_style.optContainetSpace}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        textInputStyle={otp_fields_style.optContainetSpaceTextOnly}
        secureTextEntry={true}
        renderCell={({ index, symbol, isFocused }) => {
          const isFilled = Boolean(symbol);

          return (
            <View
              key={index}
              style={[
                otp_fields_style.pinStyle,
                isFilled && otp_fields_style.pinStyle,
              ]}
            >
              {symbol ? (
                <View style={otp_fields_style.pinSymbolStyle} />
              ) : isFocused ? (
                <Cursor />
              ) : null}
            </View>
          );
        }}
      />
      <View style={otp_fields_style.pinhideContainer} />
    </View>
  );
};

export default Pin_Otp_Input;
