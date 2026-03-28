import Animation from '@/components/widget/Animation';
import { aligned_buttom_button_type } from '@/types/components_types/ui_types';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import App_Button from './Button';

/***
    ProfileButtonBottom component represents a bottom-positioned button commonly used
    in profile screens for actions like upgrading or navigating to another screen.
    - onPress: A callback function triggered when the button is pressed.
    - title: The text displayed on the button.
  */

const Aligned_Buttom_Button: React.FC<aligned_buttom_button_type> = ({
  onPress,
  title,
  disable = false,
  buttonLoading = false,
  backgroundColor,
  buttonWrapperStyle,
}) => {
  return (
    <View style={[styles.buttonWrapper, buttonWrapperStyle]}>
      <Animation
        Component={
          <App_Button
            disable={disable}
            title={title}
            onPress={onPress}
            loading={buttonLoading}
            backgroundColor={backgroundColor}
          />
        }
      />
    </View>
  );
};

export default Aligned_Buttom_Button;

// Styles for the ProfileButtonBottom component
const styles = StyleSheet.create({
  buttonWrapper: {
    position: 'absolute',
    bottom: Platform.OS === 'android' ? '1%' : '4%', // Positioned at the bottom of the screen
    width: '100%', // Full width
  },
});
