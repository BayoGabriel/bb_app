// components/common/IconTextBlock.tsx

import { SIZES } from '@/constants/font_size';
import { icon_text_block_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Platform, View } from 'react-native';
import App_Text from '../ui/Text';

const Icon_Text_Block: React.FC<icon_text_block_props> = ({
  Image,
  title = 'Invalid Input Code',
  message = 'Oops! Looks like the OTP code is invalid. Please double-check and try again.',
  containerStyle,
  iconStyle,
  titleStyle,
  messageStyle,
}) => {
  const titleFontSize = message
    ? Platform.OS === 'android'
      ? SIZES.large
      : SIZES.xmedium
    : Platform.OS === 'android'
    ? SIZES.medium
    : SIZES.miniSmall;

  return (
    <View style={containerStyle}>
      {/* <Image source={image} style={iconStyle} /> */}
      <View style={iconStyle}>
        <Image />
      </View>

      {title && (
        <App_Text
          title={title}
          style={[
            titleStyle,
            {
              fontSize: titleFontSize,
            },
          ]}
        />
      )}

      {message && <App_Text title={message} style={messageStyle} />}
    </View>
  );
};

export default Icon_Text_Block;
