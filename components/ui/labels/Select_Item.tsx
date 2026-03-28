import { Black_Down_Arrow } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { select_bank_styles } from '@/styles/components_styles/ui_styles/select_comp_styles';
import { select_item_interface } from '@/types/components_types/ui_types';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function Select_Item({
  label,
  value,
  error,
  disabled,
  clearError,
  setShowModal,
  inputStyle,
  onSelect,
  placeholder = 'Select Bank',
  hiddleForwardIcon,
  selectContainerStyle,
  child,
  logo,
  image_type = false,
  Icon,
}: select_item_interface) {
  return (
    <TouchableOpacity onPress={setShowModal}>
      {label && <Text style={[select_bank_styles.usernameStyle]}>{label}</Text>}
      <View
        style={
          error
            ? {
                // ...select_bank_styles.inputContainerStyle,
                borderColor: COLORS.error,
              }
            : select_bank_styles.inputContainerStyle
        }
      >
        <View style={select_bank_styles.selectionStylContainer}>
          <View style={select_bank_styles.textIconContainer}>
            {image_type ? (
              Icon
            ) : (
              <Image source={logo} style={select_bank_styles.bankIconStyle} />
            )}

            {child}
            <Text style={select_bank_styles.textLabelStyle} numberOfLines={1}>
              {value !== undefined || value === null
                ? value?.length > 20
                  ? `${value?.slice(0, 32)}...`
                  : value
                : placeholder}
            </Text>
          </View>

          {!hiddleForwardIcon && (
            // <Image
            //   source={IMAGES.downArrowIcon}
            //
            // />
            <View style={select_bank_styles.icon_normal_style}>
              <Black_Down_Arrow />
            </View>
          )}
        </View>
      </View>
      {error && (
        <Text style={select_bank_styles.errorStyle}>{error || null}</Text>
      )}
    </TouchableOpacity>
  );
}
