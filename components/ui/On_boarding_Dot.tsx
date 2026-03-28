import {
  get_animated_color_style_for_dot,
  get_animated_dot_style,
} from '@/helper_functions/outer_helper_function/on_boarding_helper_function';
import { Dot_Paginations } from '@/styles/components_styles/widget_styles/dot_paginations_styles';
import { Dot_Pagination_Props } from '@/types/general_types/general_type';
import React from 'react';
import { useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

const Dot = ({ index, x }: Dot_Pagination_Props) => {
  const { width: SCREEN_WIDTH } = useWindowDimensions();

  const animatedDotStyle = get_animated_dot_style(x, index, SCREEN_WIDTH);
  const animatedColor = get_animated_color_style_for_dot(x, SCREEN_WIDTH);

  return (
    <Animated.View
      style={[Dot_Paginations.dots, animatedDotStyle, animatedColor]}
    />
  );
};

export default Dot;
