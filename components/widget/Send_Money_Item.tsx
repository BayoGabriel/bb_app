import React from 'react';
import { TouchableOpacity, View, Image } from 'react-native';
import App_Text from '../ui/Text';
import { send_money_itme_props } from '@/types/components_types/widget_type';
import { send_money_item_styles } from '@/styles/dashboard_styles/send_money_item_styles';
import { Right_Arrow } from '@/assets';

const Send_Money_Item: React.FC<send_money_itme_props> = ({
  icon,
  title,
  tag,
  onPress,
  image = false,
  style,
  menuLeftContainer,
  leadingStyle,
  trailingIcon,
  trailingStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onPress();
      }}
      style={[send_money_item_styles.hspace, style]}
    >
      <View style={[send_money_item_styles.menuLeftContainer, menuLeftContainer]}>
        <View style={send_money_item_styles.leadingIconContainer}>
          {image ? <Image
            source={icon}
            style={[send_money_item_styles.leadingIcon, leadingStyle]}
          />: 
          <View style={[send_money_item_styles.leadingIcon, leadingStyle]}>
            {icon}
          </View>
        }
        </View>
        <View style={{ gap: 5 }}>
          <App_Text title={title} style={send_money_item_styles.menuTitle} />
          {tag && (
            <App_Text title={tag} style={send_money_item_styles.menuSubtitle} />
          )}
        </View>
      </View>

      {!trailingIcon && (
        <View style={[send_money_item_styles.trailingIcon, trailingStyle]}>
            <Right_Arrow/>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Send_Money_Item;
