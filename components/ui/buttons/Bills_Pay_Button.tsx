import Animation from '@/components/widget/Animation';
import global_styles from '@/styles/general_styles/global_style';
import { reusable_button_with_animation_props } from '@/types/components_types/ui_types';
import React from 'react';
import { View } from 'react-native';
import App_Button from './Button';

const Bills_Pay_Button: React.FC<reusable_button_with_animation_props> = ({
  buttonTitle,
  transaction_indicator,
  handlePress,
  animationStyle,
  buttonStyle,
  amount,
}) => {
  return (
    <Animation
      style={animationStyle}
      Component={
        <View style={global_styles.width}>
          <App_Button
            title={buttonTitle}
            disable={transaction_indicator === true || Number(amount) <= 0}
            loading={transaction_indicator === true}
            onPress={handlePress}
            style={buttonStyle}
          />
        </View>
      }
    />
  );
};

export default Bills_Pay_Button;
