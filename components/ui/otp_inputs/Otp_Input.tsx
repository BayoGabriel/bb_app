import { otp_fields_style } from "@/styles/components_styles/ui_styles/otp_field_styles";
import { otp_input_props } from "@/types/components_types/ui_types";
import React from "react";
import { Controller } from "react-hook-form";
import { TextInput } from "react-native";
import { CodeField, Cursor } from "react-native-confirmation-code-field";

const Otp_Input: React.FC<otp_input_props> = ({
  control_name,
  secureTextEntry,
  number = 6,
  control,
}) => {
  return (
    <Controller
      name={control_name}
      control={control}
      rules={{
        required: "OTP is required",
        minLength: {
          value: number,
          message: "OTP must be 6 digits",
        },
      }}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        // <View style={Otp_Fields_Style.otpContainerWithDash}>
        <>
          <CodeField
            value={value}
            onChangeText={onChange}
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
        </>
        // </View>
      )}
    />
  );
};

export default Otp_Input;
