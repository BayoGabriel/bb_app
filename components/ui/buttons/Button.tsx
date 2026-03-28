import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { button_styles } from '@/styles/components_styles/ui_styles/Buton_styles/button_styles';
import { app_button_props } from '@/types/general_types/general_type';
import React from 'react';
import { Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';
import Circular_Loader from '../Circular_Loader';

/**
 * AppButton component is a customizable button component for use in React Native applications.
 * @param fontSize The font size of the button text
 * @param titleColor The color of the button text
 * @param marginTop The margin from the top of the button
 * @param backgroundColor The background color of the button
 * @param width The width of the button
 * @param height The height of the button
 * @param testID The testID for testing purposes
 * @param marginHorizontal The horizontal margin of the button
 * @param onPress The function to be called when the button is pressed
 * @param disable Boolean indicating whether the button is disabled
 * @param title The text displayed on the button
 * @param borderRadius The border radius of the button
 * @param loading Boolean indicating whether the button is in a loading state
 * @param borderColor The color of the button border
 * @param borderWidth The width of the button border
 * @param style Additional styles for the button container
 */

export default function App_Button(props: app_button_props) {
  function getStyle(props: app_button_props): ViewStyle {
    return {
      ...button_styles.button,
      marginTop: props.marginTop || 0,
      backgroundColor: props.backgroundColor || COLORS.Primary,
      width: props.width || '100%',
      height: props.height || 56,
      marginHorizontal: props.marginHorizontal || 0,
      opacity: props.disable ? 0.5 : 1,
      borderWidth: props.borderWidth || 0,
      borderRadius: props.borderRadius || 20,
      borderColor: props.borderColor || 'transparent',
      ...props.style,
    };
  }

  function getTextStyle(props: app_button_props): TextStyle {
    return {
      ...button_styles.text,
      fontSize: props.fontSize || SIZES.medium,
      color: props.titleColor || COLORS.white,
    };
  }

  return (
    <TouchableOpacity
      testID={props?.testID}
      onPress={props?.onPress}
      style={getStyle(props)}
      disabled={props.disable}
    >
      <Text style={getTextStyle(props)}>{props.title}</Text>

      {props.loading ? (
        <>
          <Circular_Loader size={13} />
        </>
      ) : null}
    </TouchableOpacity>
  );
}
