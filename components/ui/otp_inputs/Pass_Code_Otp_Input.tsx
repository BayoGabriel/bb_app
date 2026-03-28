import { otp_fields_style } from "@/styles/components_styles/ui_styles/otp_field_styles";
import { otp_input_props } from "@/types/components_types/ui_types";
import React, { Fragment } from "react";
import { TextInput } from "react-native";
import { CodeField, Cursor } from "react-native-confirmation-code-field";

const Pass_Code_Otp_Input: React.FC<otp_input_props> = ({
  secureTextEntry,
  number = 6,
  code,
  setCode,
}) => {
  return (
    <Fragment>
      <CodeField
        value={code}
        onChangeText={(text: any) => setCode?.(text)}
        cellCount={number}
        rootStyle={otp_fields_style.optContainetSpace}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        textInputStyle={otp_fields_style.optContainetSpaceTextOnly}
        renderCell={({ index, symbol, isFocused }) => {
          const isFilled = Boolean(symbol);

          return (
            <TextInput
              key={index}
              style={[
                otp_fields_style.underlineStyleBase,
                isFilled && otp_fields_style.underlineStyleFilledBase,
              ]}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </TextInput>
          );
        }}
      />
    </Fragment>
  );
};

export default Pass_Code_Otp_Input;
