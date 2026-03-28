import { SPINNER, SPINNER_ANDROID } from '@/assets';
import { COLORS } from '@/constants/Colors';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  Image,
  Platform,
  DimensionValue,
} from 'react-native';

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
type AppButtonProps = {
  fontSize?: number;
  titleColor?: string;
  marginTop?: number;
  backgroundColor?: string;
  width?: DimensionValue;
  height?: number;
  testID?: string;
  marginHorizontal?: number;
  onPress?: () => void;
  disable?: boolean;
  title?: any;
  borderRadius?: number;
  loading?: boolean;
  borderColor?: string;
  borderWidth?: number;
  style?: ViewStyle | any;
};

export default function Global_App_Button(props: AppButtonProps) {
  function getStyle(props: AppButtonProps): ViewStyle {
    return {
      ...styles.button,
      marginTop: props.marginTop || 0,
      backgroundColor: props.disable
        ? COLORS.inputColor
        : props.backgroundColor || COLORS.Primary,
      width: props.width || '100%',
      height: props.height || 56,
      marginHorizontal: props.marginHorizontal || 0,
      // opacity: props.disable ? 0.06 : 1,
      borderWidth: props.borderWidth || 0,
      borderRadius: props.borderRadius || 20,
      borderColor: props.borderColor || 'transparent',
      ...props.style,
    };
  }

  function getTextStyle(props: AppButtonProps): TextStyle {
    return {
      ...styles.text,
      fontSize: props.fontSize || 16,
      color: props.disable
        ? COLORS.buttonMoreFaintTextColor
        : props.titleColor || COLORS.white,
    };
  }

  return (
    <TouchableOpacity
      testID={props.testID}
      onPress={props.onPress}
      style={getStyle(props)}
      disabled={props.disable}
    >
      <Text style={getTextStyle(props)}>{props.title}</Text>

      {props.loading ? (
        <Image
          source={
            Platform.OS === 'android'
              ? SPINNER_ANDROID
              : SPINNER
          }
          style={{ width: 30, height: 30 }}
        />
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    borderRadius: 10,
    textAlign: 'center',
  },
  text: {
    color: COLORS.white,
    textAlign: 'center',
    fontWeight: '600',
  },
});
