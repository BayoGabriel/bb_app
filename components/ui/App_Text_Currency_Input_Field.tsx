import { Paste_Transfer_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { app_test_input_field_styles } from '@/styles/components_styles/ui_styles/app_test_input_field_styles';
import { app_text_input_field_type } from '@/types/components_types/ui_types';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import React from 'react';
import { Controller } from 'react-hook-form';
import {
  Platform,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NumericFormat } from 'react-number-format';

const App_Text_Currency_Input_Field = ({
  title,
  containerStyle,
  titleStyle,
  placehoder,
  inputStyle,
  canEdit = true,
  keyboardType,
  control_name,
  control,
  value,
  handleChangeText,
  pasted = false,
  Icon = Paste_Transfer_Icon,
  onPress,
}: app_text_input_field_type) => {
  const renderInput = (props: {
    value: string;
    onChange: (val: string) => void;
    onBlur?: () => void;
  }) => (
    <View style={app_test_input_field_styles.input_space}>
      <NumericFormat
        value={props.value}
        displayType={'text'}
        decimalScale={2}
        thousandSeparator={true}
        renderText={(values) => (
          <BottomSheetTextInput
            value={values}
            style={[
              app_test_input_field_styles.inputStyle,
              app_test_input_field_styles.inputSizeLarge,
              inputStyle,
            ]}
            onBlur={props.onBlur}
            onChangeText={(text) => props.onChange(text?.split(',').join(''))}
            keyboardType={keyboardType}
            placeholder={placehoder}
            editable={canEdit}
            placeholderTextColor={
              Platform.OS === 'ios'
                ? COLORS.greyLigthText
                : COLORS.greyLigthText
            }
          />
        )}
      />

      {pasted && (
        <TouchableOpacity
          onPress={onPress}
          style={app_test_input_field_styles.input_space_button}
        >
          <View style={{ width: 24, height: 24 }}>
            <Icon />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <Pressable style={[app_test_input_field_styles.secondRow, containerStyle]}>
      <Text style={[app_test_input_field_styles.secondRowTitle, titleStyle]}>
        {title}
      </Text>

      {control && control_name ? (
        <Controller
          name={control_name}
          control={control}
          defaultValue=""
          render={({ field: { onChange, onBlur, value } }) =>
            renderInput({ value, onChange, onBlur })
          }
        />
      ) : (
        renderInput({
          value: value ?? '',
          onChange: handleChangeText ?? (() => {}),
        })
      )}
    </Pressable>
  );
};

export default App_Text_Currency_Input_Field;
