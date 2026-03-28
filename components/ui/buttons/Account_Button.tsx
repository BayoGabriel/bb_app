import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { account_button_props } from '@/types/components_types/button_types';
import React, { memo } from 'react';
import { Pressable } from 'react-native';
import App_Text from '../Text';

const Account_Button: React.FC<account_button_props> = ({
  title,
  onPress,
  buttonStyle,
  textStyle,
}) => {
  return (
    <Pressable
      style={[account_details_styles.AccountViewInnerViewButton, buttonStyle]}
      onPress={onPress}
    >
      <App_Text
        title={title}
        style={[account_details_styles.AccountViewButtonText, textStyle]}
      />
    </Pressable>
  );
};

export default memo(Account_Button);
