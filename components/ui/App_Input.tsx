import { Nigeria_Flag } from '@/assets';
import { app_input_styles } from '@/styles/components_styles/ui_styles/app_input_styles';
import { app_input_interface } from '@/types/components_types/shared_types';
import { memo } from 'react';
import { Controller } from 'react-hook-form';
import { Image, Text, TextInput, View } from 'react-native';

const App_Input = ({
  label,
  control_name,
  placeholder,
  secureTextField,
  disabled,
  control,
  leadingIcon,
  marginTop,
  marginBottom,
  checkForSignUp,
  function_id,
  icon,
}: app_input_interface) => {
  return (
    // Container for the ConvertInput component
    <View
      style={{
        ...app_input_styles.inputContainerStyle,
        marginTop: marginTop || 0,
        marginBottom: marginBottom || 0,
      }}
    >
      {checkForSignUp ? (
        <View style={app_input_styles.leftContainer}>
          <View />
          <View style={app_input_styles.leftIconState}>
            {function_id ? (
              <Nigeria_Flag />
            ) : (
              <Image source={icon} style={app_input_styles.phoneStyle} />
            )}

            <Text style={app_input_styles.leftIconStateText}>+234</Text>
          </View>
          <View style={app_input_styles.verticalStyle} />
        </View>
      ) : (
        <View style={app_input_styles.leftContainer}>
          <View />
          <Image source={leadingIcon} style={app_input_styles.phoneStyle} />
          <View style={app_input_styles.verticalStyle} />
        </View>
      )}

      {/* Input field */}
      <View
        style={[
          app_input_styles.rightContainer,
          { width: `${checkForSignUp ? '70%' : '80%'}` },
        ]}
      >
        {label ? <Text>{label}</Text> : null}

        <Controller
          name={control_name} // Adjust this field name to match your form schema
          control={control}
          // disabled
          defaultValue=""
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              value={value}
              onBlur={onBlur} // Optional: Trigger validation on blur
              onChangeText={onChange}
              style={app_input_styles.inputStyle}
              autoCapitalize="none"
              autoCorrect={false}
              secureTextEntry={secureTextField} // Change this if needed
              placeholder={placeholder}
              keyboardType="decimal-pad"
              placeholderTextColor="#ede9e9"
              editable={!disabled}
              maxLength={11}
            />
          )}
        />
      </View>
    </View>
  );
};

export default memo(App_Input);
