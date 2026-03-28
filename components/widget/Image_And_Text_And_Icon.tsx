import { Right_Arrow } from '@/assets';
import { image_and_text_and_icon_styles } from '@/styles/components_styles/widget_styles/image_and_test_and_icon_styles';
import { image_And_text_and_icon_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Image_And_Text_And_Icon = ({
  name,
  index,
  Icon,
  onPress,
  icon = false,
}: image_And_text_and_icon_props) => {
  return (
    <TouchableOpacity
      style={
        name !== 'Buy Power'
          ? image_and_text_and_icon_styles.rowContainer
          : image_and_text_and_icon_styles.rowContainerDeactiveBorder
      }
      key={index}
      onPress={onPress}
    >
      <View style={image_and_text_and_icon_styles.rowSpace}>
        {/* <Cirlce /> */}

        <View style={image_and_text_and_icon_styles.styleIconStyle}>
          {icon ? Icon : <Icon />}
        </View>

        <Text style={image_and_text_and_icon_styles.beneficiaryTitleStyles}>
          {name}
        </Text>
      </View>

      <View style={{ width: 26, height: 21 }}>
        <Right_Arrow />
      </View>
    </TouchableOpacity>
  );
};

export default Image_And_Text_And_Icon;
