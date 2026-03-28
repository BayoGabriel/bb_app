import { circle_button_styles } from '@/styles/components_styles/widget_styles/circle_button_styles';
import { icon_button_props } from '@/types/general_types/general_type';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

/**
 * CircleButton component represents a circular button with an optional badge.
 */
const Text_And_Icon_Circle_Button = (props: icon_button_props) => {
  const Props_Icon = props.icon;

  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[
        circle_button_styles.innerContainerStyle,
        props.innerContainerStyle,
      ]}
    >
      <View style={circle_button_styles.button}>
        {props?.textImage ? (
          <View style={{ width: moderateScale(35), height: moderateScale(34) }}>
            <Props_Icon />
          </View>
        ) : (
          <Image
            style={[
              circle_button_styles.iconSizeStyle,
              { width: props.size || 25, height: props.size || 25 },
            ]}
            source={Props_Icon}
          />
        )}
      </View>

      <Text style={[circle_button_styles.labelStyle, props.labelStyle]}>
        {props.label !== undefined && props.label?.length > 10
          ? `${props.label?.slice(0, 10)}..`
          : props.label}
      </Text>
    </TouchableOpacity>
  );
};

export default Text_And_Icon_Circle_Button;
