import { app_input_text_styles } from '@/styles/components_styles/ui_styles/app_input_text_styles';
import { app_input_text_type } from '@/types/components_types/ui_types';
import React, { useRef, useState } from 'react';
import { Controller } from 'react-hook-form';
import { Pressable, Text, TextInput } from 'react-native';

const App_Input_Text = ({
  title,
  containerStyle,
  titleStyle,
  placehoder,
  inputStyle,
  canEdit = true,
  keyboardType,
  control,
  name,
  maxLength,
}: app_input_text_type) => {
  const inputRef = useRef(null);

  const [show, setShow] = useState(false);

  const handleButtonClick = () => {
    // Focus on the TextInput when the button is clicked
    if (inputRef.current) {
      // inputRef.current.focus()

      setShow(true);
    }
  };

  return (
    <Pressable
      onPress={() => {
        handleButtonClick();
        // inputRef.current.focus()
      }}
      style={[app_input_text_styles.secondRow, containerStyle]}
    >
      {show && (
        <Text style={[app_input_text_styles.secondRowTitle, titleStyle]}>
          {title}
        </Text>
      )}

      <Controller
        name={name} // Adjust this field name to match your form schema
        control={control}
        // disabled
        defaultValue=""
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            ref={inputRef}
            value={value}
            style={[
              app_input_text_styles.inputStyle,
              !show
                ? app_input_text_styles.inputsizeSmall
                : app_input_text_styles.inputSizeLarge,
              inputStyle,
            ]}
            onChangeText={onChange}
            onBlur={onBlur}
            maxLength={maxLength}
            keyboardType={keyboardType}
            placeholder={!show ? placehoder : ''}
            editable={canEdit}
            onFocus={() => setShow(true)}
          />
        )}
      />
    </Pressable>
  );
};

export default App_Input_Text;
