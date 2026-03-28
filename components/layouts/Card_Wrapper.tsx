import { card_wrapper_styles } from '@/styles/components_styles/layout_styles/card_wrapper_styles';
import { managable_card_type } from '@/types/components_types/layout_types';
import React, { memo } from 'react';
import { Image, Platform, useWindowDimensions, View } from 'react-native';

const Card_Wrapper = ({
  container,
  image,
  children,
  contentStyle,
  imageAlign,
}: managable_card_type) => {
  const { height } = useWindowDimensions();

  return (
    <View
      style={[
        card_wrapper_styles.container,
        {
          height:
            height <= 667
              ? Platform.OS === 'android'
                ? 180
                : 210
              : Platform.OS === 'android'
              ? 210
              : 240,
        },
        container,
      ]}
    >
      {image && (
        <Image
          source={image}
          style={[card_wrapper_styles.bodyBGContent, imageAlign]}
        />
      )}
      <View style={[card_wrapper_styles.bodyBackground, contentStyle]}>
        {children}
      </View>
    </View>
  );
};

export default memo(Card_Wrapper);
