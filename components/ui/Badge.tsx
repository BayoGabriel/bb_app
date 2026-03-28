import { badge_styles } from '@/styles/components_styles/ui_styles/badge_styles';
import { icon_button_props } from '@/types/general_types/general_type';
import React from 'react';
import { Pressable, Text } from 'react-native';

/**
 * A badge component that displays a label inside a rounded button-like element.
 * @param {IconButtonProps} props - The component's props.
 * @returns {JSX.Element} - The rendered badge component.
 */
export default function Badge(props: icon_button_props) {
  return (
    <Pressable
      style={[
        badge_styles.button,
        { display: props.label > 0 ? 'flex' : 'none' },
        props.style,
      ]}
    >
      <Text style={badge_styles.labelStyle}>{`${
        props.label >= 1000 ? '1k+' : props.label
      }`}</Text>
    </Pressable>
  );
}
