import { COLORS } from '@/constants/Colors';
import { custom_model_selector_styles } from '@/styles/components_styles/ui_styles/custom_model_selector_style';
import { list_menu_type } from '@/types/components_types/ui_types';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from './Text';

export default function Custom_Modal_Selector({
  rightStyle,
  style,
  onPress,
  title,
  topLabel,
  menuTitleColor,
}: list_menu_type) {
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        style={[custom_model_selector_styles.hspace, style]}
      >
        <View style={[custom_model_selector_styles.menuLeftContainer]}>
          {/* <Image
              source={leadingIcon}
              style={[styles.leadingIcon, leadingStyle]}
            /> */}
          <View style={{ gap: 5 }}>
            <App_Text
              title={topLabel}
              style={[custom_model_selector_styles.menuSubtitle]}
            />

            <App_Text
              title={title}
              style={[custom_model_selector_styles.menuTitle, menuTitleColor]}
            />
          </View>
        </View>

        <>
          <Ionicons
            name="caret-down"
            size={20}
            // style={select_bank_styles.dropIconStyle}
            color={COLORS.primaryBlack}
          />
        </>
      </TouchableOpacity>
    </>
  );
}
