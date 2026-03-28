import { Circl_Down_Arrow } from '@/assets';
import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { icon_main_button_props } from '@/types/components_types/ui_types';
import React, { memo } from 'react';
import { TouchableOpacity } from 'react-native';
import App_Text from '../Text';

const Icon_Button: React.FC<icon_main_button_props> = ({
  title,
  onPress,
  buttonStyle,
  textStyle,
  iconStyle,
  disabled = false,
  icon = true,
}) => {
  return (
    <TouchableOpacity
      style={[
        account_details_styles.LoginPinContainerViewInnerViewButton,
        buttonStyle,
        { opacity: disabled ? 0.5 : 1 },
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <App_Text
        title={title}
        style={[
          account_details_styles.LoginPinContainerViewInnerViewButtonText,
          textStyle,
        ]}
      />

      {icon && <Circl_Down_Arrow />}
    </TouchableOpacity>
  );
};

export default memo(Icon_Button);
