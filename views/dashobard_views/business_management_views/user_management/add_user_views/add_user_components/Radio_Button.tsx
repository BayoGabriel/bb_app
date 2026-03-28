import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export interface radio_button_type {
  title: string;
  description: string;
  selected?: boolean;
  onPress?: () => void;
}

const Radio_Button = ({
  title,
  description,
  selected,
  onPress,
}: radio_button_type) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={radio_button_style.container}
      activeOpacity={0.8}
    >
      <View style={radio_button_style.radioOuter}>
        {selected && <View style={radio_button_style.radioInner} />}
      </View>

      <Text_And_Loading_Text
        firstText={title}
        secondText={description}
        firstTextStyle={radio_button_style.firstText}
        secondTextStyle={radio_button_style.secondText}
        containerStyle={radio_button_style?.containerStyle}
      />
    </TouchableOpacity>
  );
};

export default Radio_Button;

const radio_button_style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },

  radioOuter: {
    height: SIZES.large,
    width: SIZES.large,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.primaryBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primaryBlack,
  },

  firstText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },

  secondText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.steelBlue,
  },

  containerStyle: { width: '92%' },
});
