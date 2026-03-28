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

const App_Text_Input_Bottom_Sheet_Field = ({
  title,
  containerStyle,
  titleStyle,
  placehoder,
  inputStyle,
  canEdit = true,
  keyboardType,
  maxLenght,
  control_name,
  control,
  value,
  handleChangeText,
  pasted = true,
  Icon = Paste_Transfer_Icon,
  loader = false,
  onPress,
}: app_text_input_field_type) => {
  const renderInput = (props: {
    value: string;
    onChange: (val: string) => void;
    onBlur?: () => void;
  }) => (
    <View style={app_test_input_field_styles.input_space}>
      <BottomSheetTextInput
        value={props.value}
        style={[
          app_test_input_field_styles.inputStyle,
          app_test_input_field_styles.inputSizeLarge,
          inputStyle,
        ]}
        onBlur={props.onBlur}
        onChangeText={props.onChange}
        keyboardType={keyboardType}
        // placeholder={!props.value ? placehoder : undefined}
        editable={canEdit}
        // onFocus={() => setShow(true)}
        maxLength={maxLenght}
        placeholderTextColor={
          Platform.OS === 'ios' ? COLORS.greyLigthText : COLORS.greyLigthText
        }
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

export default App_Text_Input_Bottom_Sheet_Field;
