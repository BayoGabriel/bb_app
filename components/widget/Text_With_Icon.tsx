import { text_with_props } from '@/types/components_types/widget_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';

const Text_With_Icon: React.FC<text_with_props> = ({
  text,
  containerStyle,
  textStyle,
  Icon,
}) => {
  return (
    <View style={containerStyle}>
      <App_Text title={text} style={textStyle} />
      {Icon}
    </View>
  );
};

export default memo(Text_With_Icon);
