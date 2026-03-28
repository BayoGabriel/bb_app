import { COLORS } from '@/constants/Colors';
import {
  Extrapolate,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export const get_button_animation_style = (width: any) =>
  useAnimatedStyle(() => ({
    width: width * 0.9,
    height: 60,
  }));

export const get_arrow_animation_style = (
  flatListIndex: SharedValue<number>,
  dataLength: number
) =>
  useAnimatedStyle(() => ({
    width: 30,
    height: 30,
    opacity: withTiming(flatListIndex.value === dataLength - 1 ? 0 : 1),
    transform: [
      {
        translateX: withTiming(
          flatListIndex.value === dataLength - 1 ? 100 : 0
        ),
      },
    ],
  }));

export const get_text_animation_style = () =>
  useAnimatedStyle(() => ({
    opacity: withTiming(1),
    transform: [{ translateX: withTiming(0) }],
  }));

export const get_animated_color_style = () =>
  useAnimatedStyle(() => ({
    backgroundColor: COLORS.black,
  }));

export const get_lottie_animation_style = (
  x: SharedValue<number>,
  index: number,
  SCREEN_WIDTH: number
) =>
  useAnimatedStyle(() => {
    const translateYAnimation = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [200, 0, -200],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ translateY: translateYAnimation }],
    };
  });

export const get_circle_animation_style = (
  x: SharedValue<number>,
  index: number,
  SCREEN_WIDTH: number
) =>
  useAnimatedStyle(() => {
    const scale = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [1, 4, 4],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale }],
    };
  });

export const get_animated_dot_style = (
  x: SharedValue<number>,
  index: number,
  SCREEN_WIDTH: number
) =>
  useAnimatedStyle(() => {
    const widthAnimation = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [10, 40, 10],
      Extrapolate.CLAMP
    );

    const opacityAnimation = interpolate(
      x.value,
      [
        (index - 1) * SCREEN_WIDTH,
        index * SCREEN_WIDTH,
        (index + 1) * SCREEN_WIDTH,
      ],
      [0.5, 1, 0.5],
      Extrapolate.CLAMP
    );

    return {
      width: widthAnimation,
      opacity: opacityAnimation,
    };
  });

export const get_animated_color_style_for_dot = (
  x: SharedValue<number>,
  SCREEN_WIDTH: number,
  colors: [string, string, string] = ['#2969FF', '#2969FF', '#2969FF']
) =>
  useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      x.value,
      [0, SCREEN_WIDTH, 2 * SCREEN_WIDTH],
      colors
    );

    return {
      backgroundColor,
    };
  });
