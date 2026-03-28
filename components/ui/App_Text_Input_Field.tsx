import { Paste_Transfer_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { app_test_input_field_styles } from '@/styles/components_styles/ui_styles/app_test_input_field_styles';
import { app_text_input_field_type } from '@/types/components_types/ui_types';
import React, { useRef, useState } from 'react';
import { Controller } from 'react-hook-form';
import {
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const App_Text_Input_Field = ({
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
  onPress,
  Icon = Paste_Transfer_Icon,
}: app_text_input_field_type) => {
  const inputRef = useRef<TextInput>(null);
  const [show, setShow] = useState(false);

  const renderInput = (props: {
    value: string;
    onChange: (val: string) => void;
    onBlur?: () => void;
  }) => (
    <View style={app_test_input_field_styles.input_space}>
      <TextInput
        ref={inputRef}
        value={props.value}
        style={[
          app_test_input_field_styles.inputStyle,
          !show
            ? app_test_input_field_styles.inputsizeSmall
            : app_test_input_field_styles.inputSizeLarge,
          inputStyle,
        ]}
        onBlur={props.onBlur}
        onChangeText={props.onChange}
        keyboardType={keyboardType}
        placeholder={!props.value && !show ? placehoder : undefined}
        editable={canEdit}
        onFocus={() => setShow(true)}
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
    <Pressable
      onPress={() => inputRef.current?.focus()}
      style={[app_test_input_field_styles.secondRow, containerStyle]}
    >
      {(show || value) && (
        <Text style={[app_test_input_field_styles.secondRowTitle, titleStyle]}>
          {title}
        </Text>
      )}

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

export default App_Text_Input_Field;
