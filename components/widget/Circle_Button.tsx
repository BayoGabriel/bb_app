import { COLORS } from '@/constants/Colors';
import { circle_button_styles } from '@/styles/components_styles/widget_styles/circle_button_styles';
import { icon_button_props } from '@/types/general_types/general_type';
import React from 'react';
import { Image, Text, TouchableOpacity } from 'react-native';
import Badge from '../ui/Badge';

/**
 * CircleButton component represents a circular button with an optional badge.
 */
const Circle_Button = (props: icon_button_props) => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[
        circle_button_styles.innerContainerStyle,
        props.innerContainerStyle,
      ]}
    >
      {/* Display the badge if provided */}
      {props.Badge ? (
        <Badge style={[circle_button_styles.top]} label={props.counter} />
      ) : null}

      <TouchableOpacity
        onPress={props.onPress}
        style={[
          circle_button_styles.button,
          {
            width: props.width || 60,
            height: props.height || 60,
            borderRadius: props.radius || 50,
            backgroundColor: props.backgroundColor || COLORS.silverCloud,
            marginTop: props.marginTop || 0,
          },
        ]}
      >
        {/* Display the icon inside the button */}
        {props?.textImage ? (
          <>{props?.iconImage}</>
        ) : props?.function ? (
          <props.icon />
        ) : (
          <Image
            style={[
              circle_button_styles.iconSizeStyle,
              { width: props.size || 25, height: props.size || 25 },
            ]}
            source={props.icon}
          />
        )}
      </TouchableOpacity>

      {props.label && (
        <Text style={[circle_button_styles.labelStyle, props.labelStyle]}>
          {props.label !== undefined && props.label?.length > 10
            ? `${props.label?.slice(0, 10)}..`
            : props.label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Circle_Button;
