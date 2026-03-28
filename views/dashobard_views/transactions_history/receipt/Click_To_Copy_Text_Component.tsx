import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { click_to_copy_text_component_type } from '@/types/components_types/ui_types';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

const Click_To_Copy_Text_Component = ({
  title,
  subtitle,
  onPress,
  txIdWrapperTitle,
  txIdWrapperContent,
  txIdWrapperContentTitle,
  txIdWrapperContentIconBody,
  txIdWrapperContentIcon,
  txIdWrapperStyle,
}: click_to_copy_text_component_type) => {
  return (
    <View style={[styles.txIdWrapper, txIdWrapperStyle]}>
      <App_Text
        title={title}
        style={[styles.txIdWrapperTitle, txIdWrapperTitle]}
      />

      <View style={[styles.txIdWrapperContent, txIdWrapperContent]}>
        <App_Text
          title={subtitle}
          style={[styles.txIdWrapperContentTitle, txIdWrapperContentTitle]}
        />

        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.txIdWrapperContentIconBody,
            txIdWrapperContentIconBody,
          ]}
        >
          <Image
            // source={IMAGES.copyIcon}
            style={[styles.txIdWrapperContentIcon, txIdWrapperContentIcon]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Click_To_Copy_Text_Component;

const styles = ScaledSheet.create({
  txIdWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: '10@s',
  },

  txIdWrapperTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },

  txIdWrapperContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '2@s',
  },

  txIdWrapperContentTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  txIdWrapperContentIconBody: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 3,
  },

  txIdWrapperContentIcon: {
    width: 18,
    height: 18,
  },
});
