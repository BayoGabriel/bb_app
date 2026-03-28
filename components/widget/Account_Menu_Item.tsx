import { Right_Arrow } from '@/assets';
import { account_modal_styles } from '@/styles/components_styles/modal_styles/account_modal_styles';
import { account_menu_item_props } from '@/types/components_types/widget_type';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Account_Menu_Item: React.FC<account_menu_item_props> = ({
  Icon,
  press,
  title,
  tag,
  balance,
  onPress,
  style,
  menuLeftContainer,
  leadingStyle,
  TrailingIcon,
  trailingIcon,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        press();
        onPress();
      }}
      style={[account_modal_styles.hspace, style]}
    >
      <View style={[account_modal_styles.menuLeftContainer, menuLeftContainer]}>
        <View style={account_modal_styles.leadingIconContainer}>
          <Icon />
        </View>
        <View style={{ gap: 5 }}>
          <App_Text title={title} style={account_modal_styles.menuTitle} />
          {tag && (
            <App_Text title={tag} style={account_modal_styles.menuSubtitle} />
          )}
        </View>
      </View>
      {balance && (
        <App_Text title={balance} style={account_modal_styles.menuSubtitle} />
      )}

      {!trailingIcon && (
        <>
          <TrailingIcon /> ||
          <View style={{ width: 26, height: 21 }}>
            <Right_Arrow />
          </View>
        </>
      )}
    </TouchableOpacity>
  );
};

export default Account_Menu_Item;
