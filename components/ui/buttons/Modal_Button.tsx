import { DEFAULT_SPINNER } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { button_modal_styles } from '@/styles/components_styles/ui_styles/Buton_styles/button_modal_styles';
import { app_button_props } from '@/types/components_types/button_types';
import { TouchableOpacity } from '@gorhom/bottom-sheet';
import React from 'react';
import { Image, Platform, Text, TextStyle, ViewStyle } from 'react-native';

export default function App_Modal_Button(props: app_button_props) {
  function getStyle(props: app_button_props): ViewStyle {
    return {
      ...button_modal_styles.button,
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
      ...button_modal_styles.text,
      fontSize: props.fontSize || SIZES.medium,
      color: props.titleColor || COLORS.white,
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
            props.indicator
              ? DEFAULT_SPINNER
              : Platform.OS === 'android'
              ? DEFAULT_SPINNER
              : DEFAULT_SPINNER
          }
          style={
            props.indicator
              ? { width: 18, height: 18 }
              : { width: 18, height: 18 }
          }
        />
      ) : null}
    </TouchableOpacity>
  );
}
